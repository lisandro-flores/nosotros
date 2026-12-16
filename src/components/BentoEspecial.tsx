import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Compass, RefreshCw, Smile, Sparkles, Star, Sun } from "lucide-react";
import {
  CUALIDADES_ESPECIALES,
  DESEOS_SORPRESA,
  DESEO_TARJETA_BOTON,
  DESEO_TARJETA_TITULO,
  SECCION_ESPECIAL_ETIQUETA,
  SECCION_ESPECIAL_SUBTITULO,
  SECCION_ESPECIAL_TITULO,
} from "../data/cumpleanos";
import type { CualidadEspecial, IconoCualidad } from "../types";
import { Aparecer } from "./Aparecer";

const ICONOS: Record<IconoCualidad, typeof Sun> = {
  sun: Sun,
  smile: Smile,
  star: Star,
  compass: Compass,
  sparkles: Sparkles,
};

const ESTILOS_ACENTO: Record<
  CualidadEspecial["acento"],
  { badge: string; iconoBox: string }
> = {
  miel: {
    badge: "bg-amber-100/80 text-[#8A4B08] border-amber-700/15",
    iconoBox: "bg-amber-100 text-[#9A5B13]",
  },
  coral: {
    badge: "bg-orange-100/80 text-[#9F3D20] border-orange-700/15",
    iconoBox: "bg-orange-100 text-[#C24A27]",
  },
  salvia: {
    badge: "bg-emerald-100/70 text-[#2E5E4E] border-emerald-800/15",
    iconoBox: "bg-emerald-100/80 text-[#356857]",
  },
};

/**
 * ✨ ACTO 3 — BENTO GRID DE LO QUE TE HACE ESPECIAL + DESEO SORPRESA INTERACTIVO
 */
export function BentoEspecial({
  onNuevoDeseo,
}: {
  onNuevoDeseo: () => void;
}) {
  const [indiceDeseo, setIndiceDeseo] = useState(0);
  const reduceMotion = useReducedMotion();
  const totalDeseos = DESEOS_SORPRESA.length;

  const rotarDeseo = () => {
    setIndiceDeseo((actual) => (actual + 1) % totalDeseos);
    onNuevoDeseo();
  };

  return (
    <section id="seccion-especial" className="py-12 sm:py-16">
      <Aparecer className="mb-9 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/20 bg-amber-100/65 px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#8A4B08] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#D95D39]" aria-hidden />
          {SECCION_ESPECIAL_ETIQUETA}
        </span>
        <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#1F1812] sm:text-4xl">
          {SECCION_ESPECIAL_TITULO}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#5C4D41] sm:text-base">
          {SECCION_ESPECIAL_SUBTITULO}
        </p>
      </Aparecer>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CUALIDADES_ESPECIALES.map((item, idx) => {
          const Icono = ICONOS[item.icono];
          const estilos = ESTILOS_ACENTO[item.acento];
          const esPrimeraDestacada = idx === 0;
          const esSegundaDestacada = Boolean(item.destacado) && idx !== 0;

          return (
            <Aparecer
              key={item.id}
              delay={idx * 60}
              className={`min-w-0 ${esPrimeraDestacada ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <article
                className={`flex h-full min-w-0 flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 ${
                  esSegundaDestacada
                    ? "border border-amber-700/25 bg-gradient-to-br from-[#FBF2E3] to-white shadow-md shadow-amber-950/5"
                    : "tarjeta-editorial"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${estilos.iconoBox}`}
                    >
                      <Icono className="h-5 w-5" aria-hidden />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wider uppercase ${estilos.badge}`}
                    >
                      {item.etiqueta}
                    </span>
                  </div>

                  <h3 className="fuente-serif mt-4 text-xl font-bold text-[#1F1812]">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4D41] sm:text-[0.95rem]">
                    {item.descripcion}
                  </p>
                </div>
              </article>
            </Aparecer>
          );
        })}

        {/* 6ª tarjeta interactiva: Deseo sorpresa (ocupa la fila completa en sm y lg sin huecos) */}
        <Aparecer delay={300} className="min-w-0 sm:col-span-2 lg:col-span-3">
          <div className="relative overflow-hidden rounded-2xl border border-amber-800/20 bg-gradient-to-br from-[#1F1812] via-[#2B2017] to-[#3A281A] p-6 text-[#FCF8F2] shadow-xl shadow-amber-950/15 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/18 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.16em] text-amber-200 uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                    {DESEO_TARJETA_TITULO}
                  </span>
                  <span className="text-xs text-amber-200/80 tabular-nums">
                    {indiceDeseo + 1} / {totalDeseos}
                  </span>
                </div>

                <div className="mt-3 min-h-[3.4rem]">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={indiceDeseo}
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: reduceMotion ? 0.15 : 0.25, ease: "easeOut" }}
                      className="fuente-serif text-lg leading-relaxed text-amber-50 sm:text-xl"
                    >
                      “{DESEOS_SORPRESA[indiceDeseo]}”
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <button
                type="button"
                onClick={rotarDeseo}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1F1812] shadow-md transition hover:bg-amber-300 active:scale-95 touch-manipulation"
              >
                <RefreshCw className="h-4 w-4" aria-hidden />
                <span>{DESEO_TARJETA_BOTON}</span>
              </button>
            </div>
          </div>
        </Aparecer>
      </div>
    </section>
  );
}
