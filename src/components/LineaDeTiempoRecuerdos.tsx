import { useEffect, useState } from "react";
import { Calendar, Heart } from "lucide-react";
import type { Recuerdo } from "../types";
import { Aparecer } from "./Aparecer";
import { Polaroid } from "./Polaroid";

/**
 * ⏳ LÍNEA DE TIEMPO CINEMATOGRÁFICA DE NUESTROS RECUERDOS
 * - Hilo conductor vertical dorado que une cada hito cronológico
 * - Notifica qué Polaroid está en foco para que la mascota de la esquina la comente
 */
export function LineaDeTiempoRecuerdos({
  recuerdos,
  onCambioHito,
}: {
  recuerdos: Recuerdo[];
  onCambioHito?: (indice: number) => void;
}) {
  const [hitoActivo, setHitoActivo] = useState(0);

  useEffect(() => {
    const actualizarHito = () => {
      const elementos = document.querySelectorAll<HTMLElement>("[data-hito-indice]");
      if (elementos.length === 0) return;

      const centroPantalla = window.innerHeight * 0.45;
      let mejorIndice = 0;
      let menorDistancia = Infinity;

      elementos.forEach((el) => {
        const idx = Number(el.dataset.hitoIndice);
        const rect = el.getBoundingClientRect();
        const centroElemento = rect.top + rect.height * 0.35;
        const distancia = Math.abs(centroElemento - centroPantalla);
        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          mejorIndice = idx;
        }
      });

      setHitoActivo(mejorIndice);
      onCambioHito?.(mejorIndice);
    };

    actualizarHito();
    window.addEventListener("scroll", actualizarHito, { passive: true });
    return () => window.removeEventListener("scroll", actualizarHito);
  }, [recuerdos.length, onCambioHito]);

  return (
    <div className="relative mx-auto max-w-2xl">
      {/* Columna dorsal luminosa de la línea de tiempo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-6 bottom-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-amber-300/50 via-rose-500/40 to-amber-300/50 shadow-[0_0_10px_rgba(251,191,36,0.35)]"
      />

      <div className="space-y-16 sm:space-y-24">
        {recuerdos.map((recuerdo, i) => {
          const activo = hitoActivo === i;
          return (
            <div
              key={recuerdo.src}
              data-hito-indice={i}
              className="relative"
            >
              {/* Nodo central de la línea de tiempo */}
              <Aparecer delay={50} className="relative z-10 mb-5 flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border bg-stone-950 transition-all duration-300 ${
                    activo
                      ? "border-amber-300 scale-110 shadow-[0_0_18px_rgba(251,191,36,0.6)]"
                      : "border-amber-300/50 shadow-[0_0_12px_rgba(251,191,36,0.25)]"
                  }`}
                >
                  <span className="fuente-serif text-xs font-bold text-amber-200">
                    {i + 1}
                  </span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-black/70 px-3.5 py-1 text-[0.68rem] font-medium tracking-wider text-amber-200 uppercase shadow-md backdrop-blur-md">
                  <Calendar className="h-3 w-3 text-amber-300" aria-hidden />
                  <span>{recuerdo.fecha}</span>
                </div>
              </Aparecer>

              {/* Tarjeta Polaroid 3D interactiva */}
              <Polaroid recuerdo={recuerdo} indice={i} />
            </div>
          );
        })}
      </div>

      {/* Remate final de la línea de tiempo conectando con el clímax */}
      <div className="relative mt-12 flex justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-rose-500/50 bg-stone-950 shadow-[0_0_12px_rgba(244,63,94,0.4)]">
          <Heart className="h-4 w-4 text-rose-500" fill="currentColor" aria-hidden />
        </div>
      </div>
    </div>
  );
}
