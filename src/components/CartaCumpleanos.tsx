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
import { Aparecer } from "./Aparecer";

/** Resalta frases clave de la carta con un subrayado dorado cálido sin cortar palabras. */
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
 * ✉️ ACTO 2 — CARTA DE FELICITACIÓN INMEDIATA
 * Legible de principio a fin sin esperas forzadas, con tipografía editorial y firma cálida.
 */
export function CartaCumpleanos() {
  return (
    <section id="seccion-mensaje" className="py-10 sm:py-14">
      <Aparecer>
        <article className="tarjeta-editorial relative mx-auto max-w-2xl rounded-3xl p-6 sm:p-9 md:p-11">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-700/18 bg-amber-100/65 px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#8A4B08] uppercase">
            <Gift className="h-3.5 w-3.5 text-[#D95D39]" aria-hidden />
            <span>{CARTA_ETIQUETA}</span>
          </div>

          <h2 className="fuente-manuscrita text-4xl text-[#9A5B13] sm:text-5xl">
            {CARTA_SALUDO}
          </h2>

          <div className="fuente-serif mt-6 space-y-5 text-[1.05rem] leading-[1.78] text-[#2B2119] sm:text-lg">
            {CARTA_PARRAFOS.map((parrafo, idx) => (
              <p key={idx}>{renderizarConDestacado(parrafo)}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-amber-900/12 pt-5 text-right">
            <p className="fuente-serif text-sm text-[#5C4D41] italic">{CARTA_DESPEDIDA}</p>
            <p className="fuente-manuscrita mt-1 text-4xl text-[#D95D39] sm:text-5xl">
              {FIRMA_AUTOR}
            </p>
          </div>
        </article>
      </Aparecer>
    </section>
  );
}
