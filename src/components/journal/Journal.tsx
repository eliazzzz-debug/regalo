import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Pencil, Plus, RotateCcw, Trash2, X } from "lucide-react";
import type { JournalEntry, JournalTone } from "../../data/journal";
import { resolveJournal } from "../../state/progress";
import { useGame } from "../../state/GameContext";
import { JournalArt } from "./JournalArt";
import { HeartShape } from "../art/Shapes";
import { fx } from "../../lib/fx";
import { sfx } from "../../lib/audio";
import { pick } from "../../utils/random";
import { cn } from "../../utils/cn";

const TONES: Record<JournalTone, { tape: string; ring: string }> = {
  lav: { tape: "bg-lav-300/70", ring: "ring-lav-200" },
  blush: { tape: "bg-blush-300/70", ring: "ring-blush-200" },
  cielo: { tape: "bg-cielo-300/70", ring: "ring-cielo-200" },
  butter: { tape: "bg-butter-300/80", ring: "ring-butter-200" },
};
const TILT = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9];
const ARTS: JournalEntry["art"][] = ["picnic", "stars", "rain", "cake", "flowers", "sleep"];

const formatDate = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? "Sin fecha" : d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
};

type Resolved = JournalEntry & { custom: boolean; edited: boolean };

function Card({
  entry,
  index,
  startEditing,
  onSave,
  onReset,
  onRemove,
}: {
  entry: Resolved;
  index: number;
  startEditing: boolean;
  onSave: (patch: Partial<JournalEntry>) => void;
  onReset: () => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(startEditing);
  const [draft, setDraft] = useState({ date: entry.date, title: entry.title, text: entry.text });
  const tone = TONES[entry.tone];

  const beginEdit = () => {
    setDraft({ date: entry.date, title: entry.title, text: entry.text });
    setEditing(true);
    sfx("pop");
  };
  const save = () => {
    onSave({ date: draft.date, title: draft.title.trim() || "Sin título", text: draft.text.trim() });
    setEditing(false);
    sfx("plant");
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: editing ? 0 : TILT[index % TILT.length] }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={editing ? undefined : { rotate: 0, y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className={cn("relative flex flex-col rounded-3xl bg-white p-3 pb-4 shadow-[0_16px_30px_-16px_rgb(91_63_158/0.5)] ring-4", tone.ring)}
    >
      <span className={cn("absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 rounded-sm shadow-sm backdrop-blur-sm", tone.tape)} aria-hidden="true" />
      <div className="overflow-hidden rounded-2xl">
        <JournalArt kind={entry.art} />
      </div>

      <div className="mt-3 flex flex-1 flex-col px-1">
        {editing ? (
          <div className="space-y-2">
            <label className="block">
              <span className="sr-only">Fecha</span>
              <input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className="w-full rounded-xl border-2 border-lav-200 bg-lav-50 px-3 py-1.5 font-display text-sm text-lav-700"
              />
            </label>
            <label className="block">
              <span className="sr-only">Título</span>
              <input
                value={draft.title}
                maxLength={44}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full rounded-xl border-2 border-lav-200 bg-lav-50 px-3 py-1.5 font-display text-lg font-semibold text-lav-700"
              />
            </label>
            <label className="block">
              <span className="sr-only">Recuerdo</span>
              <textarea
                value={draft.text}
                rows={5}
                maxLength={320}
                onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                className="paper-lines w-full resize-none rounded-xl border-2 border-lav-200 bg-lav-50 px-3 py-1.5 font-hand text-xl leading-[28px] text-ink"
              />
            </label>
            <div className="flex gap-2">
              <button type="button" className="btn-kawaii !gap-1.5 !px-4 !py-2 text-sm" onClick={save}>
                <Check className="size-4" /> Guardar
              </button>
              <button type="button" className="btn-soft !px-3 !py-2 text-sm" onClick={() => setEditing(false)}>
                <X className="size-4" /> Cancelar
              </button>
            </div>
          </div>
        ) : (
          <>
            <time dateTime={entry.date} className="font-hand text-xl font-semibold text-blush-500">
              {formatDate(entry.date)}
            </time>
            <h4 className="font-display text-xl font-semibold leading-tight text-lav-700">{entry.title}</h4>
            <p className="paper-lines mt-1 font-hand text-[1.28rem] leading-[28px] text-ink">{entry.text}</p>
            <div className="mt-3 flex items-center justify-between pt-1">
              <button
                type="button"
                className="flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-blush-500 transition hover:bg-blush-100"
                onClick={(e) => {
                  fx.burstFrom(e, "heart", 8);
                  sfx("heart");
                }}
                aria-label="Guardar este recuerdo en el corazón"
              >
                <HeartShape className="size-4" /> Me encanta
              </button>
              <div className="flex gap-1">
                {entry.edited && (
                  <button type="button" onClick={onReset} title="Restaurar texto original" aria-label="Restaurar texto original" className="grid size-8 place-items-center rounded-full text-lav-400 transition hover:bg-lav-100 hover:text-lav-600">
                    <RotateCcw className="size-4" />
                  </button>
                )}
                {entry.custom && (
                  <button type="button" onClick={onRemove} title="Eliminar página" aria-label="Eliminar página" className="grid size-8 place-items-center rounded-full text-lav-400 transition hover:bg-blush-100 hover:text-blush-500">
                    <Trash2 className="size-4" />
                  </button>
                )}
                <button type="button" onClick={beginEdit} title="Editar página" aria-label={`Editar «${entry.title}»`} className="grid size-8 place-items-center rounded-full text-lav-400 transition hover:bg-lav-100 hover:text-lav-600">
                  <Pencil className="size-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.article>
  );
}

export function Journal() {
  const { progress, dispatch } = useGame();
  const entries = resolveJournal(progress);
  const [freshId, setFreshId] = useState<string | null>(null);

  const add = () => {
    const entry: JournalEntry = {
      id: `custom-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      title: "Un recuerdo nuevo",
      text: "Cuéntale al diario qué fue lo más bonito de hoy…",
      art: pick(ARTS),
      tone: pick<JournalTone>(["lav", "blush", "cielo", "butter"]),
    };
    dispatch({ type: "journalAdd", entry });
    setFreshId(entry.id);
    sfx("plant");
  };

  return (
    <section aria-labelledby="journal-title" className="relative mt-2 rounded-[2rem] border-2 border-white bg-cream/95 px-4 pb-8 pt-10 shadow-soft sm:px-7">
      <div className="pointer-events-none absolute inset-x-6 -top-3 flex justify-between" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={cn("h-7 w-2.5 rounded-full bg-gradient-to-b from-lav-300 to-lav-500 shadow", i > 7 && "hidden sm:block")} />
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 id="journal-title" className="font-display text-2xl font-bold text-lav-700 sm:text-3xl">
            Diario de recuerdos
          </h3>
          <p className="font-hand text-xl text-ink-soft">Pequeñas páginas para volver a sonreír. Toca el lápiz para escribir en ellas.</p>
        </div>
        <button type="button" className="btn-kawaii !px-5 !py-2.5 text-sm" onClick={add}>
          <Plus className="size-4" /> Nueva página
        </button>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {entries.map((e, i) => (
            <Card
              key={e.id}
              entry={e}
              index={i}
              startEditing={e.id === freshId}
              onSave={(patch) => dispatch({ type: "journalEdit", id: e.id, patch })}
              onReset={() => dispatch({ type: "journalResetEntry", id: e.id })}
              onRemove={() => dispatch({ type: "journalRemove", id: e.id })}
            />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
