import { motion, useReducedMotion } from "motion/react";
import { Camera, Sparkles } from "lucide-react";
import {
  FOTOS_PLANAS,
  RECUERDOS,
  SECCION_RECUERDOS_ETIQUETA,
  SECCION_RECUERDOS_SUBTITULO,
  SECCION_RECUERDOS_TITULO,
  TEXTO_ABRIR_ALBUM,
} from "../data/cumpleanos";
import { Aparecer } from "./Aparecer";
import { PolaroidFestiva } from "./PolaroidFestiva";

/**
 * 📸 ACTO 4 — GALERÍA DE RECUERDOS DESTACADOS Y ACCESO AL ÁLBUM COMPLETO
 */
export function RecuerdosCumpleanos({
  onAbrirAlbum,
}: {
  onAbrirAlbum: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="seccion-recuerdos" className="py-12 sm:py-16">
      <Aparecer className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/20 bg-[#171B26] px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#FDE68A] uppercase">
          <Camera className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
          {SECCION_RECUERDOS_ETIQUETA}
        </span>
        <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#F6F2EA] sm:text-4xl">
          {SECCION_RECUERDOS_TITULO}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#B4B0A8] sm:text-base">
          {SECCION_RECUERDOS_SUBTITULO}
        </p>
      </Aparecer>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
        {RECUERDOS.map((recuerdo, indice) => (
          <PolaroidFestiva key={recuerdo.src} recuerdo={recuerdo} indice={indice} />
        ))}
      </div>

      <Aparecer delay={120} className="mt-12 flex justify-center">
        <motion.button
          type="button"
          onClick={onAbrirAlbum}
          whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-amber-200/25 bg-[#141824] px-6 py-3 text-sm font-semibold text-[#F6F2EA] shadow-lg shadow-black/40 backdrop-blur-xl transition-colors hover:border-amber-300/45 hover:bg-[#1B2030] touch-manipulation"
        >
          <Sparkles className="h-4 w-4 text-[#F5C451]" aria-hidden />
          <span>
            {TEXTO_ABRIR_ALBUM} ({FOTOS_PLANAS.length} fotos)
          </span>
        </motion.button>
      </Aparecer>
    </section>
  );
}
