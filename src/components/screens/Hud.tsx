import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import { useGame } from "../../state/GameContext";
import { HeartShape, StarShape } from "../art/Shapes";
import { sfx } from "../../lib/audio";

function Counter({ value, suffix, children, label }: { value: number; suffix?: string; children: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 sm:px-3" title={label} aria-label={`${label}: ${value}${suffix ?? ""}`}>
      {children}
      <motion.span
        key={value}
        initial={{ scale: 1.7, y: -3 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 15 }}
        className="min-w-[1ch] font-display text-sm font-semibold tabular-nums text-lav-700 sm:text-base"
      >
        {value}
        {suffix && <span className="text-lav-400">{suffix}</span>}
      </motion.span>
    </div>
  );
}

export function Hud({ inZone, onBack }: { inZone: boolean; onBack: () => void }) {
  const { starsFound, totalStars, progress, soundOn, toggleSound } = useGame();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-2 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-4">
      <div className="pointer-events-auto">
        {inZone ? (
          <motion.button
            key="back"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            type="button"
            onClick={onBack}
            className="btn-soft glass !px-4 !py-2.5"
            aria-label="Volver al mundo"
          >
            <ArrowLeft className="size-4" />
            <span>Volver al mundo</span>
          </motion.button>
        ) : (
          <motion.div
            key="logo"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass flex items-center gap-2 rounded-full py-1.5 pl-2.5 pr-4"
          >
            <StarShape className="anim-wiggle size-6" />
            <span className="font-display text-sm font-semibold text-lav-700 sm:text-base">
              <span className="hidden sm:inline">El pequeño universo de </span>
              <span className="sm:hidden">Universo de </span>
              Lorena
            </span>
          </motion.div>
        )}
      </div>

      <div className="pointer-events-auto glass flex items-center rounded-full p-0.5">
        <Counter value={starsFound} suffix={`/${totalStars}`} label="Estrellas encontradas">
          <StarShape className="size-5" />
        </Counter>
        <span className="h-5 w-px bg-lav-200" />
        <Counter value={progress.hearts} label="Corazones">
          <HeartShape className="size-5" />
        </Counter>
        <span className="h-5 w-px bg-lav-200" />
        <button
          type="button"
          onClick={() => {
            toggleSound();
            sfx("pop");
          }}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Silenciar música ambiental" : "Activar música ambiental"}
          title={soundOn ? "Silenciar música" : "Activar música ambiental"}
          className="grid size-9 place-items-center rounded-full text-lav-600 transition hover:bg-lav-100 active:scale-90"
        >
          {soundOn ? <Volume2 className="size-5" /> : <VolumeX className="size-5 text-lav-400" />}
        </button>
      </div>
    </header>
  );
}
