import type { ReactNode } from "react";
import type { ZoneId } from "../../types";
import { CloudShape, FlowerShape, SparkleShape, StarShape } from "./Shapes";

const OUT = "#7d6a8a";

function Island({ children, grass = "#c3ecd0", shade = "#a6dcb8", earth = "#e3cdb0" }: { children: ReactNode; grass?: string; shade?: string; earth?: string }) {
  return (
    <g>
      <ellipse cx="100" cy="190" rx="52" ry="6" fill="#7d6a8a" opacity="0.14" />
      <path d="M16 148Q100 178 184 148Q172 188 100 196Q28 188 16 148Z" fill={earth} />
      <path d="M40 166q10 6 20 4M118 178q12 2 24-4" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="100" cy="148" rx="86" ry="24" fill={shade} />
      <ellipse cx="100" cy="144" rx="86" ry="22" fill={grass} />
      {children}
    </g>
  );
}

function House() {
  return (
    <Island>
      <g strokeLinejoin="round" strokeLinecap="round">
        <rect x="58" y="94" width="84" height="54" rx="8" fill="#fff4e6" stroke={OUT} strokeWidth="2.500" />
        <rect x="124" y="58" width="14" height="30" rx="3" fill="#c6adf6" stroke={OUT} strokeWidth="2.500" />
        <g className="anim-puff" style={{ transformOrigin: "131px 56px" }}>
          <circle cx="131" cy="52" r="6" fill="#fff" opacity="0.9" />
        </g>
        <g className="anim-puff" style={{ ["--delay" as string]: "1.5s", transformOrigin: "131px 56px" }}>
          <circle cx="133" cy="50" r="5" fill="#fff" opacity="0.9" />
        </g>
        <path d="M44 100L100 50l56 50z" fill="#ffa8c8" stroke={OUT} strokeWidth="2.500" />
        <path d="M100 92c-9-6-12-10-12-14a6 6 0 0112-1 6 6 0 0112 1c0 4-3 8-12 14z" transform="translate(0 -4)" fill="#fff" opacity="0.95" />
        <rect x="90" y="114" width="22" height="34" rx="11" fill="#c6adf6" stroke={OUT} strokeWidth="2.500" />
        <circle cx="106" cy="132" r="2.200" fill="#ffe48a" />
        <g fill="#ffe9a0" stroke={OUT} strokeWidth="2.200">
          <rect x="65" y="110" width="17" height="17" rx="4" />
          <rect x="120" y="110" width="17" height="17" rx="4" />
        </g>
        <path d="M73.500 110v17M65 118.500h17M128.500 110v17M120 118.500h17" stroke={OUT} strokeWidth="1.600" />
      </g>
      <FlowerShape kind={2} x={36} y={116} width={22} height={30} />
      <FlowerShape kind={3} x={150} y={118} width={20} height={28} />
    </Island>
  );
}

function Garden() {
  return (
    <Island grass="#c9efcf" shade="#a8deb8">
      <g stroke={OUT} strokeWidth="2" strokeLinejoin="round">
        {[34, 54, 74, 94, 114, 134, 154].map((x) => (
          <path key={x} d={`M${x} 140v-22q5-6 10 0v22z`} fill="#fff" transform="translate(0 -2)" />
        ))}
      </g>
      <path d="M32 126h134" stroke={OUT} strokeWidth="2" opacity="0.6" />
      <FlowerShape kind={1} x={26} y={98} width={30} height={42} />
      <FlowerShape kind={4} x={62} y={86} width={34} height={48} />
      <FlowerShape kind={3} x={98} y={96} width={30} height={42} />
      <FlowerShape kind={2} x={128} y={84} width={34} height={48} />
      <FlowerShape kind={1} x={152} y={104} width={26} height={36} />
    </Island>
  );
}

function Clouds() {
  return (
    <g>
      <g fill="none" strokeWidth="9" strokeLinecap="round" opacity="0.9">
        <path d="M24 130a76 76 0 01152 0" stroke="#ffb4d0" />
        <path d="M34 130a66 66 0 01132 0" stroke="#ffe48a" />
        <path d="M44 130a56 56 0 01112 0" stroke="#9fd1fb" />
        <path d="M54 130a46 46 0 0192 0" stroke="#c6adf6" />
      </g>
      <CloudShape x={4} y={96} width={92} height={50} />
      <CloudShape x={104} y={104} width={92} height={50} />
      <CloudShape x={46} y={120} width={110} height={60} />
      <StarShape x={86} y={26} width={26} height={26} />
      <SparkleShape x={150} y={34} width={16} height={16} color="#ffe48a" />
    </g>
  );
}

