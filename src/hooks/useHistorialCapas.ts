import { useEffect, useRef } from "react";

/**
 * 📱 Integra las capas superpuestas (visor, epílogo, álbum) con el historial del navegador:
 * el botón/gesto "atrás" del celular cierra la capa superior en lugar de salir de la página.
 *
 * `capas` es el número de capas abiertas; `cerrarSuperior` cierra la de más arriba.
 */
export function useHistorialCapas(capas: number, cerrarSuperior: () => void) {
  const apiladas = useRef(0); // entradas de historial que hemos añadido
  const ignorarPopstate = useRef(0); // popstate provocados por nosotros mismos
  const cerrarRef = useRef(cerrarSuperior);

  useEffect(() => {
    cerrarRef.current = cerrarSuperior;
  }, [cerrarSuperior]);

  // Sincroniza el historial con las capas abiertas
  useEffect(() => {
    if (capas > apiladas.current) {
      for (let i = apiladas.current; i < capas; i += 1) {
        window.history.pushState({ capa: i + 1 }, "");
      }
      apiladas.current = capas;
    } else if (capas < apiladas.current) {
      // Se cerró con un botón de la interfaz: retrocedemos las entradas sobrantes
      const sobrantes = apiladas.current - capas;
      apiladas.current = capas;
      ignorarPopstate.current += 1;
      window.history.go(-sobrantes);
    }
  }, [capas]);

  // Botón "atrás" del navegador / gesto del celular
  useEffect(() => {
    const alRetroceder = () => {
      if (ignorarPopstate.current > 0) {
        ignorarPopstate.current -= 1;
        return;
      }
      if (apiladas.current > 0) {
        apiladas.current -= 1;
        cerrarRef.current();
      }
    };
    window.addEventListener("popstate", alRetroceder);
    return () => window.removeEventListener("popstate", alRetroceder);
  }, []);
}

