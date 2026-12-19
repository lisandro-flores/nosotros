import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const [avance, setAvance] = useState(0);
  const avanceRef = useRef(0);
  const transcurridoRef = useRef(0);

  useEffect(() => {
    avanceRef.current = 0;
    transcurridoRef.current = 0;
    setAvance(0);
  }, [foto.id, kenBurns]);

  useEffect(() => {
    if (!puedeAnimar || pausado || avanceRef.current >= 1) return;

    let frameId: number | null = null;
    let ultimoFrame: number | null = null;
    const actualizar = (ahora: number) => {
      if (ultimoFrame !== null) transcurridoRef.current += ahora - ultimoFrame;
      ultimoFrame = ahora;
      const siguiente = Math.min(1, transcurridoRef.current / duracionMs);
      avanceRef.current = siguiente;
      setAvance(siguiente);

      if (siguiente < 1) frameId = requestAnimationFrame(actualizar);
    };

    frameId = requestAnimationFrame(actualizar);
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [duracionMs, pausado, puedeAnimar]);

  const escala =
    puedeAnimar && kenBurns === "zoom-in"
      ? 1 + avance * 0.12
      : puedeAnimar && kenBurns === "zoom-out"
        ? 1.12 - avance * 0.12
        : puedeAnimar
          ? 1.12
          : 1;
  const desplazamiento =
    puedeAnimar && kenBurns === "pan-left"
      ? -3 * avance
      : puedeAnimar && kenBurns === "pan-right"
        ? -3 + 3 * avance
        : 0;
  const fotoHorizontal = foto.orientacion === "horizontal";

  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-[#07040E] md:bg-[radial-gradient(ellipse_at_center,_#241538_0%,_#07040E_68%)]"
      data-testid="escena-retrato"
    >
      <motion.div
        className="flex h-full w-full items-center justify-center overflow-hidden md:h-full"
        style={{ transform: `translateX(${desplazamiento}%) scale(${escala})` }}
      >
        <img
          src={foto.src}
          alt={foto.titulo}
          className={
            fotoHorizontal
              ? "max-h-[76dvh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
              : "h-full w-full object-cover object-[50%_22%] md:h-[76dvh] md:w-auto md:max-w-[92vw] md:rounded-2xl md:object-contain md:shadow-2xl"
          }
        />
      </motion.div>

      {!fotoHorizontal && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#07040E]/70 via-transparent to-[#07040E]/75 md:hidden"
        />
      )}

      <motion.div
        className="surface-glass absolute inset-x-4 bottom-6 z-10 mx-auto max-w-xl rounded-2xl px-5 py-4 text-center sm:bottom-8 sm:px-7 sm:py-5"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <p className="text-xs font-semibold tracking-[0.18em] text-[#C4B5FD] uppercase">
          {foto.etiqueta}
        </p>
        <h2 className="fuente-serif mt-1 text-xl font-semibold text-[#F5F2FF] sm:text-2xl">
          {foto.titulo}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#DDD6FE] sm:text-base">{foto.pie}</p>
      </motion.div>
    </div>
  );
}
