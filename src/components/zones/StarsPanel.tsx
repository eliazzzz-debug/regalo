import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookHeart, KeyRound, Orbit, RotateCcw } from "lucide-react";
import { STARS, TOTAL_KEYS, type StarDef } from "../../data/stars";
import { zoneById } from "../../data/zones";
import { useGame } from "../../state/GameContext";
import { StarShape } from "../art/Shapes";
import { HiddenStar } from "../ui/HiddenStar";
import { Journal } from "../journal/Journal";
import { sfx } from "../../lib/audio";
import { cn } from "../../utils/cn";

/** Posición de cada estrella dentro de la constelación (% sobre el lienzo). */
const NODES: Record<string, { x: number; y: number }> = {
  "w-sun": { x: 10, y: 24 },
  "w-hill": { x: 26, y: 48 },
  "w-meadow": { x: 14, y: 76 },
  "h-window": { x: 38, y: 86 },
  "h-shelf": { x: 47, y: 56 },
  "g-bud": { x: 38, y: 22 },
  "g-secret": { x: 58, y: 14 },
  "c-puff": { x: 74, y: 30 },
  "c-rainbow": { x: 68, y: 62 },
  "k-cup": { x: 84, y: 82 },
  "k-menu": { x: 91, y: 52 },
  "s-comet": { x: 55, y: 38 },
};
const EDGES: [string, string][] = [
  ["w-sun", "w-hill"],
  ["w-hill", "w-meadow"],
  ["w-meadow", "h-window"],
  ["h-window", "h-shelf"],
  ["h-shelf", "w-hill"],
  ["w-hill", "g-bud"],
  ["g-bud", "g-secret"],
  ["g-secret", "s-comet"],
  ["s-comet", "h-shelf"],
  ["g-secret", "c-puff"],
  ["c-puff", "k-menu"],
  ["k-menu", "c-rainbow"],
  ["c-rainbow", "s-comet"],
  ["c-rainbow", "k-cup"],
  ["k-cup", "k-menu"],
];

function Constellation() {
  const { hasStar, starsFound, totalStars, keysFound } = useGame();
  const [selected, setSelected] = useState<StarDef>(STARS[0]);
  const found = hasStar(selected.id);
  const zoneName = selected.zone === "world" ? "el mapa del mundo" : zoneById(selected.zone).name;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border-2 border-white/30 bg-[#241a52]/60 shadow-[inset_0_0_60px_rgb(0_0_0/0.25)] backdrop-blur-sm">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          {EDGES.map(([a, b]) => {
            const lit = hasStar(a) && hasStar(b);
            return (
              <line
                key={a + b}
                x1={NODES[a].x}
                y1={NODES[a].y}
                x2={NODES[b].x}
                y2={NODES[b].y}
                stroke={lit ? "#ffe48a" : "#ffffff"}
                strokeOpacity={lit ? 0.85 : 0.14}
                strokeWidth={lit ? 0.5 : 0.3}
                strokeDasharray={lit ? undefined : "1.2 1.6"}
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: lit ? 2.5 : 1.2 }}
              />
            );
          })}
        </svg>
        {STARS.map((s) => {
          const n = NODES[s.id];
          const has = hasStar(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSelected(s);
                sfx(has ? "match" : "flip");
              }}
              aria-label={has ? s.title : "Estrella por encontrar"}
              className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {has ? (
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: selected.id === s.id ? 1.3 : 1, rotate: 0 }}
                  whileHover={{ scale: 1.35 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14 }}
                >
                  <StarShape className={cn("anim-twinkle drop-shadow-[0_0_10px_rgb(255_228_138/0.9)]", s.key ? "size-9" : "size-7")} style={{ ["--d" as string]: "4s", animationDirection: "alternate" }} />
                </motion.span>
              ) : (
                <span className={cn("block rounded-full bg-white/30 transition group-hover:bg-white/60", selected.id === s.id ? "size-3 ring-2 ring-white/70" : "size-2")} />
              )}
              {s.key && has && <span className="absolute -inset-0.5 rounded-full border border-dashed border-butter-300/70" />}
            </button>
          );
        })}
        <HiddenStar id="s-comet" left="93%" top="8%" />
        <p className="pointer-events-none absolute bottom-2 left-3 font-hand text-lg text-white/60">Constelación de Lorena</p>
      </div>

      <div className="space-y-4">
        <div className="glass-dark rounded-3xl p-5 text-white">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-medium text-lav-200">Estrellas encontradas</p>
            <p className="font-display text-xl font-bold text-butter-300">
              {starsFound}/{totalStars}
            </p>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-butter-300 to-blush-300" initial={false} animate={{ width: `${(starsFound / totalStars) * 100}%` }} />
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-lav-100">
            <KeyRound className="size-4 text-butter-300" />
            Estrellas llave: {keysFound}/{TOTAL_KEYS} · reúnelas para abrir la habitación secreta
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id + String(found)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-3xl border-2 border-white/80 bg-white/90 p-5 shadow-soft"
          >
            {found ? (
              <>
                <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-lav-400">
                  {selected.key && <KeyRound className="size-3.5" />} {selected.key ? "Estrella llave" : "Estrella"}
                </p>
                <h4 className="font-display text-xl font-bold text-lav-700">{selected.title}</h4>
                <p className="mt-1 font-hand text-2xl leading-tight text-ink">{selected.message}</p>
              </>
            ) : (
              <>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lav-400">Aún sin descubrir</p>
                <h4 className="font-display text-xl font-bold text-lav-700">Una estrella te espera</h4>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-ink/80">
                  {selected.hint ?? `Está escondida en ${zoneName}. Busca algo que brille un poquito.`}
                </p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ResetButton() {
  const { dispatch } = useGame();
  const [sure, setSure] = useState(false);
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-center text-sm font-semibold text-lav-100">
      {sure ? (
        <>
          <span>¿Borrar estrellas, corazones y tesoros? Tu diario se conserva.</span>
          <button
            type="button"
            className="btn-soft !py-1.5 text-sm"
            onClick={() => {
              dispatch({ type: "reset" });
              setSure(false);
            }}
          >
            Sí, empezar de nuevo
          </button>
          <button type="button" className="btn-soft !py-1.5 text-sm" onClick={() => setSure(false)}>
            Mejor no
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setSure(true)} className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-lav-200 transition hover:bg-white/10">
          <RotateCcw className="size-4" /> Reiniciar progreso
        </button>
      )}
    </div>
  );
}

export function StarsPanel() {
  const [tab, setTab] = useState<"sky" | "journal">("sky");
  const tabs = [
    { id: "sky" as const, label: "Constelación", Icon: Orbit },
    { id: "journal" as const, label: "Diario", Icon: BookHeart },
  ];
  return (
    <div>
      <div role="tablist" aria-label="Secciones" className="mb-5 inline-flex rounded-full bg-white/15 p-1 backdrop-blur">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id);
              sfx("flip");
            }}
            className={cn(
              "relative flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors sm:px-5",
              tab === id ? "text-lav-700" : "text-lav-100 hover:text-white",
            )}
          >
            {tab === id && <motion.span layoutId="stars-tab" className="absolute inset-0 rounded-full bg-white shadow" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <Icon className="relative size-4" />
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
          {tab === "sky" ? <Constellation /> : <Journal />}
        </motion.div>
      </AnimatePresence>
      <ResetButton />
    </div>
  );
}
