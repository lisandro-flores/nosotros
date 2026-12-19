import { useCallback, useEffect, useState } from "react";

export type NivelAnimacion = "none" | "low" | "high";

export const CLAVE_NIVEL_ANIMACION = "animation_level";

const NIVELES: readonly NivelAnimacion[] = ["none", "low", "high"];

export function esNivelAnimacion(valor: unknown): valor is NivelAnimacion {
  return NIVELES.some((nivel) => nivel === valor);
}

function leerGuardado(): string | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(CLAVE_NIVEL_ANIMACION);
  } catch {
    return null;
  }
}

function leeReduceMotion(): boolean {
  try {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/**
 * Resuelve el nivel inicial. Con `opciones` es una función pura (testeable en Node);
 * sin ellas consulta localStorage y prefers-reduced-motion del entorno.
 * Ante un valor guardado inválido o ausente: "none" si reduceMotion, si no "high".
 */
export function resolverNivelInicial(
  opciones?: { guardado?: string | null; reduceMotion?: boolean },
): NivelAnimacion {
  if (opciones) {
    if (esNivelAnimacion(opciones.guardado)) return opciones.guardado;
    return opciones.reduceMotion === true ? "none" : "high";
  }

  const guardado = leerGuardado();
  if (esNivelAnimacion(guardado)) return guardado;
  return leeReduceMotion() ? "none" : "high";
}

export function aplicarNivelAnimacion(nivel: NivelAnimacion): void {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.animationLevel = nivel;
  }
}

export function useNivelAnimacion(): {
  nivel: NivelAnimacion;
  cambiarNivel: (siguiente: NivelAnimacion) => void;
} {
  const [nivel, setNivel] = useState<NivelAnimacion>(() => resolverNivelInicial());

  useEffect(() => {
    aplicarNivelAnimacion(nivel);
  }, [nivel]);

  const cambiarNivel = useCallback((siguiente: NivelAnimacion) => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(CLAVE_NIVEL_ANIMACION, siguiente);
      }
    } catch {
      // localStorage puede estar bloqueado (modo privado, WebView); el nivel sigue aplicando en memoria.
    }
    setNivel(siguiente);
    aplicarNivelAnimacion(siguiente);
  }, []);

  // Reaccionar a cambios del sistema solo si el usuario no fijó una preferencia manual válida.
  useEffect(() => {
    if (esNivelAnimacion(leerGuardado())) return;
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const manejarCambio = (evento: MediaQueryListEvent): void => {
      const siguiente: NivelAnimacion = evento.matches ? "none" : "high";
      setNivel(siguiente);
      aplicarNivelAnimacion(siguiente);
    };

    media.addEventListener("change", manejarCambio);
    return () => media.removeEventListener("change", manejarCambio);
  }, []);

  return { nivel, cambiarNivel };
}
