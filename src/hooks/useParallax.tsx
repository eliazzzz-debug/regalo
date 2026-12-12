import { useCallback, type PointerEvent, type ReactNode, type CSSProperties } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";

/** Seguimiento del puntero normalizado en [-1, 1] con suavizado. */
export function usePointerParallax() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 55, damping: 16 });
  const y = useSpring(my, { stiffness: 55, damping: 16 });

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    },
    [mx, my],
  );
  const onPointerLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return { x, y, onPointerMove, onPointerLeave };
}

interface LayerProps {
  px: MotionValue<number>;
  py: MotionValue<number>;
  depth: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Capa que se desplaza según el puntero para crear profundidad. */
export function ParallaxLayer({ px, py, depth, className, style, children }: LayerProps) {
  const reduced = useReducedMotion();
  const d = reduced ? 0 : depth;
  const x = useTransform(px, (v) => v * -d);
  const y = useTransform(py, (v) => v * -d * 0.6);
  return (
    <motion.div className={className} style={{ ...style, x, y }}>
      {children}
    </motion.div>
  );
}
