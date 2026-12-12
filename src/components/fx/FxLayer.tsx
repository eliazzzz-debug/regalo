import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Info, KeyRound, Star, Heart } from "lucide-react";
import { subscribeFx, type FxEvent, type ToastVariant } from "../../lib/fx";
import type { FxKind } from "../../types";
import { HeartShape, NoteShape, PetalShape, SparkleShape, StarShape } from "../art/Shapes";
import { cn } from "../../utils/cn";

const COLORS: Record<FxKind, string[]> = {
  heart: ["#ff8fb8", "#ffb4d0", "#ff6fa3"],
  star: ["#ffe48a", "#ffd25e", "#fff1b8"],
  sparkle: ["#ffffff", "#ffe48a", "#c6adf6"],
  petal: ["#ffc2dc", "#ffd0e2", "#ffffff"],
  note: ["#a98bea", "#72b8f2", "#ff8fb8"],
  confetti: ["#ff8fb8", "#ffe48a", "#9fd1fb", "#c6adf6", "#9fdcb1"],
};

type BurstEv = Extract<FxEvent, { type: "burst" }>;
type FloatEv = Extract<FxEvent, { type: "float" }>;
type ToastEv = Extract<FxEvent, { type: "toast" }>;

function Piece({ kind, color, size }: { kind: FxKind; color: string; size: number }) {
  const s = { width: size, height: size };
  switch (kind) {
    case "heart":
      return <HeartShape color={color} style={s} />;
    case "star":
      return <StarShape color={color} style={s} />;
    case "petal":
      return <PetalShape color={color} style={s} />;
    case "note":
      return <NoteShape color={color} style={s} />;
    case "confetti":
      return <span className="block rounded-[3px]" style={{ width: size * 0.5, height: size * 0.8, background: color }} />;
    default:
      return <SparkleShape color={color} style={s} />;
  }
}

function Burst({ ev, reduced }: { ev: BurstEv; reduced: boolean }) {
  const pieces = useMemo(() => {
    const n = reduced ? Math.max(3, Math.round(ev.count / 3)) : ev.count;
    return Array.from({ length: n }, (_, i) => {
      const angle = (Math.PI * 2 * i) / n + Math.random() * 0.6;
      const dist = (reduced ? 20 : 40) + Math.random() * (reduced ? 20 : 70);
      const colors = COLORS[ev.kind];
      return {
        i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 20,
        rot: (Math.random() - 0.5) * 240,
        size: 12 + Math.random() * 14,
        color: colors[i % colors.length],
        dur: 0.9 + Math.random() * 0.6,
      };
    });
  }, [ev.count, ev.kind, reduced]);

  return (
    <>
      {pieces.map((p) => (
        <motion.span
          key={p.i}
          className="pointer-events-none fixed block"
          style={{ left: ev.x, top: ev.y, marginLeft: -p.size / 2, marginTop: -p.size / 2 }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.3, rotate: 0 }}
          animate={{
            x: p.dx,
            y: [0, p.dy, p.dy + (reduced ? 0 : 50)],
            opacity: [1, 1, 0],
            scale: [0.3, 1.1, 0.8],
            rotate: p.rot,
          }}
          transition={{ duration: p.dur, ease: "easeOut", times: [0, 0.55, 1] }}
        >
          <Piece kind={ev.kind} color={p.color} size={p.size} />
        </motion.span>
      ))}
    </>
  );
}

const TOAST_STYLE: Record<ToastVariant, { box: string; icon: ReactNode }> = {
  star: { box: "bg-white/90 text-ink border-butter-300", icon: <Star className="size-5 text-butter-400" fill="currentColor" /> },
  key: {
    box: "bg-gradient-to-r from-lav-500 to-blush-400 text-white border-white/70",
    icon: <KeyRound className="size-5 text-butter-300" />,
  },
  info: { box: "bg-white/90 text-ink border-lav-200", icon: <Info className="size-5 text-lav-500" /> },
  heart: { box: "bg-white/90 text-ink border-blush-200", icon: <Heart className="size-5 text-blush-400" fill="currentColor" /> },
  gift: { box: "bg-white/90 text-ink border-lav-200", icon: <Gift className="size-5 text-blush-400" /> },
};

function Toast({ t, onDone }: { t: ToastEv; onDone: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onDone, t.variant === "key" ? 6500 : 4800);
    return () => window.clearTimeout(id);
  }, [t.variant, onDone]);
  const st = TOAST_STYLE[t.variant];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -24, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
      onClick={onDone}
      role="status"
      className={cn(
        "pointer-events-auto flex w-full max-w-sm cursor-pointer items-start gap-3 rounded-3xl border-2 px-4 py-3 shadow-[0_14px_34px_-14px_rgb(91_63_158/0.55)] backdrop-blur",
        st.box,
      )}
    >
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-white/80 shadow-inner">{st.icon}</span>
      <span className="min-w-0">
        <span className="block font-display text-[0.95rem] font-semibold leading-tight">{t.title}</span>
        {t.text && <span className="mt-0.5 block text-[0.82rem] leading-snug opacity-90">{t.text}</span>}
      </span>
    </motion.div>
  );
}

export function FxLayer() {
  const reduced = !!useReducedMotion();
  const [bursts, setBursts] = useState<BurstEv[]>([]);
  const [floats, setFloats] = useState<FloatEv[]>([]);
  const [toasts, setToasts] = useState<ToastEv[]>([]);

  useEffect(
    () =>
      subscribeFx((e) => {
        if (e.type === "burst") {
          setBursts((b) => [...b.slice(-14), e]);
          window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== e.id)), 1800);
        } else if (e.type === "float") {
          setFloats((f) => [...f.slice(-10), e]);
          window.setTimeout(() => setFloats((f) => f.filter((x) => x.id !== e.id)), 1300);
        } else {
          setToasts((t) => [...t.slice(-2), e]);
        }
      }),
    [],
  );

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
        {bursts.map((b) => (
          <Burst key={b.id} ev={b} reduced={reduced} />
        ))}
        {floats.map((f) => (
          <motion.span
            key={f.id}
            className="fixed -translate-x-1/2 font-display text-lg font-bold text-blush-500 [text-shadow:0_2px_0_#fff,0_0_10px_#fff]"
            style={{ left: f.x, top: f.y }}
            initial={{ opacity: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], y: -54, scale: 1.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {f.text}
          </motion.span>
        ))}
      </div>
      <div
        className="pointer-events-none fixed inset-x-0 top-[4.4rem] z-[80] flex flex-col items-center gap-2 px-3"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <Toast key={t.id} t={t} onDone={() => setToasts((x) => x.filter((y) => y.id !== t.id))} />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
