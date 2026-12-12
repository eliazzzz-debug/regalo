import type { CharacterKind } from "../types";

/**
 * 🐾 PERSONAJES
 * Edita descripciones, rasgos o frases. Las ilustraciones son originales
 * (ver src/components/art/Characters.tsx).
 */
export type InteractionKind = "hug" | "sing" | "yaha";

export interface CharacterInfo {
  id: Extract<CharacterKind, "chiikawa" | "hachiware" | "usagi">;
  name: string;
  jp: string;
  role: string;
  traits: string[];
  description: string;
  quote: string;
  stats: { label: string; value: number }[];
  interaction: { kind: InteractionKind; label: string; lines: string[] };
  poke: string[];
  tint: string;
}

export const CHARACTERS: CharacterInfo[] = [
  {
    id: "chiikawa",
    name: "Chiikawa",
    jp: "ちいかわ",
    role: "La pequeña de gran corazón",
    traits: ["Tierna", "Sensible", "Valiente cuando importa"],
    description:
      "Pequeña y adorable, se emociona con facilidad y a veces llora cuando todo la abruma. Pero siempre se esfuerza al máximo, con una determinación enorme para alguien tan chiquitita.",
    quote: "¡Haré lo mejor que pueda!",
    stats: [
      { label: "Ternura", value: 98 },
      { label: "Energía", value: 55 },
      { label: "Valentía", value: 72 },
    ],
    interaction: {
      kind: "hug",
      label: "Darle ánimo",
      lines: ["¡Haré lo mejor que pueda!", "Gracias… me da mucha fuerza.", "¡Ganbarimasu!"],
    },
    poke: ["¡Ay!", "Hmm…", "¿Me llamabas?", "Hehe"],
    tint: "from-blush-100 to-lav-100",
  },
  {
    id: "hachiware",
    name: "Hachiware",
    jp: "ハチワレ",
    role: "El mejor amigo del mundo",
    traits: ["Alegre", "Optimista", "Cantante"],
    description:
      "Con su sonrisa enorme y su pelaje azul y blanco, siempre encuentra la palabra justa para animar a todos. Es listo, cariñoso y le encanta cantar a la menor oportunidad.",
    quote: "¡Todo va a salir bien!",
    stats: [
      { label: "Ternura", value: 80 },
      { label: "Energía", value: 88 },
      { label: "Valentía", value: 85 },
    ],
    interaction: {
      kind: "sing",
      label: "Cantar juntos",
      lines: ["♪ La la laaa ♪", "¡Una más, una más!", "♪ Tarde de sol y nubes ♪"],
    },
    poke: ["¡Hola, hola!", "¡Vamos, vamos!", "Jeje, ¡cosquillas!", "¡Qué buen día!"],
    tint: "from-cielo-100 to-lav-100",
  },
  {
    id: "usagi",
    name: "Usagi",
    jp: "うさぎ",
    role: "El torbellino impredecible",
    traits: ["Enérgica", "Chistosa", "Impredecible"],
    description:
      "Salta, corre, grita «¡YAHA!» y desaparece con una sonrisa. Nadie sabe qué hará después, pero su alegría es contagiosa y todos terminan riéndose a su lado.",
    quote: "¡YAHA! ¡URAA!",
    stats: [
      { label: "Ternura", value: 62 },
      { label: "Energía", value: 100 },
      { label: "Valentía", value: 95 },
    ],
    interaction: {
      kind: "yaha",
      label: "¡Gritar YAHA!",
      lines: ["¡YAHA!", "¡URAA! ¡WAHA!", "¡YAHAAA!"],
    },
    poke: ["¡Yaha!", "¡Hya!", "¡Pelea de cosquillas!", "¡Waha!"],
    tint: "from-butter-200 to-blush-100",
  },
];
