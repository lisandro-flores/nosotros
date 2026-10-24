import { useEffect } from "react";

/**
 * 🔆 Mantiene la pantalla encendida mientras `activo` sea true (Screen Wake Lock API).
 * Evita que el celular se bloquee durante el recorrido automático y corte la música.
 * Si el navegador no lo soporta, simplemente no hace nada.
 */
export function useWakeLock(activo: boolean) {
  useEffect(() => {
    if (!activo || !("wakeLock" in navigator)) return;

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
        // Puede rechazarse (ahorro de batería, pestaña oculta): no es crítico
      }
    };

    // El candado se libera al ocultar la pestaña: se vuelve a pedir al regresar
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

