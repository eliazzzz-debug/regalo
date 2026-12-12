import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Coffee, Flower2, Home, Lock, Sparkles, DoorOpen, Star } from "lucide-react";
import type { Point, ZoneId } from "../../types";
import { HOTSPOT_LAYOUT, WORLD_STAR_LAYOUT, ZONES } from "../../data/zones";
import { useGame } from "../../state/GameContext";
import { useIsPortrait } from "../../hooks/useIsPortrait";
import { ParallaxLayer, usePointerParallax } from "../../hooks/useParallax";
import { ZoneArt } from "../art/ZoneArt";
import { HeartShape, SparkleShape } from "../art/Shapes";
import { DriftingClouds, Hills, TwinkleField } from "../ui/Backdrop";
import { PetCharacter } from "../ui/PetCharacter";
import { HiddenStar } from "../ui/HiddenStar";
import { fx, pointFromEvent } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { cn } from "../../utils/cn";

const ICONS: Record<ZoneId, typeof Home> = {
  house: Home,
  garden: Flower2,
  clouds: Cloud,
  stars: Sparkles,
  cafe: Coffee,
  secret: DoorOpen,
};

function Tree({ className, tone = "#a9e0bb" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} aria-hidden="true">
      <rect x="35" y="64" width="10" height="54" rx="5" fill="#d9b99b" />
      <circle cx="40" cy="42" r="32" fill={tone} />
      <circle cx="26" cy="52" r="18" fill={tone} />
      <circle cx="56" cy="50" r="19" fill={tone} />
      <circle cx="32" cy="30" r="7" fill="#fff" opacity="0.3" />
      <circle cx="52" cy="38" r="4" fill="#ff9cc4" />
      <circle cx="30" cy="54" r="4" fill="#ffe48a" />
    </svg>
  );
}

