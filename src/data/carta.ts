/**
 * ✉️ TEXTOS PERSONALES Y TIEMPOS DE LA EXPERIENCIA NARRATIVA
 */

// Modo carta física + QR:
// Si es true, la web asume que ella ya leyó la carta escrita a mano y escaneó el QR,
// pasando directo de la bienvenida musical a los recuerdos (sin sobre/sello digital intermedio).
export const CARTA_ESCRITA_A_MANO = true;

// Pantalla de bienvenida inicial (conecta con la carta escrita a mano)
export const TEXTO_BIENVENIDA =
  "El papel se me quedó corto para todo lo que hemos vivido, así que hice este lugar para nosotros.";
export const TEXTO_BOTON_BIENVENIDA = "Abrir nuestra historia";

// Susurro en penumbra durante la transición de apertura (Fase 2)
export const TEXTO_PROLOGO_TRANSICION =
  "Sube un poquito el volumen y entra despacio... todo esto nació solo para ti.";

// Contenido de la carta (guía para escribir a mano y respaldo en la web)
export const CARTA_SALUDO = "Mi Mary,";
export const CARTA_PARRAFOS: string[] = [
  "Hoy no te escribo por costumbre ni por compromiso: te escribo porque hoy te elijo. Hoy, mañana y en cada paso del camino.",
  "No quiero borrar lo que hemos vivido ni hacer como si nada hubiera pasado. Quiero aprender de lo que fue, reconocer lo que pude hacer mejor y construir contigo una etapa más bonita, más consciente y más nuestra.",
  "Esto nace 100% de mí. Quiero demostrarte con hechos que puedo estar presente, escucharte y darte el lugar que mereces. Estás en mis planes, Mary, y quiero que lo sepas de la forma más sincera.",
];
export const CARTA_DESPEDIDA = "Con todo mi cariño,";
export const CARTA_FIRMA = "Lisandro";
export const CARTA_POSDATA_QR =
  "P.D. El papel no alcanzaba para guardar nuestros recuerdos, así que preparé algo más para ti. Escanea este código con calma ❤️";
export const CARTA_SELLO = "L & M";

// Frases que reciben el trazo animado dorado al revelarse (y sugeridas para subrayar a mano)
export const FRASES_SUBRAYADAS: string[] = [
  "hoy te elijo",
  "construir contigo una etapa más bonita",
  "Estás en mis planes",
];

// La gran pregunta (Clímax)
export const TEXTO_INTRO_PREGUNTA =
  "No quiero fingir que nuestra historia empieza desde cero. Quiero volver a elegirte, reconocer lo que debemos hacer mejor y construir contigo una nueva etapa, con hechos y con el corazón...";
export const TEXTO_PREGUNTA = "¿Quieres que volvamos a ser novios y construyamos esta nueva etapa juntos?";
export const TEXTO_BOTON_SI = "Te vuelvo a elegir ❤️";
export const TEXTO_BOTON_PENSAR = "Prefiero pensarlo...";
export const FRASES_PENSAR: string[] = [
  "Tómate tu tiempo; quiero que lo sientas de verdad ❤️",
  "No tienes que responder con prisa. Estoy aquí para escucharte.",
  "Escucha la canción y piensa en nosotros con calma ❤️",
];

// Mensaje de la promesa tras decir que sí (accesible a demanda)
export const TEXTO_FINAL_TITULO = "Gracias por volver a elegirme ❤️";
export const TEXTO_FINAL =
  "Prometo estar presente, escucharte y demostrarte con hechos que podemos construir algo bonito. Quédate viendo nuestros recuerdos mientras termina nuestra canción...";

// Epílogo de película al terminar la pista musical
export const TEXTO_EPILOGO_ETIQUETA = "Día 1 · Volver a elegirnos";
export const TEXTO_EPILOGO_TITULO = "Terminó la canción, pero esta nueva etapa apenas comienza";
export const TEXTO_EPILOGO_MENSAJE =
  "Gracias por volver a elegirme. Cuando terminemos esta historia, quiero escucharte y hablar contigo con calma, porque esto quiero construirlo de verdad contigo.";

// Tiempos y calibraciones narrativas (ms)
export const DURACION_TRANSICION_MS = 4200; // fase de transición pausada para escuchar la entrada
export const DURACION_FADE_OVERLAY_MS = 1600; // fundido a negro suave
export const MODO_AUTOMATICO_INICIAL = true;
export const TIEMPO_ABRIR_SOBRE_MS = 3800; // pausa antes de abrir el sobre L & M
export const TIEMPO_POR_PARRAFO_MS = 9800; // tiempo de lectura pausado de cada párrafo (~40 palabras)
export const TIEMPO_LECTURA_FIRMA_MS = 4000; // pausa tras la firma antes del recorrido
export const VELOCIDAD_AUTOSCROLL_PX_SEG = 46; // velocidad suave del recorrido (~46px/s)
export const PAUSA_EN_CADA_FOTO_MS = 4800; // pausa de ~5s para contemplar cada Polaroid y leer su pie
export const TIEMPO_FOTO_CELEBRACION_MS = 4200; // rotación de fotos en el epílogo
