import type { CapituloAlbum, CualidadEspecial, FotoPlana, Recuerdo } from "../types";
import { FOTOS_MARY } from "./maryFotos";

/**
 * 🎂 CONTENIDO CENTRAL DE LA PROPUESTA DE CUMPLEAÑOS
 * Edita aquí nombres, carta, cualidades, deseos y recuerdos en un solo lugar.
 * Tono 100% festivo, de aprecio genuino y buenos deseos (sin romance).
 */

export const NOMBRE_FESTEJADA = "Mary";
export const FIRMA_AUTOR = "Lisandro";

// Acto 1 — Apertura del recorrido cinematográfico
export const ETIQUETA_PORTADA = "Celebración de cumpleaños";
export const TITULO_PORTADA = `¡Feliz cumpleaños, ${NOMBRE_FESTEJADA}!`;
export const SUBTITULO_PORTADA =
  "Hoy es tu cumpleaños, Mary: un gran día para celebrar tu vida, tu alegría y todo lo especial que eres.";
export const FRASES_ROTATIVAS_HOY: string[] = [
  "Hoy celebramos tu día",
  "Un cumpleaños lleno de alegría",
  "Que sobren motivos para brindar",
  "Tu día, tus mejores momentos",
];
export const TEXTO_BOTON_ABRIR = "Abrir felicitación";
export const TEXTO_BOTON_CONFETI = "Lanzar confeti";
export const TEXTO_BOTON_RECORRIDO = "Comenzar el recorrido";
export const TEXTO_BOTON_SALTAR_INTRO = "Ir directo";
export const TEXTO_PROLOGO_TRANSICION =
  "Ponte cómoda y disfruta... hoy es tu cumpleaños y vamos a celebrarte como mereces.";

// Calibración de tiempos del recorrido (Modo Cine y carta progresiva)
export const MODO_AUTOMATICO_INICIAL = true;
export const DURACION_TRANSICION_MS = 4000;
export const DURACION_FADE_OVERLAY_MS = 900;
export const TIEMPO_POR_PARRAFO_MS = 6500;
export const TIEMPO_LECTURA_FIRMA_MS = 2800;
export const VELOCIDAD_AUTOSCROLL_PX_SEG = 52;
export const PAUSA_EN_CADA_FOTO_MS = 3800;

// Acto 2 — Carta de felicitación
export const CARTA_ETIQUETA = "Edición especial · Tu día";
export const CARTA_SALUDO = `Hola, ${NOMBRE_FESTEJADA}:`;
export const CARTA_PARRAFOS: string[] = [
  "Hoy es tu cumpleaños, Mary, y quería tomarme un momento para felicitarte como se debe y desearte un día lleno de alegría, calma y buenos momentos.",
  "Eres una persona genuinamente especial: se nota en tu forma de ser, en tu energía y en lo bonito que se siente compartir el tiempo contigo. No todo el mundo deja esa huella tan auténtica en quienes tiene alrededor.",
  "Ojalá este nuevo año de vida te traiga proyectos que te ilusionen, metas cumplidas, mucha salud y motivos de sobra para seguir sonriendo tal como eres.",
];
export const FRASES_DESTACADAS: string[] = [
  "persona genuinamente especial",
  "huella tan auténtica",
  "nuevo año de vida",
];
export const CARTA_DESPEDIDA = "Con mucho aprecio y los mejores deseos,";

// Acto 3 — Lo que te hace especial (Bento Grid)
export const SECCION_ESPECIAL_ETIQUETA = "Motivos para celebrar";
export const SECCION_ESPECIAL_TITULO = "Lo que te hace tan especial";
export const SECCION_ESPECIAL_SUBTITULO =
  "Pequeños detalles de tu forma de ser que hacen que cualquier día sea mejor.";

