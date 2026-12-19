import { useEffect, useRef, useState } from "react";
import { dispararConfetiCumpleanos } from "../utils/confetti";
import { tocarSoplido } from "../utils/sonidoFestivo";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { FOTOS_MARY } from "../data/maryFotos";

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
          <button
            key={indice}
            type="button"
            className="flex min-h-14 min-w-11 flex-col items-center justify-end touch-manipulation disabled:cursor-default"
            aria-label={encendida ? `Apagar vela ${indice + 1}` : `Vela ${indice + 1} apagada`}
            aria-pressed={!encendida}
            disabled={!encendida || celebrando}
            onClick={() => apagarVela(indice)}
          >
            {encendida && (
              <span
                aria-hidden="true"
                className={`mb-1 h-5 w-3 rounded-full bg-[#FDE68A] shadow-[0_0_16px_5px_rgba(245,196,81,0.42)] ${
                  nivelAnimacion === "high" ? "flama-vela" : ""
                }`}
              />
            )}
            <span
              aria-hidden="true"
              className={`h-16 w-5 rounded-t-md border border-[#F5C451]/40 bg-linear-to-r from-[#9B6B41] via-[#F5C451] to-[#9B6B41] sm:h-20 sm:w-6 ${
                encendida ? "" : "opacity-55"
              }`}
            />
          </button>
        ))}
      </div>

      {celebrando ? (
        <p role="status" className="fuente-serif max-w-xl text-xl text-[#FDE68A] sm:text-2xl">
          {celebracion}
        </p>
      ) : (
        <button
          type="button"
          className="surface-solid min-h-12 rounded-full border border-violet-300/30 px-6 py-3 text-sm font-semibold text-[#F5F2FF] transition-colors hover:border-violet-200/60 hover:bg-[#211631] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A78BFA] touch-manipulation"
          onClick={completarVelas}
        >
          Soplar las velas
        </button>
      )}
      </div>
    </section>
  );
}
