import { useEffect } from "react";

/**
 * 🔆 Mantiene la pantalla encendida mientras `activo` sea true (Screen Wake Lock API).
 * Evita que el celular entre en reposo durante el recorrido automático.
 * Si el navegador no lo soporta o lo rechaza, no interrumpe la experiencia.
 */
export function useWakeLock(activo: boolean) {
  useEffect(() => {
    if (!activo || typeof navigator === "undefined" || !("wakeLock" in navigator)) return;

    let candado: WakeLockSentinel | null = null;
    let cancelado = false;

    const solicitar = async () => {
      try {
        const nuevo = await navigator.wakeLock.request("screen");
        if (cancelado) {
          void nuevo.release();
          return;
        }
        candado = nuevo;
      } catch {
        // Rechazo no crítico (ahorro de batería o pestaña oculta)
      }
    };

    const alCambiarVisibilidad = () => {
      if (document.visibilityState === "visible") void solicitar();
    };

    void solicitar();
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    return () => {
      cancelado = true;
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      void candado?.release();
    };
  }, [activo]);
}
