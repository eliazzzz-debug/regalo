import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, KeyRound, Lock, Wind } from "lucide-react";
import { OWNER, SECRET_ROOM } from "../../data/content";
import { KEY_STARS } from "../../data/stars";
import { useGame } from "../../state/GameContext";
import { Character } from "../art/Characters";
import { HeartShape, SparkleShape, StarShape } from "../art/Shapes";
import { TwinkleField } from "../ui/Backdrop";
import { fx, pointFromEvent } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { seeded } from "../../utils/random";
import { cn } from "../../utils/cn";

/* ───────── Puerta cerrada ───────── */
function Locked() {
  const { hasStar, keysFound, totalKeys } = useGame();
  return (
    <div className="mx-auto max-w-xl">
      <div className="glass-dark rounded-[2rem] p-6 text-center text-white sm:p-8">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-white/10">
          <Lock className="size-7 text-butter-300" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold">La puerta sigue cerrada</h3>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-lav-100">
          Detrás del lazo hay una habitación que solo se abre con <b className="text-butter-300">{totalKeys} estrellas llave</b>. Están escondidas
          por el mundo y brillan igual que las demás… pero guardan una llave.
        </p>

        <ul className="mt-6 flex justify-center gap-4" aria-label="Estrellas llave">
          {KEY_STARS.map((s) => {
            const has = hasStar(s.id);
            return (
              <li key={s.id} className={cn("grid size-16 place-items-center rounded-2xl border-2 transition", has ? "border-butter-300 bg-butter-300/20 shadow-[0_0_24px_rgb(255_228_138/0.55)]" : "border-dashed border-white/30 bg-white/5")}>
                {has ? <StarShape className="anim-twinkle size-9" /> : <KeyRound className="size-6 text-white/30" />}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 font-display text-sm font-semibold text-butter-300">
          {keysFound} de {totalKeys} llaves
        </p>

        <ul className="mt-6 space-y-2 text-left">
          {KEY_STARS.map((s) => {
            const has = hasStar(s.id);
            return (
              <li key={s.id} className={cn("flex items-start gap-3 rounded-2xl px-4 py-3 text-sm font-semibold", has ? "bg-butter-300/15 text-butter-200" : "bg-white/10 text-lav-100")}>
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/15">
                  {has ? <Check className="size-3.5" /> : <span className="size-1.5 rounded-full bg-white/60" />}
                </span>
                {has ? s.title : s.hint}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Efectos ambientales ───────── */
function Fireflies() {
  const dots = useMemo(() => {
    const r = seeded(99);
    return Array.from({ length: 30 }, (_, i) => ({
      i,
      x: r() * 100,
      y: 20 + r() * 80,
      s: 3 + r() * 5,
      fx: (r() - 0.5) * 120,
      fy: -30 - r() * 90,
      d: 7 + r() * 8,
      delay: -r() * 12,
    }));
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgb(255_196_150/0.28),transparent_58%)]" />
      {dots.map((d) => (
        <span
          key={d.i}
          className="anim-firefly absolute rounded-full bg-[#ffeaa8] shadow-[0_0_12px_4px_rgb(255_226_150/0.7)]"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, ["--fx" as string]: `${d.fx}px`, ["--fy" as string]: `${d.fy}px`, ["--d" as string]: `${d.d}s`, ["--delay" as string]: `${d.delay}s` }}
        />
      ))}
    </div>
  );
}

function StringLights() {
  const colors = ["#ff9cc4", "#ffe48a", "#9fd1fb", "#c6adf6", "#b8e6c8"];
  return (
    <svg viewBox="0 0 400 70" className="absolute inset-x-0 top-0 w-full" aria-hidden="true">
      <path d="M-5 8Q100 62 200 20T405 10" fill="none" stroke="#f7e3c8" strokeOpacity="0.6" strokeWidth="1.5" />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i + 0.5) / 12;
        const x = -5 + t * 410;
        const y = 8 + Math.sin(t * Math.PI * 2.2 + 0.4) * 14 + t * 6 + 22 * Math.sin(t * Math.PI) * 0.8;
        return (
          <g key={i} className="anim-twinkle" style={{ ["--d" as string]: `${2 + (i % 4) * 0.6}s`, ["--delay" as string]: `${-i * 0.3}s`, transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y + 4} r="9" fill={colors[i % colors.length]} opacity="0.25" />
            <circle cx={x} cy={y + 4} r="4" fill={colors[i % colors.length]} />
          </g>
        );
      })}
    </svg>
  );
}

/* ───────── Tarta con velas ───────── */
function Cake({ lit, onToggle }: { lit: boolean[]; onToggle: (i: number, e: React.MouseEvent) => void }) {
  return (
    <div className="relative mx-auto w-full">
      <div className="absolute inset-x-0 -top-[2.3rem] flex justify-center gap-[12%] sm:-top-[3rem]">
        {lit.map((on, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={on}
            aria-label={on ? `Apagar vela ${i + 1}` : `Encender vela ${i + 1}`}
            onClick={(e) => onToggle(i, e)}
            className="group relative grid w-7 place-items-center pt-6 sm:w-9 sm:pt-8"
          >
            <span className="absolute -top-0 grid h-7 w-5 place-items-center sm:h-9 sm:w-6">
              <AnimatePresence>
                {on && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="block h-5 w-3 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#ff9a4d] via-[#ffd25e] to-white shadow-[0_0_16px_6px_rgb(255_200_100/0.65)] sm:h-6 sm:w-3.5"
                  >
                    <motion.span className="block size-full" animate={{ scaleY: [1, 1.15, 0.95, 1.1, 1], rotate: [-3, 3, -2, 2, -3] }} transition={{ repeat: Infinity, duration: 0.9 }} />
                  </motion.span>
                )}
              </AnimatePresence>
              {!on && <span className="mt-3 block h-1.5 w-1 rounded-full bg-lav-900/40 transition group-hover:bg-butter-300" />}
            </span>
            <span className="block h-7 w-2 rounded-t-sm bg-gradient-to-b from-cielo-200 to-white sm:h-9 sm:w-2.5" />
          </button>
        ))}
      </div>
      <div className="mx-auto h-5 w-[86%] rounded-t-2xl bg-white shadow-sm sm:h-7" />
      <div className="mx-auto h-8 w-full rounded-xl bg-gradient-to-b from-blush-200 to-blush-300 sm:h-11" style={{ boxShadow: "inset 0 -6px 0 rgb(0 0 0/0.05)" }} />
      <div className="mx-auto -mt-1 h-7 w-[112%] -translate-x-[5.3%] rounded-xl bg-gradient-to-b from-butter-200 to-butter-300 sm:h-9" />
      <div className="mx-auto h-2 w-[124%] -translate-x-[8%] rounded-full bg-white/80 shadow" />
    </div>
  );
}

/* ───────── Habitación ───────── */
function Room() {
  const [lit, setLit] = useState([false, false, false]);
  const [wished, setWished] = useState(false);

  const toggle = (i: number, e: React.MouseEvent) => {
    const next = lit.map((v, k) => (k === i ? !v : v));
    setLit(next);
    const p = pointFromEvent(e);
    if (next[i]) {
      sfx("match");
      fx.burst(p.x, p.y, "sparkle", 8);
    } else sfx("pop");
    if (next.every(Boolean) && !wished) {
      setWished(true);
      window.setTimeout(() => {
        sfx("win");
        fx.burst(window.innerWidth / 2, window.innerHeight / 3, "heart", 22);
        fx.burst(window.innerWidth / 2, window.innerHeight / 3, "star", 14);
        fx.toast("Deseo guardado", "Las tres velas brillan. Lo que pediste ya está en camino.", "gift");
      }, 300);
    }
  };

  const blow = () => {
    setLit([false, false, false]);
    setWished(false);
    sfx("pop");
  };

  const letters = OWNER.toUpperCase().split("");
  const flagColors = ["#ff9cc4", "#ffe48a", "#9fd1fb", "#c6adf6", "#b8e6c8", "#ffb4d0", "#ffd25e"];

  return (
    <div>
      <Fireflies />
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="relative mx-auto aspect-[4/3.1] w-full max-w-3xl overflow-hidden rounded-[2rem] border-2 border-white/25 bg-gradient-to-b from-[#3d2468] via-[#6a3c80] to-[#a0527c] shadow-[0_30px_80px_-20px_rgb(255_160_190/0.35)] sm:aspect-[4/3]"
      >
        <TwinkleField count={16} seed={55} maxY={55} />
        <StringLights />
        {/* bandera con el nombre */}
        <div className="absolute inset-x-0 top-[14%] flex justify-center gap-[1.2%]">
          {letters.map((l, i) => (
            <motion.span
              key={i}
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 200, damping: 12 }}
              className="anim-sway grid h-[2.3rem] w-[2.1rem] place-items-start justify-center pt-1 font-display text-lg font-bold text-lav-900 [clip-path:polygon(0_0,100%_0,100%_70%,50%_100%,0_70%)] sm:h-[3.2rem] sm:w-[3rem] sm:pt-1.5 sm:text-2xl"
              style={{ background: flagColors[i % flagColors.length], ["--d" as string]: `${3 + i * 0.3}s` }}
            >
              {l}
            </motion.span>
          ))}
        </div>
        {/* ventana con luna */}
        <div className="absolute left-[5%] top-[30%] aspect-square w-[17%] overflow-hidden rounded-full border-[5px] border-[#f3d9bd] bg-gradient-to-b from-[#241a52] to-[#6b55b0]">
          <StarShape className="anim-twinkle absolute left-[20%] top-[22%] w-[14%]" />
          <div className="absolute right-[14%] top-[18%] size-[42%] rounded-full bg-butter-200 shadow-[0_0_20px_rgb(255_241_184/0.8)]" />
          <span className="absolute inset-y-0 left-1/2 w-[3px] bg-[#f3d9bd]" />
          <span className="absolute inset-x-0 top-1/2 h-[3px] bg-[#f3d9bd]" />
        </div>
        <HeartShape className="anim-float absolute right-[8%] top-[34%] w-[6%] opacity-80" />
        <SparkleShape className="anim-twinkle absolute right-[20%] top-[28%] w-[4%]" color="#ffe48a" />

        {/* suelo y alfombra */}
        <div className="absolute inset-x-0 bottom-0 h-[26%] border-t-4 border-white/20 bg-gradient-to-b from-[#7c4a6e] to-[#5a3358]" />
        <div className="absolute bottom-[3%] left-1/2 h-[16%] w-[82%] -translate-x-1/2 rounded-[50%] border-[5px] border-white/25 bg-lav-300/45" />

        {/* personajes */}
        <Character kind="usagi" mood="cheer" className="absolute bottom-[6%] left-[21%] w-[22%]" />
        <Character kind="momonga" mood="happy" className="absolute bottom-[6%] right-[21%] w-[21%]" />
        <Character kind="chiikawa" mood="love" flower className="absolute bottom-[8%] left-[2%] w-[25%]" />
        <Character kind="hachiware" mood="love" className="absolute bottom-[8%] right-[2%] w-[25%]" />

        {/* tarta */}
        <div className="absolute bottom-[12%] left-[39%] w-[22%]">
          <Cake lit={lit} onToggle={toggle} />
        </div>
      </motion.div>

      <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-1 text-lav-100">
        <p className="font-display text-base font-medium">
          {wished ? "¡Deseo concedido! ✦" : SECRET_ROOM.wish}
        </p>
        {lit.some(Boolean) && (
          <button type="button" className="btn-soft glass-dark !border-white/20 !text-white" onClick={blow}>
            <Wind className="size-4" /> Soplar las velas
          </button>
        )}
      </div>

      {/* Mensaje */}
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto mt-10 max-w-2xl rounded-[2rem] bg-cream/95 px-6 pb-9 pt-12 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.5)] sm:px-10"
      >
        <div className="absolute -top-7 left-1/2 -translate-x-1/2" aria-hidden="true">
          <HeartShape className="anim-float size-14 drop-shadow-lg" />
        </div>
        <h3 className="text-center font-hand text-5xl font-bold text-blush-500 sm:text-6xl">{SECRET_ROOM.heading}</h3>
        <div className="mt-5 space-y-4">
          {SECRET_ROOM.paragraphs.map((t, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="text-center font-hand text-[1.55rem] leading-snug text-ink sm:text-[1.75rem]"
            >
              {t}
            </motion.p>
          ))}
        </div>
        <p className="mt-6 text-right font-hand text-3xl font-semibold text-lav-500">{SECRET_ROOM.signature}</p>
      </motion.article>
    </div>
  );
}

