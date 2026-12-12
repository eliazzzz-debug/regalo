import { useId, type CSSProperties } from "react";
import type { CharacterKind, Mood } from "../../types";

/**
 * Ilustraciones ORIGINALES de estilo kawaii, inspiradas en la estética de Chiikawa.
 * No son arte oficial. Cada personaje se dibuja en un lienzo de 200×200.
 */
const OUT = "#7d6a8a";
const SW = 2.6;
const INK = "#5a4a6e";
const WHITE = "#fffdf9";
const BODY =
  "M100 54C148 54 168 88 166 124C164 158 138 176 100 176C62 176 36 158 34 124C32 88 52 54 100 54Z";
const HEART_D =
  "M24 42C10 32 5 24 5 16.5 5 10.7 9.5 6.5 15 6.5c3.7 0 6.9 2 9 5.2 2.1-3.2 5.3-5.2 9-5.2 5.5 0 10 4.2 10 10 0 7.5-5 15.5-19 25.5z";

interface FaceProps {
  mood: Mood;
  lx: number;
  rx: number;
  y: number;
  mx?: number;
  my: number;
  r?: number;
  open?: boolean;
  cheekY?: number;
  cheekDx?: number;
  eyeColor?: string;
}

function Face({ mood, lx, rx, y, mx = 100, my, r = 5.5, open = false, cheekY, cheekDx = 38, eyeColor = INK }: FaceProps) {
  const stroke = { fill: "none", stroke: INK, strokeWidth: 3.2, strokeLinecap: "round" as const };
  const heart = (x: number) => (
    <path key={x} d={HEART_D} fill="#ff6fa3" transform={`translate(${x - 8.5} ${y - 8}) scale(0.36)`} />
  );

  let eyes;
  if (mood === "cheer") {
    eyes = (
      <g {...stroke}>
        <path d={`M${lx - 7} ${y + 3} q7 -10 14 0`} />
        <path d={`M${rx - 7} ${y + 3} q7 -10 14 0`} />
      </g>
    );
  } else if (mood === "sleepy") {
    eyes = (
      <g {...stroke}>
        <path d={`M${lx - 7} ${y} q7 7 14 0`} />
        <path d={`M${rx - 7} ${y} q7 7 14 0`} />
      </g>
    );
  } else if (mood === "love") {
    eyes = (
      <g>
        {heart(lx)}
        {heart(rx)}
      </g>
    );
  } else {
    const rr = mood === "surprised" ? r + 2 : r;
    eyes = (
      <g className="anim-blink">
        <circle cx={lx} cy={y} r={rr} fill={eyeColor} />
        <circle cx={rx} cy={y} r={rr} fill={eyeColor} />
        <circle cx={lx - 1.8} cy={y - 2} r={rr * 0.32} fill="#fff" />
        <circle cx={rx - 1.8} cy={y - 2} r={rr * 0.32} fill="#fff" />
        {mood === "sad" && (
          <g fill="#9fd1fb" opacity="0.95">
            <path d={`M${lx - 2} ${y + 7} q-5 9 0 12 q5 -3 0 -12z`} />
            <path d={`M${rx + 2} ${y + 7} q5 9 0 12 q-5 -3 0 -12z`} />
          </g>
        )}
      </g>
    );
  }

  const smile = open || mood === "cheer" || mood === "love";
  let mouth;
  if (mood === "surprised") {
    mouth = <ellipse cx={mx} cy={my + 2} rx="4" ry="5.200" fill="#8f4a68" />;
  } else if (mood === "sleepy") {
    mouth = <path d={`M${mx - 4} ${my} q4 4 8 0`} {...stroke} strokeWidth={2.4} />;
  } else if (mood === "sad") {
    mouth = <path d={`M${mx - 7} ${my + 3} q3.500 -6 7 0 q3.500 -6 7 0`} {...stroke} strokeWidth={2.4} />;
  } else if (smile) {
    mouth = (
      <g>
        <path d={`M${mx - 11} ${my - 2} q11 20 22 0z`} fill="#8f4a68" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <ellipse cx={mx} cy={my + 9} rx="5.500" ry="3.200" fill="#ff9ab8" />
      </g>
    );
  } else {
    mouth = <path d={`M${mx - 7} ${my} q3.500 6 7 0 q3.500 6 7 0`} {...stroke} strokeWidth={2.4} />;
  }

  const cy = cheekY ?? y + 13;
  return (
    <g>
      <ellipse cx={100 - cheekDx} cy={cy} rx="9.500" ry="6" fill="#ffadc8" opacity="0.7" />
      <ellipse cx={100 + cheekDx} cy={cy} rx="9.500" ry="6" fill="#ffadc8" opacity="0.7" />
      {eyes}
      {mouth}
    </g>
  );
}

