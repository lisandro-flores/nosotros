/**
 * 🔔 AVISO A TU CELULAR CUANDO ELLA RESPONDA (opcional, desactivado por defecto)
 *
 * Usa ntfy.sh, un servicio gratuito de notificaciones push que no requiere cuenta ni servidor:
 *   1. Instala la app "ntfy" en TU celular (Android / iPhone).
 *   2. Inventa un nombre de tema largo e imposible de adivinar, por ejemplo
 *      "nosotros-k3j9x2q7vm-2026", y suscríbete a ese tema en la app.
 *   3. Pega ese mismo nombre en NTFY_TEMA (abajo) y vuelve a publicar la página.
 *
 * Mientras NTFY_TEMA esté vacío NO se envía nada a ningún servicio externo.
 * Quien conozca el nombre del tema puede leer los avisos, por eso debe ser secreto.
 */
export const NTFY_TEMA = "";

const AVISOS = {
  abrio: { title: "Abrió la carta", message: "Mary acaba de abrir nuestra historia 💌", tags: ["love_letter"] },
  acepto: { title: "¡Respondió que sí!", message: "Mary dijo que sí ❤️", tags: ["heart", "tada"] },
} as const;

/** Envía un aviso a tu celular. No bloquea ni rompe la experiencia si falla. */
export function avisarAlCelular(evento: keyof typeof AVISOS): void {
  if (!NTFY_TEMA) return;
  // Publicación JSON (admite tildes y emojis). Se envía como texto plano para evitar preflight CORS.
  fetch("https://ntfy.sh", {
    method: "POST",
    body: JSON.stringify({ topic: NTFY_TEMA, ...AVISOS[evento] }),
  }).catch(() => undefined);
}
