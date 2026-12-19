import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { dispararConfetiCumpleanos } from "../utils/confetti";
import { tocarSoplido } from "../utils/sonidoFestivo";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { INTERFAZ_CINE } from "../data/guionCine";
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
            className="flex min-h-14 min-w-[45px] flex-col items-center justify-end rounded-lg outline-none touch-manipulation focus-visible:ring-2 focus-visible:ring-[#FDE68A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100A18] disabled:cursor-default"
            aria-label={
              encendida
                ? INTERFAZ_CINE.controles.apagarVela.replace("{numero}", String(indice + 1))
                : INTERFAZ_CINE.controles.velaApagada.replace("{numero}", String(indice + 1))
            }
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
                  className={`flama-realista relative mb-0.5 block h-7 w-4 bg-[radial-gradient(ellipse_at_50%_76%,#FFF9D5_0%,#FDE68A_24%,#F59E0B_62%,#C2410C_100%)] shadow-[0_0_18px_5px_rgba(245,158,11,0.32)] ${
                    puedeAnimarFlama ? "flama-parpadeo" : ""
                  }`}
                  exit={{ opacity: 0, scale: 0.2, y: -6 }}
                  transition={{ type: "spring", visualDuration: 0.2, bounce: 0.08 }}
                >
                  <span className="absolute bottom-1 left-1/2 h-3.5 w-1.5 -translate-x-1/2 rounded-[50%_50%_45%_45%/70%_70%_30%_30%] bg-linear-to-t from-[#FFF2B0] via-[#FFFBE5] to-white/90 blur-[0.3px]" />
                </motion.span>
              )}
            </AnimatePresence>
            {!encendida && puedeAnimar && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none relative mb-1 block h-6 w-5"
                initial={{ opacity: 0.65, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -29, scale: 1.35 }}
                transition={{ duration: 1.15, ease: "easeOut" }}
              >
                <span className="absolute left-1/2 top-1 h-4 w-1.5 -translate-x-1/2 rounded-full bg-[#DDD6FE]/45 blur-[1.5px]" />
                <span className="absolute left-[5px] top-0 h-3 w-1 -rotate-12 rounded-full bg-[#F5F2FF]/30 blur-[1px]" />
                <span className="absolute right-[4px] top-2 h-3.5 w-1 -rotate-6 rounded-full bg-[#AFA4C4]/35 blur-[1px]" />
              </motion.span>
            )}
            <span
              aria-hidden="true"
              className={`z-10 -mb-px h-1.5 w-[2px] rounded-t-full ${
                encendida ? "bg-[#29202A]" : "bg-[#756A70]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`vela-cera relative h-16 w-5 rounded-t-[5px] rounded-b-[2px] border border-white/25 sm:h-20 sm:w-6 ${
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
          {INTERFAZ_CINE.botonVelas}
        </motion.button>
      )}
      </div>
    </section>
  );
}
