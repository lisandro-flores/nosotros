import { recurso } from "../utils/ruta";
import contenidoMary from "./contenidoMary";

export interface FotoMary {
  id: string;
  src: string;
  thumb: string;
  w: number;
  h: number;
  orientacion: "vertical" | "horizontal";
  titulo: string;
  etiqueta: string;
  pie: string;
  destacada?: boolean;
}

const METADATOS_FOTOS: Record<string, { w: number; h: number; destacada?: boolean }> = {
  "01": { w: 720, h: 1280, destacada: true },
  "02": { w: 738, h: 1600 },
  "03": { w: 960, h: 1280 },
  "04": { w: 720, h: 1280 },
  "05": { w: 720, h: 1280 },
  "06": { w: 1280, h: 720 },
  "07": { w: 900, h: 1600 },
  "08": { w: 720, h: 1280 },
  "09": { w: 720, h: 1280 },
};

export const FOTOS_MARY: FotoMary[] = contenidoMary.fotos.map((foto) => {
  const metadatos = METADATOS_FOTOS[foto.id];
  if (!metadatos) {
    throw new Error(`Falta metadata visual para la foto ${foto.id} de mary-cumpleanos.json.`);
  }

  return {
    id: foto.id,
    src: recurso(foto.src),
    thumb: recurso(`mary/thumbs/${foto.id}.webp`),
    ...metadatos,
    orientacion: metadatos.h > metadatos.w ? "vertical" : "horizontal",
    titulo: foto.titulo,
    etiqueta: foto.etiqueta,
    pie: foto.pie,
  };
});