/** Corazones que flotan por el mapa y se pueden recoger. */
function AmbientHearts() {
  const { addHearts } = useGame();
  const reduced = !!useReducedMotion();
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const uid = useRef(0);

  useEffect(() => {
    const spawn = () => {
      setHearts((h) => {
        if (h.length >= 2) return h;
        return [...h, { id: ++uid.current, x: 8 + Math.random() * 84, y: 20 + Math.random() * 55 }];
      });
    };
    const first = window.setTimeout(spawn, 2500);
    const iv = window.setInterval(spawn, 6500);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(iv);
    };
  }, []);

  const remove = (id: number) => setHearts((h) => h.filter((x) => x.id !== id));

  return (
    <>
      {hearts.map((h) => (
        <motion.button
          key={h.id}
          type="button"
          aria-label="Recoger un corazón"
          className="absolute z-30 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center"
          style={{ left: `${h.x}%`, top: `${h.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={reduced ? { opacity: [0, 1, 1, 0], scale: 1 } : { opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0.9], y: [0, -30, -80, -140] }}
          transition={{ duration: reduced ? 7 : 9, ease: "easeInOut", times: [0, 0.1, 0.85, 1] }}
          onAnimationComplete={() => remove(h.id)}
          whileHover={{ scale: 1.25 }}
          whileTap={{ scale: 0.7 }}
          onClick={(e) => {
            const p = pointFromEvent(e);
            fx.burst(p.x, p.y, "heart", 9);
            fx.float(p.x, p.y - 10, "+1");
            sfx("heart");
            addHearts(1);
            remove(h.id);
          }}
        >
          <HeartShape className="size-8 drop-shadow-[0_4px_8px_rgb(255_111_163/0.5)]" />
        </motion.button>
      ))}
    </>
  );
}

interface HotspotProps {
  zoneId: ZoneId;
  pos: Point;
  index: number;
  locked: boolean;
  onOpen: (id: ZoneId, origin: Point) => void;
}

function Hotspot({ zoneId, pos, index, locked, onOpen }: HotspotProps) {
  const { zoneStars, keysFound, totalKeys } = useGame();
  const zone = ZONES.find((z) => z.id === zoneId)!;
  const Icon = locked ? Lock : ICONS[zoneId];
  const stars = zoneStars(zoneId);
  const badge = zoneId === "secret" ? `${keysFound}/${totalKeys}` : stars.total ? `${stars.found}/${stars.total}` : null;
  const complete = zoneId === "secret" ? !locked : stars.total > 0 && stars.found === stars.total;

  return (
    <motion.button
      type="button"
      aria-label={`${zone.name}${locked ? " (bloqueada)" : ""}. ${zone.tagline}`}
      className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center outline-offset-8"
      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      initial={{ opacity: 0, scale: 0.3, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.35 + index * 0.1, type: "spring", stiffness: 190, damping: 13 }}
      whileHover={{ scale: 1.09 }}
      whileTap={{ scale: 0.93 }}
      onClick={(e) => {
        sfx("pop");
        onOpen(zoneId, pointFromEvent(e));
      }}
    >
      <div
        className="anim-float relative size-[clamp(86px,min(15.5vw,23vh),176px)]"
        style={{ ["--amp" as string]: "9px", ["--d" as string]: `${4.6 + index * 0.55}s`, ["--delay" as string]: `${-index * 0.8}s` }}
      >
        <ZoneArt
          id={zoneId}
          locked={locked}
          className={cn(
            "size-full drop-shadow-[0_16px_12px_rgb(91_63_158/0.22)] transition-transform duration-300 group-hover:-rotate-3",
            locked && "saturate-[0.55]",
          )}
        />
        <SparkleShape color="#fff" className="anim-sparkle absolute -left-1 top-2 size-5 opacity-0 group-hover:opacity-100" />
        <SparkleShape color="#ffe48a" className="anim-sparkle absolute -right-2 top-[30%] size-6 opacity-0 group-hover:opacity-100" style={{ ["--delay" as string]: "0.4s" }} />
        <SparkleShape color="#fff" className="anim-sparkle absolute bottom-[22%] -left-3 size-4 opacity-0 group-hover:opacity-100" style={{ ["--delay" as string]: "0.9s" }} />
        {badge && (
          <span
            className={cn(
              "absolute -right-1 top-0 flex items-center gap-1 rounded-full border-2 border-white px-2 py-0.5 font-display text-[0.7rem] font-semibold shadow-md sm:text-xs",
              complete ? "bg-butter-300 text-lav-900" : "bg-lav-500 text-white",
            )}
          >
            <Star className="size-3" fill="currentColor" />
            {badge}
          </span>
        )}
      </div>
      <span className="glass -mt-1 flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-display text-[0.78rem] font-semibold text-lav-700 transition-colors group-hover:bg-white sm:text-sm">
        <Icon className="size-3.5 text-blush-400 sm:size-4" />
        {zone.name}
      </span>
    </motion.button>
  );
}

export function World({ onOpen }: { onOpen: (id: ZoneId, origin: Point) => void }) {
  const portrait = useIsPortrait();
  const p = usePointerParallax();
  const { secretUnlocked, starsFound, totalStars } = useGame();
  const mode = portrait ? "mobile" : "desktop";
  const worldStars = Object.keys(WORLD_STAR_LAYOUT);

  return (
    <motion.div
      className="fixed inset-0 overflow-hidden bg-gradient-to-b from-cielo-300 via-lav-100 to-blush-100"
      onPointerMove={p.onPointerMove}
      onPointerLeave={p.onPointerLeave}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <ParallaxLayer px={p.x} py={p.y} depth={8} className="absolute inset-0">
        <div className="anim-glow absolute -left-[6%] top-[3%] size-[min(46vw,380px)] rounded-full bg-[radial-gradient(circle,rgb(255_241_184/0.95)_0%,rgb(255_228_138/0.3)_46%,transparent_70%)]" />
      </ParallaxLayer>
      <ParallaxLayer px={p.x} py={p.y} depth={12} className="absolute inset-0">
        <DriftingClouds count={8} seed={4} />
      </ParallaxLayer>
      <TwinkleField count={20} seed={14} maxY={55} />

      <ParallaxLayer px={p.x} py={p.y} depth={22} className="absolute inset-x-[-3%] bottom-0 h-[44%]">
        <Hills className="h-full w-full" />
      </ParallaxLayer>
      <ParallaxLayer px={p.x} py={p.y} depth={30} className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]">
        <Tree className="anim-sway absolute bottom-[26%] left-[1%] w-[clamp(54px,9vw,110px)]" />
        <Tree className="anim-sway absolute bottom-[24%] right-[2%] w-[clamp(60px,10vw,124px)]" tone="#c3b5f3" />
        <Tree className="anim-sway absolute bottom-[34%] right-[22%] hidden w-[clamp(44px,6vw,76px)] sm:block" tone="#ffc9dd" />
      </ParallaxLayer>

      {/* Rincones */}
      <ParallaxLayer px={p.x} py={p.y} depth={9} className="absolute inset-0">
        {ZONES.map((z, i) => (
          <Hotspot
            key={z.id}
            zoneId={z.id}
            pos={HOTSPOT_LAYOUT[z.id][mode]}
            index={i}
            locked={z.id === "secret" && !secretUnlocked}
            onOpen={onOpen}
          />
        ))}
        {worldStars.map((id) => (
          <HiddenStar key={id} id={id} left={`${WORLD_STAR_LAYOUT[id][mode].x}%`} top={`${WORLD_STAR_LAYOUT[id][mode].y}%`} />
        ))}
      </ParallaxLayer>

      <AmbientHearts />

      {/* Personajes paseando por el prado */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[1%] z-20 flex items-end justify-around px-[5%] sm:justify-center sm:gap-[12vw]">
        <PetCharacter kind="chiikawa" flower className="pointer-events-auto size-[clamp(64px,min(15vw,16vh),130px)]" lines={["¡Hola, Lorena!", "¿Exploramos?", "Hay estrellas escondidas"]} />
        <PetCharacter kind="hachiware" className="pointer-events-auto size-[clamp(68px,min(16vw,17vh),138px)]" lines={["¡Vamos, vamos!", "Mira las nubes", "♪ la la la ♪"]} delay={0.6} burst="note" />
        <PetCharacter kind="usagi" className="pointer-events-auto size-[clamp(64px,min(15vw,16vh),130px)]" lines={["¡YAHA!", "¡URAA!", "¡Atrápame!"]} delay={1.2} burst="star" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="glass pointer-events-none absolute left-1/2 top-[4.3rem] z-10 flex w-max max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full px-4 py-1.5 text-center font-display text-[0.72rem] font-medium text-lav-700 sm:top-[4.6rem] sm:text-sm"
      >
        <Sparkles className="size-3.5 shrink-0 text-blush-400 sm:size-4" />
        Toca un rincón para explorarlo
        <span className="hidden text-lav-400 sm:inline">·</span>
        <span className="hidden sm:inline">
          {starsFound === totalStars ? "¡Encontraste todas las estrellas!" : `Estrellas escondidas: ${starsFound}/${totalStars}`}
        </span>
      </motion.p>
    </motion.div>
  );
}
