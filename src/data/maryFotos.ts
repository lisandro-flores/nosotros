import { recurso } from "../utils/ruta";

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

/**
 * Nueve fotografías reales de Mary, medida exacta y pie festivo.
 * Tono: celebración de cumpleaños y aprecio genuino, sin romance.
 */
export const FOTOS_MARY: FotoMary[] = [
  {
    id: "01",
    src: recurso("mary/01.webp"),
    thumb: recurso("mary/thumbs/01.webp"),
    w: 960,
    h: 1280,
    orientacion: "vertical",
    titulo: "Mary, radiante como siempre",
    etiqueta: "Retrato del día",
    pie: "Tu sonrisa ilumina cualquier reunión; hoy celebramos a quien la reparte con tanta naturalidad.",
    destacada: true,
  },
  {
    id: "02",
    src: recurso("mary/02.webp"),
    thumb: recurso("mary/thumbs/02.webp"),
    w: 720,
    h: 1280,
    orientacion: "vertical",
    titulo: "Energía que contagia",
    etiqueta: "Buena vibra",
    pie: "Se nota cuando llegas: el ambiente se vuelve más ligero y las risas aparecen sin esfuerzo.",
  },
  {
    id: "03",
    src: recurso("mary/03.webp"),
    thumb: recurso("mary/thumbs/03.webp"),
    w: 720,
    h: 1280,
    orientacion: "vertical",
    titulo: "Charlas que se quedan",
    etiqueta: "Momentos compartidos",
    pie: "De esas conversaciones que uno recuerda mucho después, por lo sinceras y divertidas.",
  },
  {
    id: "04",
    src: recurso("mary/04.webp"),
    thumb: recurso("mary/thumbs/04.webp"),
    w: 664,
    h: 1440,
    orientacion: "vertical",
    titulo: "Siempre tú, sin pretensiones",
    etiqueta: "Estilo propio",
    pie: "Tu forma de ser, auténtica y serena, hace que cualquier plan valga la pena.",
  },
  {
    id: "05",
    src: recurso("mary/05.webp"),
    thumb: recurso("mary/thumbs/05.webp"),
    w: 720,
    h: 1280,
    orientacion: "vertical",
    titulo: "Hoy toca celebrarte",
    etiqueta: "Sonrisa festiva",
    pie: "Un día para agradecer tu buena compañía y desearte lo mejor en esta nueva etapa.",
  },
  {
    id: "06",
    src: recurso("mary/06.webp"),
    thumb: recurso("mary/thumbs/06.webp"),
    w: 1280,
    h: 720,
    orientacion: "horizontal",
    titulo: "Mirando hacia adelante",
    etiqueta: "Panorama",
    pie: "Que vengan muchos paisajes nuevos, planes bonitos y razones de sobra para sonreír.",
  },
  {
    id: "07",
    src: recurso("mary/07.webp"),
    thumb: recurso("mary/thumbs/07.webp"),
    w: 810,
    h: 1440,
    orientacion: "vertical",
    titulo: "Calma y buena compañía",
    etiqueta: "Presencia",
    pie: "Se agradece tu forma de escuchar y de hacer sentir cómodos a quienes te rodean.",
  },
  {
    id: "08",
    src: recurso("mary/08.webp"),
    thumb: recurso("mary/thumbs/08.webp"),
    w: 720,
    h: 1280,
    orientacion: "vertical",
    titulo: "Brindo por ti",
    etiqueta: "Día de fiesta",
    pie: "Por tu alegría, tus metas y todo lo bueno que traes contigo. ¡Feliz cumpleaños!",
  },
  {
    id: "09",
    src: recurso("mary/09.webp"),
    thumb: recurso("mary/thumbs/09.webp"),
    w: 720,
    h: 1280,
    orientacion: "vertical",
    titulo: "Que sigan los buenos momentos",
    etiqueta: "Gran final",
    pie: "Ojalá este nuevo año te sorprenda con salud, calma y proyectos que te ilusionen.",
  },
];
