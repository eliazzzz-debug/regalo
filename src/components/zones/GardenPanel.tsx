import { useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Flower2, Sprout, Trash2 } from "lucide-react";
import { useGame } from "../../state/GameContext";
import { GARDEN_SLOTS } from "../../state/progress";
import { Butterfly, FLOWER_NAMES, FlowerShape } from "../art/Shapes";
import { Hills } from "../ui/Backdrop";
import { HiddenStar } from "../ui/HiddenStar";
import { ChestGame } from "../games/ChestGame";
import { fx, pointFromEvent } from "../../lib/fx";
import { sfx } from "../../lib/audio";

export function GardenPanel() {
  const { progress, dispatch } = useGame();
  const reduced = useReducedMotion();
  const scene = useRef<HTMLDivElement>(null);
  const bx = useMotionValue(40);
  const by = useMotionValue(40);
  const sx = useSpring(bx, { stiffness: 40, damping: 12, mass: 1.2 });
  const sy = useSpring(by, { stiffness: 40, damping: 12, mass: 1.2 });
  const planted = progress.garden.filter(Boolean).length;

  const follow = (e: React.PointerEvent) => {
    const r = scene.current?.getBoundingClientRect();
    if (!r) return;
    bx.set(e.clientX - r.left - 22);
    by.set(e.clientY - r.top - 18);
  };

  const tend = (i: number, e: React.MouseEvent) => {
    const cur = progress.garden[i];
    const kind = cur === 0 ? 1 + Math.floor(Math.random() * 4) : (cur + 1) % 5;
    dispatch({ type: "plant", index: i, kind });
    const p = pointFromEvent(e);
    if (kind === 0) {
      sfx("pop");
      return;
    }
    sfx("plant");
    fx.burst(p.x, p.y, "petal", 9);
    if (cur === 0 && planted + 1 === GARDEN_SLOTS) {
      window.setTimeout(() => {
        sfx("win");
        fx.burst(window.innerWidth / 2, window.innerHeight / 3, "petal", 26);
        fx.toast("¡El jardín está en flor!", "Las mariposas no se quieren ir de aquí.", "heart");
      }, 350);
    }
  };

  return (
    <div className="space-y-6">
      <section aria-labelledby="garden-title">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 id="garden-title" className="flex items-center gap-2 font-display text-2xl font-bold text-lav-700">
              <Flower2 className="size-6 text-blush-400" /> Mi parcelita
            </h3>
            <p className="text-sm font-semibold text-ink/75">Toca una parcela para sembrar. Vuelve a tocar para cambiar de flor.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/80 px-3 py-1 font-display text-sm font-semibold text-lav-600">
              {planted}/{GARDEN_SLOTS} flores
            </span>
            <button
              type="button"
              className="btn-soft !px-3 !py-1.5 text-sm"
              disabled={planted === 0}
              onClick={() => {
                dispatch({ type: "clearGarden" });
                sfx("pop");
              }}
            >
              <Trash2 className="size-4" /> Vaciar
            </button>
          </div>
        </div>

        <div
          ref={scene}
          onPointerMove={follow}
          className="relative touch-pan-y overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-cielo-200 via-cielo-100 to-[#d7f3de] shadow-soft"
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]">
            <Hills className="size-full" />
          </div>
          <div className="pointer-events-none absolute left-[6%] top-[8%] h-10 w-24 rounded-full bg-white/80 blur-[1px]" />
          <div className="pointer-events-none absolute right-[10%] top-[14%] h-8 w-20 rounded-full bg-white/70 blur-[1px]" />

          <ul className="relative mx-auto grid max-w-xl grid-cols-4 gap-1 px-3 pb-6 pt-10 sm:gap-4 sm:px-8 sm:pb-8 sm:pt-12">
            {progress.garden.map((kind, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={(e) => tend(i, e)}
                  aria-label={kind ? `${FLOWER_NAMES[kind]} en la parcela ${i + 1}. Toca para cambiar` : `Parcela vacía ${i + 1}. Toca para sembrar`}
                  className="group relative block aspect-[4/5] w-full"
                >
                  <span className="absolute inset-x-[4%] bottom-[2%] h-[22%] rounded-[50%] bg-[#d6b190] shadow-[inset_0_-6px_0_rgb(0_0_0/0.06)] transition-transform group-hover:scale-105" />
                  <span className="absolute inset-x-[16%] bottom-[10%] h-[8%] rounded-[50%] bg-[#bf9672]/60" />
                  <AnimatePresence mode="popLayout">
                    {kind > 0 ? (
                      <motion.span
                        key={kind}
                        className="absolute inset-x-[2%] bottom-[12%] block h-[92%] origin-bottom"
                        initial={{ scale: 0, rotate: -12 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ rotate: 5, scale: 1.06 }}
                        transition={{ type: "spring", stiffness: 260, damping: 11 }}
                      >
                        <FlowerShape kind={kind} className="size-full drop-shadow-md" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-x-0 bottom-[22%] grid place-items-center text-lav-300 transition group-hover:scale-125 group-hover:text-lav-500"
                      >
                        <Sprout className="size-6 sm:size-9" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            ))}
          </ul>

          <motion.div className="pointer-events-none absolute left-0 top-0 z-20 w-11" style={{ x: sx, y: sy }} aria-hidden="true">
            <motion.div animate={reduced ? undefined : { y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
              <Butterfly className="w-full" />
            </motion.div>
          </motion.div>

          <HiddenStar id="g-bud" left="8%" top="20%" />
          <HiddenStar id="g-secret" left="93%" top="86%" />
        </div>
      </section>

      <ChestGame />
    </div>
  );
}
