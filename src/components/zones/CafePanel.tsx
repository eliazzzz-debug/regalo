import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee } from "lucide-react";
import type { StickerKind } from "../../types";
import { Character } from "../art/Characters";
import { Sticker } from "../art/Stickers";
import { HeartShape } from "../art/Shapes";
import { HiddenStar } from "../ui/HiddenStar";
import { MemoryGame } from "../games/MemoryGame";
import { useGame } from "../../state/GameContext";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import type { Mood } from "../../types";

const MENU: { id: string; name: string; note: string; art: StickerKind; reply: string }[] = [
  { id: "cake", name: "Tarta de nubes", note: "Crema de vainilla y azúcar glas", art: "cake", reply: "¡Recién salida del horno!" },
  { id: "tea", name: "Té de lavanda", note: "Calentito, con una nube encima", art: "teacup", reply: "Cuidado, está muy calentito." },
  { id: "straw", name: "Fresas con crema", note: "Las más dulces de la estantería", art: "strawberry", reply: "¡Fresas de temporada!" },
  { id: "pudding", name: "Flan estrella", note: "Con caramelo y una estrella", art: "pudding", reply: "Se mueve, ¡mira cómo se mueve!" },
];

export function CafePanel() {
  const { addHearts } = useGame();
  const [served, setServed] = useState(0);
  const [line, setLine] = useState("¡Bienvenida al café! ¿Qué te apetece hoy?");
  const [mood, setMood] = useState<Mood>("happy");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const order = (item: (typeof MENU)[number], e: React.MouseEvent) => {
    sfx("heart");
    const pt = fx.burstFrom(e, "heart", 8);
    fx.float(pt.x, pt.y - 10, "+1");
    addHearts(1);
    setServed((n) => n + 1);
    setMood("cheer");
    setLine(item.reply);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMood("happy"), 1800);
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.05fr]">
      <section aria-labelledby="menu-title" className="relative overflow-hidden rounded-[2rem] border-2 border-white bg-cream shadow-soft">
        {/* toldo */}
        <div aria-hidden="true">
          <div className="h-9 bg-[repeating-linear-gradient(90deg,#ffa8c8_0_32px,#fff_32px_64px)]" />
          <div className="flex overflow-hidden">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className={`h-4 w-8 shrink-0 rounded-b-full ${i % 2 ? "bg-white" : "bg-blush-300"}`} />
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 id="menu-title" className="flex items-center gap-2 font-display text-2xl font-bold text-lav-700">
              <Coffee className="size-6 text-blush-400" /> Menú del día
            </h3>
            <span className="flex items-center gap-1.5 rounded-full bg-blush-100 px-3 py-1 font-display text-sm font-semibold text-blush-500">
              <HeartShape className="size-4" /> {served} pedidos
            </span>
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-3">
            {MENU.map((m) => (
              <li key={m.id} className="relative">
                <motion.button
                  type="button"
                  onClick={(e) => order(m, e)}
                  whileHover={{ y: -4, rotate: -1 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex h-full w-full flex-col items-center rounded-3xl border-2 border-lav-100 bg-white p-3 text-center shadow-sm transition-shadow hover:shadow-pop"
                >
                  <Sticker kind={m.art} className="size-16 sm:size-20" />
                  <span className="mt-1 font-display text-[0.95rem] font-semibold leading-tight text-lav-700">{m.name}</span>
                  <span className="mt-0.5 text-xs font-semibold leading-snug text-ink-soft">{m.note}</span>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-blush-100 px-2.5 py-0.5 text-xs font-bold text-blush-500">
                    Pedir <HeartShape className="size-3" />
                  </span>
                </motion.button>
                {m.id === "tea" && <HiddenStar id="k-cup" left="88%" top="14%" size="sm" />}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-3 rounded-3xl bg-lav-100/70 p-3 pr-4">
            <motion.div className="w-20 shrink-0 sm:w-24" animate={{ y: mood === "cheer" ? [0, -10, 0] : 0 }} transition={{ duration: 0.4 }}>
              <Character kind="kurimanju" mood={mood} className="w-full" />
            </motion.div>
            <div className="min-w-0">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-lav-400">Kuri, el camarero</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-1 rounded-2xl rounded-bl-sm bg-white px-3 py-2 font-display text-sm font-medium text-lav-700 shadow-sm"
                >
                  {line}
                </motion.p>
              </AnimatePresence>
              <p className="mt-1 text-xs font-semibold text-ink-soft">Cada pedido te regala un corazón.</p>
            </div>
          </div>
          <HiddenStar id="k-menu" left="94%" top="96%" />
        </div>
      </section>

      <MemoryGame />
    </div>
  );
}
