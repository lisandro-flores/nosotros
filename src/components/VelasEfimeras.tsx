import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { dispararConfetiCumpleanos } from "../utils/confetti";
import { tocarSoplido } from "../utils/sonidoFestivo";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { FOTOS_MARY } from "../data/maryFotos";
import { TextoCinetico } from "./TextoCinetico";

interface VelasEfimerasProps {
  etiqueta: string;
  titulo: string;
  instruccion: string;
  celebracion: string;
  silenciado: boolean;
  nivelAnimacion: NivelAnimacion;
  fotoFondoIndex?: number;
  onCompletado: () => void;
}

const VELAS_INICIALES = [true, true, true, true, true];

export function VelasEfimeras({
  etiqueta,
  titulo,
  instruccion,
  celebracion,
  silenciado,
  nivelAnimacion,
  fotoFondoIndex = 0,
  onCompletado,
}: VelasEfimerasProps) {
  const [velasEncendidas, setVelasEncendidas] = useState(VELAS_INICIALES);
  const [celebrando, setCelebrando] = useState(false);
  const completadoRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const puedeAnimar = nivelAnimacion !== "none" && !reduceMotion;
  const puedeAnimarFlama = nivelAnimacion === "high" && !reduceMotion;

  useEffect(() => {
    if (!celebrando) return;
    const timeout = window.setTimeout(onCompletado, 3200);
    return () => window.clearTimeout(timeout);
  }, [celebrando, onCompletado]);

  const completarVelas = () => {
    if (completadoRef.current) return;
    completadoRef.current = true;
    setVelasEncendidas(VELAS_INICIALES.map(() => false));
    setCelebrando(true);
    tocarSoplido(silenciado);
    dispararConfetiCumpleanos();
  };

  const apagarVela = (indice: number) => {
    if (completadoRef.current || !velasEncendidas[indice]) return;

    const siguientes = velasEncendidas.map((encendida, actual) =>
      actual === indice ? false : encendida,
    );
    const ultimaVela = siguientes.every((encendida) => !encendida);
    if (ultimaVela) {
      completarVelas();
    } else {
      setVelasEncendidas(siguientes);
      tocarSoplido(silenciado);
    }
  };

  return (
    <section
      className="relative z-10 flex h-full w-full flex-col items-center justify-center px-5 text-center"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
    >
      <img
        src={FOTOS_MARY[fotoFondoIndex]?.src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[50%_22%] opacity-[0.16]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-[#07040E]/80 via-[#07040E]/35 to-[#07040E]/90"
      />
      <div className="relative z-10 flex w-full flex-col items-center">
      {etiqueta && (
        <p className="text-xs font-semibold tracking-[0.22em] text-[#C4B5FD] uppercase sm:text-sm">
          {etiqueta}
        </p>
      )}
      <h2 className="fuente-serif mt-3 text-3xl font-semibold text-[#F5F2FF] sm:text-5xl">
        {titulo}
      </h2>
      {!celebrando && (
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#DDD6FE] sm:text-base">
          {instruccion}
        </p>
      )}

      <div className="my-9 flex items-end justify-center gap-3 sm:my-11 sm:gap-5">
        {velasEncendidas.map((encendida, indice) => (
          <motion.button
            key={indice}
            type="button"
            className="flex min-h-14 min-w-11 flex-col items-center justify-end touch-manipulation disabled:cursor-default"
            aria-label={encendida ? `Apagar vela ${indice + 1}` : `Vela ${indice + 1} apagada`}
            aria-pressed={!encendida}
            disabled={!encendida || celebrando}
            whileTap={puedeAnimar ? { scale: 0.93 } : undefined}
            transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
            onClick={() => apagarVela(indice)}
          >
            <AnimatePresence initial={false}>
              {encendida && (
                <motion.span
                  key="flama"
                  aria-hidden="true"
                  className={`mb-1 h-5 w-3 rounded-full bg-[#FDE68A] shadow-[0_0_16px_5px_rgba(245,196,81,0.42)] ${
                    puedeAnimarFlama ? "flama-vela" : ""
                  }`}
                  exit={{ opacity: 0, scale: 0.2, y: -6 }}
                  transition={{ type: "spring", visualDuration: 0.2, bounce: 0.08 }}
                />
              )}
            </AnimatePresence>
            {!encendida && puedeAnimar && (
              <motion.span
                aria-hidden="true"
                className="mb-1 h-5 w-3 rounded-full bg-[#DDD6FE]/35"
                initial={{ opacity: 0.65, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -26, scale: 1.5 }}
                transition={{ duration: 0.95, ease: "easeOut" }}
              />
            )}
            <span
              aria-hidden="true"
              className={`h-16 w-5 rounded-t-md border border-[#F5C451]/40 bg-linear-to-r from-[#9B6B41] via-[#F5C451] to-[#9B6B41] sm:h-20 sm:w-6 ${
                encendida ? "" : "opacity-55"
              }`}
            />
          </motion.button>
        ))}
      </div>

      {celebrando ? (
        <>
          {puedeAnimar && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(253,230,138,0.36),transparent_68%)]"
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1.35, opacity: [0, 0.5, 0] }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
          )}
          <div role="status">
            <TextoCinetico
              as="p"
              className="fuente-serif max-w-xl text-xl text-[#FDE68A] sm:text-2xl"
              texto={celebracion}
              nivelAnimacion={nivelAnimacion}
            />
          </div>
        </>
      ) : (
        <motion.button
          type="button"
          className="surface-solid min-h-12 rounded-full border border-violet-300/30 px-6 py-3 text-sm font-semibold text-[#F5F2FF] transition-colors hover:border-violet-200/60 hover:bg-[#211631] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A78BFA] touch-manipulation"
          whileTap={puedeAnimar ? { scale: 0.93 } : undefined}
          transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
          onClick={completarVelas}
        >
          Soplar las velas
        </motion.button>
      )}
      </div>
    </section>
  );
}
