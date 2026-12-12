import { useMemo } from "react";
import { CloudShape, SparkleShape, StarShape } from "../art/Shapes";
import { seeded } from "../../utils/random";
import { cn } from "../../utils/cn";

/** Nubes que cruzan lentamente el cielo. */
export function DriftingClouds({
  count = 6,
  seed = 7,
  color = "#ffffff",
  className,
  opacity = 0.9,
}: {
  count?: number;
  seed?: number;
  color?: string;
  className?: string;
  opacity?: number;
}) {
  const items = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => ({
      i,
      top: 4 + r() * 52,
      w: 110 + r() * 170,
      dur: 70 + r() * 90,
      delay: -r() * 150,
      op: 0.55 + r() * 0.45,
    }));
  }, [count, seed]);
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {items.map((c) => (
        <div
          key={c.i}
          className="anim-drift absolute left-0"
          style={{ top: `${c.top}%`, ["--d" as string]: `${c.dur}s`, ["--delay" as string]: `${c.delay}s` }}
        >
          <CloudShape color={color} style={{ width: c.w, opacity: c.op * opacity }} />
        </div>
      ))}
    </div>
  );
}

/** Campo de estrellitas y destellos que parpadean. */
export function TwinkleField({
  count = 22,
  seed = 3,
  className,
  colors = ["#ffffff", "#ffe48a", "#fff1b8"],
  maxY = 100,
}: {
  count?: number;
  seed?: number;
  className?: string;
  colors?: string[];
  maxY?: number;
}) {
  const items = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => ({
      i,
      x: r() * 100,
      y: r() * maxY,
      s: 8 + r() * 16,
      d: 2 + r() * 3.5,
      delay: -r() * 4,
      star: r() > 0.62,
      c: colors[Math.floor(r() * colors.length)],
    }));
  }, [count, seed, colors, maxY]);
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {items.map((s) => {
        const Shape = s.star ? StarShape : SparkleShape;
        return (
          <Shape
            key={s.i}
            color={s.c}
            className="anim-twinkle absolute"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.s,
              height: s.s,
              ["--d" as string]: `${s.d}s`,
              ["--delay" as string]: `${s.delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Colinas en capas para la parte inferior del paisaje. */
export function Hills({ className, variant = "day" }: { className?: string; variant?: "day" | "dusk" }) {
  const c =
    variant === "day"
      ? { back: "#d8c8f7", mid: "#c6ecd3", front: "#aee0bf" }
      : { back: "#6b55b0", mid: "#7e68c0", front: "#9582d0" };
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 150C160 70 320 70 480 130s330 70 520 10 300-40 440 20v160H0z" fill={c.back} />
      <path d="M0 200C200 130 360 150 560 190s360 40 560-20 240-20 320 10v140H0z" fill={c.mid} />
      <path d="M0 250C240 200 440 230 700 250s500 10 740-30v100H0z" fill={c.front} />
    </svg>
  );
}
