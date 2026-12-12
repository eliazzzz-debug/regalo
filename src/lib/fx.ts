import type { FxKind } from "../types";

/**
 * Bus de efectos: permite lanzar partículas, textos flotantes y avisos
 * desde cualquier componente sin provocar renders globales.
 */
export type ToastVariant = "star" | "key" | "info" | "heart" | "gift";

export type FxEvent =
  | { type: "burst"; id: number; x: number; y: number; kind: FxKind; count: number }
  | { type: "float"; id: number; x: number; y: number; text: string }
  | { type: "toast"; id: number; title: string; text?: string; variant: ToastVariant };

type Listener = (e: FxEvent) => void;
const listeners = new Set<Listener>();
let uid = 0;

const emit = (e: FxEvent) => listeners.forEach((l) => l(e));

export const subscribeFx = (l: Listener) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const pointFromEvent = (e: { clientX: number; clientY: number; currentTarget: EventTarget | null }) => {
  if (e.clientX === 0 && e.clientY === 0 && e.currentTarget instanceof Element) {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  return { x: e.clientX, y: e.clientY };
};

export const fx = {
  burst(x: number, y: number, kind: FxKind = "sparkle", count = 10) {
    emit({ type: "burst", id: ++uid, x, y, kind, count });
  },
  burstFrom(
    e: { clientX: number; clientY: number; currentTarget: EventTarget | null },
    kind: FxKind = "sparkle",
    count = 10,
  ) {
    const p = pointFromEvent(e);
    emit({ type: "burst", id: ++uid, x: p.x, y: p.y, kind, count });
    return p;
  },
  float(x: number, y: number, text: string) {
    emit({ type: "float", id: ++uid, x, y, text });
  },
  toast(title: string, text?: string, variant: ToastVariant = "info") {
    emit({ type: "toast", id: ++uid, title, text, variant });
  },
};
