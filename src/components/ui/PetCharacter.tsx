import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { Character } from "../art/Characters";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { pick } from "../../utils/random";
import type { CharacterKind, FxKind, Mood } from "../../types";
import { cn } from "../../utils/cn";

export function SpeechBubble({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.7 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={cn(
        "pointer-events-none absolute left-1/2 z-20 w-max max-w-[9.5rem] -translate-x-1/2 rounded-2xl border-2 border-white bg-white px-3 py-1.5 text-center font-display text-sm font-medium leading-tight text-lav-700 shadow-[0_8px_20px_-8px_rgb(91_63_158/0.5)]",
        className,
      )}
    >
      {children}
      <span className="absolute left-1/2 top-full -mt-1.5 size-3 -translate-x-1/2 rotate-45 rounded-[3px] border-b-2 border-r-2 border-white bg-white" />
    </motion.div>
  );
}

interface Props {
  kind: CharacterKind;
  lines: readonly string[];
  className?: string;
  flower?: boolean;
  delay?: number;
  burst?: FxKind;
  label?: string;
}

/** Personaje que flota con calma y reacciona al tocarlo. */
export function PetCharacter({ kind, lines, className, flower, delay = 0, burst = "heart", label }: Props) {
  const controls = useAnimationControls();
  const [mood, setMood] = useState<Mood>("happy");
  const [line, setLine] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const poke = (e: React.MouseEvent<HTMLButtonElement>) => {
    void controls.start({
      y: [0, -36, 0],
      scaleY: [1, 1.07, 0.9, 1],
      scaleX: [1, 0.96, 1.08, 1],
      transition: { duration: 0.55, ease: "easeOut" },
    });
    setMood(pick<Mood>(["cheer", "love", "surprised"]));
    setLine(pick(lines));
    sfx("pop");
    fx.burstFrom(e, burst, 7);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMood("happy");
      setLine(null);
    }, 1900);
  };

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence>{line && <SpeechBubble className="-top-1">{line}</SpeechBubble>}</AnimatePresence>
      <div className="anim-float h-full w-full" style={{ ["--amp" as string]: "7px", ["--d" as string]: `${4.4 + delay}s`, ["--delay" as string]: `${-delay}s` }}>
        <motion.button
          type="button"
          onClick={poke}
          animate={controls}
          whileHover={{ scale: 1.06, rotate: -2 }}
          whileTap={{ scale: 0.92 }}
          className="block h-full w-full origin-bottom"
          aria-label={label ?? `Tocar a ${kind}`}
        >
          <Character kind={kind} mood={mood} flower={flower} className="h-full w-full" />
        </motion.button>
      </div>
    </div>
  );
}
