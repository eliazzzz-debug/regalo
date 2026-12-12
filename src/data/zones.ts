import type { Point, ZoneId } from "../types";

export interface ZoneDef {
  id: ZoneId;
  name: string;
  tagline: string;
  description: string;
}

export const ZONES: ZoneDef[] = [
  {
    id: "house",
    name: "La casita",
    tagline: "Conoce a sus habitantes",
    description:
      "Un hogar calentito donde viven Chiikawa, Hachiware y Usagi. Toca a cada uno para conocerlos mejor.",
  },
  {
    id: "garden",
    name: "El jardín",
    tagline: "Flores y un cofre sorpresa",
    description:
      "Planta flores, persigue mariposas y abre el cofre que alguien enterró cerca de los tulipanes.",
  },
  {
    id: "clouds",
    name: "Las nubes",
    tagline: "Atrapa corazones",
    description: "Un cielo de algodón donde flotan corazones. ¿Cuántos puedes atrapar en 30 segundos?",
  },
  {
    id: "stars",
    name: "Estrellas y recuerdos",
    tagline: "Constelación y diario",
    description: "Tu constelación de estrellas encontradas y un diario para guardar los mejores momentos.",
  },
  {
    id: "cafe",
    name: "Café kawaii",
    tagline: "Postres y juego de memoria",
    description: "Pide un postre, charla con los camareros y desafía tu memoria con las cartas del café.",
  },
  {
    id: "secret",
    name: "Habitación secreta",
    tagline: "Solo para quien encuentra las llaves",
    description: "Una puerta escondida que solo se abre con las tres estrellas llave.",
  },
];

export const zoneById = (id: ZoneId) => ZONES.find((z) => z.id === id)!;

/* Posiciones (en %) de cada rincón sobre el mapa. Móvil = pantalla vertical. */
interface Layout {
  desktop: Point;
  mobile: Point;
}

export const HOTSPOT_LAYOUT: Record<ZoneId, Layout> = {
  clouds: { desktop: { x: 48, y: 31 }, mobile: { x: 30, y: 24 } },
  stars: { desktop: { x: 80, y: 28 }, mobile: { x: 73, y: 33 } },
  house: { desktop: { x: 19, y: 52 }, mobile: { x: 28, y: 46 } },
  cafe: { desktop: { x: 63, y: 56 }, mobile: { x: 72, y: 56 } },
  garden: { desktop: { x: 38, y: 76 }, mobile: { x: 29, y: 68 } },
  secret: { desktop: { x: 86, y: 74 }, mobile: { x: 73, y: 79 } },
};

export const WORLD_STAR_LAYOUT: Record<string, Layout> = {
  "w-sun": { desktop: { x: 12, y: 20 }, mobile: { x: 11, y: 14 } },
  "w-hill": { desktop: { x: 67, y: 88 }, mobile: { x: 52, y: 62 } },
  "w-meadow": { desktop: { x: 95, y: 49 }, mobile: { x: 93, y: 67 } },
};
