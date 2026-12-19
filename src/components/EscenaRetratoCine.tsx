import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import type { AnimationPlaybackControls } from "motion/react";
import type { EfectoKenBurns } from "../data/guionCine";
import type { FotoMary } from "../data/maryFotos";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";

interface EscenaRetratoCineProps {
  foto: FotoMary;
  kenBurns: EfectoKenBurns;
  duracionMs: number;
  pausado: boolean;
  nivelAnimacion: NivelAnimacion;
}

export function EscenaRetratoCine({
  foto,
  kenBurns,
  duracionMs,
  pausado,
  nivelAnimacion,
}: EscenaRetratoCineProps) {
  const reduceMotion = useReducedMotion();
  const puedeAnimar = nivelAnimacion === "high" && !reduceMotion;
  const progreso = useMotionValue(0);
  const animacionRef = useRef<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    animacionRef.current?.stop();
    progreso.set(0);
    if (!puedeAnimar) return;

    const controles = animate(progreso, 1, {
      duration: duracionMs / 1000,
      ease: "linear",
    });
    animacionRef.current = controles;
    return () => {
      controles.stop();
      if (animacionRef.current === controles) animacionRef.current = null;
    };
  }, [duracionMs, foto.id, kenBurns, puedeAnimar, progreso]);

  useEffect(() => {
    if (!puedeAnimar) {
      animacionRef.current?.stop();
      progreso.set(0);
      return;
    }
    if (pausado) animacionRef.current?.pause();
    else animacionRef.current?.play();
  }, [pausado, puedeAnimar, progreso]);

  const escala = useTransform(
    progreso,
    [0, 1],
    puedeAnimar && kenBurns === "zoom-out"
      ? [1.03, 1]
      : puedeAnimar && kenBurns.startsWith("pan-")
        ? [1.02, 1.02]
        : puedeAnimar
          ? [1, 1.03]
          : [1, 1],
  );
  const desplazamiento = useTransform(
    progreso,
    [0, 1],
    puedeAnimar && kenBurns === "pan-left"
      ? ["0.75%", "-0.75%"]
      : puedeAnimar && kenBurns === "pan-right"
        ? ["-0.75%", "0.75%"]
        : ["0%", "0%"],
  );
  const fotoHorizontal = foto.orientacion === "horizontal";
  const transicionEntrada = puedeAnimar
    ? { duration: 0.55, ease: "easeOut" as const, delay: 0.12 }
    : { duration: nivelAnimacion === "low" && !reduceMotion ? 0.25 : 0 };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#07040E]"
      data-testid="escena-retrato"
    >
      {fotoHorizontal && (
        <>
          <img
            src={foto.src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-130 object-cover opacity-20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(167,139,250,0.10),rgba(7,4,14,0.92)_72%)]"
          />
        </>
      )}
      <motion.div
        className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden"
        initial={puedeAnimar ? { opacity: 0, scale: 1.01 } : { opacity: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          puedeAnimar
            ? { duration: 0.7, ease: "easeOut" }
            : { duration: nivelAnimacion === "low" && !reduceMotion ? 0.25 : 0 }
        }
      >
        <motion.div
          className={
            fotoHorizontal
              ? "flex h-full w-full -translate-y-7 items-center justify-center px-4"
              : "flex h-full w-full items-center justify-center"
          }
          style={{ scale: escala, x: desplazamiento }}
        >
          {fotoHorizontal ? (
            <div className="surface-glass w-full max-w-full overflow-hidden rounded-[1.25rem] p-1.5 shadow-[0_26px_64px_-18px_rgba(0,0,0,0.82)]">
              <img
                src={foto.src}
                alt={foto.titulo}
                className="w-full rounded-[0.9rem] object-contain"
              />
            </div>
          ) : (
            <img
              src={foto.src}
              alt={foto.titulo}
              className="h-full w-full object-cover object-[50%_22%]"
            />
          )}
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-[#07040E]/75 via-[#07040E]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-t from-[#07040E] via-[#07040E]/80 via-48% to-transparent"
      />

      <motion.div
        className="absolute inset-x-5 z-10 mx-auto max-w-md text-center"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 2.85rem)" }}
        initial={{ opacity: 0, y: puedeAnimar ? 10 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: puedeAnimar ? 4 : 0 }}
        transition={transicionEntrada}
      >
        {foto.etiqueta && (
          <p className="flex items-center justify-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#FDE68A]/90 uppercase drop-shadow-[0_1px_6px_rgba(7,4,14,0.9)]">
            <span aria-hidden="true" className="h-px w-5 bg-[#FDE68A]/45" />
            <span>{foto.etiqueta}</span>
            <span aria-hidden="true" className="h-px w-5 bg-[#FDE68A]/45" />
          </p>
        )}
        <h2 className="fuente-serif mt-2 text-2xl leading-snug font-semibold text-balance text-[#F5F2FF] drop-shadow-[0_2px_12px_rgba(7,4,14,0.92)] sm:text-[1.65rem]">
          {foto.titulo}
        </h2>
        <p className="mx-auto mt-2 max-w-[34ch] text-sm leading-relaxed text-balance text-[#E8E0FC] drop-shadow-[0_1px_8px_rgba(7,4,14,0.95)]">
          {foto.pie}
        </p>
      </motion.div>
    </div>
  );
}
