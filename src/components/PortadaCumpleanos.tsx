import { ArrowDown, PartyPopper, Sparkles } from "lucide-react";
import {
  ETIQUETA_PORTADA,
  SUBTITULO_PORTADA,
  TEXTO_BOTON_ABRIR,
  TEXTO_BOTON_CONFETI,
  TITULO_PORTADA,
} from "../data/cumpleanos";
import type { SeccionCumpleanos } from "../types";
import { AuroraText } from "./ui/AuroraText";
import { BlurFade } from "./ui/BlurFade";
import { BorderBeam } from "./ui/BorderBeam";
import { ShimmerButton } from "./ui/ShimmerButton";

const ATAJOS: { id: Exclude<SeccionCumpleanos, "portada">; titulo: string; detalle: string }[] = [
  { id: "mensaje", titulo: "Carta", detalle: "Buenos deseos" },
  { id: "especial", titulo: "Lo especial", detalle: "5 motivos" },
  { id: "deseo", titulo: "El deseo", detalle: "Velas y brindis" },
];

/**
 * 🎉 ACTO 1 — PORTADA NOCTURNA ELEGANTE
 * Único <h1> de la vista principal con AuroraText, ShimmerButton y atajos con BorderBeam.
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
  return (
    <section
      id="seccion-portada"
      className="flex min-h-[min(78dvh,640px)] flex-col items-center justify-center pt-8 pb-8 text-center sm:pt-12 sm:pb-10"
    >
      <div className="w-full max-w-2xl">
        <BlurFade delay={0} direction="down" offset={6} blur="0px">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#FDE68A] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
            <span>{ETIQUETA_PORTADA}</span>
          </div>
        </BlurFade>

        <BlurFade delay={0.04} direction="up" offset={8} blur="0px">
          <h1 className="fuente-serif text-4xl leading-[1.12] font-bold tracking-tight text-[#F6F2EA] sm:text-5xl md:text-6xl">
            <AuroraText>{TITULO_PORTADA}</AuroraText>
          </h1>
        </BlurFade>

        <BlurFade delay={0.08} direction="up" offset={8} blur="0px">
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#B4B0A8] sm:text-lg">
            {SUBTITULO_PORTADA}
          </p>
        </BlurFade>

        <BlurFade delay={0.12} direction="up" offset={8} blur="0px">
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ShimmerButton onClick={onAbrirFelicitacion}>
              <span>{TEXTO_BOTON_ABRIR}</span>
              <ArrowDown className="h-4 w-4 text-[#F5C451]" aria-hidden />
            </ShimmerButton>

            <button
              type="button"
              onClick={onLanzarConfeti}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-amber-200/20 bg-[#11141D]/85 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F6F2EA] backdrop-blur-xl shadow-md transition hover:border-amber-300/40 hover:bg-[#171B26] active:scale-[0.98] touch-manipulation"
            >
              <PartyPopper className="h-4 w-4 text-[#F5C451]" aria-hidden />
              <span>{TEXTO_BOTON_CONFETI}</span>
            </button>
          </div>
        </BlurFade>

        <BlurFade delay={0.16} direction="up" offset={10} blur="0px">
          <div className="tarjeta-editorial relative mx-auto mt-10 grid max-w-xl grid-cols-3 gap-2 overflow-hidden rounded-2xl p-2 sm:p-3">
            <BorderBeam size={90} duration={8} colorFrom="#F5C451" colorTo="#FDE68A" />
            {ATAJOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onIrASeccion(item.id)}
                className="flex min-h-12 min-w-0 flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition hover:bg-white/[0.05] active:scale-95 touch-manipulation"
              >
                <span className="text-xs sm:text-sm font-semibold text-[#F6F2EA]">{item.titulo}</span>
                <span className="mt-0.5 max-w-full truncate text-[0.7rem] text-[#A8A29E]">
                  {item.detalle}
                </span>
              </button>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