/* ───────── Apertura de la puerta (solo la primera vez) ───────── */
function DoorReveal({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    sfx("unlock");
    const t = window.setTimeout(onDone, 3000);
    const b = window.setTimeout(() => fx.burst(window.innerWidth / 2, window.innerHeight / 2, "sparkle", 22), 1100);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(b);
    };
  }, [onDone]);

  return (
    <motion.div className="fixed inset-0 z-[45] overflow-hidden bg-[#fff1c9]" exit={{ opacity: 0 }} transition={{ duration: 0.9 }} aria-hidden="true">
      <motion.div
        className="absolute left-1/2 top-1/2 size-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff,#ffe9a8_30%,transparent_65%)]"
        initial={{ scale: 0.1, opacity: 0.4 }}
        animate={{ scale: 1.4, opacity: 1 }}
        transition={{ delay: 0.5, duration: 2.2 }}
      />
      <motion.div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-lav-500 to-lav-400 shadow-2xl" initial={{ x: 0 }} animate={{ x: "-101%" }} transition={{ delay: 0.9, duration: 1.4, ease: [0.7, 0, 0.3, 1] }}>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70"><KeyRound className="size-8" /></div>
      </motion.div>
      <motion.div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-lav-500 to-lav-400 shadow-2xl" initial={{ x: 0 }} animate={{ x: "101%" }} transition={{ delay: 0.9, duration: 1.4, ease: [0.7, 0, 0.3, 1] }}>
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70"><StarShape className="size-8" /></div>
      </motion.div>
      <motion.p
        className="absolute inset-x-0 bottom-[18%] text-center font-hand text-4xl text-lav-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.6, times: [0, 0.2, 0.7, 1] }}
      >
        Lorena, esta puerta es para ti…
      </motion.p>
    </motion.div>
  );
}

export function SecretPanel() {
  const { secretUnlocked, progress, dispatch } = useGame();
  const [revealing, setRevealing] = useState(() => secretUnlocked && !progress.secretSeen);

  const done = () => {
    setRevealing(false);
    dispatch({ type: "secretSeen" });
  };

  if (!secretUnlocked) return <Locked />;
  return (
    <>
      <AnimatePresence>{revealing && <DoorReveal key="door" onDone={done} />}</AnimatePresence>
      <Room />
    </>
  );
}
