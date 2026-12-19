import { recurso } from "../utils/ruta";

/**
 * Banda sonora del cortometraje efímero. La pista ya vive en /public.
 */
export const AUDIO_CINE = {
  src: recurso("noche-de-brujas.mp3"),
  titulo: "Noche de brujas",
  artista: "José Madero",
  duracionSeg: 268,
  volumenObjetivo: 0.78,
  fadeInMs: 2200,
  fadeOutMs: 3500,
} as const;

export type EfectoKenBurns = "zoom-in" | "zoom-out" | "pan-left" | "pan-right";

/** Uniones discriminadas: cada tipo de escena define exactamente sus campos. */
export type EscenaCine =
  | {
      id: string;
      tipo: "apertura";
      duracionMs: number;
      etiqueta: string;
      lineaPrincipal: string;
      lineaSecundaria: string;
      fotoFondoIndex?: number;
    }
  | {
      id: string;
      tipo: "verso";
      duracionMs: number;
      etiqueta?: string;
      texto: string;
      fraseDestacada?: string;
      fotoFondoIndex?: number;
    }
  | {
      id: string;
      tipo: "retrato";
      duracionMs: number;
      fotoIndex: number;
      kenBurns: EfectoKenBurns;
    }
  | {
      id: string;
      tipo: "interludio";
      duracionMs: number;
      etiqueta: string;
      palabras: string[];
      fotoFondoIndex?: number;
    }
  | {
      id: string;
      tipo: "deseo";
      duracionMs: number;
      etiqueta: string;
      titulo: string;
      instruccion: string;
      celebracion: string;
      fotoFondoIndex?: number;
    }
  | {
      id: string;
      tipo: "cierre";
      duracionMs: number;
      titulo: string;
      mensaje: string;
      firma: string;
      notaEfimera: string;
      fotoFondoIndex?: number;
    };

/** Cartel que antecede a la proyección: invita a subir el volumen y a pulsar reproducir. */
export const TELON_INICIAL = {
  etiqueta: "Proyección especial · Hoy",
  titulo: "Para Mary, en su día",
  subtitulo:
    "Una historia breve hecha de risas, fotos y buena compañía. Solo por hoy, como en el cine.",
  indicacionAudio: "Sube el volumen · Noche de brujas — José Madero",
  textoBoton: "Reproducir",
} as const;

/**
 * 16 escenas, ~110 s. Tono festivo, cálido y sobrio: celebramos que hoy es el
 * cumpleaños de Mary, sin romance y sin lenguaje de sitio web.
 */
export const ESCENAS_CINE: EscenaCine[] = [
  {
    id: "01-apertura",
    tipo: "apertura",
    duracionMs: 6500,
    etiqueta: "Proyección especial · Hoy",
    lineaPrincipal: "Hoy celebramos a Mary",
    lineaSecundaria: "Una noche de brujas, risas y buena compañía. Que empiece la función.",
    fotoFondoIndex: 0,
  },
  {
    id: "02-verso-uno",
    tipo: "verso",
    duracionMs: 7500,
    etiqueta: "Primer verso",
    texto:
      "Si hay algo que se agradece hoy es tu forma de estar: sencilla, alegre y siempre lista para un plan.",
    fraseDestacada: "Feliz cumpleaños, Mary.",
    fotoFondoIndex: 1,
  },
  {
    id: "03-verso-dos",
    tipo: "verso",
    duracionMs: 8000,
    etiqueta: "Segundo verso",
    texto:
      "Que esta noche traiga conversaciones largas, risas sin prisa y motivos nuevos para sonreír.",
    fraseDestacada: "Por un año lleno de cosas buenas.",
    fotoFondoIndex: 3,
  },
  {
    id: "04-retrato-01",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 0,
    kenBurns: "zoom-in",
  },
  {
    id: "05-retrato-02",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 1,
    kenBurns: "pan-left",
  },
  {
    id: "06-retrato-03",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 2,
    kenBurns: "zoom-out",
  },
  {
    id: "07-retrato-04",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 3,
    kenBurns: "pan-right",
  },
  {
    id: "08-interludio",
    tipo: "interludio",
    duracionMs: 7500,
    etiqueta: "Interludio · Lo que celebramos",
    palabras: [
      "Buena vibra",
      "Risa contagiosa",
      "Siempre auténtica",
      "Ganas de crecer",
      "Planes por venir",
    ],
    fotoFondoIndex: 5,
  },
  {
    id: "09-retrato-05",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 4,
    kenBurns: "zoom-in",
  },
  {
    id: "10-retrato-06",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 5,
    kenBurns: "pan-left",
  },
  {
    id: "11-retrato-07",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 6,
    kenBurns: "zoom-out",
  },
  {
    id: "12-retrato-08",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 7,
    kenBurns: "pan-right",
  },
  {
    id: "13-retrato-09",
    tipo: "retrato",
    duracionMs: 6200,
    fotoIndex: 8,
    kenBurns: "zoom-in",
  },
  {
    id: "14-dedicatoria",
    tipo: "verso",
    duracionMs: 8500,
    etiqueta: "Dedicación",
    texto:
      "Por tu manera de hacer más ligero cualquier encuentro, por tu risa y por estar siempre con la puerta abierta. Hoy va por ti.",
    fraseDestacada: "¡Feliz día, Mary!",
    fotoFondoIndex: 8,
  },
  {
    id: "15-deseo",
    tipo: "deseo",
    duracionMs: 8000,
    etiqueta: "El deseo · Sopla las velas",
    titulo: "Pide tu deseo",
    instruccion: "Toma aire y sopla las velas: lo que pidas ahora mismo va en camino.",
    celebracion: "¡Feliz cumpleaños! Que sigan los buenos momentos.",
    fotoFondoIndex: 7,
  },
  {
    id: "16-cierre",
    tipo: "cierre",
    duracionMs: 9500,
    titulo: "Fin de la función",
    mensaje:
      "Gracias por hacer de este día una razón para reunirnos y celebrar. Que venga un año de salud, calma y planes bonitos.",
    firma: "Lisandro",
    notaEfimera:
      "Este instante se queda en el recuerdo, no en la pantalla: la proyección se disuelve al terminar.",
    fotoFondoIndex: 0,
  },
];

export const DURACION_TOTAL_CINE_MS: number = ESCENAS_CINE.reduce(
  (acc, escena) => acc + escena.duracionMs,
  0,
);

/**
 * Progreso [0, 1] del cortometraje a partir de la escena actual y la fracción
 * transcurrida dentro de ella. Siempre creciente, con clamping seguro.
 */
export function calcularProgresoCine(indiceEscena: number, fraccionEscena: number): number {
  if (indiceEscena < 0) return 0;
  if (indiceEscena >= ESCENAS_CINE.length) return 1;

  const fraccion = Math.min(1, Math.max(0, fraccionEscena));
  let sumaPrevias = 0;
  for (let indice = 0; indice < indiceEscena; indice += 1) {
    sumaPrevias += ESCENAS_CINE[indice]!.duracionMs;
  }

  const duracionActual = ESCENAS_CINE[indiceEscena]!.duracionMs;
  const progreso = (sumaPrevias + fraccion * duracionActual) / DURACION_TOTAL_CINE_MS;
  return Math.min(1, Math.max(0, progreso));
}
