import type { ZoneId } from "../types";

/**
 * ⭐ ESTRELLAS ESCONDIDAS
 * `key: true` marca las «estrellas llave»: al reunir todas se abre la habitación secreta.
 * Para añadir una estrella nueva, agrégala aquí y coloca <HiddenStar id="..." /> en una escena.
 */
export interface StarDef {
  id: string;
  zone: "world" | ZoneId;
  key?: boolean;
  title: string;
  message: string;
  hint?: string;
}

export const STARS: StarDef[] = [
  {
    id: "w-sun",
    zone: "world",
    title: "Estrella del amanecer",
    message: "Se escondió cerca del sol para darte los buenos días antes que nadie.",
  },
  {
    id: "w-hill",
    zone: "world",
    title: "Estrella de la colina",
    message: "Detrás de cada colina hay algo bonito esperando. Hoy era esta estrellita.",
  },
  {
    id: "w-meadow",
    zone: "world",
    title: "Estrella del prado",
    message: "Estaba descansando en la hierba. Dice que le encanta que pases por aquí.",
  },
  {
    id: "h-window",
    zone: "house",
    title: "Estrella de la ventana",
    message: "Desde la ventana de la casita se ven las mejores noches. Esta estrella lo sabe.",
  },
  {
    id: "h-shelf",
    zone: "house",
    key: true,
    title: "Estrella llave · Los libros",
    message: "¡Una estrella llave! Estaba escondida entre los libros favoritos de la casita.",
    hint: "Una llave descansa entre los libros de la casita.",
  },
  {
    id: "g-bud",
    zone: "garden",
    title: "Estrella capullo",
    message: "Brotó entre los tulipanes. Huele a primavera y a tarde sin prisa.",
  },
  {
    id: "g-secret",
    zone: "garden",
    key: true,
    title: "Estrella llave · El jardín",
    message: "¡Otra estrella llave! Las flores la cuidaban en secreto para ti.",
    hint: "Otra llave se esconde donde más huele a flores.",
  },
  {
    id: "c-puff",
    zone: "clouds",
    title: "Estrella algodón",
    message: "Dormía sobre una nube con forma de oveja. Se despertó al sentirte cerca.",
  },
  {
    id: "c-rainbow",
    zone: "clouds",
    key: true,
    title: "Estrella llave · El arcoíris",
    message: "¡La tercera llave! Estaba al final del arcoíris, que es donde siempre hay tesoros.",
    hint: "La última llave brilla al final de un arcoíris.",
  },
  {
    id: "k-cup",
    zone: "cafe",
    title: "Estrella de azúcar",
    message: "Cayó dentro de una taza de té. Ahora todo sabe un poquito más dulce.",
  },
  {
    id: "k-menu",
    zone: "cafe",
    title: "Estrella del menú",
    message: "Era el postre del día: «Estrella con crema». Edición limitada, solo para ti.",
  },
  {
    id: "s-comet",
    zone: "stars",
    title: "Estrella fugaz",
    message: "¡Pasó volando! Pidió un deseo por ti antes de que pudieras parpadear.",
  },
];

export const TOTAL_STARS = STARS.length;
export const KEY_STARS = STARS.filter((s) => s.key);
export const TOTAL_KEYS = KEY_STARS.length;

export const starById = (id: string) => STARS.find((s) => s.id === id);
