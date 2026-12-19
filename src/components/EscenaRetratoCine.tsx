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
      ? 1 + avance * 0.07
      : puedeAnimar && kenBurns === "zoom-out"
        ? 1.07 - avance * 0.07
        : puedeAnimar
          ? 1.07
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
        style={{ transform: `translateX(${desplazamiento}%) scale(${escala})` }}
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

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#07040E]/80 via-transparent to-[#07040E]/85"
      />

      <motion.div
        className="surface-glass absolute inset-x-4 z-10 mx-auto max-w-xl rounded-2xl px-4 py-3 text-center"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 2.9rem)" }}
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
