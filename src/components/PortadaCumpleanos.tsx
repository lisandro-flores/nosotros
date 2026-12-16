import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, PartyPopper, Sparkles } from "lucide-react";
import {
  ETIQUETA_PORTADA,
  SUBTITULO_PORTADA,
  TEXTO_BOTON_ABRIR,
  TEXTO_BOTON_CONFETI,
  TITULO_PORTADA,
} from "../data/cumpleanos";
import type { SeccionCumpleanos } from "../types";

const ATAJOS: { id: Exclude<SeccionCumpleanos, "portada">; titulo: string; detalle: string }[] = [
  { id: "mensaje", titulo: "Carta", detalle: "Buenos deseos" },
  { id: "especial", titulo: "Lo especial", detalle: "5 motivos" },
  { id: "deseo", titulo: "El deseo", detalle: "Velas y brindis" },
];

/**
 * 🎉 ACTO 1 — PORTADA EDITORIAL FESTIVA
 * Visible al instante, con el único <h1> de la vista principal y dos CTAs táctiles.
 */
export function PortadaCumpleanos({
  onAbrirFelicitacion,
  onLanzarConfeti,
  onIrASeccion,
}: {
  onAbrirFelicitacion: () => void;
  onLanzarConfeti: () => void;
  onIrASeccion: (seccion: SeccionCumpleanos) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="seccion-portada"
      className="flex min-h-[min(78dvh,620px)] flex-col items-center justify-center pt-8 pb-8 text-center sm:pt-12 sm:pb-10"
    >
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-700/20 bg-amber-100/70 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#8A4B08] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#D95D39]" aria-hidden />
          <span>{ETIQUETA_PORTADA}</span>
        </div>

        <h1 className="fuente-serif text-4xl leading-[1.12] font-bold tracking-tight text-[#1F1812] sm:text-5xl md:text-6xl">
          {TITULO_PORTADA}
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#5C4D41] sm:text-lg">
          {SUBTITULO_PORTADA}
        </p>

        {/* Botones principales */}
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onAbrirFelicitacion}
            className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#1F1812] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FCF8F2] shadow-lg shadow-amber-950/15 transition hover:bg-[#33271D] active:scale-[0.98] touch-manipulation"
          >
            <span>{TEXTO_BOTON_ABRIR}</span>
            <ArrowDown className="h-4 w-4 text-amber-300" aria-hidden />
          </button>

          <button
            type="button"
            onClick={onLanzarConfeti}
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-amber-900/20 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1F1812] shadow-xs transition hover:border-amber-700/40 hover:bg-amber-50/70 active:scale-[0.98] touch-manipulation"
          >
            <PartyPopper className="h-4 w-4 text-[#D95D39]" aria-hidden />
            <span>{TEXTO_BOTON_CONFETI}</span>
          </button>
        </div>

        {/* Tarjeta guía con micro-indicadores clicables del recorrido */}
        <div className="tarjeta-editorial mx-auto mt-10 grid max-w-xl grid-cols-3 gap-2 rounded-2xl p-2 sm:p-3">
          {ATAJOS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onIrASeccion(item.id)}
              className="flex min-h-12 min-w-0 flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition hover:bg-amber-100/50 active:scale-95 touch-manipulation"
            >
              <span className="text-xs sm:text-sm font-semibold text-[#1F1812]">{item.titulo}</span>
              <span className="mt-0.5 truncate max-w-full text-[0.7rem] text-[#5C4D41]">{item.detalle}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
