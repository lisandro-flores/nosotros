import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AUDIO_CINE, INTERFAZ_CINE } from "../data/guionCine";
import { FOTOS_MARY } from "../data/maryFotos";
import type { EstadoAudioCine } from "../hooks/useAudioCine";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import {
  anteriorIndiceCircular,
  formatearTiempoAudio,
  siguienteIndiceCircular,
} from "../utils/navegacionCine";

interface ReproductorFinalMaryProps {
  audio: EstadoAudioCine;
  nivelAnimacion: NivelAnimacion;
  firma: string;
  galeriaAbierta: boolean;
  onAbrirGaleria: () => void;
  onReiniciar: () => void;
  onCambioFoto?: (indice: number) => void;
}

const INTERVALO_FOTO_MS = 5600;

export function ReproductorFinalMary({
  audio,
  nivelAnimacion,
  firma,
  galeriaAbierta,
  onAbrirGaleria,
  onReiniciar,
  onCambioFoto,
}: ReproductorFinalMaryProps) {
  const [indiceFoto, setIndiceFoto] = useState(0);
  const [carruselPausado, setCarruselPausado] = useState(false);
  const reduceMotion = useReducedMotion();
  const puedeAnimar = nivelAnimacion !== "none" && !reduceMotion;
  const tiraRef = useRef<HTMLDivElement>(null);

  const foto = FOTOS_MARY[indiceFoto]!;
  const audioActivo = audio.reproduciendo && !audio.pausado;
  const reproduciendoCarrusel = !carruselPausado && !galeriaAbierta && (audioActivo || audio.errorAudio);

  useEffect(() => {
    onCambioFoto?.(indiceFoto);
  }, [indiceFoto, onCambioFoto]);

  // Avance sereno de las fotos mientras suena la canción (se reinicia al elegir foto)
  useEffect(() => {
    if (!reproduciendoCarrusel) return;
    const timer = window.setTimeout(() => {
      setIndiceFoto((actual) => siguienteIndiceCircular(actual, FOTOS_MARY.length));
    }, INTERVALO_FOTO_MS);
    return () => window.clearTimeout(timer);
  }, [indiceFoto, reproduciendoCarrusel]);

  // Mantener centrada la miniatura activa solo dentro de la tira horizontal
  useEffect(() => {
    const contenedor = tiraRef.current;
    if (!contenedor) return;
    const botonActivo = contenedor.children[indiceFoto] as HTMLElement | undefined;
    if (!botonActivo) return;
    const destino =
      botonActivo.offsetLeft - (contenedor.clientWidth - botonActivo.clientWidth) / 2;
    contenedor.scrollTo({
      left: Math.max(0, destino),
      behavior: puedeAnimar ? "smooth" : "auto",
    });
  }, [indiceFoto, puedeAnimar]);

  // Atajos de teclado discretos en escritorio cuando no está abierta la cuadrícula
  useEffect(() => {
    if (galeriaAbierta) return;
    const manejarTecla = (evento: KeyboardEvent) => {
      const etiqueta = (evento.target as HTMLElement | null)?.tagName;
      if (etiqueta === "INPUT" || etiqueta === "TEXTAREA") return;

      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        setIndiceFoto((actual) => siguienteIndiceCircular(actual, FOTOS_MARY.length));
      } else if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        setIndiceFoto((actual) => anteriorIndiceCircular(actual, FOTOS_MARY.length));
      } else if (evento.code === "Space" && etiqueta !== "BUTTON") {
        evento.preventDefault();
        if (audioActivo) {
          audio.alternarPausa();
          setCarruselPausado(true);
        } else {
          audio.alternarPausa();
          setCarruselPausado(false);
        }
      }
    };
    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [audio, audioActivo, galeriaAbierta]);

  const irAnterior = () => {
    setIndiceFoto((actual) => anteriorIndiceCircular(actual, FOTOS_MARY.length));
  };

  const irSiguiente = () => {
    setIndiceFoto((actual) => siguienteIndiceCircular(actual, FOTOS_MARY.length));
  };

  const alternarReproduccion = () => {
    if (audio.reproduciendo && !audio.pausado) {
      audio.alternarPausa();
      setCarruselPausado(true);
    } else {
      audio.alternarPausa();
      setCarruselPausado(false);
    }
  };

  const progresoPorcentaje =
    audio.duracion > 0
      ? Math.min(100, Math.max(0, (audio.tiempoActual / audio.duracion) * 100))
      : 0;

  return (
    <motion.section
      aria-label="Reproductor de música y recuerdos"
      className="relative flex h-full w-full flex-col overflow-hidden text-[#F5F2FF]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: puedeAnimar ? 0.9 : 0, ease: "easeOut" }}
    >
      {/* Fondo ambiental que respira con el tono de la foto en pantalla */}
      <AnimatePresence mode="sync">
        <motion.img
          key={`bg-${foto.id}`}
          src={foto.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-[0.24] blur-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.24 }}
          exit={{ opacity: 0 }}
          transition={{ duration: puedeAnimar ? 0.9 : 0 }}
        />
      </AnimatePresence>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#07040E]/85 via-[#090512]/72 to-[#07040E]/96"
      />

      {/* Cabecera serena con felicitación y botón para ver el cortometraje otra vez */}
      <header
        className="relative z-10 flex shrink-0 items-center justify-between gap-3 px-4 pb-2.5"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 0.9rem)" }}
      >
        <div className="min-w-0 text-left">
          <h2 className="fuente-serif truncate text-lg font-semibold text-[#F5F2FF]">
            {INTERFAZ_CINE.felicitacionFinal}
          </h2>
          {firma && (
            <p className="truncate text-xs text-[#C4B5FD]/80">
              Con aprecio · <span className="text-[#FDE68A]/90">{firma}</span>
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onReiniciar}
          className="surface-solid inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium whitespace-nowrap text-[#DDD6FE] transition-colors hover:bg-white/10 hover:text-[#F5F2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>{INTERFAZ_CINE.botonReiniciar}</span>
        </button>
      </header>

      {/* Carátula viva repasando las fotos de Mary */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-4 py-1.5">
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[1.5rem] border border-violet-200/15 bg-[#0C0716] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={foto.id}
              className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden"
              initial={puedeAnimar ? { opacity: 0, scale: 1.02 } : { opacity: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={puedeAnimar ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: puedeAnimar ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {foto.orientacion === "horizontal" ? (
                <>
                  <img
                    src={foto.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-125 object-cover opacity-22 blur-2xl"
                  />
                  <img
                    src={foto.src}
                    alt={foto.titulo}
                    className="relative z-10 max-h-[72%] w-[90%] -translate-y-4 rounded-xl border border-white/15 object-contain shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)]"
                  />
                </>
              ) : (
                <motion.img
                  src={foto.src}
                  alt={foto.titulo}
                  className="h-full w-full object-cover object-[50%_20%]"
                  initial={
                    nivelAnimacion === "high" && !reduceMotion ? { scale: 1.04 } : undefined
                  }
                  animate={
                    nivelAnimacion === "high" && !reduceMotion && reproduciendoCarrusel
                      ? { scale: 1 }
                      : undefined
                  }
                  transition={{ duration: INTERVALO_FOTO_MS / 1000, ease: "linear" }}
                />
              )}

              {/* Scrim ligero y solo el título de la foto sobre el borde inferior */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30%] bg-linear-to-t from-[#07040E]/92 via-[#07040E]/45 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 z-20 text-center">
                <h3 className="fuente-serif text-xl leading-snug font-semibold text-balance text-[#F5F2FF] drop-shadow-[0_2px_10px_rgba(7,4,14,0.9)]">
                  {foto.titulo}
                </h3>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tira compacta de miniaturas para saltar a cualquier recuerdo */}
        <div
          ref={tiraRef}
          role="tablist"
          aria-label="Seleccionar foto"
          className="relative mt-3 flex shrink-0 items-center justify-start gap-2 overflow-x-auto px-0.5 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FOTOS_MARY.map((item, indice) => {
            const activa = indice === indiceFoto;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activa}
                aria-label={`Ver recuerdo ${indice + 1}: ${item.titulo}`}
                onClick={() => setIndiceFoto(indice)}
                className={`relative h-11 w-9 shrink-0 overflow-hidden rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation ${
                  activa
                    ? "ring-2 ring-[#FDE68A] opacity-100"
                    : "border border-white/12 opacity-55 hover:opacity-90"
                }`}
              >
                <img
                  src={item.thumb}
                  alt=""
                  className={`h-full w-full object-cover ${
                    item.id === "04" ? "object-top" : "object-[50%_18%]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Consola de reproducción musical */}
      <div
        className="relative z-10 shrink-0 px-4 pt-2"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
      >
        <div className="surface-glass rounded-[1.5rem] px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 text-left">
              <p className="truncate text-sm font-semibold text-[#F5F2FF]">
                {AUDIO_CINE.titulo}
              </p>
              <p className="truncate text-xs text-[#C4B5FD]/85">
                {AUDIO_CINE.artista}
              </p>
            </div>
            <span className="shrink-0 text-[11px] font-medium text-[#DDD6FE]/75 tabular-nums">
              {audio.silenciado
                ? "Silenciado"
                : audioActivo
                  ? "Sonando"
                  : "En pausa"}
            </span>
          </div>

          {/* Barra interactiva de progreso de la canción */}
          <div className="mt-3">
            <div className="relative flex h-6 items-center">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-linear-to-r from-[#C4B5FD] to-[#FDE68A]"
                  style={{ width: `${progresoPorcentaje}%` }}
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FDE68A] shadow-[0_0_8px_rgba(253,230,138,0.85)]"
                style={{ left: `${progresoPorcentaje}%` }}
              />
              <input
                type="range"
                min={0}
                max={Math.max(1, Math.floor(audio.duracion))}
                value={Math.min(Math.floor(audio.duracion), Math.floor(audio.tiempoActual))}
                onChange={(evento) => audio.buscar(Number(evento.target.value))}
                aria-label="Progreso de la canción"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#C4B5FD]/75 tabular-nums">
              <span>{formatearTiempoAudio(audio.tiempoActual)}</span>
              <span>{formatearTiempoAudio(audio.duracion)}</span>
            </div>
          </div>

          {/* Controles principales de música y fotos */}
          <div className="mt-2 flex items-center justify-between">
            <motion.button
              type="button"
              aria-label={INTERFAZ_CINE.botonGaleria}
              onClick={onAbrirGaleria}
              whileTap={puedeAnimar ? { scale: 0.92 } : undefined}
              className="flex size-11 items-center justify-center rounded-full text-[#DDD6FE] transition-colors hover:bg-white/10 hover:text-[#F5F2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
            >
              <LayoutGrid size={19} />
            </motion.button>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                aria-label="Foto anterior"
                onClick={irAnterior}
                whileTap={puedeAnimar ? { scale: 0.92 } : undefined}
                className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
              >
                <SkipBack size={20} />
              </motion.button>

              <motion.button
                type="button"
                aria-label={
                  audioActivo
                    ? INTERFAZ_CINE.controles.pausarAudio
                    : INTERFAZ_CINE.controles.reanudarAudio
                }
                onClick={alternarReproduccion}
                whileTap={puedeAnimar ? { scale: 0.93 } : undefined}
                className="flex size-12 items-center justify-center rounded-full bg-[#F5F2FF] text-[#0E081A] shadow-[0_8px_24px_-6px_rgba(245,242,255,0.45)] transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] touch-manipulation"
              >
                {audioActivo ? <Pause size={20} className="fill-current" /> : <Play size={20} className="translate-x-[1px] fill-current" />}
              </motion.button>

              <motion.button
                type="button"
                aria-label="Foto siguiente"
                onClick={irSiguiente}
                whileTap={puedeAnimar ? { scale: 0.92 } : undefined}
                className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
              >
                <SkipForward size={20} />
              </motion.button>
            </div>

            <motion.button
              type="button"
              aria-label={
                audio.silenciado
                  ? INTERFAZ_CINE.controles.activarAudio
                  : INTERFAZ_CINE.controles.silenciar
              }
              onClick={audio.alternarSilencio}
              whileTap={puedeAnimar ? { scale: 0.92 } : undefined}
              className="flex size-11 items-center justify-center rounded-full text-[#DDD6FE] transition-colors hover:bg-white/10 hover:text-[#F5F2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
            >
              {audio.silenciado ? <VolumeX size={19} /> : <Volume2 size={19} />}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
