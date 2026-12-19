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
      ? [1.07, 1]
      : puedeAnimar && kenBurns.startsWith("pan-")
        ? [1.06, 1.06]
        : puedeAnimar
          ? [1, 1.07]
          : [1, 1],
  );
  const desplazamiento = useTransform(
    progreso,
    [0, 1],
    puedeAnimar && kenBurns === "pan-left"
      ? ["1.5%", "-1.5%"]
      : puedeAnimar && kenBurns === "pan-right"
        ? ["-1.5%", "1.5%"]
        : ["0%", "0%"],
  );
  const fotoHorizontal = foto.orientacion === "horizontal";
  const transicionEntrada = puedeAnimar
    ? { type: "spring" as const, visualDuration: 0.48, bounce: 0.14, delay: 0.32 }
    : { duration: nivelAnimacion === "low" && !reduceMotion ? 0.25 : 0 };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#07040E]"
      data-testid="escena-retrato"
    >
      {fotoHorizontal && (
        <img
          src={foto.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20"
        />
      )}
      <motion.div
        className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden"
        initial={
          puedeAnimar
            ? { clipPath: "inset(4% 3% 4% 3% round 26px)", opacity: 0.35 }
            : { opacity: 0 }
        }
        animate={
          puedeAnimar
            ? { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 }
            : { opacity: 1 }
        }
        transition={
          puedeAnimar
            ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
            : { duration: nivelAnimacion === "low" && !reduceMotion ? 0.25 : 0 }
        }
      >
        <motion.div
          className="flex h-full w-full items-center justify-center"
          style={{ scale: escala, x: desplazamiento }}
        >
          <img
            src={foto.src}
            alt={foto.titulo}
            className={
              fotoHorizontal
                ? "w-[92%] max-w-full rounded-2xl object-contain shadow-2xl"
                : "h-full w-full object-cover object-[50%_22%]"
            }
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#07040E]/80 via-transparent to-[#07040E]/85"
      />

      <motion.div
        className="surface-glass absolute inset-x-4 z-10 mx-auto max-w-xl rounded-2xl px-4 py-3 text-center"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 2.9rem)" }}
        initial={{ opacity: 0, y: puedeAnimar ? 14 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: puedeAnimar ? 8 : 0 }}
        transition={transicionEntrada}
      >
        <h2 className="fuente-serif text-xl font-semibold text-[#F5F2FF] sm:text-2xl">
          {foto.titulo}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#DDD6FE] sm:text-base">{foto.pie}</p>
      </motion.div>
    </div>
  );
}