function Stars() {
  return (
    <g>
      <defs>
        <linearGradient id="nightBubble" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b3a8f" />
          <stop offset="0.6" stopColor="#8f6edb" />
          <stop offset="1" stopColor="#ffb4d0" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="190" rx="46" ry="6" fill="#7d6a8a" opacity="0.14" />
      <circle cx="100" cy="100" r="82" fill="url(#nightBubble)" stroke="#fff" strokeWidth="4" />
      <path d="M118 40a44 44 0 1030 66 36 36 0 01-30-66z" fill="#ffe48a" transform="translate(-36 6) scale(0.9)" />
      <StarShape x={110} y={44} width={22} height={22} />
      <StarShape x={142} y={86} width={16} height={16} color="#fff1b8" />
      <StarShape x={52} y={92} width={14} height={14} color="#fff1b8" />
      <SparkleShape x={126} y={118} width={14} height={14} />
      <SparkleShape x={76} y={64} width={10} height={10} />
      <CloudShape x={44} y={130} width={112} height={50} color="#fff1fb" />
      <path d="M34 62a78 78 0 0164-34" stroke="#fff" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Cafe() {
  const stripes = [0, 1, 2, 3, 4, 5];
  return (
    <Island grass="#c3ecd0">
      <g strokeLinejoin="round" strokeLinecap="round">
        <rect x="50" y="92" width="100" height="56" rx="8" fill="#fff8ef" stroke={OUT} strokeWidth="2.500" />
        <g stroke={OUT} strokeWidth="2.200">
          {stripes.map((i) => (
            <path key={i} d={`M${46 + i * 18} 72h18l${i % 2 ? 0 : 0} 20h-18z`} fill={i % 2 ? "#fff" : "#ffa8c8"} />
          ))}
        </g>
        <g stroke={OUT} strokeWidth="2.200">
          {stripes.map((i) => (
            <path key={i} d={`M${46 + i * 18} 92a9 9 0 0018 0z`} fill={i % 2 ? "#fff" : "#ffa8c8"} />
          ))}
        </g>
        <rect x="88" y="114" width="24" height="34" rx="12" fill="#c6adf6" stroke={OUT} strokeWidth="2.500" />
        <rect x="58" y="112" width="22" height="20" rx="5" fill="#d9f0ff" stroke={OUT} strokeWidth="2.200" />
        <rect x="120" y="112" width="22" height="20" rx="5" fill="#d9f0ff" stroke={OUT} strokeWidth="2.200" />
        <path d="M65 124h8v-4h-8zM127 124h8v-4h-8z" fill="#fff" />
        <path d="M80 56h40l4 12H76z" fill="#fff1b8" stroke={OUT} strokeWidth="2.200" />
        <path d="M100 68c-6-4-8-6-8-9a3.500 3.500 0 016-1 3.500 3.500 0 016 1c0 3-2 5-4 9z" transform="translate(2 -4) scale(0.9)" fill="#ff8fb8" />
        <circle cx="160" cy="134" r="10" fill="#fff" stroke={OUT} strokeWidth="2.200" />
        <path d="M156 132h8v3a4 4 0 01-8 0z" fill="#ffd0e2" stroke={OUT} strokeWidth="1.500" />
        <path d="M160 142v6" stroke={OUT} strokeWidth="2.500" />
      </g>
    </Island>
  );
}

function Secret({ locked }: { locked: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="190" rx="56" ry="6" fill="#7d6a8a" opacity="0.14" />
      {!locked && (
        <circle cx="100" cy="118" r="80" fill="#ffe48a" opacity="0.35" className="anim-glow" style={{ transformOrigin: "100px 118px" }} />
      )}
      <path d="M14 186C14 120 54 72 100 72s86 48 86 114z" fill="#c9eed4" stroke={OUT} strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M40 158q8-10 18-6M144 150q10-8 20 0" stroke="#a6dcb8" strokeWidth="5" strokeLinecap="round" fill="none" />
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M70 186v-50a30 30 0 0160 0v50z" fill={locked ? "#b9a6d9" : "#c6adf6"} stroke={OUT} strokeWidth="2.500" />
        <path d="M80 186v-48a20 20 0 0140 0v48" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" />
        {locked ? (
          <g>
            <rect x="89" y="142" width="22" height="18" rx="5" fill="#8b7b9f" stroke={OUT} strokeWidth="2" />
            <path d="M93 142v-6a7 7 0 0114 0v6" fill="none" stroke={OUT} strokeWidth="3" />
            <circle cx="100" cy="151" r="2.500" fill="#fff" />
          </g>
        ) : (
          <g>
            <StarShape x={86} y={128} width={28} height={28} />
          </g>
        )}
        <g transform="translate(100 74)">
          <path d="M0 0L-26 -12Q-34 -4 -26 8z" fill="#ff8fb8" stroke={OUT} strokeWidth="2.200" />
          <path d="M0 0L26 -12Q34 -4 26 8z" fill="#ff8fb8" stroke={OUT} strokeWidth="2.200" />
          <circle r="7" fill="#ffb4d0" stroke={OUT} strokeWidth="2.200" />
          <path d="M-4 6l-8 22M4 6l8 22" stroke="#ff8fb8" strokeWidth="6" />
        </g>
      </g>
      {!locked && (
        <>
          <SparkleShape x={26} y={72} width={16} height={16} color="#ffe48a" className="anim-sparkle" />
          <SparkleShape x={158} y={64} width={20} height={20} color="#fff" className="anim-sparkle" style={{ ["--delay" as string]: "0.6s" }} />
        </>
      )}
    </g>
  );
}

export function ZoneArt({ id, locked = false, className }: { id: ZoneId; locked?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ overflow: "visible" }} aria-hidden="true">
      {id === "house" && <House />}
      {id === "garden" && <Garden />}
      {id === "clouds" && <Clouds />}
      {id === "stars" && <Stars />}
      {id === "cafe" && <Cafe />}
      {id === "secret" && <Secret locked={locked} />}
    </svg>
  );
}
