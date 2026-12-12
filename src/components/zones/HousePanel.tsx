import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { Lightbulb, Quote } from "lucide-react";
import { CHARACTERS, type CharacterInfo } from "../../data/characters";
import { FOOTER_NOTE } from "../../data/content";
import { Character } from "../art/Characters";
import { DriftingClouds } from "../ui/Backdrop";
import { SpeechBubble } from "../ui/PetCharacter";
import { HiddenStar } from "../ui/HiddenStar";
import { StarShape } from "../art/Shapes";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { pick } from "../../utils/random";
import type { Mood } from "../../types";
import { cn } from "../../utils/cn";

interface Reaction {
  id: string;
  mood: Mood;
  line: string;
}

const BOOKS = [
  ["#ffb4d0", 62],
  ["#c6adf6", 74],
  ["#9fd1fb", 56],
  ["#ffe48a", 68],
  ["#ff8fb8", 78],
  ["#b8e6c8", 60],
  ["#c6adf6", 70],
] as const;

function Room({
  selected,
  reaction,
  onPoke,
  refs,
  shake,
}: {
  selected: string;
  reaction: Reaction | null;
  onPoke: (c: CharacterInfo) => void;
  refs: React.RefObject<Record<string, HTMLElement | null>>;
  shake: ReturnType<typeof useAnimationControls>;
}) {
  const [lamp, setLamp] = useState(false);
  const spots = ["left-[5%]", "left-[31%]", "left-[57%]"];

  return (
    <motion.div
      animate={shake}
      className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-lav-100 shadow-soft sm:aspect-[16/11]"
    >
      {/* pared */}
      <div
        className="absolute inset-x-0 top-0 bottom-[30%] bg-gradient-to-b from-lav-100 to-blush-100"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, rgb(198 173 246 / 0.16) 0 26px, transparent 26px 52px)" }}
      />
      <div className="dots-bg absolute inset-x-0 top-0 bottom-[30%] opacity-70" />
      {/* suelo */}
      <div
        className="absolute inset-x-0 bottom-0 h-[30%] border-t-[6px] border-white bg-gradient-to-b from-[#f6dcc3] to-[#ebc7a6]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, rgb(125 90 60 / 0.07) 0 2px, transparent 2px 64px)" }}
      />

      {/* ventana */}
      <div className="absolute left-[6%] top-[9%] aspect-[4/5] w-[24%] overflow-hidden rounded-t-full border-[5px] border-white bg-gradient-to-b from-cielo-300 to-blush-100 shadow-md sm:border-[7px]">
        <DriftingClouds count={3} seed={31} />
        <span className="absolute inset-y-0 left-1/2 w-[4px] -translate-x-1/2 bg-white" />
        <span className="absolute inset-x-0 top-[46%] h-[4px] bg-white" />
        <StarShape className="anim-twinkle absolute right-[14%] top-[14%] size-3" />
      </div>
      <div className="absolute left-[4.5%] top-[53%] h-[2.2%] w-[27%] rounded-full bg-white shadow" />
      <HiddenStar id="h-window" left="12%" top="50%" size="sm" />

      {/* cuadros */}
      <div className="absolute left-[40%] top-[12%] grid size-[10%] place-items-center rounded-xl border-4 border-white bg-blush-200 shadow">
        <StarShape className="size-3/5" color="#fff1b8" />
      </div>
      <div className="absolute left-[53%] top-[18%] grid h-[11%] w-[8%] place-items-center rounded-xl border-4 border-white bg-cielo-200 shadow">
        <span className="size-3 rounded-full bg-white/80 sm:size-4" />
      </div>

      {/* estantería */}
      <div className="absolute right-[5%] top-[12%] w-[30%]">
        <div className="flex items-end justify-center gap-[3%] px-1">
          {BOOKS.map(([c, h], i) => (
            <span key={i} className="w-[10%] rounded-t-[4px] shadow-sm" style={{ background: c, height: `${h * 0.55}px`, transform: i === 3 ? "rotate(6deg)" : undefined }} />
          ))}
        </div>
        <div className="h-[7px] rounded-full bg-[#e6c3a0] shadow" />
        <div className="mt-[10%] flex items-end justify-around px-3">
          <span className="relative block h-5 w-4 rounded-b-lg bg-blush-300 sm:h-7 sm:w-6">
            <span className="absolute -top-3 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#9fdcb1] sm:-top-4 sm:size-6" />
          </span>
          <span className="block size-5 rounded-lg bg-butter-300 sm:size-7" />
        </div>
        <div className="h-[7px] rounded-full bg-[#e6c3a0] shadow" />
      </div>
      <HiddenStar id="h-shelf" left="79%" top="22%" size="sm" />

      {/* lámpara */}
      <button
        type="button"
        onClick={() => {
          setLamp((v) => !v);
          sfx("pop");
        }}
        aria-pressed={lamp}
        aria-label="Encender o apagar la lámpara"
        className="group absolute bottom-[26%] right-[3%] z-10 flex w-[11%] flex-col items-center"
      >
        <span
          className={cn(
            "block h-[2.2rem] w-full transition-colors [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)] sm:h-[3.2rem]",
            lamp ? "bg-butter-300" : "bg-blush-300",
          )}
        />
        <span className="h-10 w-1.5 bg-lav-300 sm:h-16" />
        <span className="-mt-px h-2 w-3/5 rounded-full bg-lav-400" />
        <span className="absolute -top-4 grid size-6 place-items-center rounded-full bg-white/80 opacity-0 shadow transition group-hover:opacity-100">
          <Lightbulb className="size-3.5 text-butter-400" />
        </span>
      </button>
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_92%_62%,rgb(255_228_138/0.55),transparent_55%)] mix-blend-soft-light"
        animate={{ opacity: lamp ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <motion.div className="pointer-events-none absolute inset-0 bg-butter-200/30" animate={{ opacity: lamp ? 1 : 0 }} transition={{ duration: 0.5 }} />

      {/* alfombra */}
      <div className="absolute bottom-[3%] left-1/2 h-[19%] w-[78%] -translate-x-[58%] rounded-[50%] border-[6px] border-white/70 bg-blush-200 shadow-inner" />
      <div className="absolute bottom-[6%] left-1/2 h-[12%] w-[62%] -translate-x-[58%] rounded-[50%] border-2 border-dashed border-white/80" />

      {/* personajes */}
      {CHARACTERS.map((c, i) => {
        const active = selected === c.id;
        const r = reaction?.id === c.id ? reaction : null;
        return (
          <div key={c.id} className={cn("absolute bottom-[7%] w-[27%]", spots[i])}>
            <AnimatePresence>{r && <SpeechBubble className="-top-3">{r.line}</SpeechBubble>}</AnimatePresence>
            <motion.button
              type="button"
              ref={(el) => {
                if (refs.current) refs.current[c.id] = el;
              }}
              onClick={() => onPoke(c)}
              whileHover={{ y: -8, scale: 1.04 }}
              whileTap={{ scale: 0.92, y: 2 }}
              animate={active ? { y: [0, -12, 0] } : { y: 0 }}
              transition={active ? { duration: 0.5 } : { type: "spring" }}
              className="relative block w-full"
              aria-label={`Elegir a ${c.name}`}
              aria-pressed={active}
            >
              <span
                className={cn(
                  "absolute inset-x-[8%] -bottom-[2%] h-[14%] rounded-[50%] bg-white/70 blur-[2px] transition-opacity",
                  active ? "opacity-100" : "opacity-0",
                )}
              />
              <Character kind={c.id} mood={r?.mood ?? (active ? "cheer" : "happy")} flower={c.id === "chiikawa"} className="relative w-full" />
            </motion.button>
          </div>
        );
      })}
    </motion.div>
  );
}

