import type { CancionAmbiental, ModoCancion } from "../types";
import { recurso } from "../utils/ruta";

/**
 * 🎵 CONFIGURACIÓN MUSICAL Y PLAYLIST CONTINUA
 */
export const PLAYLIST_POR_DEFECTO: ModoCancion[] = ["CHIPINQUE", "AFLICCION"];

export const CANCIONES: Record<ModoCancion, CancionAmbiental> = {
  CHIPINQUE: {
    src: recurso("chipinque.mp3"),
    titulo: "Cerraron Chipinque - José Madero",
    cita: "Y si se acaba el mundo hoy, qué bueno que contigo estoy.",
    autor: "José Madero",
    segundoInicio: 0,
  },
  AFLICCION: {
    src: recurso("afliccion.mp3"),
    titulo: "Nuestra Aflicción - PXNDX",
    cita: "Mírame a los ojos, no, no hay que llorar... ahora todo estará bien, por siempre estaré junto a ti.",
    autor: "PXNDX",
    segundoInicio: 0,
  },
};

export const VOLUMEN_INICIAL = 0.05;
export const VOLUMEN_FINAL = 0.65;
export const DURACION_FADE_MS = 3600;
export const PASO_FADE_MS = 100;

