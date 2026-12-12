import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { WELCOME } from "../../data/content";
import { DriftingClouds, Hills, TwinkleField } from "../ui/Backdrop";
import { PetCharacter } from "../ui/PetCharacter";
import { ParallaxLayer, usePointerParallax } from "../../hooks/useParallax";
import { SparkleShape, StarShape } from "../art/Shapes";
import { sfx } from "../../lib/audio";

const WORDS = WELCOME.title.split(" ");
const HIGHLIGHT = new Set(["pequeño", "universo"]);

export function Welcome({ onEnter }: { onEnter: () => void }) {
  const p = usePointerParallax();
  const charSize = "w-[clamp(92px,min(24vw,30vh),240px)]";

  return (
    <div className="fixed inset-0 overflow-y-auto overflow-x-hidden soft-scroll" onPointerMove={p.onPointerMove} onPointerLeave={p.onPointerLeave}>
      <div className="relative min-h-dvh w-full overflow-hidden bg-gradient-to-b from-cielo-300 via-lav-200 to-blush-100">
        {/* Sol difuso */}
        <ParallaxLayer px={p.x} py={p.y} depth={10} className="absolute inset-0">
          <div className="anim-glow absolute -left-[8%] top-[6%] size-[min(48vw,420px)] rounded-full bg-[radial-gradient(circle,rgb(255_241_184/0.95)_0%,rgb(255_228_138/0.35)_45%,transparent_70%)]" />
        </ParallaxLayer>

        <ParallaxLayer px={p.x} py={p.y} depth={14} className="absolute inset-0">
          <DriftingClouds count={7} seed={11} />
        </ParallaxLayer>
        <TwinkleField count={26} seed={5} maxY={70} />

        {/* Colinas */}
        <ParallaxLayer px={p.x} py={p.y} depth={26} className="absolute inset-x-[-3%] bottom-0 h-[38%]">
          <Hills className="h-full w-full" />
        </ParallaxLayer>

        {/* Contenido */}
        <main className="relative z-10 mx-auto flex min-h-dvh max-w-4xl flex-col items-center px-5 pb-[max(36vh,190px)] pt-[max(7vh,56px)] text-center">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-[0.8rem] font-medium tracking-wide text-lav-700 sm:text-sm"
          >
            <StarShape className="size-4" />
            {WELCOME.eyebrow}
            <StarShape className="size-4" />
          </motion.div>

          <h1 className="mt-5 flex max-w-3xl flex-wrap justify-center gap-x-[0.28em] gap-y-0 font-display text-[clamp(2.3rem,7.4vw,5rem)] font-bold leading-[1.04] text-lav-700 text-outline-soft">
            {WORDS.map((w, i) => (
              <motion.span
                key={w + i}
                initial={{ opacity: 0, y: 28, rotate: -4, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                transition={{ delay: 0.45 + i * 0.13, type: "spring", stiffness: 180, damping: 14 }}
                className={
                  HIGHLIGHT.has(w)
                    ? "inline-block bg-gradient-to-r from-lav-500 via-blush-400 to-lav-400 bg-clip-text text-transparent [text-shadow:none] [filter:drop-shadow(0_3px_0_rgb(255_255_255/0.8))]"
                    : "inline-block"
                }
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="mt-4 max-w-md text-balance text-[0.98rem] font-semibold leading-relaxed text-ink/80 sm:text-lg"
          >
            {WELCOME.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 14 }}
            className="relative mt-7"
          >
            <SparkleShape color="#fff" className="anim-twinkle absolute -left-7 -top-4 size-6" />
            <SparkleShape color="#ffe48a" className="anim-twinkle absolute -right-6 -top-2 size-5" style={{ ["--delay" as string]: "0.8s" }} />
            <SparkleShape color="#fff" className="anim-twinkle absolute -bottom-3 right-8 size-4" style={{ ["--delay" as string]: "1.5s" }} />
            <button
              type="button"
              className="btn-kawaii text-lg sm:text-xl"
              onClick={() => {
                sfx("pop");
                onEnter();
              }}
            >
              <Sparkles className="size-5" />
              {WELCOME.button}
              <ArrowRight className="size-5" />
            </button>
          </motion.div>
        </main>

        {/* Personajes */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[5%] z-20 flex items-end justify-center gap-[1.5vw] px-2">
          <motion.div
            initial={{ y: 160, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 120, damping: 14 }}
            className={`pointer-events-auto ${charSize} aspect-square`}
          >
            <PetCharacter kind="chiikawa" flower lines={["¡Bienvenida!", "Qué ganas de verte", "Haré lo mejor que pueda"]} delay={0} />
          </motion.div>
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.05, type: "spring", stiffness: 120, damping: 14 }}
            className={`pointer-events-auto ${charSize} aspect-square scale-[1.14]`}
          >
            <PetCharacter kind="hachiware" lines={["¡Hola, Lorena!", "¡Todo va a salir bien!", "♪ la la la ♪"]} delay={0.7} burst="note" />
          </motion.div>
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 120, damping: 14 }}
            className={`pointer-events-auto ${charSize} aspect-square`}
          >
            <PetCharacter kind="usagi" lines={["¡YAHA!", "¡URAA!", "¡Vamos a jugar!"]} delay={1.3} burst="star" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
