/**
 * 📖 DIARIO DE RECUERDOS
 * Cambia aquí las páginas iniciales (fecha en formato AAAA-MM-DD).
 * También se pueden editar desde la propia página: los cambios se guardan en el navegador.
 * art: "picnic" | "stars" | "rain" | "cake" | "flowers" | "sleep"
 * tone: "lav" | "blush" | "cielo" | "butter"
 */
export type JournalArtKind = "picnic" | "stars" | "rain" | "cake" | "flowers" | "sleep";
export type JournalTone = "lav" | "blush" | "cielo" | "butter";

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  text: string;
  art: JournalArtKind;
  tone: JournalTone;
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "j1",
    date: "2025-03-14",
    title: "Picnic entre nubes",
    text: "Llevamos mantel de cuadros, fresas y un termo de té. Se nos voló una servilleta y la perseguimos riendo media hora. Perfecto.",
    art: "picnic",
    tone: "blush",
  },
  {
    id: "j2",
    date: "2025-05-02",
    title: "La noche de las estrellas",
    text: "Nos quedamos mirando el cielo hasta que alguien contó cuarenta y siete. Creo que había una más escondida, solo para ti.",
    art: "stars",
    tone: "lav",
  },
  {
    id: "j3",
    date: "2025-06-21",
    title: "Tarde de lluvia",
    text: "Paraguas pequeños, charcos grandes y una manta compartida. La lluvia suena mejor cuando hay con quién escucharla.",
    art: "rain",
    tone: "cielo",
  },
  {
    id: "j4",
    date: "2025-08-09",
    title: "El pastel de cumpleaños",
    text: "Salió un poco torcido, pero con tanta crema que nadie se quejó. La vela de en medio se apagó sola: un deseo guardado.",
    art: "cake",
    tone: "butter",
  },
  {
    id: "j5",
    date: "2025-10-18",
    title: "Flores para ti",
    text: "Encontramos un rincón lleno de margaritas. Hicimos una corona y hubo desfile oficial. Ganaste tú, por unanimidad.",
    art: "flowers",
    tone: "blush",
  },
  {
    id: "j6",
    date: "2025-12-24",
    title: "Siesta en la casita",
    text: "Chimenea apagada, pijamas calentitos y cero prisa. Me dormí escuchando que alguien susurraba «gracias por existir».",
    art: "sleep",
    tone: "lav",
  },
];
