import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Calendar, Camera, Sparkles } from "lucide-react";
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
 * ⏳ ACTO 4 — LÍNEA DE TIEMPO VERTICAL DE RECUERDOS + ACCESO AL ÁLBUM COMPLETO
 * Hilo conductor vertical luminoso violeta-champán con nodos numerados y Polaroids en secuencia.
 */
export function RecuerdosCumpleanos({
  onAbrirAlbum,
}: {
  onAbrirAlbum: () => void;
}) {
  const [hitoActivo, setHitoActivo] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const actualizarHito = () => {
      const elementos = document.querySelectorAll<HTMLElement>("[data-hito-indice]");
      if (elementos.length === 0) return;

      const centroPantalla = window.innerHeight * 0.45;
      let mejorIndice = 0;
      let menorDistancia = Infinity;

      elementos.forEach((el) => {
        const idx = Number(el.dataset.hitoIndice);
        const rect = el.getBoundingClientRect();
        const centroElemento = rect.top + rect.height * 0.35;
        const distancia = Math.abs(centroElemento - centroPantalla);
        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          mejorIndice = idx;
        }
      });

      setHitoActivo(mejorIndice);
    };

    actualizarHito();
    window.addEventListener("scroll", actualizarHito, { passive: true });
    return () => window.removeEventListener("scroll", actualizarHito);
  }, []);

  return (
    <section id="seccion-recuerdos" className="py-12 sm:py-16">
      <Aparecer className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/22 bg-[#1F1534] px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#DDD6FE] uppercase">
          <Camera className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
          {SECCION_RECUERDOS_ETIQUETA}
        </span>
        <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#F5F2FF] sm:text-4xl">
          {SECCION_RECUERDOS_TITULO}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#C4B9DB] sm:text-base">
          {SECCION_RECUERDOS_SUBTITULO}
        </p>
      </Aparecer>

      {/* Línea de tiempo vertical cinematográfica */}
      <div className="relative mx-auto max-w-2xl">
        <div
          aria-hidden
          className="pointer-events-none absolute top-6 bottom-12 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-violet-400/55 via-[#F5C451]/45 to-violet-400/55 shadow-[0_0_12px_rgba(167,139,250,0.35)]"
        />

        <div className="space-y-16 sm:space-y-24">
          {RECUERDOS.map((recuerdo, i) => {
            const activo = hitoActivo === i;
            return (
              <div key={recuerdo.src} data-hito-indice={i} className="relative">
                <Aparecer delay={40} className="relative z-10 mb-5 flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border bg-[#0B0714] transition-all duration-300 ${
                      activo
                        ? "scale-110 border-violet-300 shadow-[0_0_20px_rgba(167,139,250,0.65)]"
                        : "border-violet-300/40 shadow-[0_0_12px_rgba(167,139,250,0.22)]"
                    }`}
                  >
                    <span className="fuente-serif text-xs font-bold text-[#DDD6FE] tabular-nums">
                      {i + 1}
                    </span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-violet-300/20 bg-[#150E22]/90 px-3.5 py-1 text-[0.68rem] font-semibold tracking-wider text-[#DDD6FE] uppercase shadow-md backdrop-blur-md">
                    <Calendar className="h-3 w-3 text-[#F5C451]" aria-hidden />
                    <span>{recuerdo.fecha}</span>
                  </div>
                </Aparecer>

                <PolaroidFestiva recuerdo={recuerdo} indice={i} />
              </div>
            );
          })}
        </div>

        {/* Remate de la línea de tiempo conectando con el pastel clímax */}
        <div className="relative mt-12 flex justify-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/45 bg-[#150E22] shadow-[0_0_16px_rgba(167,139,250,0.45)]">
            <Sparkles className="h-4 w-4 text-[#F5C451]" aria-hidden />
          </div>
        </div>
      </div>

      <Aparecer delay={100} className="mt-10 flex justify-center">
        <motion.button
          type="button"
          onClick={onAbrirAlbum}
          whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-violet-300/25 bg-[#171026] px-6 py-3 text-sm font-semibold text-[#F5F2FF] shadow-lg shadow-black/45 backdrop-blur-xl transition-colors hover:border-violet-300/50 hover:bg-[#23183A] touch-manipulation"
        >
          <Sparkles className="h-4 w-4 text-[#F5C451]" aria-hidden />
          <span>
            {TEXTO_ABRIR_ALBUM} ({FOTOS_PLANAS.length} fotos)
          </span>
        </motion.button>
      </Aparecer>
    </section>
  );
}
