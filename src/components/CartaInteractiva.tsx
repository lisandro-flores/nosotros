import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Heart } from "lucide-react";
import {
  CARTA_DESPEDIDA,
  CARTA_FIRMA,
  CARTA_PARRAFOS,
  CARTA_SALUDO,
  FRASES_SUBRAYADAS,
  TIEMPO_POR_PARRAFO_MS,
} from "../data/carta";

/** Resalta las frases clave dentro de un párrafo con el subrayado dorado animado. */
function renderizarConSubrayado(texto: string): ReactNode {
  const escapadas = FRASES_SUBRAYADAS.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (escapadas.length === 0) return texto;
  const regex = new RegExp(`(${escapadas.join("|")})`, "gi");
  const partes = texto.split(regex);
  return partes.map((parte, idx) =>
    FRASES_SUBRAYADAS.some((f) => f.toLowerCase() === parte.toLowerCase()) ? (
      <span key={idx} className="subrayado-dorado">
        {parte}
      </span>
    ) : (
      parte
    ),
  );
}

/**
 * 💌 CARTA INTERACTIVA DIRECTA (SIN SELLO DE CERA)
 */
export function CartaInteractiva({
  abierto,
  modoAuto,
  forzarCompleta,
  onCartaCompleta,
}: {
  abierto: boolean;
  modoAuto: boolean;
  forzarCompleta: boolean;
  onCartaCompleta: () => void;
}) {
  const [parrafosVisibles, setParrafosVisibles] = useState(1);
  const reduceMotion = useReducedMotion();
  const total = CARTA_PARRAFOS.length;
  const completa = parrafosVisibles >= total;

  // Si el usuario desliza manualmente hacia abajo, mostramos toda la carta de inmediato
  useEffect(() => {
    if (forzarCompleta) {
      setParrafosVisibles(total);
    }
  }, [forzarCompleta, total]);

  // En modo automático, revela cada párrafo tras TIEMPO_POR_PARRAFO_MS
  useEffect(() => {
    if (!abierto || !modoAuto || completa) return;
    const timer = window.setTimeout(() => {
      setParrafosVisibles((n) => Math.min(total, n + 1));
    }, TIEMPO_POR_PARRAFO_MS);
    return () => window.clearTimeout(timer);
  }, [abierto, modoAuto, completa, parrafosVisibles, total]);

  // Notifica cuando se han revelado todos los párrafos y la firma
  useEffect(() => {
    if (completa) {
      onCartaCompleta();
    }
  }, [completa, onCartaCompleta]);

  const siguienteParrafo = () => {
    setParrafosVisibles((n) => Math.min(total, n + 1));
    navigator.vibrate?.(15);
  };

  return (
    <motion.article
      key="carta"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: reduceMotion ? 0.2 : 1.25, ease: [0.16, 1, 0.3, 1] }}
      className="tarjeta-terciopelo relative rounded-3xl p-6 sm:p-8 md:p-10 backdrop-blur-md"
    >
      {/* Cabecera de la carta con indicador de párrafos */}
      <div className="mb-4 flex items-center gap-2">
        <Heart className="h-5 w-5 text-rose-500" fill="currentColor" strokeWidth={0} aria-hidden />
        <span className="text-[0.68rem] tracking-[0.22em] text-amber-200/60 uppercase">
          {parrafosVisibles} / {total}
        </span>
      </div>

      <h2 className="fuente-manuscrita mb-5 text-4xl sm:text-5xl text-amber-200">{CARTA_SALUDO}</h2>

      {/* Párrafos revelados pausadamente con frases clave en oro */}
      <div className="fuente-serif space-y-5 text-[1.06rem] sm:text-[1.12rem] md:text-lg leading-relaxed text-stone-100">
        {CARTA_PARRAFOS.slice(0, parrafosVisibles).map((parrafo, i) => (
          <p key={i} className="animar-parrafo">
            {renderizarConSubrayado(parrafo)}
          </p>
        ))}
      </div>

      {!completa ? (
        <div className="mt-8 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={siguienteParrafo}
            className="relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full border border-amber-200/30 bg-rose-950/50 px-5 py-2.5 text-xs sm:text-sm font-medium text-amber-200 shadow-lg shadow-black/40 transition active:scale-95 active:bg-rose-900/60"
          >
            {modoAuto && (
              <span
                key={parrafosVisibles}
                aria-hidden
                style={{ "--duracion-lectura": `${TIEMPO_POR_PARRAFO_MS}ms` } as CSSProperties}
                className="barra-lectura-auto pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400"
              />
            )}
            <ChevronDown className="h-4 w-4 text-amber-300 animate-bounce" aria-hidden />
            <span>{modoAuto ? "Continuar" : "Seguir leyendo"}</span>
          </button>
        </div>
      ) : (
        <div className="animar-parrafo mt-8 border-t border-amber-200/10 pt-5 text-right">
          <p className="fuente-serif text-sm text-stone-400 italic">{CARTA_DESPEDIDA}</p>
          <p className="fuente-manuscrita mt-1 text-4xl sm:text-5xl text-rose-400">{CARTA_FIRMA}</p>
          {modoAuto && (
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs tracking-widest text-amber-200/60 uppercase">
              <Heart className="h-3 w-3 text-rose-400" fill="currentColor" aria-hidden />
              <span>Nuestros recuerdos...</span>
            </p>
          )}
        </div>
      )}
    </motion.article>
  );
}
