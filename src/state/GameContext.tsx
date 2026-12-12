import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import { fx } from "../lib/fx";
import { setSound, sfx } from "../lib/audio";
import { KEY_STARS, STARS, TOTAL_KEYS, TOTAL_STARS, starById } from "../data/stars";
import type { Point } from "../types";
import { loadProgress, reducer, saveProgress, type Action, type Progress } from "./progress";

interface GameValue {
  progress: Progress;
  dispatch: Dispatch<Action>;
  starsFound: number;
  totalStars: number;
  keysFound: number;
  totalKeys: number;
  secretUnlocked: boolean;
  soundOn: boolean;
  toggleSound: () => void;
  hasStar: (id: string) => boolean;
  zoneStars: (zone: string) => { found: number; total: number };
  collectStar: (id: string, at?: Point) => void;
  addHearts: (n: number) => void;
}

const GameContext = createContext<GameValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [progress, dispatch] = useReducer(reducer, undefined, loadProgress);
  const [soundOn, setSoundOn] = useState(false);
  const ref = useRef(progress);
  ref.current = progress;

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const keysFound = useMemo(
    () => KEY_STARS.filter((s) => progress.stars.includes(s.id)).length,
    [progress.stars],
  );
  const secretUnlocked = keysFound >= TOTAL_KEYS;

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSound(next);
      return next;
    });
  }, []);

  const collectStar = useCallback((id: string, at?: Point) => {
    const def = starById(id);
    if (!def || ref.current.stars.includes(id)) return;
    dispatch({ type: "star", id });
    if (at) fx.burst(at.x, at.y, "star", def.key ? 16 : 10);
    sfx("star");
    fx.toast(def.title, def.message, def.key ? "key" : "star");
    if (def.key) {
      const others = KEY_STARS.filter((s) => s.id !== id);
      const remaining = others.filter((s) => !ref.current.stars.includes(s.id));
      window.setTimeout(() => {
        if (remaining.length === 0) {
          sfx("unlock");
          fx.toast(
            "¡Se abrió la habitación secreta!",
            "Las tres llaves brillan juntas. Ve al mapa y busca la puerta con el lazo.",
            "key",
          );
        } else {
          fx.toast(
            `Llaves: ${TOTAL_KEYS - remaining.length} de ${TOTAL_KEYS}`,
            remaining[0]?.hint ?? "Sigue buscando…",
            "info",
          );
        }
      }, 2200);
    }
  }, []);

  const addHearts = useCallback((n: number) => dispatch({ type: "hearts", n }), []);

  const value = useMemo<GameValue>(
    () => ({
      progress,
      dispatch,
      starsFound: progress.stars.length,
      totalStars: TOTAL_STARS,
      keysFound,
      totalKeys: TOTAL_KEYS,
      secretUnlocked,
      soundOn,
      toggleSound,
      hasStar: (id) => progress.stars.includes(id),
      zoneStars: (zone) => {
        const list = STARS.filter((s) => s.zone === zone);
        return { found: list.filter((s) => progress.stars.includes(s.id)).length, total: list.length };
      },
      collectStar,
      addHearts,
    }),
    [progress, keysFound, secretUnlocked, soundOn, toggleSound, collectStar, addHearts],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame debe usarse dentro de <GameProvider>");
  return ctx;
}
