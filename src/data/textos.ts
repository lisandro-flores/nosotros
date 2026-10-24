/**
 * 🐱 TEXTOS SECUNDARIOS DE LA EXPERIENCIA
 * Mensajes del gatito, comentarios de la línea de tiempo y rótulos fijos.
 * (Los textos principales de la carta y la pregunta están en carta.ts)
 */

// Mensajes del gatito según el momento del recorrido
export const MENSAJES_MASCOTA = {
  saludo: "¡Psst! Él preparó todo esto para hablarte de ustedes con mucho amor. Sube el volumen y entra 🐾",
  feliz: "Escucha la canción y ve bajando despacito... mira qué bonitos recuerdos ✨",
  triste: "Tómate tu tiempo; lo importante es que lo sientas de verdad 🥺",
  fiesta: "¡Gracias por volver a elegirlo! Celebren este nuevo comienzo 🎉❤️",
  recuerdos: "Mira cada foto despacito... yo estaba aquí guardando todos estos momentos contigo 📸✨",
  pregunta: "Llegamos a la parte importante... respira y escucha lo que te quiere decir ❤️",
} as const;

// Comentario del gatito sobre cada Polaroid (mismo orden que RECUERDOS en album.ts)
export const COMENTARIOS_RECUERDOS: string[] = [
  "¡Esa sonrisa! Desde aquí empezó todo 🐾",
  "¡Qué hermosa vista en las montañas! 🌄",
  "Una noche cualquiera... pero mágica contigo ✨",
  "¡Míralos qué felices! Ya casi llegamos ❤️",
];
export const COMENTARIO_RECUERDO_POR_DEFECTO = "¡Qué bonito momento! 🐾";

// Rótulos fijos de la interfaz
export const TEXTO_KICKER_BIENVENIDA = "Una carta para nuestra nueva etapa";
export const TEXTO_KICKER_CARTA = "Una carta, sin prisa";
export const TEXTO_INTRO_CARTA = "Antes de ver nuestros recuerdos, quiero decirte algo desde el corazón.";
export const TEXTO_RECUERDOS_TITULO = "Nuestros recuerdos";
export const TEXTO_RECUERDOS_SUBTITULO = "Lo que guardo de ti";
export const TEXTO_PIE = "Hecho con ❤️ solo para ti";

