import { recurso } from "../utils/ruta";
import contenidoMary, { type EscenaContenidoMary } from "./contenidoMary";

/**
 * Banda sonora del cortometraje efímero. La pista ya vive en /public.
 */
export const AUDIO_CINE = {
  src: recurso("noche-de-brujas.mp3"),
  ...contenidoMary.bandaSonora,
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

export const PERSONALIZACION_CINE = contenidoMary.personalizacion;
export const INTERFAZ_CINE = contenidoMary.interfaz;

/** Cartel que antecede a la proyección: invita a subir el volumen y a pulsar reproducir. */
export const TELON_INICIAL = contenidoMary.telonInicial;

/**
 * 16 escenas, ~110 s. Tono festivo, cálido y sobrio: celebramos que hoy es el
 * cumpleaños de Mary, sin romance y sin lenguaje de sitio web.
 */
function campoRequerido<T>(valor: T | undefined, id: string, campo: string): T {
  if (valor === undefined) {
    throw new Error(`La escena "${id}" necesita el campo "${campo}" en mary-cumpleanos.json.`);
  }
  return valor;
}

function validarDuracion(escena: EscenaContenidoMary): number {
  if (!Number.isFinite(escena.duracionMs) || escena.duracionMs <= 0) {
    throw new Error(`La escena "${escena.id}" tiene una duración inválida.`);
  }
  return escena.duracionMs;
}

function validarIndiceFoto(escena: EscenaContenidoMary, campo: string, indice: number): number {
  if (
    !Number.isInteger(indice) ||
    indice < 0 ||
    indice >= contenidoMary.fotos.length
  ) {
    throw new Error(`La escena "${escena.id}" tiene un índice de foto inválido en "${campo}".`);
  }
  return indice;
}

function validarEfectoKenBurns(escena: EscenaContenidoMary): EfectoKenBurns {
  switch (escena.kenBurns) {
    case "zoom-in":
    case "zoom-out":
    case "pan-left":
    case "pan-right":
      return escena.kenBurns;
    default:
      throw new Error(`La escena "${escena.id}" tiene un efecto Ken Burns inválido.`);
  }
}

function convertirEscena(escena: EscenaContenidoMary): EscenaCine {
  const duracionMs = validarDuracion(escena);
  const fotoFondoIndex = escena.fotoFondoIndex === undefined
    ? undefined
    : validarIndiceFoto(escena, "fotoFondoIndex", escena.fotoFondoIndex);

  switch (escena.tipo) {
    case "apertura":
      return {
        id: escena.id,
        tipo: "apertura",
        duracionMs,
        etiqueta: escena.etiqueta ?? "",
        lineaPrincipal: campoRequerido(escena.lineaPrincipal, escena.id, "lineaPrincipal"),
        lineaSecundaria: campoRequerido(escena.lineaSecundaria, escena.id, "lineaSecundaria"),
        fotoFondoIndex,
      };
    case "verso":
      return {
        id: escena.id,
        tipo: "verso",
        duracionMs,
        etiqueta: escena.etiqueta,
        texto: campoRequerido(escena.texto, escena.id, "texto"),
        fraseDestacada: escena.fraseDestacada,
        fotoFondoIndex,
      };
    case "retrato":
      return {
        id: escena.id,
        tipo: "retrato",
        duracionMs,
        fotoIndex: validarIndiceFoto(
          escena,
          "fotoIndex",
          campoRequerido(escena.fotoIndex, escena.id, "fotoIndex"),
        ),
        kenBurns: validarEfectoKenBurns(escena),
      };
    case "interludio":
      return {
        id: escena.id,
        tipo: "interludio",
        duracionMs,
        etiqueta: campoRequerido(escena.etiqueta, escena.id, "etiqueta"),
        palabras: campoRequerido(escena.palabras, escena.id, "palabras"),
        fotoFondoIndex,
      };
    case "deseo":
      return {
        id: escena.id,
        tipo: "deseo",
        duracionMs,
        etiqueta: campoRequerido(escena.etiqueta, escena.id, "etiqueta"),
        titulo: campoRequerido(escena.titulo, escena.id, "titulo"),
        instruccion: campoRequerido(escena.instruccion, escena.id, "instruccion"),
        celebracion: campoRequerido(escena.celebracion, escena.id, "celebracion"),
        fotoFondoIndex,
      };
    case "cierre":
      return {
        id: escena.id,
        tipo: "cierre",
        duracionMs,
        titulo: campoRequerido(escena.titulo, escena.id, "titulo"),
        mensaje: campoRequerido(escena.mensaje, escena.id, "mensaje"),
        firma: campoRequerido(escena.firma, escena.id, "firma"),
        notaEfimera: campoRequerido(escena.notaEfimera, escena.id, "notaEfimera"),
        fotoFondoIndex,
      };
    default:
      throw new Error(`La escena "${escena.id}" tiene un tipo desconocido: "${escena.tipo}".`);
  }
}

export const ESCENAS_CINE: EscenaCine[] = contenidoMary.escenas.map(convertirEscena);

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
