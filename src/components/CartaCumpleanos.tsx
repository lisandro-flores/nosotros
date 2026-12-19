import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Gift, Sparkles } from "lucide-react";
import {
  CARTA_DESPEDIDA,
  CARTA_ETIQUETA,
  CARTA_PARRAFOS,
  CARTA_SALUDO,
  FIRMA_AUTOR,
  FRASES_DESTACADAS,
  TIEMPO_POR_PARRAFO_MS,
} from "../data/cumpleanos";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { BorderBeam } from "./ui/BorderBeam";
import { ShineBorder } from "./ui/ShineBorder";

/** Resalta frases clave de la carta con un subrayado amatista-champán sin cortar palabras. */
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
 * ✉️ ACTO 2 — CARTA PROGRESIVA DE FELICITACIÓN (MODO CINE O MANUAL)
 * Revela los párrafos con barra de avance en Modo Cine, o completos al instante si se desliza o se pide.
 */
export function CartaCumpleanos({
  abierto,
  modoAuto,
  forzarCompleta,
  nivelAnimacion,
  onCartaCompleta,
}: {
  abierto: boolean;
  modoAuto: boolean;
  forzarCompleta: boolean;
  nivelAnimacion: NivelAnimacion;
  onCartaCompleta: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const movimientoReducido = nivelAnimacion === "none" || Boolean(reduceMotion);
  const total = CARTA_PARRAFOS.length;
  const [parrafosVisibles, setParrafosVisibles] = useState(
    forzarCompleta || movimientoReducido ? total : 1,
  );
  const completa = parrafosVisibles >= total;

  useEffect(() => {
    if (forzarCompleta || movimientoReducido) {
      setParrafosVisibles(total);
    }
  }, [forzarCompleta, movimientoReducido, total]);

  useEffect(() => {
    if (!abierto || !modoAuto || completa || movimientoReducido) return;
    const timer = window.setTimeout(() => {
      setParrafosVisibles((n) => Math.min(total, n + 1));
    }, TIEMPO_POR_PARRAFO_MS);
    return () => window.clearTimeout(timer);
  }, [abierto, modoAuto, completa, parrafosVisibles, movimientoReducido, total]);

  useEffect(() => {
    if (completa) {
      onCartaCompleta();
    }
  }, [completa, onCartaCompleta]);

  const siguienteParrafo = () => {
    setParrafosVisibles((n) => Math.min(total, n + 1));
  };

  return (
    <section id="seccion-mensaje" className="py-6 sm:py-10">
      <motion.article
        initial={movimientoReducido ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: movimientoReducido ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="surface-solid relative mx-auto max-w-2xl overflow-hidden rounded-2xl p-6 transition hover:border-violet-300/40 sm:p-9 md:p-11"
      >
        {nivelAnimacion === "high" && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <ShineBorder className="h-full w-full rounded-2xl" />
          </div>
        )}
        {nivelAnimacion === "high" && (
          <BorderBeam size={110} duration={10} colorFrom="#A78BFA" colorTo="#F5C451" />
        )}

        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/[0.04] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#DDD6FE] uppercase">
            <Gift className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
            <span>{CARTA_ETIQUETA}</span>
          </div>

          <span className="text-xs font-medium tracking-[0.18em] text-[#A79AC2] tabular-nums">
            {parrafosVisibles} / {total}
          </span>
        </div>

        <h2 className="fuente-manuscrita text-4xl text-[#DDD6FE] sm:text-5xl">
          {CARTA_SALUDO}
        </h2>

        <div className="fuente-serif mt-6 space-y-5 text-[1.05rem] leading-[1.78] text-[#F5F2FF]/94 sm:text-lg">
          {CARTA_PARRAFOS.slice(0, parrafosVisibles).map((parrafo, idx) => (
            <p key={idx} className="animar-parrafo">
              {renderizarConDestacado(parrafo)}
            </p>
          ))}
        </div>

        {!completa ? (
          <div className="mt-8 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={siguienteParrafo}
              className="relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full border border-violet-300/30 bg-[#1F1534] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F2FF] shadow-lg shadow-black/40 transition hover:border-violet-300/55 hover:bg-[#2A1C46] active:scale-95 touch-manipulation"
            >
              {modoAuto && (
                <span
                  key={parrafosVisibles}
                  aria-hidden
                  style={{ "--duracion-lectura": `${TIEMPO_POR_PARRAFO_MS}ms` } as CSSProperties}
                  className="barra-lectura-auto pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#F5C451]"
                />
              )}
              <ChevronDown className="h-4 w-4 text-[#F5C451]" aria-hidden />
              <span>{modoAuto ? "Continuar" : "Seguir leyendo"}</span>
            </button>
          </div>
        ) : (
          <div className="animar-parrafo mt-8 border-t border-violet-300/18 pt-5 text-right">
            <p className="fuente-serif text-sm text-[#C4B9DB] italic">{CARTA_DESPEDIDA}</p>
            <p className="fuente-manuscrita mt-1 text-4xl text-[#F5C451] sm:text-5xl">
              {FIRMA_AUTOR}
            </p>
            {modoAuto && (
              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs tracking-[0.18em] text-[#DDD6FE]/80 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
                <span>Continuando el recorrido...</span>
              </p>
            )}
          </div>
        )}
      </motion.article>
    </section>
  );
}
