/**
 * 📦 TIPOS E INTERFACES DE LA APLICACIÓN
 */

export type ModoCancion = "CHIPINQUE" | "AFLICCION";

export interface CancionAmbiental {
  src: string;
  titulo: string;
  cita: string;
  autor: string;
  segundoInicio: number;
}

export interface Recuerdo {
  src: string;
  fecha: string;
  titulo?: string;
  pie: string;
}

export interface FotoAlbum {
  id: string;
  w: number;
  h: number;
  nota?: string;
}

export interface CapituloAlbum {
  titulo: string;
  fecha: string;
  frase: string;
  fotos: FotoAlbum[];
}

export interface FotoPlana extends FotoAlbum {
  capitulo: string;
  fecha: string;
  frase: string;
}

export type Fase = "bloqueado" | "transicionando" | "abierto";
export type Vista = "historia" | "album";
export type CapituloHistoria = "carta" | "recuerdos" | "pregunta";

export interface ProgresoAudio {
  actual: number;
  duracion: number;
}
