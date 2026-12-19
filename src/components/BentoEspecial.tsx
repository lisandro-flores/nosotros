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
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { Aparecer } from "./Aparecer";
import { BorderBeam } from "./ui/BorderBeam";
import { GlareHover } from "./ui/GlareHover";
import { MagicCard } from "./ui/MagicCard";
import { ShineBorder } from "./ui/ShineBorder";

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
    badge: "border-amber-300/25 bg-[#F5C451]/14 text-[#FDE68A]",
    iconoBox: "border border-amber-300/25 bg-[#F5C451]/15 text-[#F5C451]",
  },
  coral: {
    badge: "border-violet-300/28 bg-[#8B5CF6]/18 text-[#DDD6FE]",
    iconoBox: "border border-violet-300/28 bg-[#8B5CF6]/18 text-[#C4B5FD]",
  },
  salvia: {
    badge: "border-indigo-300/25 bg-indigo-400/15 text-[#E0E7FF]",
    iconoBox: "border border-indigo-300/25 bg-indigo-400/15 text-[#C7D2FE]",
  },
};

/**
 * ✨ ACTO 3 — BENTO GRID AMATISTA DE LO QUE TE HACE ESPECIAL + DESEO SORPRESA
 */
export function BentoEspecial({
  onNuevoDeseo,
  nivelAnimacion,
}: {
  onNuevoDeseo: () => void;
  nivelAnimacion: NivelAnimacion;
}) {
  const [indiceDeseo, setIndiceDeseo] = useState(0);
  const reduceMotion = Boolean(useReducedMotion()) || nivelAnimacion === "none";
  const totalDeseos = DESEOS_SORPRESA.length;

  const rotarDeseo = () => {
    setIndiceDeseo((actual) => (actual + 1) % totalDeseos);
    onNuevoDeseo();
  };

  return (
    <section id="seccion-especial" className="py-12 sm:py-16">
      <Aparecer className="mb-9 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/22 bg-[#1F1534] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#DDD6FE] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
          {SECCION_ESPECIAL_ETIQUETA}
        </span>
        <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#F5F2FF] sm:text-4xl">
          {SECCION_ESPECIAL_TITULO}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#C4B9DB] sm:text-base">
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
              delay={idx * 50}
              className={`min-w-0 ${esPrimeraDestacada ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <GlareHover className="h-full rounded-2xl" color="#FDE68A" opacity={0.16}>
                <MagicCard
                  className={`surface-solid h-full min-w-0 rounded-2xl transition-transform duration-300 ${
                    nivelAnimacion === "high" ? "hover:-translate-y-0.5 " : ""
                  }${
                    esSegundaDestacada
                      ? "border-violet-300/30 shadow-lg shadow-black/35"
                      : "shadow-md shadow-black/30"
                  }`}
                >
                  <article className="flex h-full min-w-0 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${estilos.iconoBox}`}
                        >
                          <Icono className="h-5 w-5" aria-hidden />
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wider uppercase ${estilos.badge}`}
                        >
                          {item.etiqueta}
                        </span>
                      </div>

                      <h3 className="fuente-serif mt-4 text-xl font-bold text-[#F5F2FF]">
                        {item.titulo}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C4B9DB] sm:text-[0.95rem]">
                        {item.descripcion}
                      </p>
                    </div>
                  </article>
                </MagicCard>
              </GlareHover>
            </Aparecer>
          );
        })}

        {/* 6ª tarjeta interactiva: Deseo sorpresa */}
        <Aparecer delay={260} className="min-w-0 sm:col-span-2 lg:col-span-3">
          <div className="surface-solid relative overflow-hidden rounded-2xl p-6 text-[#F5F2FF] shadow-xl shadow-black/45 sm:p-7">
            {nivelAnimacion === "high" && (
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <ShineBorder className="h-full w-full rounded-2xl" />
              </div>
            )}
            {nivelAnimacion === "high" && (
              <BorderBeam size={95} duration={9} colorFrom="#A78BFA" colorTo="#F5C451" />
            )}
            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/22 bg-[#1F1534] px-3 py-1 text-xs font-semibold tracking-[0.16em] text-[#DDD6FE] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
                    {DESEO_TARJETA_TITULO}
                  </span>
                  <span className="text-xs text-[#A79AC2] tabular-nums">
                    {indiceDeseo + 1} / {totalDeseos}
                  </span>
                </div>

                <div className="mt-3 min-h-[3.4rem]">
                  {nivelAnimacion === "none" ? (
                    <p className="fuente-serif text-lg leading-relaxed text-[#F5F2FF] sm:text-xl">
                      “{DESEOS_SORPRESA[indiceDeseo]}”
                    </p>
                  ) : (
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={indiceDeseo}
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        transition={{
                          duration: reduceMotion ? 0.15 : 0.25,
                          ease: "easeOut",
                        }}
                        className="fuente-serif text-lg leading-relaxed text-[#F5F2FF] sm:text-xl"
                      >
                        “{DESEOS_SORPRESA[indiceDeseo]}”
                      </motion.p>
                    </AnimatePresence>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={rotarDeseo}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F5C451] px-5 py-2.5 text-xs font-semibold text-[#0B0714] shadow-md shadow-black/35 transition hover:bg-[#FDE68A] active:scale-95 touch-manipulation sm:text-sm"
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
