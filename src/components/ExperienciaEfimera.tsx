import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react";
import { ChevronRight, Minus, Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  AUDIO_CINE,
  ESCENAS_CINE,
  INTERFAZ_CINE,
  TELON_INICIAL,
} from "../data/guionCine";
import { FOTOS_MARY } from "../data/maryFotos";
import { useAudioCine } from "../hooks/useAudioCine";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { useWakeLock } from "../hooks/useWakeLock";
import { dispararChispaSuave, dispararConfetiCumpleanos } from "../utils/confetti";
import { AuroraText } from "./ui/AuroraText";
import { LightRays } from "./ui/LightRays";
import { Meteors } from "./ui/Meteors";
import { ShimmerButton } from "./ui/ShimmerButton";
import { SparklesText } from "./ui/SparklesText";
import { EscenaRetratoCine } from "./EscenaRetratoCine";
import { TextoCinetico } from "./TextoCinetico";
import { VelasEfimeras } from "./VelasEfimeras";

interface ExperienciaEfimeraProps {
  nivelAnimacion: NivelAnimacion;
}

type EstadoExperiencia = "telon" | "reproduciendo" | "finalizado";

export function ExperienciaEfimera({ nivelAnimacion }: ExperienciaEfimeraProps) {
  const audio = useAudioCine();
  const reduceMotion = useReducedMotion();
  const progresoEscenaMV = useMotionValue(0);
  const [estado, setEstado] = useState<EstadoExperiencia>("telon");
  const [indiceEscena, setIndiceEscena] = useState(0);
  const [palabraInterludio, setPalabraInterludio] = useState<number>(0);
  const [pausado, setPausado] = useState(false);
  const [controlesExpandidos, setControlesExpandidos] = useState(true);
  const [actividadControles, setActividadControles] = useState(0);
  const transcurridoRef = useRef(0);
  const ultimoIndiceRef = useRef(0);
  const holdTimerRef = useRef<number | null>(null);
  const pausaPorPresionRef = useRef(false);
  const punteroInicioRef = useRef<{ x: number; y: number; tiempo: number } | null>(null);
  const controlesRef = useRef<HTMLDivElement>(null);
  const escena = ESCENAS_CINE[indiceEscena]!;
  const indiceFotoTransicion = "fotoIndex" in escena
    ? escena.fotoIndex
    : escena.fotoFondoIndex;
  const fotoTransicion = FOTOS_MARY[indiceFotoTransicion ?? 0];
  const transicionActiva = nivelAnimacion !== "none" && !reduceMotion;
  const controlesDisponibles = estado === "reproduciendo" ||
    (estado === "finalizado" && audio.reproduciendo);

  useWakeLock(estado === "reproduciendo" && !pausado);

  const finalizarEscena = useCallback(
    (siguienteIndice: number) => {
      transcurridoRef.current = 0;
      progresoEscenaMV.set(0);
      if (siguienteIndice >= ESCENAS_CINE.length) {
        setEstado("finalizado");
        return;
      }
      setIndiceEscena(siguienteIndice);
    },
    [progresoEscenaMV],
  );

  const avanzarEscena = useCallback(() => {
    finalizarEscena(indiceEscena + 1);
  }, [finalizarEscena, indiceEscena]);

  useEffect(() => {
    if (estado !== "reproduciendo" || escena.tipo !== "cierre") return;
    dispararConfetiCumpleanos();
  }, [estado, escena.tipo]);

  useEffect(() => {
    if (estado !== "reproduciendo" || pausado || escena.tipo === "deseo") return;

    let frameId: number | null = null;
    let ultimoFrame: number | null = null;
    const actualizar = (ahora: number) => {
      if (ultimoFrame !== null) transcurridoRef.current += ahora - ultimoFrame;
      ultimoFrame = ahora;
      const fraccion = Math.min(1, transcurridoRef.current / escena.duracionMs);
      progresoEscenaMV.set(fraccion);
      if (escena.tipo === "interludio") {
        const siguienteIndicePalabra = Math.min(
          escena.palabras.length - 1,
          Math.floor(fraccion * escena.palabras.length),
        );
        if (siguienteIndicePalabra !== ultimoIndiceRef.current) {
          ultimoIndiceRef.current = siguienteIndicePalabra;
          setPalabraInterludio(siguienteIndicePalabra);
        }
      }

      if (fraccion >= 1) {
        avanzarEscena();
      } else {
        frameId = requestAnimationFrame(actualizar);
      }
    };

    frameId = requestAnimationFrame(actualizar);
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [avanzarEscena, estado, escena, pausado, progresoEscenaMV]);

  useEffect(() => () => {
    if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
  }, []);

  useEffect(() => {
    if (!controlesDisponibles || !controlesExpandidos) return;

    const timerId = window.setTimeout(() => {
      if (controlesRef.current?.contains(document.activeElement)) {
        setActividadControles((actividad) => actividad + 1);
        return;
      }
      setControlesExpandidos(false);
    }, 4000);

    return () => window.clearTimeout(timerId);
  }, [actividadControles, controlesDisponibles, controlesExpandidos]);

  const iniciarProyeccion = () => {
    void audio.iniciar();
    dispararChispaSuave();
    FOTOS_MARY.forEach((foto) => {
      const imagen = new Image();
      imagen.src = foto.src;
    });
    transcurridoRef.current = 0;
    setIndiceEscena(0);
    progresoEscenaMV.set(0);
    setPausado(false);
    setControlesExpandidos(true);
    setActividadControles((actividad) => actividad + 1);
    setEstado("reproduciendo");
  };

  const reiniciarProyeccion = () => {
    transcurridoRef.current = 0;
    setIndiceEscena(0);
    progresoEscenaMV.set(0);
    setPausado(false);
    setControlesExpandidos(true);
    setActividadControles((actividad) => actividad + 1);
    setEstado("reproduciendo");
    if (!audio.reproduciendo) {
      void audio.reiniciar();
    } else if (audio.pausado) {
      audio.alternarPausa();
    }
  };

  const alternarPausa = () => {
    audio.alternarPausa();
    setPausado((anterior) => !anterior);
  };

  const registrarInteraccionControles = (accion: () => void) => {
    accion();
    setControlesExpandidos(true);
    setActividadControles((actividad) => actividad + 1);
  };

  const alternarControlesExpandidos = () => {
    setControlesExpandidos((expandidos) => !expandidos);
    setActividadControles((actividad) => actividad + 1);
  };

  const revelarControles = () => {
    setControlesExpandidos(true);
    setActividadControles((actividad) => actividad + 1);
  };

  const manejarPointerDown = (evento: ReactPointerEvent<HTMLDivElement>) => {
    if (estado !== "reproduciendo") return;
    if (controlesRef.current?.contains(evento.target as Node)) return;
    revelarControles();
    if (escena.tipo === "deseo" || (evento.target as HTMLElement).closest("button")) return;
    punteroInicioRef.current = {
      x: evento.clientX,
      y: evento.clientY,
      tiempo: performance.now(),
    };
    holdTimerRef.current = window.setTimeout(() => {
      if (!pausado) {
        pausaPorPresionRef.current = true;
        audio.alternarPausa();
        setPausado(true);
      }
    }, 240);
  };

  const liberarPresion = (evento: ReactPointerEvent<HTMLDivElement>) => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    if (pausaPorPresionRef.current) {
      pausaPorPresionRef.current = false;
      audio.alternarPausa();
      setPausado(false);
      punteroInicioRef.current = null;
      return;
    }

    const inicio = punteroInicioRef.current;
    punteroInicioRef.current = null;
    if (!inicio || performance.now() - inicio.tiempo >= 240) return;
    const limite = evento.currentTarget.getBoundingClientRect().width;
    if (evento.clientX - evento.currentTarget.getBoundingClientRect().left > limite * 0.67) {
      avanzarEscena();
    }
  };

  const cancelarPresion = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (pausaPorPresionRef.current) {
      pausaPorPresionRef.current = false;
      audio.alternarPausa();
      setPausado(false);
    }
    punteroInicioRef.current = null;
  };

  const tieneFondo = escena.tipo === "apertura" ||
    escena.tipo === "verso" ||
    escena.tipo === "interludio" ||
    escena.tipo === "cierre";
  const fondoIndex = tieneFondo && "fotoFondoIndex" in escena
    ? escena.fotoFondoIndex ?? 0
    : 0;
  const escenaFinal = ESCENAS_CINE[ESCENAS_CINE.length - 1];
  const notaEfimera = escenaFinal?.tipo === "cierre" ? escenaFinal.notaEfimera : "";

  return (
    <main className="fixed inset-0 flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#05030A] text-[#F5F2FF] antialiased">
      <div className="relative h-dvh w-full overflow-hidden bg-[#07040E] md:h-[min(92dvh,860px)] md:max-w-[430px] md:rounded-[2rem] md:border md:border-violet-300/20 md:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]">
        {estado === "telon" && (
          <section className="relative h-full w-full overflow-hidden">
            <img
              src={FOTOS_MARY[0]!.src}
              alt={FOTOS_MARY[0]!.titulo}
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
            />
            {nivelAnimacion === "high" && (
              <>
                <LightRays count={5} color="rgba(167, 139, 250, 0.14)" className="z-0 opacity-50" />
                <Meteors number={10} className="z-0" />
              </>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-b from-transparent from-35% via-[#07040E]/20 via-55% to-[#07040E] to-100%"
            />
            <div
              className="absolute inset-x-5 z-10 text-center"
              style={{ bottom: "calc(env(safe-area-inset-bottom) + 2.5rem)" }}
            >
              {TELON_INICIAL.etiqueta && (
                <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                  {TELON_INICIAL.etiqueta}
                </p>
              )}
              <h1 className="fuente-serif mt-3 text-3xl leading-tight font-bold">
                {nivelAnimacion === "high" ? (
                  <SparklesText>
                    <AuroraText>{TELON_INICIAL.titulo}</AuroraText>
                  </SparklesText>
                ) : (
                  <AuroraText>{TELON_INICIAL.titulo}</AuroraText>
                )}
              </h1>
              <p className="mx-auto mt-3 max-w-[22rem] text-sm leading-relaxed text-[#DDD6FE]">
                {TELON_INICIAL.subtitulo}
              </p>
              <p className="mt-3 text-xs tracking-wide text-[#B9A9D1]">
                {TELON_INICIAL.indicacionAudio}
              </p>
              <div className="surface-glass mt-5 inline-flex rounded-full p-1.5">
                <ShimmerButton onClick={iniciarProyeccion} className="min-h-12">
                  {TELON_INICIAL.textoBoton}
                </ShimmerButton>
              </div>
            </div>
          </section>
        )}

        {estado === "reproduciendo" && (
          <div
            className="absolute inset-0 select-none overflow-hidden"
            onPointerDown={manejarPointerDown}
            onPointerUp={liberarPresion}
            onPointerCancel={cancelarPresion}
            onPointerLeave={cancelarPresion}
          >
            <div
              aria-label="Progreso de escenas"
              className="absolute inset-x-0 z-50 flex gap-1 px-3"
              style={{ top: "calc(env(safe-area-inset-top) + 0.75rem)" }}
            >
              {ESCENAS_CINE.map((_, indice) => (
                <span key={indice} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/20">
                  <motion.span
                    className="block h-full origin-left bg-[#F5F2FF]"
                    style={{
                      scaleX: indice < indiceEscena ? 1 : indice === indiceEscena ? progresoEscenaMV : 0,
                    }}
                  />
                </span>
              ))}
            </div>

            <div
              ref={controlesRef}
              role="group"
              aria-label="Controles de reproducción"
              className={`absolute z-50 flex items-center rounded-full ${
                controlesExpandidos ? "surface-glass right-3 p-1" : "right-2"
              }`}
              style={{ top: "calc(env(safe-area-inset-top) + 2.25rem)" }}
            >
              <AnimatePresence initial={false}>
                {controlesExpandidos && (
                  <motion.div
                    key="acciones"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{
                      duration:
                        nivelAnimacion === "none" || reduceMotion
                          ? 0
                          : nivelAnimacion === "high"
                            ? 0.24
                            : 0.16,
                    }}
                    className="flex items-center"
                  >
                    <motion.button
                      type="button"
                      aria-label={
                        audio.silenciado
                          ? INTERFAZ_CINE.controles.activarAudio
                          : INTERFAZ_CINE.controles.silenciar
                      }
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(audio.alternarSilencio)}
                    >
                      {audio.silenciado ? <VolumeX size={19} /> : <Volume2 size={19} />}
                    </motion.button>
                    <motion.button
                      type="button"
                      aria-label={
                        pausado
                          ? INTERFAZ_CINE.controles.reanudar
                          : INTERFAZ_CINE.controles.pausar
                      }
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(alternarPausa)}
                    >
                      {pausado ? <Play size={19} /> : <Pause size={19} />}
                    </motion.button>
                    <motion.button
                      type="button"
                      aria-label={INTERFAZ_CINE.controles.avanzarEscena}
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(avanzarEscena)}
                    >
                      <ChevronRight size={20} />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.button
                type="button"
                aria-label={
                  controlesExpandidos
                    ? INTERFAZ_CINE.controles.ocultar
                    : INTERFAZ_CINE.controles.mostrar
                }
                aria-expanded={controlesExpandidos}
                className={`group flex items-center rounded-full text-[#F5F2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation ${
                  controlesExpandidos ? "size-11 justify-center" : "size-12 justify-end"
                }`}
                whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                onClick={alternarControlesExpandidos}
              >
                {controlesExpandidos
                  ? <Minus className="rotate-90" size={24} />
                  : (
                    <span
                      aria-hidden="true"
                      className="mr-0.5 h-7 w-0.5 rounded-full bg-[#F5F2FF]/70 shadow-[0_0_8px_rgba(245,242,255,0.35)] transition-[height] duration-200 group-hover:h-8 group-focus-visible:h-8"
                    />
                  )}
              </motion.button>
            </div>

            {tieneFondo && (
              <>
                <img
                  src={FOTOS_MARY[fondoIndex]!.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_22%] opacity-[0.20]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-[#07040E]/90 via-[#07040E]/55 to-[#07040E]/95"
                />
              </>
            )}

            <motion.div
              className="absolute inset-0"
              animate={{ scale: pausado && nivelAnimacion !== "none" && !reduceMotion ? 0.985 : 1 }}
              transition={{ type: "spring", visualDuration: 0.28, bounce: 0.14 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={escena.id}
                  className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden"
                  initial={
                    nivelAnimacion === "none"
                      ? false
                      : reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 6, scale: 0.995 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion || nivelAnimacion === "none"
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4, scale: 0.998 }
                  }
                  transition={{
                    duration:
                      nivelAnimacion === "none"
                        ? 0
                        : reduceMotion
                          ? 0.16
                          : nivelAnimacion === "high"
                            ? 0.68
                            : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {escena.tipo === "apertura" && (
                    <section className="relative z-10 mx-auto flex flex-col items-center px-6 text-center">
                      {escena.etiqueta && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.etiqueta}
                        </p>
                      )}
                      <TextoCinetico
                        as="h2"
                        className="fuente-serif mt-5 text-4xl font-semibold"
                        texto={escena.lineaPrincipal}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.08}
                      />
                      <TextoCinetico
                        as="p"
                        className="mt-5 max-w-sm text-base leading-relaxed text-[#DDD6FE]"
                        texto={escena.lineaSecundaria}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.18}
                      />
                    </section>
                  )}
                  {escena.tipo === "verso" && (
                    <section className="relative z-10 mx-auto max-w-sm px-7 text-center">
                      {escena.etiqueta && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.etiqueta}
                        </p>
                      )}
                      <TextoCinetico
                        as="p"
                        className="fuente-serif mt-5 text-2xl leading-relaxed text-[#F5F2FF]"
                        texto={escena.texto}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.08}
                      />
                      {escena.fraseDestacada && (
                        <TextoCinetico
                          as="p"
                          className="mt-6 text-lg text-[#DDD6FE]"
                          texto={escena.fraseDestacada}
                          nivelAnimacion={nivelAnimacion}
                          delay={0.2}
                        />
                      )}
                    </section>
                  )}
                  {escena.tipo === "retrato" && (
                    <EscenaRetratoCine
                      foto={FOTOS_MARY[escena.fotoIndex]!}
                      kenBurns={escena.kenBurns}
                      duracionMs={escena.duracionMs}
                      pausado={pausado}
                      nivelAnimacion={nivelAnimacion}
                    />
                  )}
                  {escena.tipo === "interludio" && (
                    <section className="relative z-10 mx-auto flex flex-col items-center px-6 text-center">
                      {escena.etiqueta && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.etiqueta}
                        </p>
                      )}
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={escena.palabras[palabraInterludio]}
                          className="fuente-serif mt-8 text-4xl font-semibold text-[#FDE68A]"
                          initial={{
                            opacity: 0,
                            y: nivelAnimacion === "high" && !reduceMotion ? 12 : 0,
                          }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{
                            opacity: 0,
                            y: nivelAnimacion === "high" && !reduceMotion ? -8 : 0,
                          }}
                          transition={{
                            duration:
                              nivelAnimacion === "high" && !reduceMotion
                                ? 0.5
                                : nivelAnimacion === "low" && !reduceMotion
                                  ? 0.25
                                  : 0,
                          }}
                        >
                          {escena.palabras[palabraInterludio]}
                        </motion.p>
                      </AnimatePresence>
                    </section>
                  )}
                  {escena.tipo === "deseo" && (
                    <VelasEfimeras
                      etiqueta={escena.etiqueta}
                      titulo={escena.titulo}
                      instruccion={escena.instruccion}
                      celebracion={escena.celebracion}
                      silenciado={audio.silenciado}
                      nivelAnimacion={nivelAnimacion}
                      fotoFondoIndex={escena.fotoFondoIndex}
                      onCompletado={avanzarEscena}
                    />
                  )}
                  {escena.tipo === "cierre" && (
                    <section className="relative z-10 mx-auto max-w-sm px-7 text-center">
                      {escena.titulo && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.titulo}
                        </p>
                      )}
                      <h2 className="fuente-serif mt-5 text-4xl font-semibold">
                        {nivelAnimacion === "high" ? (
                          <SparklesText>
                            <AuroraText>
                              <TextoCinetico
                                as="span"
                                texto={INTERFAZ_CINE.felicitacionFinal}
                                nivelAnimacion={nivelAnimacion}
                              />
                            </AuroraText>
                          </SparklesText>
                        ) : (
                          <AuroraText>
                            <TextoCinetico
                              as="span"
                              texto={INTERFAZ_CINE.felicitacionFinal}
                              nivelAnimacion={nivelAnimacion}
                            />
                          </AuroraText>
                        )}
                      </h2>
                      <TextoCinetico
                        as="p"
                        className="mt-5 text-base leading-relaxed text-[#DDD6FE]"
                        texto={escena.mensaje}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.16}
                      />
                      <p className="fuente-manuscrita mt-7 text-3xl text-[#FDE68A]">
                        {escena.firma}
                      </p>
                    </section>
                  )}
                  {transicionActiva && fotoTransicion && (
                    <motion.img
                      aria-hidden="true"
                      src={fotoTransicion.src}
                      alt=""
                      className="pointer-events-none absolute inset-0 z-30 h-full w-full object-cover object-[50%_35%] saturate-105"
                      initial={{ opacity: 0, scale: 1.01 }}
                      animate={{ opacity: [0, 0.14, 0], scale: [1.01, 1, 1.005] }}
                      transition={{
                        duration: nivelAnimacion === "high" ? 0.85 : 0.6,
                        times: [0, 0.35, 1],
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {pausado && (
                <motion.span
                  role="status"
                  className="absolute left-4 z-40 rounded-full bg-[#080611]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#DDD6FE] uppercase shadow-lg"
                  style={{ top: "calc(env(safe-area-inset-top) + 2.25rem)" }}
                  initial={
                    nivelAnimacion === "none" || reduceMotion
                      ? false
                      : { opacity: 0, y: -4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={
                    nivelAnimacion === "none" || reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", visualDuration: 0.22, bounce: 0.12 }
                  }
                >
                  {INTERFAZ_CINE.estadoPausa}
                </motion.span>
              )}
            </AnimatePresence>

            {audio.errorAudio && (
              <p role="status" className="absolute top-20 right-4 z-40 max-w-56 text-right text-xs text-[#DDD6FE]/75">
                {INTERFAZ_CINE.audioNoDisponible}
              </p>
            )}
            <p
              className="absolute left-4 z-40 text-xs text-[#DDD6FE]/65"
              style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.85rem)" }}
            >
              ♪ {AUDIO_CINE.titulo} · {AUDIO_CINE.artista}
            </p>
          </div>
        )}

        {estado === "finalizado" && (
          <motion.section
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.3, ease: "easeOut" }}
            onPointerDown={(evento) => {
              if (!controlesRef.current?.contains(evento.target as Node)) {
                revelarControles();
              }
            }}
          >
            <img src={FOTOS_MARY[0]!.src} alt="" aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-25" />
            <div className="absolute inset-0 bg-[#07040E]/80" />
            {audio.reproduciendo && (
              <div
                ref={controlesRef}
                role="group"
                aria-label="Controles de audio"
                className={`absolute z-40 flex items-center rounded-full ${
                  controlesExpandidos ? "surface-glass right-4 gap-1 p-1" : "right-2"
                }`}
                style={{ top: "calc(env(safe-area-inset-top) + 1rem)" }}
              >
                <AnimatePresence initial={false}>
                  {controlesExpandidos && (
                    <motion.div
                      key="acciones-audio"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{
                        duration:
                          nivelAnimacion === "none" || reduceMotion
                            ? 0
                            : nivelAnimacion === "high"
                              ? 0.24
                              : 0.16,
                      }}
                      className="flex items-center gap-1"
                    >
                      <motion.button
                        type="button"
                        aria-label={
                          audio.silenciado
                            ? INTERFAZ_CINE.controles.activarAudio
                            : INTERFAZ_CINE.controles.silenciar
                        }
                        className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation"
                        whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                        transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                        onClick={() => registrarInteraccionControles(audio.alternarSilencio)}
                      >
                        {audio.silenciado ? <VolumeX size={19} /> : <Volume2 size={19} />}
                      </motion.button>
                      <motion.button
                        type="button"
                        aria-label={
                          audio.pausado
                            ? INTERFAZ_CINE.controles.reanudarAudio
                            : INTERFAZ_CINE.controles.pausarAudio
                        }
                        className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation"
                        whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                        transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                        onClick={() => registrarInteraccionControles(audio.alternarPausa)}
                      >
                        {audio.pausado ? <Play size={19} /> : <Pause size={19} />}
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.button
                  type="button"
                  aria-label={
                    controlesExpandidos
                      ? INTERFAZ_CINE.controles.ocultarAudio
                      : INTERFAZ_CINE.controles.mostrarAudio
                  }
                  aria-expanded={controlesExpandidos}
                  className={`group flex items-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation ${
                    controlesExpandidos ? "size-11 justify-center" : "size-12 justify-end"
                  }`}
                  whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                  transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                  onClick={alternarControlesExpandidos}
                >
                  {controlesExpandidos
                    ? <Minus className="rotate-90" size={24} />
                    : (
                      <span
                        aria-hidden="true"
                        className="mr-0.5 h-7 w-0.5 rounded-full bg-[#F5F2FF]/70 shadow-[0_0_8px_rgba(245,242,255,0.35)] transition-[height] duration-200 group-hover:h-8 group-focus-visible:h-8"
                      />
                    )}
                </motion.button>
              </div>
            )}
            <div className="relative z-10">
              <p className="max-w-xs text-sm leading-relaxed text-[#B9A9D1]">
                {notaEfimera}
              </p>
              <h2 className="fuente-serif mt-7 text-3xl font-semibold text-[#F5F2FF]">
                {INTERFAZ_CINE.felicitacionFinal}
              </h2>
              <motion.button type="button"
                className="surface-glass mt-9 min-h-12 rounded-full px-5 py-2.5 text-sm text-[#DDD6FE] touch-manipulation"
                whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                onClick={reiniciarProyeccion}>
                {INTERFAZ_CINE.botonReiniciar}
              </motion.button>
            </div>
            {audio.reproduciendo && !audio.pausado && (
              <p
                className="absolute left-4 z-40 text-xs text-[#DDD6FE]/65"
                style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.85rem)" }}
              >
                ♪ {AUDIO_CINE.titulo} · {AUDIO_CINE.artista}
              </p>
            )}
          </motion.section>
        )}
      </div>
    </main>
  );
}
