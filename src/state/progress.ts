import { JOURNAL_ENTRIES, type JournalEntry } from "../data/journal";

export const STORAGE_KEY = "chiikawa-lorena:v1";
export const GARDEN_SLOTS = 8;

export interface Progress {
  stars: string[];
  hearts: number;
  bestHearts: number;
  rewards: string[];
  chestOpens: number;
  memoryBest: number | null;
  garden: number[];
  /** Cambios del usuario sobre las páginas del diario (por id). */
  journalEdits: Record<string, Partial<JournalEntry>>;
  /** Páginas creadas por el usuario. */
  journalExtra: JournalEntry[];
  secretSeen: boolean;
}

export const defaultProgress: Progress = {
  stars: [],
  hearts: 0,
  bestHearts: 0,
  rewards: [],
  chestOpens: 0,
  memoryBest: null,
  garden: Array.from({ length: GARDEN_SLOTS }, () => 0),
  journalEdits: {},
  journalExtra: [],
  secretSeen: false,
};

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    const merged = { ...defaultProgress, ...parsed };
    if (!Array.isArray(merged.garden) || merged.garden.length !== GARDEN_SLOTS) {
      merged.garden = defaultProgress.garden;
    }
    return merged;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* almacenamiento no disponible: se ignora */
  }
}

export type Action =
  | { type: "star"; id: string }
  | { type: "hearts"; n: number }
  | { type: "bestHearts"; score: number }
  | { type: "reward"; id: string }
  | { type: "memoryBest"; moves: number }
  | { type: "plant"; index: number; kind: number }
  | { type: "clearGarden" }
  | { type: "journalEdit"; id: string; patch: Partial<JournalEntry> }
  | { type: "journalResetEntry"; id: string }
  | { type: "journalAdd"; entry: JournalEntry }
  | { type: "journalRemove"; id: string }
  | { type: "secretSeen" }
  | { type: "reset" };

export function reducer(state: Progress, a: Action): Progress {
  switch (a.type) {
    case "star":
      return state.stars.includes(a.id) ? state : { ...state, stars: [...state.stars, a.id] };
    case "hearts":
      return { ...state, hearts: state.hearts + a.n };
    case "bestHearts":
      return a.score > state.bestHearts ? { ...state, bestHearts: a.score } : state;
    case "reward":
      return {
        ...state,
        chestOpens: state.chestOpens + 1,
        rewards: state.rewards.includes(a.id) ? state.rewards : [...state.rewards, a.id],
      };
    case "memoryBest":
      return state.memoryBest === null || a.moves < state.memoryBest ? { ...state, memoryBest: a.moves } : state;
    case "plant": {
      const garden = [...state.garden];
      garden[a.index] = a.kind;
      return { ...state, garden };
    }
    case "clearGarden":
      return { ...state, garden: defaultProgress.garden };
    case "journalEdit": {
      const isExtra = state.journalExtra.some((e) => e.id === a.id);
      if (isExtra) {
        return {
          ...state,
          journalExtra: state.journalExtra.map((e) => (e.id === a.id ? { ...e, ...a.patch } : e)),
        };
      }
      return {
        ...state,
        journalEdits: { ...state.journalEdits, [a.id]: { ...state.journalEdits[a.id], ...a.patch } },
      };
    }
    case "journalResetEntry": {
      const edits = { ...state.journalEdits };
      delete edits[a.id];
      return { ...state, journalEdits: edits };
    }
    case "journalAdd":
      return { ...state, journalExtra: [...state.journalExtra, a.entry] };
    case "journalRemove":
      return { ...state, journalExtra: state.journalExtra.filter((e) => e.id !== a.id) };
    case "secretSeen":
      return { ...state, secretSeen: true };
    case "reset":
      return { ...defaultProgress, journalEdits: state.journalEdits, journalExtra: state.journalExtra };
  }
}

/** Combina las páginas base, las ediciones y las páginas nuevas. */
export function resolveJournal(p: Progress): (JournalEntry & { custom: boolean; edited: boolean })[] {
  const base = JOURNAL_ENTRIES.map((e) => ({
    ...e,
    ...p.journalEdits[e.id],
    custom: false,
    edited: Boolean(p.journalEdits[e.id]),
  }));
  const extra = p.journalExtra.map((e) => ({ ...e, custom: true, edited: false }));
  return [...base, ...extra];
}
