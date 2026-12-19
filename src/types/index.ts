/**
 * 📦 TIPOS E INTERFACES DE LA PROPUESTA DE CUMPLEAÑOS
 */

export type Fase = "bloqueado" | "transicionando" | "abierto";
export type SeccionCumpleanos = "mensaje" | "especial" | "recuerdos" | "deseo";
export type Vista = "celebracion" | "album";
export type IconoCualidad = "sun" | "smile" | "star" | "compass" | "sparkles";

export interface CualidadEspecial {
  id: string;
  titulo: string;
  descripcion: string;
  etiqueta: string;
  icono: IconoCualidad;
  acento: "miel" | "coral" | "salvia";
  destacado?: boolean;
}

export interface Recuerdo {
  src: string;
  fecha: string;
  etiqueta: string;
  titulo: string;
  pie: string;
}

export interface FotoAlbum {
  id: string;
  src: string;
  thumb: string;
  w: number;
  h: number;
  orientacion: "vertical" | "horizontal";
  titulo: string;
  etiqueta: string;
  pie: string;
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
