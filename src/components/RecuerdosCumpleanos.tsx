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
  return (
    <section id="seccion-recuerdos" className="py-12 sm:py-16">
      <Aparecer className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/20 bg-amber-100/65 px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#8A4B08] uppercase">
          <Camera className="h-3.5 w-3.5 text-[#D95D39]" aria-hidden />
          {SECCION_RECUERDOS_ETIQUETA}
        </span>
        <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#1F1812] sm:text-4xl">
          {SECCION_RECUERDOS_TITULO}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#5C4D41] sm:text-base">
          {SECCION_RECUERDOS_SUBTITULO}
        </p>
      </Aparecer>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
        {RECUERDOS.map((recuerdo, indice) => (
          <PolaroidFestiva key={recuerdo.src} recuerdo={recuerdo} indice={indice} />
        ))}
      </div>

      <Aparecer delay={120} className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={onAbrirAlbum}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-amber-900/20 bg-white px-6 py-3 text-sm font-semibold text-[#1F1812] shadow-sm transition hover:border-amber-700/40 hover:bg-amber-50/80 active:scale-95 touch-manipulation"
        >
          <Sparkles className="h-4 w-4 text-[#D95D39]" aria-hidden />
          <span>
            {TEXTO_ABRIR_ALBUM} ({FOTOS_PLANAS.length} fotos)
          </span>
        </button>
      </Aparecer>
    </section>
  );
}
