import type { CSSProperties } from "react";

interface ShapeProps {
  className?: string;
  color?: string;
  style?: CSSProperties;
  /** Permite anidar la forma dentro de otro SVG. */
  x?: number;
  y?: number;
  width?: number | string;
  height?: number | string;
}

export function StarShape({ className, color = "#ffe48a", style, ...pos }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" {...pos}>
      <polygon
        points="24,6 29.4,17.6 42,19.2 32.8,27.9 35.2,40.4 24,34.2 12.8,40.4 15.2,27.9 6,19.2 18.6,17.6"
        fill={color}
        stroke={color}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <ellipse cx="19" cy="19" rx="3.2" ry="2" fill="#fff" opacity="0.7" transform="rotate(-30 19 19)" />
    </svg>
  );
}

export function HeartShape({ className, color = "#ff8fb8", style, ...pos }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" {...pos}>
      <path
        d="M24 42C10 32 5 24 5 16.5 5 10.700 9.500 6.500 15 6.500c3.700 0 6.900 2 9 5.200 2.100-3.200 5.300-5.200 9-5.200 5.500 0 10 4.200 10 10 0 7.500-5 15.500-19 25.500z"
        fill={color}
      />
      <ellipse cx="14" cy="15" rx="3.600" ry="2.200" fill="#fff" opacity="0.65" transform="rotate(-35 14 15)" />
    </svg>
  );
}

export function SparkleShape({ className, color = "#fff", style, ...pos }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" {...pos}>
      <path d="M24 2c1.500 11 4.500 17.500 16 22-11.500 4.500-14.500 11-16 22-1.500-11-4.500-17.500-16-22 11.500-4.500 14.500-11 16-22z" fill={color} />
    </svg>
  );
}

export function PetalShape({ className, color = "#ffc2dc", style, ...pos }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" {...pos}>
      <path d="M24 4c10 8 14 18 0 40C10 22 14 12 24 4z" fill={color} />
    </svg>
  );
}

export function NoteShape({ className, color = "#a98bea", style, ...pos }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden="true" {...pos}>
      <ellipse cx="16" cy="36" rx="8" ry="6" fill={color} transform="rotate(-18 16 36)" />
      <path d="M23 34V8l16 6v8L27 18" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloudShape({ className, color = "#ffffff", style, ...pos }: ShapeProps) {
  return (
    <svg viewBox="0 0 200 110" className={className} style={style} aria-hidden="true" {...pos}>
      <g fill={color}>
        <circle cx="58" cy="68" r="30" />
        <circle cx="98" cy="48" r="40" />
        <circle cx="145" cy="62" r="32" />
        <circle cx="175" cy="78" r="20" />
        <rect x="30" y="70" width="162" height="30" rx="15" />
      </g>
      <ellipse cx="105" cy="94" rx="70" ry="6" fill="#c6adf6" opacity="0.18" />
    </svg>
  );
}

/** Flor con tallo. kind: 1 margarita · 2 rosa · 3 lila · 4 tulipán */
export const FLOWER_NAMES = ["", "Margarita", "Flor rosa", "Lavanda", "Tulipán"];

export function FlowerShape({ kind, className, style, ...pos }: { kind: number } & Omit<ShapeProps, "color">) {
  const petals = (color: string, center: string, n: number, rx: number, ry: number) => (
    <g transform="translate(24 20)">
      {Array.from({ length: n }, (_, i) => (
        <ellipse key={i} cx="0" cy="-9" rx={rx} ry={ry} fill={color} transform={`rotate(${(360 / n) * i})`} />
      ))}
      <circle r="5.500" fill={center} />
      <circle cx="-1.500" cy="-1.500" r="1.600" fill="#fff" opacity="0.6" />
    </g>
  );
  return (
    <svg viewBox="0 0 48 64" className={className} style={style} aria-hidden="true" {...pos}>
      <path d="M24 60V28" stroke="#8fd3a4" strokeWidth="3.500" strokeLinecap="round" />
      <ellipse cx="16" cy="46" rx="8" ry="4" fill="#9fdcb1" transform="rotate(-30 16 46)" />
      <ellipse cx="32" cy="50" rx="8" ry="4" fill="#8fd3a4" transform="rotate(30 32 50)" />
      {kind === 1 && petals("#ffffff", "#ffd25e", 8, 4.200, 8)}
      {kind === 2 && petals("#ff9cc4", "#fff1b8", 6, 5.500, 8)}
      {kind === 3 && petals("#c6adf6", "#fff", 5, 5.500, 8.500)}
      {kind === 4 && (
        <g>
          <path d="M12 12c0 12 5 18 12 18s12-6 12-18l-6 5-6-8-6 8z" fill="#ff8fb8" />
          <path d="M24 9l6 8c2-2 4-4 6-5 0 12-5 18-12 18z" fill="#ff6fa3" opacity="0.55" />
        </g>
      )}
    </svg>
  );
}

export function Butterfly({ className, color = "#ff9cc4" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 44 36" className={className} aria-hidden="true">
      <g className="anim-flap" style={{ transformOrigin: "22px 18px" }}>
        <ellipse cx="12" cy="12" rx="11" ry="9" fill={color} transform="rotate(-20 12 12)" />
        <ellipse cx="32" cy="12" rx="11" ry="9" fill={color} transform="rotate(20 32 12)" />
        <ellipse cx="14" cy="26" rx="8" ry="6" fill="#c6adf6" transform="rotate(20 14 26)" />
        <ellipse cx="30" cy="26" rx="8" ry="6" fill="#c6adf6" transform="rotate(-20 30 26)" />
        <circle cx="10" cy="11" r="2.500" fill="#fff" opacity="0.8" />
        <circle cx="34" cy="11" r="2.500" fill="#fff" opacity="0.8" />
      </g>
      <rect x="20.500" y="8" width="3" height="22" rx="1.500" fill="#7a6585" />
    </svg>
  );
}
