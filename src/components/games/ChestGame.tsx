import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { Gift, Lock, RotateCcw, Sparkles } from "lucide-react";
import { REWARDS, rewardById, type Reward } from "../../data/rewards";
import { useGame } from "../../state/GameContext";
import { Sticker } from "../art/Stickers";
import { SparkleShape } from "../art/Shapes";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { pick } from "../../utils/random";
import { cn } from "../../utils/cn";

type Phase = "closed" | "shaking" | "open";

const KIND_LABEL = { mensaje: "Mensaje", vale: "Vale", sticker: "Pegatina" } as const;

function ChestArt({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 200 170" className="w-full overflow-visible" aria-hidden="true">
      <ellipse cx="100" cy="160" rx="78" ry="8" fill="#7d6a8a" opacity="0.16" />
      <g strokeLinejoin="round" strokeLinecap="round" stroke="#7d6a8a" strokeWidth="2.6">
        {/* cuerpo */}
        <rect x="28" y="84" width="144" height="72" rx="14" fill="#c6adf6" />
        <rect x="28" y="84" width="144" height="16" fill="#b69af0" stroke="none" />
        <path d="M28 98h144" stroke="#7d6a8a" strokeWidth="2" />
        <rect x="56" y="84" width="14" height="72" fill="#ffd25e" />
        <rect x="130" y="84" width="14" height="72" fill="#ffd25e" />
        <circle cx="63" cy="126" r="2.200" fill="#fff" stroke="none" />
        <circle cx="137" cy="126" r="2.200" fill="#fff" stroke="none" />
        {/* interior */}
        {open && <ellipse cx="100" cy="86" rx="68" ry="9" fill="#5b3f9e" stroke="none" />}
        {/* tapa */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
          animate={open ? { rotate: -34, y: -12, x: -6 } : { rotate: 0, y: 0, x: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 11 }}
        >
          <path d="M28 88V70Q28 28 100 28t72 42v18z" fill="#dccdfc" />
          <path d="M56 88V36M144 88V36" stroke="none" />
          <path d="M56 32v56h14V30zM130 30v58h14V32z" fill="#ffd25e" />
          <path d="M44 58q56-34 112 0" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="4" />
        </motion.g>
        {/* cerradura */}
        {!open && (
          <g>
            <rect x="86" y="76" width="28" height="30" rx="8" fill="#ffd25e" />
            <circle cx="100" cy="88" r="4" fill="#7d6a8a" stroke="none" />
            <path d="M100 90v8" strokeWidth="3.500" />
          </g>
        )}
        <path d="M100 150c-9-5-12-9-12-13a6 6 0 0112-2 6 6 0 0112 2c0 4-3 8-12 13z" fill="#ffb4d0" stroke="none" transform="translate(0 -10)" />
      </g>
    </svg>
  );
}

function RewardCard({ reward, fresh }: { reward: Reward; fresh: boolean }) {
  return (
    <motion.div
      key={reward.id}
      initial={{ opacity: 0, y: 30, scale: 0.7, rotate: -6 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 240, damping: 15 }}
      className="relative mx-auto flex w-full max-w-sm items-center gap-4 rounded-3xl border-2 border-white bg-white/90 p-4 shadow-pop"
    >
      {fresh && (
        <span className="absolute -right-2 -top-3 flex items-center gap-1 rounded-full bg-gradient-to-r from-blush-400 to-lav-400 px-3 py-1 font-display text-xs font-semibold text-white shadow">
          <Sparkles className="size-3" /> ¡Nuevo!
        </span>
      )}
      <Sticker kind={reward.art} className="size-20 shrink-0 drop-shadow" />
      <div className="min-w-0">
        <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-lav-400">{KIND_LABEL[reward.kind]}</p>
        <h4 className="font-display text-lg font-semibold leading-tight text-lav-700">{reward.title}</h4>
        <p className="mt-1 text-sm font-semibold leading-snug text-ink/80">{reward.text}</p>
      </div>
    </motion.div>
  );
}

export function ChestGame() {
  const { progress, dispatch } = useGame();
  const [phase, setPhase] = useState<Phase>("closed");
  const [shown, setShown] = useState<{ reward: Reward; fresh: boolean } | null>(null);
  const controls = useAnimationControls();
  const box = useRef<HTMLButtonElement>(null);

  const open = async () => {
    if (phase !== "closed") return;
    setPhase("shaking");
    setShown(null);
    sfx("pop");
    await controls.start({ rotate: [0, -7, 7, -6, 6, -3, 3, 0], y: [0, -4, 0, -4, 0], transition: { duration: 0.8 } });
    const unseen = REWARDS.filter((r) => !progress.rewards.includes(r.id));
    const reward = unseen.length > 0 && Math.random() < 0.75 ? pick(unseen) : pick(REWARDS);
    const fresh = !progress.rewards.includes(reward.id);
    dispatch({ type: "reward", id: reward.id });
    setShown({ reward, fresh });
    setPhase("open");
    sfx("chest");
    const r = box.current?.getBoundingClientRect();
    if (r) {
      fx.burst(r.left + r.width / 2, r.top + r.height * 0.35, "star", 14);
      fx.burst(r.left + r.width / 2, r.top + r.height * 0.35, "confetti", 18);
    }
  };

  const close = () => {
    setPhase("closed");
    setShown(null);
    sfx("pop");
  };

  const found = progress.rewards.length;

  return (
    <section aria-labelledby="chest-title" className="relative overflow-hidden rounded-[2rem] border-2 border-white bg-gradient-to-br from-lav-100/90 to-blush-100/90 p-5 shadow-soft sm:p-7">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 id="chest-title" className="flex items-center gap-2 font-display text-2xl font-bold text-lav-700">
            <Gift className="size-6 text-blush-400" /> Cofre sorpresa
          </h3>
          <p className="text-sm font-semibold text-ink/75">Alguien lo enterró cerca de los tulipanes. Ábrelo todas las veces que quieras.</p>
        </div>
        <span className="rounded-full bg-white/80 px-3 py-1 font-display text-sm font-semibold text-lav-600">
          Colección {found}/{REWARDS.length}
        </span>
      </div>

      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,260px)_1fr]">
        <div className="relative mx-auto w-full max-w-[260px]">
          {phase === "open" && (
            <div
              className="anim-spin absolute left-1/2 top-[44%] -z-0 size-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 [background:conic-gradient(from_0deg,transparent,rgb(255_228_138/0.9),transparent_20%,rgb(255_180_208/0.8),transparent_45%,rgb(198_173_246/0.9),transparent_70%,rgb(255_228_138/0.9),transparent)] [mask-image:radial-gradient(circle,#000_20%,transparent_68%)]"
              style={{ ["--d" as string]: "14s" }}
              aria-hidden="true"
            />
          )}
          <motion.button
            ref={box}
            type="button"
            animate={controls}
            onClick={open}
            disabled={phase !== "closed"}
            whileHover={phase === "closed" ? { scale: 1.05 } : undefined}
            whileTap={phase === "closed" ? { scale: 0.94 } : undefined}
            className="relative z-10 block w-full disabled:cursor-default"
            aria-label={phase === "closed" ? "Abrir el cofre sorpresa" : "Cofre"}
          >
            <ChestArt open={phase === "open"} />
            {phase === "closed" && (
              <SparkleShape color="#ffe48a" className="anim-twinkle absolute -right-2 top-4 size-7" />
            )}
          </motion.button>
        </div>

        <div className="flex min-h-[9.5rem] flex-col items-center justify-center gap-3">
          <AnimatePresence mode="wait">
            {shown ? (
              <div key={shown.reward.id + String(progress.chestOpens)} className="w-full">
                <RewardCard reward={shown.reward} fresh={shown.fresh} />
              </div>
            ) : (
              <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center font-display text-lg font-medium text-lav-500">
                {phase === "shaking" ? "¡Algo se mueve ahí dentro…!" : "Toca el cofre para abrirlo"}
              </motion.p>
            )}
          </AnimatePresence>
          {phase === "open" && (
            <button type="button" onClick={close} className="btn-soft">
              <RotateCcw className="size-4" /> Cerrar y probar otra vez
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 border-t-2 border-dashed border-white pt-4">
        <p className="mb-3 font-display text-sm font-semibold text-lav-600">Tus tesoros encontrados</p>
        <ul className="grid grid-cols-5 gap-2 sm:gap-3">
          {REWARDS.map((r) => {
            const has = progress.rewards.includes(r.id);
            return (
              <li key={r.id}>
                <button
                  type="button"
                  disabled={!has}
                  onClick={() => {
                    setPhase("open");
                    setShown({ reward: rewardById(r.id)!, fresh: false });
                    sfx("pop");
                  }}
                  title={has ? r.title : "Aún por descubrir"}
                  aria-label={has ? r.title : "Tesoro por descubrir"}
                  className={cn(
                    "grid aspect-square w-full place-items-center rounded-2xl border-2 transition",
                    has ? "border-white bg-white/90 shadow hover:-translate-y-1 hover:shadow-pop" : "border-dashed border-lav-200 bg-white/40",
                  )}
                >
                  {has ? <Sticker kind={r.art} className="size-3/4" /> : <Lock className="size-4 text-lav-300" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
