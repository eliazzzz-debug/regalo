import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { useGame } from "../../state/GameContext";
import { pointFromEvent } from "../../lib/fx";
import { StarShape } from "../art/Shapes";
import { cn } from "../../utils/cn";

interface Props {
  id: string;
  /** Posición absoluta dentro del contenedor (admite %, px…). */
  left: string | number;
  top: string | number;
  className?: string;
  style?: CSSProperties;
  size?: "sm" | "md";
}

/** Estrella escondida: parpadea con discreción y se recoge con un toque. */
export function HiddenStar({ id, left, top, className, style, size = "md" }: Props) {
  const { hasStar, collectStar } = useGame();
  if (hasStar(id)) return null;
  return (
    <motion.button
      type="button"
      aria-label="Una estrella escondida"
      title="¿Qué es eso que brilla?"
      className={cn("group absolute z-30 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center", className)}
      style={{ left, top, ...style }}
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.3, rotate: 14 }}
      whileTap={{ scale: 0.7 }}
      transition={{ type: "spring", stiffness: 300, damping: 16 }}
      onClick={(e) => {
        e.stopPropagation();
        collectStar(id, pointFromEvent(e));
      }}
    >
      <StarShape
        className={cn(
          "anim-twinkle opacity-70 drop-shadow-[0_0_8px_rgb(255_228_138/0.95)] transition-opacity group-hover:opacity-100",
          size === "sm" ? "size-5" : "size-7",
        )}
        style={{ ["--d" as string]: `${2.4 + (id.length % 4) * 0.5}s` }}
      />
    </motion.button>
  );
}