function FlowerPin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx="0" cy="-6" r="4.600" fill="#ff9cc4" stroke="#fff" strokeWidth="1" transform={`rotate(${a})`} />
      ))}
      <circle r="3.600" fill="#ffe48a" />
    </g>
  );
}

function Hands({ fill, y = 128 }: { fill: string; y?: number }) {
  return (
    <g fill={fill} stroke={OUT} strokeWidth={SW}>
      <ellipse cx="35" cy={y} rx="10" ry="14" transform={`rotate(16 35 ${y})`} />
      <ellipse cx="165" cy={y} rx="10" ry="14" transform={`rotate(-16 165 ${y})`} />
    </g>
  );
}

function Feet({ fill }: { fill: string }) {
  return (
    <g fill={fill} stroke={OUT} strokeWidth={SW}>
      <ellipse cx="74" cy="177" rx="17" ry="9" />
      <ellipse cx="126" cy="177" rx="17" ry="9" />
    </g>
  );
}

interface InnerProps {
  mood: Mood;
  flower?: boolean;
}

function Chiikawa({ mood, flower }: InnerProps) {
  return (
    <g>
      <ellipse cx="162" cy="150" rx="11" ry="8" fill={WHITE} stroke={OUT} strokeWidth={SW} />
      <Feet fill={WHITE} />
      <g stroke={OUT} strokeWidth={SW}>
        <ellipse cx="64" cy="62" rx="15" ry="18" transform="rotate(-18 64 62)" fill={WHITE} />
        <ellipse cx="136" cy="62" rx="15" ry="18" transform="rotate(18 136 62)" fill={WHITE} />
      </g>
      <ellipse cx="65" cy="64" rx="6.500" ry="9" transform="rotate(-18 64 62)" fill="#ffd3e1" />
      <ellipse cx="135" cy="64" rx="6.500" ry="9" transform="rotate(18 136 62)" fill="#ffd3e1" />
      <path d={BODY} fill={WHITE} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Hands fill={WHITE} />
      <Face mood={mood} lx={76} rx={124} y={116} my={128} cheekDx={40} />
      {flower && <FlowerPin x={132} y={72} />}
    </g>
  );
}

function Hachiware({ mood, flower }: InnerProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const BLUE = "#8cc4f4";
  return (
    <g>
      <defs>
        <clipPath id={`hc${id}`}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <ellipse cx="163" cy="148" rx="12" ry="9" fill={BLUE} stroke={OUT} strokeWidth={SW} />
      <Feet fill={WHITE} />
      <g fill={BLUE} stroke={OUT} strokeWidth={SW} strokeLinejoin="round">
        <polygon points="44,82 48,32 94,58" />
        <polygon points="156,82 152,32 106,58" />
      </g>
      <path d={BODY} fill={WHITE} />
      <g clipPath={`url(#hc${id})`}>
        <path d="M0 0H200V98Q164 106 126 92L100 66L74 92Q36 106 0 98Z" fill={BLUE} />
      </g>
      <path d={BODY} fill="none" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Hands fill={WHITE} />
      <Face mood={mood} lx={76} rx={124} y={118} my={131} r={6} open cheekDx={42} />
      {flower && <FlowerPin x={140} y={62} />}
    </g>
  );
}