export const CUALIDADES_ESPECIALES: CualidadEspecial[] = [
  {
    id: "energia",
    etiqueta: "Tu esencia",
    titulo: "Tu buena vibra ilumina el ambiente",
    descripcion:
      "Tienes una forma natural de hacer que las pláticas sean ligeras, honestas y memorables.",
    icono: "sun",
    acento: "miel",
    destacado: true,
  },
  {
    id: "sonrisa",
    etiqueta: "Alegría",
    titulo: "Risa contagiosa",
    descripcion:
      "Hasta en días ocupados sabes encontrar un detalle gracioso que cambia por completo el ánimo.",
    icono: "smile",
    acento: "coral",
  },
  {
    id: "autenticidad",
    etiqueta: "Carácter",
    titulo: "Siempre auténtica",
    descripcion:
      "Se agradece muchísimo tratar con alguien real, transparente y fiel a lo que piensa.",
    icono: "star",
    acento: "salvia",
  },
  {
    id: "camino",
    etiqueta: "Impulso",
    titulo: "Ganas de crecer",
    descripcion:
      "Admiro cómo avanzas hacia lo que te propones con paciencia, carácter y dedicación.",
    icono: "compass",
    acento: "miel",
  },
  {
    id: "presencia",
    etiqueta: "Presencia",
    titulo: "Alguien en quien da gusto confiar",
    descripcion:
      "Escuchas de verdad, acompañas con respeto y haces sentir bienvenidos a quienes te rodean.",
    icono: "sparkles",
    acento: "salvia",
    destacado: true,
  },
];

export const DESEO_TARJETA_TITULO = "Deseo sorpresa de cumpleaños";
export const DESEO_TARJETA_BOTON = "Descubrir otro deseo";
export const DESEOS_SORPRESA: string[] = [
  "Que este año te sorprenda con noticias bonitas que ni siquiera esperabas.",
  "Que nunca te falten viajes, cafés tranquilos, buena música y planes que disfrutes al máximo.",
  "Que cada meta que te propongas encuentre camino abierto y personas buenas sumando contigo.",
  "Que tengas salud, paz mental y muchísimas razones para celebrar todo el año.",
  "Que nunca pierdas esa chispa tan tuya que hace especial cada momento compartido.",
];

// Acto 4 — Recuerdos destacados (Polaroids festivas) y álbum completo
export const SECCION_RECUERDOS_ETIQUETA = "Galería de momentos";
export const SECCION_RECUERDOS_TITULO = "Instantes para recordar";
export const SECCION_RECUERDOS_SUBTITULO =
  "Nueve fotos, muchas sonrisas y un motivo especial para celebrar: hoy es tu cumpleaños.";

export const RECUERDOS: Recuerdo[] = FOTOS_MARY.slice(0, 4).map((foto) => ({
  src: foto.src,
  fecha: "Hoy",
  etiqueta: foto.etiqueta,
  titulo: foto.titulo,
  pie: foto.pie,
}));

export const ALBUM: CapituloAlbum[] = [
  {
    titulo: "Fotos para celebrar a Mary",
    fecha: "Hoy es tu cumpleaños",
    frase: "Nueve momentos para celebrar tu día y todo lo bueno que compartes.",
    fotos: FOTOS_MARY.map((foto) => ({
      id: foto.id,
      src: foto.src,
      thumb: foto.thumb,
      w: foto.w,
      h: foto.h,
      orientacion: foto.orientacion,
      titulo: foto.titulo,
      etiqueta: foto.etiqueta,
      pie: foto.pie,
    })),
  },
];

export const TEXTO_ALBUM_TITULO = "Álbum de momentos";
export const TEXTO_ALBUM_SUBTITULO = "Recuerdos reunidos para celebrar tu día";
export const TEXTO_ABRIR_ALBUM = "Ver álbum completo";
export const TEXTO_VOLVER_CELEBRACION = "Volver a la felicitación";

export const FOTOS_PLANAS: FotoPlana[] = ALBUM.flatMap((cap) =>
  cap.fotos.map((f) => ({ ...f, capitulo: cap.titulo, fecha: cap.fecha, frase: cap.frase })),
);

export const INICIO_CAPITULO: number[] = ALBUM.map((_, i) =>
  ALBUM.slice(0, i).reduce((suma, c) => suma + c.fotos.length, 0),
);

// Acto 5 — Pastel interactivo y brindis final
export const PASTEL_CONFIG = {
  etiqueta: "El momento del deseo",
  titulo: "Pide un deseo y sopla las velas",
  subtitulo: "Toca cada vela para apagarla o usa el botón de abajo para soplarlas todas juntas.",
  botonSoplar: "Pedir un deseo y soplar las velas",
  botonReencender: "Volver a encender las velas",
  brindisTitulo: `¡Que se cumpla tu deseo, ${NOMBRE_FESTEJADA}!`,
  brindisMensaje:
    "Que disfrutes muchísimo tu día, rodeada de buena energía y de todo lo que te hace feliz. ¡Muy feliz cumpleaños!",
} as const;

export const TEXTO_PIE = `Hecho con mucho aprecio para celebrar que hoy es el cumpleaños de ${NOMBRE_FESTEJADA} ✨`;
