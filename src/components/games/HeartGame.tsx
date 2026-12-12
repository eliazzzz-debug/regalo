import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, RotateCcw, Timer, Trophy } from "lucide-react";
import { useGame } from "../../state/GameContext";
import { HeartShape, StarShape } from "../art/Shapes";
import { DriftingClouds } from "../ui/Backdrop";
import { HiddenStar } from "../ui/HiddenStar";
import { ParallaxLayer, usePointerParallax } from "../../hooks/useParallax";
import { fx, pointFromEvent } from "../../lib/fx";
import { sfx } from "../../lib/audio";

const DURATION = 30;

interface H {
  id: number;
  x: number;
  y: number;
  dur: number;
  golden: boolean;
}

export function HeartGame() {
  const { progress, dispatch, addHearts } = useGame();
  const reduced = !!useReducedMotion();
  const p = usePointerParallax();
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");
  const [time, setTime] = useState(DURATION);
  const [points, setPoints] = useState(0);
  const [caught, setCaught] = useState(0);
  const [record, setRecord] = useState(false);
  const [hearts, setHearts] = useState<H[]>([]);
  const uid = useRef(0);
  const pointsRef = useRef(0);

  const start = () => {
    pointsRef.current = 0;
    setPoints(0);
    setCaught(0);
    setRecord(false);
    setHearts([]);
    setTime(DURATION);
    setState("playing");
    sfx("pop");
  };

  const finish = useCallback(() => {
    setState("done");
    setHearts([]);
    const score = pointsRef.current;
    if (score > progress.bestHearts && score > 0) {
      setRecord(true);
      sfx("win");
      fx.burst(window.innerWidth / 2, window.innerHeight / 2, "confetti", 28);
    }
    dispatch({ type: "bestHearts", score });
  }, [dispatch, progress.bestHearts]);

  // Cronómetro
  useEffect(() => {
    if (state !== "playing") return;
    const iv = window.setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          window.clearInterval(iv);
          window.setTimeout(finish, 0);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(iv);
  }, [state, finish]);

  // Aparición de corazones
  useEffect(() => {
    if (state !== "playing") return;
    const iv = window.setInterval(() => {
      setHearts((list) => {
        if (list.length > 9) return list;
        const golden = Math.random() < 0.13;
        return [
          ...list,
          {
            id: ++uid.current,
            x: 6 + Math.random() * 84,
            y: 10 + Math.random() * 68,
            dur: (golden ? 3.6 : 4.6) + Math.random() * 2.4,
            golden,
          },
        ];
      });
    }, 620);
    return () => window.clearInterval(iv);
  }, [state]);

  const remove = (id: number) => setHearts((l) => l.filter((h) => h.id !== id));

  const grab = (h: H, e: React.MouseEvent) => {
    const worth = h.golden ? 3 : 1;
    const pt = pointFromEvent(e);
    fx.burst(pt.x, pt.y, h.golden ? "star" : "heart", h.golden ? 14 : 8);
    fx.float(pt.x, pt.y - 12, `+${worth}`);
    sfx(h.golden ? "star" : "heart");
    pointsRef.current += worth;
    setPoints(pointsRef.current);
    setCaught((c) => c + 1);
    addHearts(worth);
    remove(h.id);
  };

  return (
    <section aria-labelledby="hearts-title">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 id="hearts-title" className="font-display text-2xl font-bold text-lav-700">
            Captura de corazones
          </h3>
          <p className="text-sm font-semibold text-ink/75">
            Atrapa todos los que puedas en {DURATION} segundos. Los dorados valen ×3.
          </p>
        </div>
        <div className="flex gap-2 font-display text-sm font-semibold text-lav-700">
          <span className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5">
            <Timer className="size-4 text-lav-400" /> {time}s
          </span>
          <span className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5">
            <HeartShape className="size-4" /> {points}
          </span>
          <span className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5">
            <Trophy className="size-4 text-butter-400" /> {progress.bestHearts}
          </span>
        </div>
      </div>

      <div className="mb-3 h-2.5 overflow-hidden rounded-full bg-white/70" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blush-300 to-lav-400 transition-[width] duration-1000 ease-linear"
          style={{ width: `${(time / DURATION) * 100}%` }}
        />
      </div>

      <div
        onPointerMove={p.onPointerMove}
        onPointerLeave={p.onPointerLeave}
        className="relative h-[min(64vh,500px)] min-h-[340px] touch-pan-y select-none overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-cielo-300 via-cielo-100 to-blush-100 shadow-soft"
      >
        <ParallaxLayer px={p.x} py={p.y} depth={26} className="absolute inset-0">
          <DriftingClouds count={6} seed={77} />
        </ParallaxLayer>
        <ParallaxLayer px={p.x} py={p.y} depth={50} className="absolute inset-0">
          <DriftingClouds count={3} seed={91} opacity={1} />
        </ParallaxLayer>
        <svg viewBox="0 0 200 100" className="pointer-events-none absolute bottom-0 right-0 w-[48%]" aria-hidden="true">
          <g fill="none" strokeWidth="9" opacity="0.8">
            <path d="M8 100a92 92 0 01184 0" stroke="#ffb4d0" />
            <path d="M17 100a83 83 0 01166 0" stroke="#ffe48a" />
            <path d="M26 100a74 74 0 01148 0" stroke="#b8e6c8" />
            <path d="M35 100a65 65 0 01130 0" stroke="#9fd1fb" />
            <path d="M44 100a56 56 0 01112 0" stroke="#c6adf6" />
          </g>
        </svg>

        <HiddenStar id="c-puff" left="12%" top="74%" />
        <HiddenStar id="c-rainbow" left="94%" top="93%" />

        {hearts.map((h) => (
          <motion.button
            key={h.id}
            type="button"
            aria-label={h.golden ? "Corazón dorado" : "Corazón"}
            className="absolute z-20 grid size-14 -translate-x-1/2 place-items-center"
            style={reduced ? { left: `${h.x}%`, top: `${h.y}%` } : { left: `${h.x}%` }}
            initial={reduced ? { opacity: 0, scale: 0.4 } : { bottom: "-12%", opacity: 1 }}
            animate={reduced ? { opacity: [0, 1, 1, 0], scale: 1 } : { bottom: "104%" }}
            transition={reduced ? { duration: 3, times: [0, 0.1, 0.85, 1] } : { duration: h.dur, ease: "linear" }}
            onAnimationComplete={() => remove(h.id)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.6 }}
            onClick={(e) => grab(h, e)}
          >
            <motion.span
              className="grid place-items-center"
              animate={reduced ? undefined : { x: [-14, 14] }}
              transition={{ duration: 1.7, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            >
            {h.golden ? (
              <span className="relative grid place-items-center">
                <StarShape className="anim-glow absolute size-14" color="#ffe48a" />
                <HeartShape className="relative size-8" color="#ff6fa3" />
              </span>
            ) : (
              <HeartShape className="size-10 drop-shadow-[0_6px_8px_rgb(255_111_163/0.45)]" />
            )}
            </motion.span>
          </motion.button>
        ))}

        <AnimatePresence>
          {state !== "playing" && (
            <motion.div
              key={state}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 grid place-items-center bg-white/35 p-4 backdrop-blur-[3px]"
            >
              <div className="glass max-w-xs rounded-[2rem] p-6 text-center">
                {state === "idle" ? (
                  <>
                    <HeartShape className="anim-float mx-auto size-14" />
                    <p className="mt-2 font-display text-xl font-semibold text-lav-700">¿Lista para atrapar corazones?</p>
                    <p className="mt-1 text-sm font-semibold text-ink/70">Tócalos antes de que se escapen entre las nubes.</p>
                  </>
                ) : (
                  <>
                    <StarShape className="anim-spin mx-auto size-14" style={{ ["--d" as string]: "9s" }} />
                    <p className="mt-2 font-display text-xl font-semibold text-lav-700">
                      {record ? "¡Nuevo récord!" : "¡Tiempo!"}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink/70">
                      Atrapaste {caught} {caught === 1 ? "corazón" : "corazones"} y sumaste <b className="text-blush-500">{points}</b> a tu colección.
                    </p>
                  </>
                )}
                <button type="button" className="btn-kawaii mt-4 !px-6 !py-3" onClick={start}>
                  {state === "idle" ? <Play className="size-4" /> : <RotateCcw className="size-4" />}
                  {state === "idle" ? "¡Empezar!" : "Jugar otra vez"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
