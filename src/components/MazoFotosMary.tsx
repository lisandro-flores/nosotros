import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { FOTOS_MARY } from "../data/maryFotos";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { ShineBorder } from "./ui/ShineBorder";

/** Mazo arrastrable con navegación táctil, teclado y apertura del visor. */
export function MazoFotosMary({
  onAbrirFoto,
  nivelAnimacion,
}: {
  onAbrirFoto: (indice: number) => void;
  nivelAnimacion: NivelAnimacion;
}) {
  const [indice, setIndice] = useState(0);
  const reduceMotion = Boolean(useReducedMotion()) || nivelAnimacion === "none";
  const arrastreX = useMotionValue(0);
  const giro = useTransform(arrastreX, [-180, 0, 180], [-7, 0, 7]);
  const foto = FOTOS_MARY[indice];

  const navegar = (paso: number) => {
    setIndice((actual) => (actual + paso + FOTOS_MARY.length) % FOTOS_MARY.length);
  };

  return (
    <section
      tabIndex={0}
      aria-label="Mazo de fotografías de Mary. Usa las flechas izquierda y derecha para navegar."
      onKeyDown={(evento) => {
        if (evento.key === "ArrowLeft") {
          evento.preventDefault();
          navegar(-1);
        } else if (evento.key === "ArrowRight") {
          evento.preventDefault();
          navegar(1);
        }
      }}
      className="mx-auto w-full max-w-xl rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0714]"
    >
      <div className="relative mx-auto w-full max-w-sm px-3 pt-2">
        {[2, 1].map((desfase) => {
          const fotoDetras = FOTOS_MARY[(indice + desfase) % FOTOS_MARY.length];
          return (
            <div
              key={fotoDetras.id}
              aria-hidden="true"
              className={`surface-solid absolute inset-x-5 top-2 overflow-hidden rounded-2xl ${
                fotoDetras.orientacion === "horizontal" ? "aspect-video" : "aspect-[3/4]"
              }`}
              style={{
                transform:
                  nivelAnimacion === "none"
                    ? "none"
                    : `translateY(${desfase * 8}px) scale(${1 - desfase * 0.045}) rotate(${nivelAnimacion === "high" && !reduceMotion ? (desfase === 1 ? 2 : -3) : 0}deg)`,
                zIndex: 2 - desfase,
              }}
            >
              <img
                src={fotoDetras.thumb}
                alt=""
                className={`h-full w-full object-cover ${
                  fotoDetras.orientacion === "vertical" ? "object-[50%_22%]" : "object-center"
                }`}
              />
            </div>
          );
        })}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={foto.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            drag={nivelAnimacion === "high" && !reduceMotion ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={reduceMotion ? 0 : 0.18}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.x < -70 || info.velocity.x < -350) navegar(1);
              else if (info.offset.x > 70 || info.velocity.x > 350) navegar(-1);
            }}
            style={{ x: arrastreX, rotate: reduceMotion ? 0 : giro }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                    opacity: { duration: 0.2 },
                  }
            }
            className={`relative z-10 ${nivelAnimacion === "high" ? "cursor-grab active:cursor-grabbing" : ""}`}
          >
            <button
              type="button"
              onClick={() => onAbrirFoto(indice)}
              aria-label={`Abrir foto ${indice + 1}: ${foto.titulo}`}
              className="surface-solid group block w-full overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451] touch-manipulation"
            >
              <div
                className={`relative w-full overflow-hidden bg-[#0D0917] ${
                  foto.orientacion === "horizontal" ? "aspect-video" : "aspect-[3/4]"
                }`}
              >
                <img
                  src={foto.src}
                  alt={foto.titulo}
                  width={foto.w}
                  height={foto.h}
                  draggable={false}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] ${
                    foto.orientacion === "vertical" ? "object-[50%_22%]" : "object-center"
                  }`}
                />
                <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#150E22] text-white">
                  <Maximize2 className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <div className="bg-[#171026] px-4 py-4 sm:px-5">
                <span className="text-[0.65rem] font-semibold tracking-[0.18em] text-[#F5C451] uppercase">
                  {foto.etiqueta}
                </span>
                <h3 className="fuente-serif mt-1 text-lg font-bold text-[#F5F2FF] sm:text-xl">
                  {foto.titulo}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C4B9DB]">{foto.pie}</p>
              </div>
            </button>
            {nivelAnimacion === "high" && (
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <ShineBorder className="h-full w-full rounded-2xl" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => navegar(-1)}
          aria-label="Foto anterior"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet-300/25 bg-[#171026] text-[#DDD6FE] transition hover:border-violet-300/55 hover:text-white focus-visible:outline-2 focus-visible:outline-[#A78BFA] touch-manipulation"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <span aria-live="polite" className="min-w-14 text-center text-sm font-semibold text-[#DDD6FE] tabular-nums">
          {indice + 1} / {FOTOS_MARY.length}
        </span>
        <button
          type="button"
          onClick={() => navegar(1)}
          aria-label="Foto siguiente"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet-300/25 bg-[#171026] text-[#DDD6FE] transition hover:border-violet-300/55 hover:text-white focus-visible:outline-2 focus-visible:outline-[#A78BFA] touch-manipulation"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </section>
  );
}
