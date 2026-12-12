import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { Point, ZoneId } from "../../types";
import { zoneById } from "../../data/zones";
import { ZoneArt } from "../art/ZoneArt";
import { DriftingClouds, TwinkleField } from "../ui/Backdrop";
import { useGame } from "../../state/GameContext";
import { cn } from "../../utils/cn";

const THEMES: Record<ZoneId, { bg: string; dark: boolean }> = {
  house: { bg: "from-lav-200 via-blush-100 to-cream", dark: false },
  garden: { bg: "from-cielo-200 via-[#e4f7e8] to-[#cdeed8]", dark: false },
  clouds: { bg: "from-cielo-300 via-cielo-100 to-blush-100", dark: false },
  stars: { bg: "from-[#2f2368] via-[#5a45a8] to-[#a98bea]", dark: true },
  cafe: { bg: "from-blush-200 via-cream to-butter-200", dark: false },
  secret: { bg: "from-[#160d33] via-[#32195a] to-[#6e3472]", dark: true },
};

interface Props {
  zone: ZoneId;
  origin: Point;
  onClose: () => void;
  children: ReactNode;
}

export function ZoneShell({ zone, origin, onClose, children }: Props) {
  const def = zoneById(zone);
  const theme = THEMES[zone];
  const { secretUnlocked } = useGame();
  const ref = useRef<HTMLDivElement>(null);
  const reach = useMemo(() => Math.ceil(Math.hypot(window.innerWidth, window.innerHeight)) + 40, []);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={def.name}
      className={cn(
        "soft-scroll fixed inset-0 z-40 overflow-y-auto overflow-x-hidden bg-gradient-to-b outline-none",
        theme.bg,
      )}
      initial={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }}
      animate={{ clipPath: `circle(${reach}px at ${origin.x}px ${origin.y}px)` }}
      exit={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        {theme.dark ? (
          <TwinkleField count={zone === "secret" ? 14 : 40} seed={zone === "secret" ? 21 : 9} colors={["#ffffff", "#ffe48a", "#e5d6ff"]} />
        ) : (
          <DriftingClouds count={5} seed={zone.length * 7} opacity={0.75} />
        )}
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-4 pb-20 pt-[4.8rem] sm:px-6 sm:pt-24">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mb-6 flex items-center gap-4 sm:mb-8"
        >
          <div className="anim-float size-16 shrink-0 sm:size-24" style={{ ["--amp" as string]: "6px" }}>
            <ZoneArt id={zone} locked={zone === "secret" && !secretUnlocked} className="size-full drop-shadow-lg" />
          </div>
          <div className="min-w-0">
            <p className={cn("font-display text-xs font-medium uppercase tracking-[0.18em] sm:text-sm", theme.dark ? "text-lav-200" : "text-lav-500")}>
              {def.tagline}
            </p>
            <h2
              className={cn(
                "font-display text-[clamp(1.7rem,5.5vw,3rem)] font-bold leading-tight",
                theme.dark ? "text-white [text-shadow:0_4px_24px_rgb(0_0_0/0.35)]" : "text-lav-700 text-outline-soft",
              )}
            >
              {def.name}
            </h2>
          </div>
        </motion.header>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}>
          {children}
        </motion.div>
      </div>
    </motion.div>
  );
}
