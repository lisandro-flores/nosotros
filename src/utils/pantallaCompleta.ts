type ElementoPantallaCompleta = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type DocumentoPantallaCompleta = Document & {
  webkitFullscreenElement?: Element | null;
};

/**
 * Solicita modo pantalla completa dentro del gesto del usuario.
 * Falla de forma silenciosa en navegadores sin soporte (como iOS Safari) o iframes restringidos.
 */
export function solicitarPantallaCompleta(
  doc: DocumentoPantallaCompleta | undefined = typeof document !== "undefined" ? document : undefined,
): void {
  if (!doc) return;
  if (doc.fullscreenElement || doc.webkitFullscreenElement) return;

  const raiz = doc.documentElement as ElementoPantallaCompleta | null;
  if (!raiz) return;

  try {
    if (typeof raiz.requestFullscreen === "function") {
      const resultado = raiz.requestFullscreen({ navigationUI: "hide" });
      if (resultado && typeof resultado.catch === "function") {
        resultado.catch(() => {
          // Algunos navegadores rechazan { navigationUI: "hide" } o bloquean pantalla completa
        });
      }
      return;
    }

    if (typeof raiz.webkitRequestFullscreen === "function") {
      const resultado = raiz.webkitRequestFullscreen();
      if (resultado && typeof (resultado as Promise<void>).catch === "function") {
        (resultado as Promise<void>).catch(() => {});
      }
    }
  } catch {
    // Nunca interrumpir la reproducción si el entorno bloquea pantalla completa
  }
}
