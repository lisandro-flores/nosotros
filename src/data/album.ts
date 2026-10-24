import type { CapituloAlbum, FotoPlana, Recuerdo } from "../types";
import { recurso } from "../utils/ruta";

/**
 * 📸 RECUERDOS DESTACADOS (POLAROIDS DE LA HISTORIA)
 */
export const RECUERDOS: Recuerdo[] = [
  {
    src: recurso("foto1.webp"),
    fecha: "Junio 2023",
    titulo: "Al principio",
    pie: "Tu cabeza en mi hombro y esa sonrisa. Desde entonces me sentía en casa contigo.",
  },
  {
    src: recurso("foto2.webp"),
    fecha: "Julio 2023",
    titulo: "El mirador",
    pie: "Con todo el cielo y las montañas enfrente, yo solo te miraba a ti.",
  },
  {
    src: recurso("foto3.webp"),
    fecha: "Diciembre 2023",
    titulo: "Una noche cualquiera",
    pie: "No hacía falta un plan: contigo hasta una noche cualquiera se volvía especial.",
  },
  {
    src: recurso("foto4.webp"),
    fecha: "Junio 2024",
    titulo: "Tú y yo",
    pie: "Me encanta cómo te ríes y cómo me haces querer ser mejor.",
  },
];

/**
 * 📸 ÁLBUM COMPLETO POR CAPÍTULOS (39 FOTOS)
 */
export const ALBUM: CapituloAlbum[] = [
  {
    titulo: "Los primeros días",
    fecha: "Junio 2023",
    frase: "Cuando todo era nuevo y yo ya no quería irme.",
    fotos: [
      { id: "01", w: 360, h: 640 },
      { id: "02", w: 360, h: 640 },
      { id: "03", w: 360, h: 640 },
      { id: "04", w: 360, h: 640 },
      { id: "05", w: 360, h: 640 },
      { id: "06", w: 360, h: 640 },
    ],
  },
  {
    titulo: "Aventura en las montañas",
    fecha: "Julio 2023",
    frase: "Contigo hasta el fin del camino es mi parte favorita.",
    fotos: [
      { id: "07", w: 360, h: 640 },
      { id: "08", w: 360, h: 640 },
      { id: "09", w: 360, h: 640 },
      { id: "10", w: 360, h: 640 },
      { id: "11", w: 360, h: 640 },
      { id: "12", w: 360, h: 640 },
      { id: "13", w: 360, h: 640 },
      { id: "14", w: 360, h: 640 },
      { id: "15", w: 360, h: 640 },
      { id: "16", w: 360, h: 640 },
      { id: "17", w: 360, h: 640 },
      { id: "18", w: 360, h: 640 },
    ],
  },
  {
    titulo: "Entre risas y cafés",
    fecha: "Septiembre – Noviembre 2023",
    frase: "Los días normales que contigo se sienten especiales.",
    fotos: [
      { id: "19", w: 360, h: 640 },
      { id: "20", w: 360, h: 640 },
      { id: "21", w: 360, h: 640 },
      { id: "22", w: 640, h: 360 },
      { id: "23", w: 360, h: 640 },
      { id: "24", w: 640, h: 360 },
      { id: "25", w: 360, h: 640 },
    ],
  },
  {
    titulo: "Noches iluminadas",
    fecha: "Diciembre 2023",
    frase: "Una noche, muchas luces y tú de lo más bonito.",
    fotos: [
      { id: "26", w: 640, h: 360 },
      { id: "27", w: 640, h: 360 },
      { id: "28", w: 360, h: 640 },
      { id: "29", w: 360, h: 640 },
      { id: "30", w: 640, h: 360 },
      { id: "31", w: 640, h: 360 },
      { id: "32", w: 640, h: 360 },
    ],
  },
  {
    titulo: "Seguimos sumando",
    fecha: "2024 – 2026",
    frase: "Y todavía quiero coleccionar muchos más.",
    fotos: [
      { id: "33", w: 360, h: 640 },
      { id: "34", w: 360, h: 640 },
      { id: "35", w: 360, h: 640 },
      { id: "36", w: 360, h: 640 },
      { id: "37", w: 360, h: 640 },
      { id: "38", w: 480, h: 640 },
      { id: "39", w: 640, h: 296 },
    ],
  },
];

export const TEXTO_ALBUM_TITULO = "Nuestro álbum";
export const TEXTO_ALBUM_SUBTITULO = "Todo lo que hemos vivido, en un solo lugar";
export const TEXTO_ABRIR_ALBUM = "Ver álbum";
export const TEXTO_VOLVER_CARTA = "Volver a nuestra historia";

/** Lista plana de todas las fotos del álbum para visor y epílogo */
export const FOTOS_PLANAS: FotoPlana[] = ALBUM.flatMap((cap) =>
  cap.fotos.map((f) => ({ ...f, capitulo: cap.titulo, fecha: cap.fecha, frase: cap.frase })),
);

export const INICIO_CAPITULO: number[] = ALBUM.map((_, i) =>
  ALBUM.slice(0, i).reduce((suma, c) => suma + c.fotos.length, 0),
);