function CharacterCard({ c, onSpecial }: { c: CharacterInfo; onSpecial: (c: CharacterInfo) => void }) {
  return (
    <motion.article
      key={c.id}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.3 }}
      className={cn("relative overflow-hidden rounded-[2rem] border-2 border-white bg-gradient-to-br p-5 shadow-soft sm:p-6", c.tint)}
    >
      <StarShape className="anim-twinkle absolute right-5 top-5 size-5 opacity-80" />
      <p className="font-display text-xs font-medium uppercase tracking-[0.16em] text-lav-500">{c.role}</p>
      <h3 className="mt-1 flex items-baseline gap-3 font-display text-3xl font-bold text-lav-700 sm:text-4xl">
        {c.name}
        <span lang="ja" className="text-base font-medium text-lav-400 [font-family:'Hiragino_Maru_Gothic_ProN','Yu_Gothic','Noto_Sans_JP',sans-serif]">{c.jp}</span>
      </h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {c.traits.map((t) => (
          <li key={t} className="rounded-full bg-white/80 px-3 py-1 font-display text-xs font-medium text-lav-600 shadow-sm sm:text-sm">
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.95rem] font-semibold leading-relaxed text-ink/90">{c.description}</p>
      <p className="mt-3 flex items-start gap-2 font-hand text-2xl leading-tight text-blush-500">
        <Quote className="mt-1 size-4 shrink-0 fill-current" />
        {c.quote}
      </p>
      <dl className="mt-4 space-y-2">
        {c.stats.map((s, i) => (
          <div key={s.label} className="flex items-center gap-3">
            <dt className="w-20 font-display text-sm font-medium text-lav-600">{s.label}</dt>
            <dd className="h-3 flex-1 overflow-hidden rounded-full bg-white/70">
              <motion.span
                className="block h-full rounded-full bg-gradient-to-r from-blush-300 to-lav-400"
                initial={{ width: 0 }}
                animate={{ width: `${s.value}%` }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: "easeOut" }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" className="btn-kawaii mt-5 w-full sm:w-auto" onClick={() => onSpecial(c)}>
        {c.interaction.label}
      </button>
    </motion.article>
  );
}

export function HousePanel() {
  const [selected, setSelected] = useState<CharacterInfo["id"]>("chiikawa");
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const timer = useRef<number | undefined>(undefined);
  const shake = useAnimationControls();
  const current = CHARACTERS.find((c) => c.id === selected)!;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const center = (id: string) => {
    const r = refs.current[id]?.getBoundingClientRect();
    return r ? { x: r.left + r.width / 2, y: r.top + r.height * 0.4 } : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  };

  const show = useCallback((r: Reaction) => {
    setReaction(r);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setReaction(null), 2200);
  }, []);

  const poke = (c: CharacterInfo) => {
    setSelected(c.id);
    const p = center(c.id);
    fx.burst(p.x, p.y, "sparkle", 6);
    sfx("pop");
    show({ id: c.id, mood: pick<Mood>(["cheer", "love", "surprised"]), line: pick(c.poke) });
  };

  const special = (c: CharacterInfo) => {
    const p = center(c.id);
    const line = pick(c.interaction.lines);
    switch (c.interaction.kind) {
      case "hug":
        fx.burst(p.x, p.y, "heart", 16);
        sfx("heart");
        show({ id: c.id, mood: "sad", line: "Snif…" });
        window.setTimeout(() => show({ id: c.id, mood: "love", line }), 800);
        break;
      case "sing":
        fx.burst(p.x, p.y, "note", 14);
        sfx("match");
        show({ id: c.id, mood: "cheer", line });
        break;
      case "yaha":
        fx.burst(p.x, p.y, "confetti", 22);
        fx.burst(p.x, p.y, "star", 8);
        sfx("win");
        show({ id: c.id, mood: "surprised", line });
        void shake.start({ x: [0, -8, 8, -6, 6, -3, 0], transition: { duration: 0.5 } });
        break;
    }
  };

  return (
    <div>
      <p className="mb-5 max-w-2xl text-base font-semibold leading-relaxed text-ink/80">
        Toca a cada habitante para saludarlo, enciende la lámpara y mira bien: algo brilla por las esquinas.
      </p>

      <div role="tablist" aria-label="Personajes" className="mb-4 flex gap-2">
        {CHARACTERS.map((c) => (
          <button
            key={c.id}
            role="tab"
            type="button"
            aria-selected={selected === c.id}
            onClick={() => setSelected(c.id)}
            className={cn(
              "flex items-center gap-2 rounded-full border-2 py-1 pl-1 pr-4 font-display text-sm font-semibold transition",
              selected === c.id ? "border-white bg-white text-lav-700 shadow-soft" : "border-transparent bg-white/40 text-lav-600 hover:bg-white/70",
            )}
          >
            <span className="grid size-9 place-items-center overflow-hidden rounded-full bg-lav-100">
              <Character kind={c.id} className="size-9 translate-y-0.5 scale-125" />
            </span>
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Room selected={selected} reaction={reaction} onPoke={poke} refs={refs} shake={shake} />
        <AnimatePresence mode="wait">
          <CharacterCard key={current.id} c={current} onSpecial={special} />
        </AnimatePresence>
      </div>

      <p className="mt-8 max-w-2xl text-xs leading-relaxed text-ink-soft">{FOOTER_NOTE}</p>
    </div>
  );
}
