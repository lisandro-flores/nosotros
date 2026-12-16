import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cake, Camera, Flame, PartyPopper, RotateCcw, Sparkles } from "lucide-react";
import { FOTOS_PLANAS, PASTEL_CONFIG } from "../data/cumpleanos";
import { Aparecer } from "./Aparecer";

const TOTAL_VELAS = 3;

const COLORES_VELA = [
  "bg-gradient-to-b from-amber-300 to-amber-500 border-amber-600/30",
  "bg-gradient-to-b from-[#FB923C] to-[#D95D39] border-orange-800/25",
  "bg-gradient-to-b from-emerald-300 to-[#4B7F6E] border-emerald-900/25",
];

/**
 * 🎂 ACTO 5 — PASTEL INTERACTIVO CON 3 VELAS Y BRINDIS FINAL DE CUMPLEAÑOS
 */
export function PastelInteractivo({
  onSoplarVela,
  onCelebrarVelas,
  onAbrirAlbum,
}: {
  onSoplarVela: () => void;
  onCelebrarVelas: () => void;
  onAbrirAlbum: () => void;
}) {
  const [velasEncendidas, setVelasEncendidas] = useState<boolean[]>([true, true, true]);
  const [humoActivo, setHumoActivo] = useState<boolean[]>([false, false, false]);
  const timeoutsRef = useRef<number[]>([]);
  const reduceMotion = useReducedMotion();

  const apagadas = velasEncendidas.filter((encendida) => !encendida).length;
  const todasApagadas = apagadas === TOTAL_VELAS;

  useEffect(() => {
    const timers = timeoutsRef;
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const programarFinHumo = (indices: number[]) => {
    setHumoActivo((prev) => prev.map((val, i) => (indices.includes(i) ? true : val)));
    const id = window.setTimeout(() => {
      setHumoActivo((prev) => prev.map((val, i) => (indices.includes(i) ? false : val)));
    }, 1250);
    timeoutsRef.current.push(id);
  };

  const apagarVelaIndividual = (indice: number) => {
    if (!velasEncendidas[indice]) return;
    const siguiente = velasEncendidas.map((v, i) => (i === indice ? false : v));
    setVelasEncendidas(siguiente);
    programarFinHumo([indice]);

    if (siguiente.every((v) => !v)) {
      onCelebrarVelas();
    } else {
      onSoplarVela();
    }
  };

  const soplarTodasLasVelas = () => {
    if (todasApagadas) return;
    const indicesEncendidas = velasEncendidas
      .map((encendida, idx) => (encendida ? idx : -1))
      .filter((idx) => idx !== -1);
    setVelasEncendidas([false, false, false]);
    programarFinHumo(indicesEncendidas);
    onCelebrarVelas();
  };

  const reencenderVelas = () => {
    setVelasEncendidas([true, true, true]);
    setHumoActivo([false, false, false]);
  };

  return (
    <section id="seccion-deseo" className="py-12 sm:py-16">
      <Aparecer>
        <div className="tarjeta-editorial mx-auto max-w-2xl rounded-3xl p-6 text-center sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/20 bg-amber-100/65 px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#8A4B08] uppercase">
            <Cake className="h-3.5 w-3.5 text-[#D95D39]" aria-hidden />
            {PASTEL_CONFIG.etiqueta}
          </span>

          <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#1F1812] sm:text-4xl">
            {PASTEL_CONFIG.titulo}
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#5C4D41] sm:text-base">
            {PASTEL_CONFIG.subtitulo}
          </p>

          {/* Indicador numérico con tabular-nums */}
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F7EFE3] px-3.5 py-1 text-xs font-semibold text-[#5C4D41] tabular-nums">
            <Flame className="h-3.5 w-3.5 text-[#D97706]" aria-hidden />
            <span>
              {apagadas} / {TOTAL_VELAS} velas apagadas
            </span>
          </p>

          {/* Escenario del pastel artesanal + 3 velas interactivas */}
          <div className="mx-auto mt-8 w-[264px] max-w-full sm:w-[300px]">
            {/* Fila de velas apoyadas sobre el piso superior del pastel */}
            <div className="relative z-10 -mb-2.5 flex items-end justify-center gap-6 sm:gap-7">
              {velasEncendidas.map((encendida, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => apagarVelaIndividual(idx)}
                  aria-label={
                    encendida
                      ? `Soplar vela ${idx + 1}`
                      : `Vela ${idx + 1} apagada`
                  }
                  aria-pressed={!encendida}
                  disabled={!encendida}
                  className="group relative flex min-h-14 min-w-11 flex-col items-center justify-end rounded-lg px-2 pt-7 focus-visible:ring-2 focus-visible:ring-[#C87D20] disabled:cursor-default touch-manipulation"
                >
                  {/* Flama viva */}
                  {encendida && (
                    <span
                      aria-hidden
                      className="flama-vela pointer-events-none absolute top-0 left-1/2 h-7 w-4 rounded-full bg-gradient-to-t from-[#D95D39] via-[#F59E0B] to-[#FEF08A]"
                    >
                      <span className="absolute bottom-1 left-1/2 h-3.5 w-2 -translate-x-1/2 rounded-full bg-white/85" />
                    </span>
                  )}

                  {/* Humo suave tras apagar */}
                  {!encendida && humoActivo[idx] && (
                    <span
                      aria-hidden
                      className="humo-vela pointer-events-none absolute top-1 left-1/2 h-5 w-3 -translate-x-1/2 rounded-full bg-stone-400/55 blur-[2px]"
                    />
                  )}

                  {/* Mecha */}
                  <span
                    aria-hidden
                    className={`h-2.5 w-[2px] rounded-full ${
                      encendida ? "bg-amber-900" : "bg-stone-500"
                    }`}
                  />

                  {/* Cuerpo de la vela */}
                  <span
                    aria-hidden
                    className={`h-11 w-3.5 rounded-t-sm rounded-b-xs border shadow-xs transition-transform group-hover:scale-105 ${COLORES_VELA[idx]}`}
                  />
                </button>
              ))}
            </div>

            {/* Base SVG de pastel editorial de 2 niveles */}
            <svg
              viewBox="0 0 320 155"
              className="mx-auto block h-auto w-full drop-shadow-[0_14px_20px_rgba(70,45,18,0.12)]"
              role="img"
              aria-label="Pastel de cumpleaños ilustrado con dos pisos"
            >
              {/* Plato */}
              <ellipse cx="160" cy="142" rx="138" ry="11" fill="#E9DAC7" />
              <ellipse cx="160" cy="139" rx="126" ry="7.5" fill="#F9F2E8" />

              {/* Piso inferior */}
              <rect x="44" y="76" width="232" height="60" rx="14" fill="#FFFDF9" stroke="#E5D5C1" strokeWidth="2" />
              <path
                d="M44 88 C60 98, 76 78, 92 92 C108 104, 124 82, 140 93 C156 104, 172 82, 188 92 C204 103, 220 82, 236 93 C252 103, 266 86, 276 92 L276 76 L44 76 Z"
                fill="#F59E0B"
                opacity="0.92"
              />

              {/* Chispas decorativas en piso inferior */}
              <circle cx="84" cy="116" r="3" fill="#D95D39" />
              <circle cx="122" cy="112" r="2.8" fill="#4B7F6E" />
              <circle cx="160" cy="119" r="3" fill="#D97706" />
              <circle cx="198" cy="112" r="2.8" fill="#D95D39" />
              <circle cx="236" cy="117" r="3" fill="#4B7F6E" />

              {/* Piso superior */}
              <rect x="78" y="24" width="164" height="54" rx="13" fill="#FFFDF9" stroke="#E5D5C1" strokeWidth="2" />
              <path
                d="M78 36 C93 46, 107 28, 122 39 C137 49, 150 30, 164 40 C179 49, 193 29, 208 40 C222 49, 234 33, 242 38 L242 24 L78 24 Z"
                fill="#D95D39"
                opacity="0.9"
              />

              {/* Chispas decorativas en piso superior */}
              <circle cx="110" cy="59" r="2.6" fill="#D97706" />
              <circle cx="144" cy="61" r="2.6" fill="#4B7F6E" />
              <circle cx="178" cy="58" r="2.6" fill="#D97706" />
              <circle cx="212" cy="61" r="2.6" fill="#4B7F6E" />
            </svg>
          </div>

          {/* Botón de soplar o brindis final */}
          <div className="mt-7">
            <AnimatePresence mode="wait">
              {!todasApagadas ? (
                <motion.div
                  key="cta-soplar"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.25 }}
                >
                  <button
                    type="button"
                    onClick={soplarTodasLasVelas}
                    className="inline-flex min-h-14 w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-[#1F1812] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FCF8F2] shadow-lg shadow-amber-950/15 transition hover:bg-[#33271D] active:scale-[0.98] touch-manipulation"
                  >
                    <PartyPopper className="h-5 w-5 text-amber-300" aria-hidden />
                    <span>{PASTEL_CONFIG.botonSoplar}</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="brindis-final"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto max-w-lg rounded-2xl border border-amber-700/20 bg-gradient-to-br from-[#FBF2E3] to-white p-6 shadow-md"
                >
                  <Sparkles className="mx-auto mb-2.5 h-6 w-6 text-[#D97706]" aria-hidden />
                  <h3 className="fuente-serif text-2xl font-bold text-[#1F1812]">
                    {PASTEL_CONFIG.brindisTitulo}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D41] sm:text-base">
                    {PASTEL_CONFIG.brindisMensaje}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                    <button
                      type="button"
                      onClick={reencenderVelas}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-amber-900/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1F1812] transition hover:bg-amber-50 active:scale-95 touch-manipulation"
                    >
                      <RotateCcw className="h-4 w-4 text-[#9A5B13]" aria-hidden />
                      <span>{PASTEL_CONFIG.botonReencender}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onAbrirAlbum}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1F1812] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FCF8F2] transition hover:bg-[#33271D] active:scale-95 touch-manipulation"
                    >
                      <Camera className="h-4 w-4 text-amber-300" aria-hidden />
                      <span>Ver álbum ({FOTOS_PLANAS.length})</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Aparecer>
    </section>
  );
}
