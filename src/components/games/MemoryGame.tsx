import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Trophy } from "lucide-react";
import type { CharacterKind, StickerKind } from "../../types";
import { Character } from "../art/Characters";
import { Sticker } from "../art/Stickers";
import { SparkleShape, StarShape } from "../art/Shapes";
import { useGame } from "../../state/GameContext";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { shuffle } from "../../utils/random";
import { cn } from "../../utils/cn";

type Face = { id: string; label: string } & ({ char: CharacterKind } | { sticker: StickerKind });

const FACES: Face[] = [
  { id: "chiikawa", label: "Chiikawa", char: "chiikawa" },
  { id: "hachiware", label: "Hachiware", char: "hachiware" },
  { id: "usagi", label: "Usagi", char: "usagi" },
  { id: "momonga", label: "Momonga", char: "momonga" },
  { id: "kurimanju", label: "Kurimanju", char: "kurimanju" },
  { id: "fresa", label: "Fresa", sticker: "strawberry" },
];

interface Card {
  uid: number;
  face: Face;
}

const makeDeck = (): Card[] => shuffle([...FACES, ...FACES]).map((face, uid) => ({ uid, face }));

export function MemoryGame() {
  const { progress, dispatch, addHearts } = useGame();
  const [deck, setDeck] = useState<Card[]>(makeDeck);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const reset = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    busy.current = false;
    setDeck(makeDeck());
    setOpen([]);
    setMatched([]);
    setMoves(0);
    setWon(false);
    sfx("pop");
  }, []);

  const pickCard = (i: number) => {
    const card = deck[i];
    if (busy.current || open.includes(i) || matched.includes(card.face.id)) return;
    const next = [...open, i];
    setOpen(next);
    sfx("flip");
    if (next.length < 2) return;

    busy.current = true;
    const newMoves = moves + 1;
    setMoves(newMoves);
    const [a, b] = next.map((n) => deck[n]);
    if (a.face.id === b.face.id) {
      later(() => {
        const nowMatched = [...matched, a.face.id];
        setMatched(nowMatched);
        setOpen([]);
        busy.current = false;
        sfx("match");
        const r = cells.current[next[1]]?.getBoundingClientRect();
        if (r) fx.burst(r.left + r.width / 2, r.top + r.height / 2, "sparkle", 10);
        if (nowMatched.length === FACES.length) {
          setWon(true);
          addHearts(5);
          dispatch({ type: "memoryBest", moves: newMoves });
          later(() => {
            sfx("win");
            fx.burst(window.innerWidth / 2, window.innerHeight / 2, "confetti", 30);
            fx.toast("¡Memoria perfecta!", `Lo lograste en ${newMoves} movimientos. +5 corazones para tu colección.`, "heart");
          }, 250);
        }
      }, 520);
    } else {
      later(() => {
        setOpen([]);
        busy.current = false;
      }, 950);
    }
  };

  return (
    <section aria-labelledby="memory-title" className="rounded-[2rem] border-2 border-white bg-white/60 p-4 shadow-soft backdrop-blur sm:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 id="memory-title" className="font-display text-2xl font-bold text-lav-700">
            Memoria del café
          </h3>
          <p className="text-sm font-semibold text-ink/75">Encuentra las {FACES.length} parejas con el menor número de movimientos.</p>
        </div>
        <button type="button" className="btn-soft" onClick={reset}>
          <RotateCcw className="size-4" /> Reiniciar
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2 font-display text-sm font-semibold text-lav-700">
        <span className="rounded-full bg-lav-100 px-3 py-1">Movimientos: {moves}</span>
        <span className="rounded-full bg-blush-100 px-3 py-1">
          Parejas: {matched.length}/{FACES.length}
        </span>
        <span className="flex items-center gap-1 rounded-full bg-butter-200 px-3 py-1">
          <Trophy className="size-3.5" /> Mejor: {progress.memoryBest ?? "—"}
        </span>
      </div>

      <div className="relative mx-auto max-w-md">
        <ul className="grid grid-cols-4 gap-2 sm:gap-3">
          {deck.map((card, i) => {
            const isOpen = open.includes(i) || matched.includes(card.face.id);
            const done = matched.includes(card.face.id);
            return (
              <li key={card.uid}>
                <button
                  type="button"
                  ref={(el) => {
                    cells.current[i] = el;
                  }}
                  onClick={() => pickCard(i)}
                  aria-label={isOpen ? card.face.label : `Carta ${i + 1} boca abajo`}
                  aria-pressed={isOpen}
                  className="group block aspect-[3/4] w-full [perspective:800px]"
                >
                  <motion.span
                    className="relative block size-full [transform-style:preserve-3d]"
                    animate={{ rotateY: isOpen ? 180 : 0, scale: done ? [1, 1.08, 1] : 1 }}
                    transition={{ rotateY: { type: "spring", stiffness: 210, damping: 20 }, scale: { duration: 0.4 } }}
                    whileHover={isOpen ? undefined : { y: -4 }}
                    whileTap={isOpen ? undefined : { scale: 0.94 }}
                  >
                    {/* reverso */}
                    <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-2xl border-2 border-white bg-gradient-to-br from-lav-300 to-blush-300 shadow-md [backface-visibility:hidden]">
                      <span className="dots-bg absolute inset-0 opacity-60" />
                      <StarShape className="relative size-1/2" color="#fff1b8" />
                      <SparkleShape className="absolute right-1.5 top-1.5 size-3" />
                    </span>
                    {/* frente */}
                    <span
                      className={cn(
                        "absolute inset-0 grid place-items-center rounded-2xl border-2 bg-white shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]",
                        done ? "border-butter-300 bg-gradient-to-b from-white to-butter-200/60" : "border-lav-200",
                      )}
                    >
                      {"char" in card.face ? (
                        <Character kind={card.face.char} mood={done ? "cheer" : "happy"} className="w-[88%]" />
                      ) : (
                        <Sticker kind={card.face.sticker} className="w-3/4" />
                      )}
                    </span>
                  </motion.span>
                </button>
              </li>
            );
          })}
        </ul>

        {won && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-10 grid place-items-center rounded-2xl bg-white/70 p-4 backdrop-blur-sm"
          >
            <div className="text-center">
              <StarShape className="anim-spin mx-auto size-14" style={{ ["--d" as string]: "10s" }} />
              <p className="mt-2 font-display text-2xl font-bold text-lav-700">¡Todas las parejas!</p>
              <p className="text-sm font-semibold text-ink/75">{moves} movimientos · +5 corazones</p>
              <button type="button" className="btn-kawaii mt-3 !px-6 !py-3" onClick={reset}>
                <RotateCcw className="size-4" /> Jugar otra vez
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
