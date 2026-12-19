import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cake, Camera, Flame, PartyPopper, RotateCcw, Sparkles } from "lucide-react";
import { FOTOS_PLANAS, PASTEL_CONFIG } from "../data/cumpleanos";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { Aparecer } from "./Aparecer";
import { BorderBeam } from "./ui/BorderBeam";
import { LightRays } from "./ui/LightRays";
import { ShineBorder } from "./ui/ShineBorder";

const TOTAL_VELAS = 3;

const COLORES_VELA = [
  "bg-gradient-to-b from-[#DDD6FE] to-[#8B5CF6] border-violet-300/40",
  "bg-gradient-to-b from-[#FDE68A] to-[#D97706] border-amber-300/40",
  "bg-gradient-to-b from-[#C4B5FD] to-[#7C3AED] border-violet-300/40",
];

/**
 * 🎂 ACTO 5 — PASTEL INTERACTIVO DE CLÍMAX EN PALETA AMATISTA NOCTURNA
 */
export function PastelInteractivo({
  onSoplarVela,
  onCelebrarVelas,
  onAbrirAlbum,
  onReiniciar,
  nivelAnimacion,
}: {
  onSoplarVela: () => void;
  onCelebrarVelas: () => void;
  onAbrirAlbum: () => void;
  onReiniciar: () => void;
  nivelAnimacion: NivelAnimacion;
}) {
  const [velasEncendidas, setVelasEncendidas] = useState<boolean[]>([true, true, true]);
  const [humoActivo, setHumoActivo] = useState<boolean[]>([false, false, false]);
  const timeoutsRef = useRef<number[]>([]);
  const reduceMotion = Boolean(useReducedMotion()) || nivelAnimacion === "none";

  const apagadas = velasEncendidas.filter((encendida) => !encendida).length;
  const encendidasCount = TOTAL_VELAS - apagadas;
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
    <section
      id="seccion-deseo"
      data-parada-climax
      className="relative isolate flex min-h-[min(85dvh,680px)] flex-col items-center justify-center overflow-hidden py-10"
    >
      {todasApagadas && nivelAnimacion === "high" && (
        <LightRays
          count={5}
          color="rgba(245, 196, 81, 0.2)"
          speed={18}
          className="z-0"
        />
      )}
      <Aparecer className="relative z-10 w-full">
        <div className="surface-solid relative mx-auto max-w-2xl overflow-hidden rounded-2xl p-6 text-center sm:p-10">
          {nivelAnimacion === "high" && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <ShineBorder className="h-full w-full rounded-2xl" />
            </div>
          )}
          {nivelAnimacion === "high" && (
            <BorderBeam size={115} duration={9} colorFrom="#A78BFA" colorTo="#F5C451" />
          )}

          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/22 bg-[#1F1534] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#DDD6FE] uppercase">
            <Cake className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
            {PASTEL_CONFIG.etiqueta}
          </span>

          <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#F5F2FF] sm:text-4xl">
            {PASTEL_CONFIG.titulo}
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#C4B9DB] sm:text-base">
            {PASTEL_CONFIG.subtitulo}
          </p>

          {/* Indicador numérico con tabular-nums y aria-live */}
          <p
            aria-live="polite"
            aria-atomic="true"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-violet-300/18 bg-[#1F1534] px-3.5 py-1 text-xs font-semibold text-[#DDD6FE] tabular-nums"
          >
            <Flame className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
            <span>
              {apagadas} / {TOTAL_VELAS} velas apagadas
            </span>
          </p>

          {/* Escenario del pastel amatista + halo reactivo + 3 velas interactivas */}
          <div className="relative mx-auto mt-8 w-[264px] max-w-full sm:w-[300px]">
            <motion.div
              aria-hidden
              initial={false}
              animate={
                reduceMotion
                  ? { opacity: encendidasCount > 0 ? 0.25 + encendidasCount * 0.2 : 0.08 }
                  : {
                      opacity: encendidasCount > 0 ? 0.28 + encendidasCount * 0.22 : 0.1,
                      scale: encendidasCount > 0 ? 0.92 + encendidasCount * 0.04 : 0.85,
                    }
              }
              transition={{
                duration: nivelAnimacion === "none" ? 0 : reduceMotion ? 0.15 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute -inset-x-6 -top-8 bottom-4 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(167,139,250,0.42)_0%,rgba(245,196,81,0.2)_45%,transparent_74%)] blur-2xl"
            />

            {/* Fila de velas apoyadas sobre el piso superior del pastel */}
            <div className="relative z-10 -mb-2.5 flex items-end justify-center gap-6 sm:gap-7">
              {velasEncendidas.map((encendida, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => apagarVelaIndividual(idx)}
                  aria-label={
                    encendida ? `Soplar vela ${idx + 1}` : `Vela ${idx + 1} apagada`
                  }
                  aria-pressed={!encendida}
                  disabled={!encendida}
                  className="group relative flex min-h-14 min-w-11 flex-col items-center justify-end rounded-lg px-2 pt-7 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none disabled:cursor-default touch-manipulation"
                >
                  {encendida && (
                    <span
                      aria-hidden
                      className="flama-vela pointer-events-none absolute top-0 left-1/2 h-7 w-4 rounded-full bg-gradient-to-t from-[#F59E0B] via-[#F5C451] to-[#FEF08A]"
                    >
                      <span className="absolute bottom-1 left-1/2 h-3.5 w-2 -translate-x-1/2 rounded-full bg-white/90" />
                    </span>
                  )}

                  {!encendida && humoActivo[idx] && (
                    <span
                      aria-hidden
                      className="humo-vela pointer-events-none absolute top-1 left-1/2 h-5 w-3 -translate-x-1/2 rounded-full bg-violet-200/55 blur-[2px]"
                    />
                  )}

                  <span
                    aria-hidden
                    className={`h-2.5 w-[2px] rounded-full ${
                      encendida ? "bg-[#FDE68A]" : "bg-[#A79AC2]"
                    }`}
                  />

                  <span
                    aria-hidden
                    className={`h-11 w-3.5 rounded-t-sm rounded-b-xs border shadow-xs transition-transform group-hover:scale-105 ${COLORES_VELA[idx]}`}
                  />
                </button>
              ))}
            </div>

            {/* Base SVG de pastel amatista nocturno de 2 niveles */}
            <svg
              viewBox="0 0 320 155"
              className="relative z-10 mx-auto block h-auto w-full drop-shadow-[0_18px_28px_rgba(4,2,12,0.75)]"
              role="img"
              aria-label="Pastel de cumpleaños ilustrado con dos pisos"
            >
              {/* Plato metálico ciruela */}
              <ellipse cx="160" cy="142" rx="138" ry="11" fill="#1B122E" />
              <ellipse
                cx="160"
                cy="139"
                rx="126"
                ry="7.5"
                fill="#261B3D"
                stroke="#A78BFA"
                strokeOpacity="0.32"
                strokeWidth="1"
              />

              {/* Piso inferior ciruela satinado */}
              <rect
                x="44"
                y="76"
                width="232"
                height="60"
                rx="14"
                fill="#1E1433"
                stroke="#C4B5FD"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              <path
                d="M44 88 C60 98, 76 78, 92 92 C108 104, 124 82, 140 93 C156 104, 172 82, 188 92 C204 103, 220 82, 236 93 C252 103, 266 86, 276 92 L276 76 L44 76 Z"
                fill="#A78BFA"
                opacity="0.92"
              />

              {/* Chispas decorativas en piso inferior */}
              <circle cx="84" cy="116" r="3" fill="#FDE68A" />
              <circle cx="122" cy="112" r="2.8" fill="#C4B5FD" />
              <circle cx="160" cy="119" r="3" fill="#DDD6FE" />
              <circle cx="198" cy="112" r="2.8" fill="#F5C451" />
              <circle cx="236" cy="117" r="3" fill="#C4B5FD" />

              {/* Piso superior amatista satinado */}
              <rect
                x="78"
                y="24"
                width="164"
                height="54"
                rx="13"
                fill="#271A42"
                stroke="#F5C451"
                strokeOpacity="0.32"
                strokeWidth="1.5"
              />
              <path
                d="M78 36 C93 46, 107 28, 122 39 C137 49, 150 30, 164 40 C179 49, 193 29, 208 40 C222 49, 234 33, 242 38 L242 24 L78 24 Z"
                fill="#F5C451"
                opacity="0.95"
              />

              {/* Chispas decorativas en piso superior */}
              <circle cx="110" cy="59" r="2.6" fill="#DDD6FE" />
              <circle cx="144" cy="61" r="2.6" fill="#F5C451" />
              <circle cx="178" cy="58" r="2.6" fill="#FDE68A" />
              <circle cx="212" cy="61" r="2.6" fill="#C4B5FD" />
            </svg>
          </div>

          {/* Botón de soplar o brindis final */}
          <div className="relative z-10 mt-7">
            <AnimatePresence mode="wait">
              {!todasApagadas ? (
                <motion.div
                  key="cta-soplar"
                  initial={
                    nivelAnimacion === "none"
                      ? false
                      : reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    nivelAnimacion === "none"
                      ? undefined
                      : reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                  }
                  transition={{
                    duration: nivelAnimacion === "none" ? 0 : reduceMotion ? 0.15 : 0.25,
                  }}
                >
                  <button
                    type="button"
                    onClick={soplarTodasLasVelas}
                    className="inline-flex min-h-14 w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 ring-1 ring-violet-300/35 transition hover:from-[#9D74F7] hover:to-[#8B5CF6] active:scale-[0.98] sm:text-base touch-manipulation"
                  >
                    <PartyPopper className="h-5 w-5 text-[#FDE68A]" aria-hidden />
                    <span>{PASTEL_CONFIG.botonSoplar}</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="brindis-final"
                  initial={
                    nivelAnimacion === "none"
                      ? false
                      : reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    nivelAnimacion === "none"
                      ? undefined
                      : reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                  }
                  transition={{
                    duration: nivelAnimacion === "none" ? 0 : reduceMotion ? 0.15 : 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mx-auto max-w-lg rounded-2xl border border-violet-300/25 bg-gradient-to-br from-[#211538] via-[#170F29] to-[#110B1F] p-6 shadow-xl shadow-black/55"
                >
                  <Sparkles className="mx-auto mb-2.5 h-6 w-6 text-[#F5C451]" aria-hidden />
                  <h3 className="fuente-serif text-2xl font-bold text-[#F5F2FF]">
                    {PASTEL_CONFIG.brindisTitulo}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C4B9DB] sm:text-base">
                    {PASTEL_CONFIG.brindisMensaje}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
                    <button
                      type="button"
                      onClick={reencenderVelas}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-violet-300/25 bg-[#23183A] px-5 py-2.5 text-xs font-semibold text-[#F5F2FF] transition hover:border-violet-300/45 hover:bg-[#2E204B] active:scale-95 sm:text-sm touch-manipulation"
                    >
                      <RotateCcw className="h-4 w-4 text-[#F5C451]" aria-hidden />
                      <span>{PASTEL_CONFIG.botonReencender}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onAbrirAlbum}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#F5C451] px-5 py-2.5 text-xs font-semibold text-[#0B0714] transition hover:bg-[#FDE68A] active:scale-95 sm:text-sm touch-manipulation"
                    >
                      <Camera className="h-4 w-4 text-[#0B0714]" aria-hidden />
                      <span>Ver álbum ({FOTOS_PLANAS.length})</span>
                    </button>

                    <button
                      type="button"
                      onClick={onReiniciar}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-violet-300/20 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-[#DDD6FE] transition hover:border-violet-300/40 hover:bg-white/[0.08] active:scale-95 sm:text-sm touch-manipulation"
                    >
                      <span>Repetir recorrido</span>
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
