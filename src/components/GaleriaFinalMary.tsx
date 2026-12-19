import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { INTERFAZ_CINE } from "../data/guionCine";
import { FOTOS_MARY } from "../data/maryFotos";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";

interface GaleriaFinalMaryProps {
  nivelAnimacion: NivelAnimacion;
  onCerrar: () => void;
}

export function GaleriaFinalMary({ nivelAnimacion, onCerrar }: GaleriaFinalMaryProps) {
  const [indiceActiva, setIndiceActiva] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const puedeAnimar = nivelAnimacion !== "none" && !reduceMotion;

  useEffect(() => {
    const manejarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        if (indiceActiva !== null) {
          setIndiceActiva(null);
        } else {
          onCerrar();
        }
        return;
      }

      if (indiceActiva === null) return;
      if (evento.key === "ArrowRight") {
        setIndiceActiva((actual) =>
          actual === null ? 0 : (actual + 1) % FOTOS_MARY.length,
        );
      } else if (evento.key === "ArrowLeft") {
        setIndiceActiva((actual) =>
          actual === null ? 0 : (actual - 1 + FOTOS_MARY.length) % FOTOS_MARY.length,
        );
      }
    };

    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [indiceActiva, onCerrar]);

  const fotoActiva = indiceActiva !== null ? FOTOS_MARY[indiceActiva] : null;
  const irAnterior = () =>
    setIndiceActiva((actual) =>
      actual === null ? 0 : (actual - 1 + FOTOS_MARY.length) % FOTOS_MARY.length,
    );
  const irSiguiente = () =>
    setIndiceActiva((actual) =>
      actual === null ? 0 : (actual + 1) % FOTOS_MARY.length,
    );

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={INTERFAZ_CINE.tituloGaleria}
      className="absolute inset-0 z-50 flex flex-col overflow-hidden bg-[#07040E] text-[#F5F2FF]"
      initial={puedeAnimar ? { opacity: 0, y: 12 } : { opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={puedeAnimar ? { opacity: 0, y: 10 } : { opacity: 0 }}
      transition={{ duration: puedeAnimar ? 0.28 : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Cabecera limpia de la galería */}
      <div
        className="flex shrink-0 items-center justify-between gap-4 border-b border-violet-200/10 px-5 pb-3.5"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 1rem)" }}
      >
        <div className="min-w-0 text-left">
          <h3 className="fuente-serif truncate text-xl font-semibold text-[#F5F2FF]">
            {INTERFAZ_CINE.tituloGaleria}
          </h3>
          <p className="mt-0.5 text-xs text-[#C4B5FD]/80">
            {INTERFAZ_CINE.subtituloGaleria}
          </p>
        </div>
        <button
          type="button"
          aria-label={INTERFAZ_CINE.cerrarGaleria}
          onClick={onCerrar}
          className="surface-solid flex size-11 shrink-0 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
        >
          <X size={19} />
        </button>
      </div>

      {/* Cuadrícula de 9 retratos */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="grid grid-cols-3 gap-2.5">
          {FOTOS_MARY.map((foto, indice) => (
            <motion.button
              key={foto.id}
              type="button"
              onClick={() => setIndiceActiva(indice)}
              aria-label={`Ver foto ${indice + 1}: ${foto.titulo}`}
              whileTap={puedeAnimar ? { scale: 0.96 } : undefined}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-violet-200/15 bg-[#120B1F] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
            >
              <img
                src={foto.thumb}
                alt={foto.titulo}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                  foto.id === "04" ? "object-top" : "object-[50%_18%]"
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#07040E]/90 via-[#07040E]/35 to-transparent"
              />
              <span className="absolute inset-x-2 bottom-2 truncate text-[11px] font-medium text-[#F5F2FF]/90">
                {foto.titulo}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Visor individual al tocar una miniatura */}
      <AnimatePresence>
        {fotoActiva && indiceActiva !== null && (
          <motion.div
            key={fotoActiva.id}
            className="absolute inset-0 z-20 flex flex-col bg-[#06030C]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: puedeAnimar ? 0.2 : 0 }}
          >
            <div
              className="relative z-10 flex shrink-0 items-center justify-between px-4 pb-3"
              style={{ paddingTop: "calc(env(safe-area-inset-top) + 1rem)" }}
            >
              <p className="text-xs font-medium tracking-[0.14em] text-[#DDD6FE]/80 tabular-nums">
                {String(indiceActiva + 1).padStart(2, "0")} / {String(FOTOS_MARY.length).padStart(2, "0")}
                <span aria-hidden="true" className="mx-2 text-[#FDE68A]/50">
                  ·
                </span>
                <span className="text-[#FDE68A]/90">{fotoActiva.etiqueta}</span>
              </p>
              <button
                type="button"
                aria-label="Cerrar foto"
                onClick={() => setIndiceActiva(null)}
                className="surface-solid flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
              >
                <X size={19} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4">
              {fotoActiva.orientacion === "horizontal" && (
                <img
                  src={fotoActiva.src}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-25 blur-2xl"
                />
              )}
              <img
                src={fotoActiva.src}
                alt={fotoActiva.titulo}
                className="relative z-10 max-h-full max-w-full rounded-2xl object-contain shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]"
              />
            </div>

            <div
              className="relative z-10 shrink-0 px-5 pt-4 text-center"
              style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1.25rem)" }}
            >
              <h4 className="fuente-serif text-xl font-semibold text-balance text-[#F5F2FF]">
                {fotoActiva.titulo}
              </h4>
              <p className="mx-auto mt-1.5 max-w-[34ch] text-sm leading-relaxed text-balance text-[#DDD6FE]">
                {fotoActiva.pie}
              </p>

              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={irAnterior}
                  className="surface-solid flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setIndiceActiva(null)}
                  className="surface-solid min-h-11 rounded-full px-4 text-xs font-medium whitespace-nowrap text-[#DDD6FE] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
                >
                  Ver todas
                </button>
                <button
                  type="button"
                  aria-label="Foto siguiente"
                  onClick={irSiguiente}
                  className="surface-solid flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
