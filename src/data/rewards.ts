import type { StickerKind } from "../types";

/**
 * 🎁 RECOMPENSAS DEL COFRE
 * Añade, quita o cambia premios. `kind` solo cambia la etiqueta que se muestra.
 */
export type RewardKind = "mensaje" | "vale" | "sticker";

export interface Reward {
  id: string;
  kind: RewardKind;
  title: string;
  text: string;
  art: StickerKind;
}

export const REWARDS: Reward[] = [
  {
    id: "r1",
    kind: "vale",
    title: "Vale por un abrazo gigante",
    text: "Canjeable en cualquier momento, sin fecha de caducidad y con apretón extra.",
    art: "heart",
  },
  {
    id: "r2",
    kind: "mensaje",
    title: "Más dulce que una fresa",
    text: "Tu forma de ser le gana a cualquier pastel de fresas con nata.",
    art: "strawberry",
  },
  {
    id: "r3",
    kind: "sticker",
    title: "Taza de té calentita",
    text: "Pegatina de colección: perfecta para las tardes de lluvia y de charla.",
    art: "teacup",
  },
  {
    id: "r4",
    kind: "vale",
    title: "Vale por una tarde de película",
    text: "Incluye manta, palomitas y elegir tú la película sin protestas.",
    art: "ribbon",
  },
  {
    id: "r5",
    kind: "mensaje",
    title: "Tu sonrisa es sol",
    text: "Hay días nublados que se arreglan solo porque apareces tú.",
    art: "sun",
  },
  {
    id: "r6",
    kind: "sticker",
    title: "Luna dormilona",
    text: "Pegatina rara: guarda un sueño tranquilo para esta noche.",
    art: "moon",
  },
  {
    id: "r7",
    kind: "mensaje",
    title: "Lo estás haciendo genial",
    text: "Aunque a veces no lo notes, cada pasito pequeño cuenta muchísimo.",
    art: "flower",
  },
  {
    id: "r8",
    kind: "vale",
    title: "Vale por un postre a elegir",
    text: "Cualquier postre del Café kawaii. Sí, también el de las estrellas.",
    art: "cake",
  },
  {
    id: "r9",
    kind: "sticker",
    title: "Arcoíris de bolsillo",
    text: "Pegatina brillante para los días que necesitan un poco más de color.",
    art: "rainbow",
  },
  {
    id: "r10",
    kind: "mensaje",
    title: "Un flan para el corazón",
    text: "Suave por fuera, dulce por dentro y siempre mejor cuando se comparte.",
    art: "pudding",
  },
];

export const rewardById = (id: string) => REWARDS.find((r) => r.id === id);
