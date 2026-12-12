import type { StickerKind } from "../../types";

/** Pegatinas ilustradas para recompensas y el menú del café. */
export function Sticker({ kind, className }: { kind: StickerKind; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <g strokeLinejoin="round" strokeLinecap="round">
        {kind === "strawberry" && (
          <g>
            <path d="M32 58C16 48 10 36 12 26c2-8 10-10 20-6 10-4 18-2 20 6 2 10-4 22-20 32z" fill="#ff7fa6" stroke="#fff" strokeWidth="5" />
            <path d="M32 58C16 48 10 36 12 26c2-8 10-10 20-6 10-4 18-2 20 6 2 10-4 22-20 32z" fill="#ff7fa6" />
            <path d="M20 14l12 8 12-8-4 10H24z" fill="#8fd3a4" stroke="#6fbd88" strokeWidth="2" />
            {[[22, 32], [32, 28], [42, 32], [27, 42], [37, 42], [32, 50]].map(([x, y]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.600" ry="2.400" fill="#fff1b8" />
            ))}
          </g>
        )}
        {kind === "teacup" && (
          <g>
            <path d="M10 26h40v6c0 12-8 20-20 20S10 44 10 32z" fill="#fff" stroke="#fff" strokeWidth="6" />
            <path d="M48 30h4a6 6 0 010 14h-6" fill="none" stroke="#fff" strokeWidth="9" />
            <path d="M48 30h4a6 6 0 010 14h-6" fill="none" stroke="#c6adf6" strokeWidth="3.500" />
            <path d="M10 26h40v6c0 12-8 20-20 20S10 44 10 32z" fill="#fff" stroke="#c6adf6" strokeWidth="3" />
            <path d="M12 32h36c0 10-8 16-18 16S12 42 12 32z" fill="#ffd0e2" />
            <path d="M24 18c-3-4 3-6 0-10M34 18c-3-4 3-6 0-10" fill="none" stroke="#c6adf6" strokeWidth="2.500" />
            <ellipse cx="30" cy="57" rx="20" ry="3" fill="#c6adf6" opacity="0.5" />
          </g>
        )}
        {kind === "moon" && (
          <g>
            <path d="M42 8a24 24 0 1012 36A20 20 0 0142 8z" fill="#ffe48a" stroke="#fff" strokeWidth="6" />
            <path d="M42 8a24 24 0 1012 36A20 20 0 0142 8z" fill="#ffe48a" />
            <path d="M24 34q3 3 6 0M34 40q3 3 6 0" fill="none" stroke="#b58a3c" strokeWidth="2.200" />
            <circle cx="22" cy="40" r="3" fill="#ffb4d0" opacity="0.7" />
            <polygon points="50,12 52,17 57,17.500 53,21 54.500,26 50,23 45.500,26 47,21 43,17.500 48,17" fill="#c6adf6" />
          </g>
        )}
        {kind === "rainbow" && (
          <g fill="none" strokeWidth="6">
            <path d="M6 46a26 26 0 0152 0" stroke="#ff9cc4" />
            <path d="M12 46a20 20 0 0140 0" stroke="#ffe48a" />
            <path d="M18 46a14 14 0 0128 0" stroke="#9fd1fb" />
            <path d="M24 46a8 8 0 0116 0" stroke="#c6adf6" />
            <ellipse cx="10" cy="50" rx="10" ry="6" fill="#fff" stroke="none" />
            <ellipse cx="54" cy="50" rx="10" ry="6" fill="#fff" stroke="none" />
          </g>
        )}
        {kind === "cake" && (
          <g>
            <rect x="10" y="30" width="44" height="24" rx="8" fill="#fff1b8" stroke="#fff" strokeWidth="5" />
            <rect x="10" y="30" width="44" height="24" rx="8" fill="#fff1b8" />
            <path d="M10 38c6 6 8-2 12 2s8-4 12 0 8-6 12 0 6-2 8 2v-12H10z" fill="#ffb4d0" />
            <circle cx="32" cy="26" r="5" fill="#ff7fa6" />
            <rect x="31" y="14" width="2.500" height="8" rx="1" fill="#9fd1fb" />
            <path d="M32 6c3 3 1 6 0 6s-3-3 0-6z" fill="#ffd25e" />
          </g>
        )}
        {kind === "sun" && (
          <g>
            <g stroke="#ffd25e" strokeWidth="4">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <path key={a} d="M32 6v7" transform={`rotate(${a} 32 32)`} />
              ))}
            </g>
            <circle cx="32" cy="32" r="14" fill="#ffe48a" stroke="#fff" strokeWidth="3" />
            <circle cx="27" cy="31" r="1.800" fill="#5a4a6e" />
            <circle cx="37" cy="31" r="1.800" fill="#5a4a6e" />
            <path d="M29 36q3 3 6 0" fill="none" stroke="#5a4a6e" strokeWidth="2" />
            <circle cx="23" cy="36" r="2.500" fill="#ffb4d0" opacity="0.8" />
            <circle cx="41" cy="36" r="2.500" fill="#ffb4d0" opacity="0.8" />
          </g>
        )}
        {kind === "heart" && (
          <g>
            <path d="M32 56C14 44 8 34 8 24c0-8 6-14 13-14 5 0 9 3 11 7 2-4 6-7 11-7 7 0 13 6 13 14 0 10-6 20-24 32z" fill="#ff8fb8" stroke="#fff" strokeWidth="5" />
            <path d="M32 56C14 44 8 34 8 24c0-8 6-14 13-14 5 0 9 3 11 7 2-4 6-7 11-7 7 0 13 6 13 14 0 10-6 20-24 32z" fill="#ff8fb8" />
            <ellipse cx="19" cy="22" rx="5" ry="3" fill="#fff" opacity="0.6" transform="rotate(-35 19 22)" />
          </g>
        )}
        {kind === "ribbon" && (
          <g>
            <path d="M32 30L10 16v26zM32 30l22-14v26z" fill="#c6adf6" stroke="#fff" strokeWidth="5" />
            <path d="M32 30L10 16v26zM32 30l22-14v26z" fill="#c6adf6" />
            <path d="M26 40l-6 18 12-8 12 8-6-18z" fill="#ffb4d0" stroke="#fff" strokeWidth="3" />
            <circle cx="32" cy="30" r="7" fill="#ff8fb8" stroke="#fff" strokeWidth="2.500" />
          </g>
        )}
        {kind === "pudding" && (
          <g>
            <path d="M12 54h40l-4-26H16z" fill="#ffe48a" stroke="#fff" strokeWidth="5" />
            <path d="M12 54h40l-4-26H16z" fill="#ffe48a" />
            <path d="M14 38h36l-1-10H15z" fill="#d9965b" opacity="0.85" />
            <path d="M12 28c0-10 40-10 40 0 0 4-40 4-40 0z" fill="#b97a3f" />
            <circle cx="32" cy="14" r="6" fill="#ff5f8f" />
            <path d="M32 8c2-3 5-3 6-2" fill="none" stroke="#6fbd88" strokeWidth="2" />
            <circle cx="27" cy="44" r="1.600" fill="#5a4a6e" />
            <circle cx="37" cy="44" r="1.600" fill="#5a4a6e" />
          </g>
        )}
        {kind === "flower" && (
          <g>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx="32" cy="16" r="11" fill="#ffb4d0" stroke="#fff" strokeWidth="3" transform={`rotate(${a} 32 28)`} />
            ))}
            <circle cx="32" cy="28" r="9" fill="#ffe48a" stroke="#fff" strokeWidth="2" />
            <path d="M32 40v18" stroke="#8fd3a4" strokeWidth="4" />
          </g>
        )}
      </g>
    </svg>
  );
}
