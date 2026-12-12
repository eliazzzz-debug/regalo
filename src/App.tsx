import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { GameProvider } from "./state/GameContext";
import { Welcome } from "./components/screens/Welcome";
import { World } from "./components/screens/World";
import { Hud } from "./components/screens/Hud";
import { ZoneShell } from "./components/screens/ZoneShell";
import { ZonePanel } from "./components/zones";
import { FxLayer } from "./components/fx/FxLayer";
import { StarShape } from "./components/art/Shapes";
import { TwinkleField } from "./components/ui/Backdrop";
import type { Point, ZoneId } from "./types";

type Wipe = "none" | "cover" | "reveal";

/** Transición circular entre la bienvenida y el mundo. */
function ScreenWipe({ wipe, onCovered, onDone }: { wipe: Wipe; onCovered: () => void; onDone: () => void }) {
  if (wipe === "none") return null;
  const covering = wipe === "cover";
  const open = "circle(150% at 50% 62%)";
  const shut = "circle(0% at 50% 62%)";
  return (
    <motion.div
      key={wipe}
      className="fixed inset-0 z-[100] grid place-items-center bg-gradient-to-br from-blush-200 via-lav-200 to-cielo-200"
      initial={{ clipPath: covering ? shut : open }}
      animate={{ clipPath: covering ? open : shut }}
      transition={{ duration: covering ? 0.95 : 1.05, ease: [0.7, 0, 0.3, 1] }}
      onAnimationComplete={covering ? onCovered : onDone}
      aria-hidden="true"
    >
      <TwinkleField count={24} seed={2} />
      <div className="relative flex flex-col items-center gap-3">
        <StarShape className="anim-spin size-20 drop-shadow-lg" style={{ ["--d" as string]: "6s" }} />
        <p className="font-display text-xl font-semibold text-lav-700">Entrando a tu universo…</p>
      </div>
    </motion.div>
  );
}

function Root() {
  const [phase, setPhase] = useState<"welcome" | "world">("welcome");
  const [wipe, setWipe] = useState<Wipe>("none");
  const [zone, setZone] = useState<{ id: ZoneId; origin: Point } | null>(null);

  const openZone = useCallback((id: ZoneId, origin: Point) => setZone({ id, origin }), []);
  const closeZone = useCallback(() => setZone(null), []);

  return (
    <>
      {phase === "welcome" ? <Welcome onEnter={() => wipe === "none" && setWipe("cover")} /> : <World onOpen={openZone} />}

      <AnimatePresence>
        {zone && (
          <ZoneShell key={zone.id} zone={zone.id} origin={zone.origin} onClose={closeZone}>
            <ZonePanel id={zone.id} />
          </ZoneShell>
        )}
      </AnimatePresence>

      {phase === "world" && <Hud inZone={!!zone} onBack={closeZone} />}

      <ScreenWipe
        wipe={wipe}
        onCovered={() => {
          setPhase("world");
          setWipe("reveal");
        }}
        onDone={() => setWipe("none")}
      />
      <FxLayer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GameProvider>
        <Root />
      </GameProvider>
    </MotionConfig>
  );
}
