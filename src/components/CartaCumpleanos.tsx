import type { ReactNode } from "react";
import { Gift } from "lucide-react";
import {
  CARTA_DESPEDIDA,
  CARTA_ETIQUETA,
  CARTA_PARRAFOS,
  CARTA_SALUDO,
  FIRMA_AUTOR,
  FRASES_DESTACADAS,
} from "../data/cumpleanos";
import { BlurFade } from "./ui/BlurFade";
import { BorderBeam } from "./ui/BorderBeam";

/** Resalta frases clave de la carta con un subrayado oro champán luminoso sin cortar palabras. */
function renderizarConDestacado(texto: string): ReactNode {
  const escapadas = FRASES_DESTACADAS.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (escapadas.length === 0) return texto;
  const regex = new RegExp(`(${escapadas.join("|")})`, "gi");
  const partes = texto.split(regex);
  return partes.map((parte, idx) =>
    FRASES_DESTACADAS.some((f) => f.toLowerCase() === parte.toLowerCase()) ? (
      <span key={idx} className="subrayado-festivo">
        {parte}
      </span>
    ) : (
      parte
    ),
  );
}

/**
 * ✉️ ACTO 2 — CARTA DE FELICITACIÓN NOCTURNA
 * Vidrio oscuro con BorderBeam dorado, lectura inmediata y firma en oro champán.
 */
export function CartaCumpleanos() {
  return (
    <section id="seccion-mensaje" className="py-10 sm:py-14">
      <BlurFade inView direction="up" offset={14}>
        <article className="tarjeta-editorial relative mx-auto max-w-2xl overflow-hidden rounded-3xl p-6 transition hover:border-amber-300/35 sm:p-9 md:p-11">
          <BorderBeam size={110} duration={10} colorFrom="#F5C451" colorTo="#F59E0B" />

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/18 bg-white/[0.04] px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#FDE68A] uppercase">
            <Gift className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
            <span>{CARTA_ETIQUETA}</span>
          </div>

          <h2 className="fuente-manuscrita text-4xl text-[#FDE68A] sm:text-5xl">
            {CARTA_SALUDO}
          </h2>

          <div className="fuente-serif mt-6 space-y-5 text-[1.05rem] leading-[1.78] text-[#F6F2EA]/92 sm:text-lg">
            {CARTA_PARRAFOS.map((parrafo, idx) => (
              <BlurFade key={idx} inView delay={idx * 0.08} direction="up" offset={8}>
                <p>{renderizarConDestacado(parrafo)}</p>
              </BlurFade>
            ))}
          </div>

          <BlurFade inView delay={0.24} direction="up" offset={8}>
            <div className="mt-8 border-t border-amber-200/15 pt-5 text-right">
              <p className="fuente-serif text-sm text-[#B4B0A8] italic">{CARTA_DESPEDIDA}</p>
              <p className="fuente-manuscrita mt-1 text-4xl text-[#F5C451] sm:text-5xl">
                {FIRMA_AUTOR}
              </p>
            </div>
          </BlurFade>
        </article>
      </BlurFade>
    </section>
  );
}
