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
    cita: "Regresa a casa, por favor... que el sol se lleve la sombra.",
    autor: "José Madero",
    segundoInicio: 0,
  },
  AFLICCION: {
    src: recurso("afliccion.mp3"),
    titulo: "Nuestra Aflicción - PXNDX",
    cita: "Me haría feliz que mi cantar te haga sentir muy especial... y así juntos envejecer.",
    autor: "PXNDX",
    segundoInicio: 0,
  },
};

export const VOLUMEN_INICIAL = 0.05;
export const VOLUMEN_FINAL = 0.65;
export const DURACION_FADE_MS = 3600;
export const PASO_FADE_MS = 100;