function Usagi({ mood, flower }: InnerProps) {
  const Y = "#ffefa0";
  const UB = "M100 70C150 70 170 100 168 130C166 160 140 177 100 177C60 177 34 160 32 130C30 100 50 70 100 70Z";
  return (
    <g>
      <ellipse cx="164" cy="152" rx="11" ry="9" fill={Y} stroke={OUT} strokeWidth={SW} />
      <Feet fill={Y} />
      <g stroke={OUT} strokeWidth={SW}>
        <ellipse cx="74" cy="42" rx="14" ry="38" transform="rotate(-8 74 42)" fill={Y} />
        <ellipse cx="126" cy="42" rx="14" ry="38" transform="rotate(8 126 42)" fill={Y} />
      </g>
      <ellipse cx="74" cy="46" rx="6.500" ry="26" transform="rotate(-8 74 42)" fill="#ffc9da" />
      <ellipse cx="126" cy="46" rx="6.500" ry="26" transform="rotate(8 126 42)" fill="#ffc9da" />
      <path d={UB} fill={Y} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Hands fill={Y} y={132} />
      <Face mood={mood} lx={74} rx={126} y={120} my={134} r={6.200} open cheekDx={42} />
      {flower && <FlowerPin x={118} y={70} />}
    </g>
  );
}

function Momonga({ mood }: InnerProps) {
  const B = "#d9b79d";
  return (
    <g>
      <Feet fill={B} />
      <g fill={B} stroke={OUT} strokeWidth={SW} strokeLinejoin="round">
        <path d="M54 80 L58 40 Q60 34 66 38 L88 62 Z" />
        <path d="M146 80 L142 40 Q140 34 134 38 L112 62 Z" />
      </g>
      <path d={BODY} fill={B} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx="100" cy="130" rx="54" ry="38" fill="#fbeee3" />
      <g fill={B} stroke={OUT} strokeWidth={SW}>
        <ellipse cx="30" cy="136" rx="14" ry="20" transform="rotate(20 30 136)" />
        <ellipse cx="170" cy="136" rx="14" ry="20" transform="rotate(-20 170 136)" />
      </g>
      <Face mood={mood} lx={72} rx={128} y={120} my={138} r={7.500} cheekDx={44} cheekY={134} />
    </g>
  );
}

function Kurimanju({ mood }: InnerProps) {
  const B = "#efd3ab";
  return (
    <g>
      <Feet fill={B} />
      <g fill="#c99a6c" stroke={OUT} strokeWidth={SW}>
        <ellipse cx="46" cy="86" rx="15" ry="28" transform="rotate(24 46 86)" />
        <ellipse cx="154" cy="86" rx="15" ry="28" transform="rotate(-24 154 86)" />
      </g>
      <path d={BODY} fill={B} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Hands fill={B} />
      <ellipse cx="100" cy="138" rx="30" ry="20" fill="#fdf0de" />
      <Face mood={mood} lx={72} rx={128} y={114} my={142} cheekDx={46} cheekY={132} />
      <ellipse cx="100" cy="128" rx="7" ry="5" fill={INK} />
    </g>
  );
}

export const CHARACTER_LABEL: Record<CharacterKind, string> = {
  chiikawa: "Chiikawa",
  hachiware: "Hachiware",
  usagi: "Usagi",
  momonga: "Momonga",
  kurimanju: "Kurimanju",
};

interface CharacterProps {
  kind: CharacterKind;
  mood?: Mood;
  flower?: boolean;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

export function Character({ kind, mood = "happy", flower = false, className, style, title }: CharacterProps) {
  const inner = { mood, flower };
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={{ overflow: "visible", ...style }}
      role="img"
      aria-label={title ?? `Ilustración de ${CHARACTER_LABEL[kind]}`}
    >
      <ellipse cx="100" cy="186" rx="64" ry="7" fill="#7d6a8a" opacity="0.12" />
      {kind === "chiikawa" && <Chiikawa {...inner} />}
      {kind === "hachiware" && <Hachiware {...inner} />}
      {kind === "usagi" && <Usagi {...inner} />}
      {kind === "momonga" && <Momonga {...inner} />}
      {kind === "kurimanju" && <Kurimanju {...inner} />}
    </svg>
  );
}
