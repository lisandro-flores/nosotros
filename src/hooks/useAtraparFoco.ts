import { useEffect } from "react";
import type { RefObject } from "react";

const FOCUSABLES =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * ♿ Atrapa el foco del teclado dentro de un diálogo modal y lo devuelve
 * al elemento que lo abrió cuando se cierra.
 */
export function useAtraparFoco(contenedor: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = contenedor.current;
    if (!el) return;

    const previo = document.activeElement as HTMLElement | null;
    const enfocables = () => Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLES));

    // Foco inicial dentro del diálogo
    el.tabIndex = -1;
    (enfocables()[0] ?? el).focus({ preventScroll: true });

    const alPulsar = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const lista = enfocables();
      if (lista.length === 0) {
        e.preventDefault();
        return;
      }
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey && (activo === primero || activo === el)) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && activo === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };

    el.addEventListener("keydown", alPulsar);
    return () => {
      el.removeEventListener("keydown", alPulsar);
      previo?.focus?.({ preventScroll: true });
    };
  }, [contenedor]);
}

