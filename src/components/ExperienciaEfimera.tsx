import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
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
import { dispararChispaSuave } from "../utils/confetti";
import {
  calcularDelayFraseDestacada,
  calcularIndiceAnterior,
  determinarAccionToque,
  resolverIndicePalabraInterludio,
} from "../utils/navegacionCine";
import { solicitarPantallaCompleta } from "../utils/pantallaCompleta";
import { AuroraText } from "./ui/AuroraText";
import { LightRays } from "./ui/LightRays";
import { ShimmerButton } from "./ui/ShimmerButton";
import { SparklesText } from "./ui/SparklesText";
import { EscenaRetratoCine } from "./EscenaRetratoCine";
import { GaleriaFinalMary } from "./GaleriaFinalMary";
import { ReproductorFinalMary } from "./ReproductorFinalMary";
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
  const [mostrarPistaPausa, setMostrarPistaPausa] = useState(false);
  const [galeriaAbierta, setGaleriaAbierta] = useState(false);
  const [indiceFotoFinal, setIndiceFotoFinal] = useState(0);
  const transcurridoRef = useRef(0);
  const ultimoIndiceRef = useRef(0);
  const velasCompletadasRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);
  const pausaPorPresionRef = useRef(false);
  const punteroInicioRef = useRef<{ x: number; y: number; tiempo: number } | null>(null);
  const controlesRef = useRef<HTMLDivElement>(null);
  const barraProgresoRef = useRef<HTMLDivElement>(null);
  const escena = ESCENAS_CINE[indiceEscena]!;
  const indiceFotoTransicion = "fotoIndex" in escena
    ? escena.fotoIndex
    : escena.fotoFondoIndex;
  const fotoTransicion = FOTOS_MARY[indiceFotoTransicion ?? 0];
  const fotoAmbienteEscritorio =
    estado === "reproduciendo"
      ? fotoTransicion ?? FOTOS_MARY[0]
      : estado === "finalizado"
        ? FOTOS_MARY[indiceFotoFinal] ?? FOTOS_MARY[0]
        : FOTOS_MARY[0];
  const transicionActiva = nivelAnimacion !== "none" && !reduceMotion;
  const controlesDisponibles = estado === "reproduciendo";

  useWakeLock(
    (estado === "reproduciendo" && !pausado) ||
      (estado === "finalizado" && audio.reproduciendo && !audio.pausado),
  );

  const irAEscena = useCallback(
    (siguienteIndice: number) => {
      transcurridoRef.current = 0;
      ultimoIndiceRef.current = 0;
      setPalabraInterludio(0);
      progresoEscenaMV.set(0);
      if (siguienteIndice >= ESCENAS_CINE.length) {
        setEstado("finalizado");
        return;
      }
      setIndiceEscena(Math.max(0, siguienteIndice));
    },
    [progresoEscenaMV],
  );

  const avanzarEscena = useCallback(() => {
    irAEscena(indiceEscena + 1);
  }, [irAEscena, indiceEscena]);

  const retrocederEscena = useCallback(() => {
    if (indiceEscena <= 0) {
      irAEscena(0);
      return;
    }
    irAEscena(calcularIndiceAnterior(indiceEscena));
  }, [irAEscena, indiceEscena]);

  const completarEscenaVelas = useCallback(() => {
    velasCompletadasRef.current = true;
    irAEscena(indiceEscena + 1);
  }, [irAEscena, indiceEscena]);

  const alternarPausa = useCallback(() => {
    audio.alternarPausa();
    setPausado((anterior) => !anterior);
  }, [audio]);

  useEffect(() => {
    if (estado !== "reproduciendo" || escena.tipo !== "cierre") return;
    // Si las velas ya lanzaron la explosión principal hace instantes, cerramos con una chispa sutil
    if (!velasCompletadasRef.current) {
      dispararChispaSuave();
    }
  }, [estado, escena.tipo]);

  useEffect(() => {
    if (estado !== "reproduciendo" || indiceEscena !== 0) {
      setMostrarPistaPausa(false);
      return;
    }
    setMostrarPistaPausa(true);
    const timer = window.setTimeout(() => setMostrarPistaPausa(false), 4200);
    return () => window.clearTimeout(timer);
  }, [estado, indiceEscena]);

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
        const siguienteIndicePalabra = resolverIndicePalabraInterludio(
          fraccion,
          escena.palabras.length,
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

  useEffect(() => {
    if (estado !== "reproduciendo") return;

    const manejarTecla = (evento: KeyboardEvent) => {
      const etiqueta = (evento.target as HTMLElement | null)?.tagName;
      if (etiqueta === "INPUT" || etiqueta === "TEXTAREA") return;

      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        avanzarEscena();
      } else if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        retrocederEscena();
      } else if (evento.code === "Space" && escena.tipo !== "deseo") {
        if (etiqueta === "BUTTON") return;
        evento.preventDefault();
        alternarPausa();
      } else if (evento.key === "m" || evento.key === "M") {
        evento.preventDefault();
        audio.alternarSilencio();
      }
    };

    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [alternarPausa, audio, avanzarEscena, escena.tipo, estado, retrocederEscena]);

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
    }, 4500);

    return () => window.clearTimeout(timerId);
  }, [actividadControles, controlesDisponibles, controlesExpandidos]);

  const iniciarProyeccion = () => {
    solicitarPantallaCompleta();
    void audio.iniciar();
    FOTOS_MARY.forEach((foto) => {
      const imagen = new Image();
      imagen.src = foto.src;
    });
    transcurridoRef.current = 0;
    ultimoIndiceRef.current = 0;
    velasCompletadasRef.current = false;
    setPalabraInterludio(0);
    setIndiceEscena(0);
    progresoEscenaMV.set(0);
    setPausado(false);
    setGaleriaAbierta(false);
    setControlesExpandidos(true);
    setActividadControles((actividad) => actividad + 1);
    setEstado("reproduciendo");
  };

  const reiniciarProyeccion = () => {
    solicitarPantallaCompleta();
    transcurridoRef.current = 0;
    ultimoIndiceRef.current = 0;
    velasCompletadasRef.current = false;
    setPalabraInterludio(0);
    setIndiceEscena(0);
    progresoEscenaMV.set(0);
    setPausado(false);
    setGaleriaAbierta(false);
    setControlesExpandidos(true);
    setActividadControles((actividad) => actividad + 1);
    setEstado("reproduciendo");
    if (!audio.reproduciendo) {
      void audio.reiniciar();
    } else if (audio.pausado) {
      audio.alternarPausa();
    }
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
    const objetivo = evento.target as HTMLElement;
    if (
      controlesRef.current?.contains(objetivo) ||
      barraProgresoRef.current?.contains(objetivo)
    ) {
      return;
    }
    revelarControles();
    if (escena.tipo === "deseo" || objetivo.closest("button")) return;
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

    const rect = evento.currentTarget.getBoundingClientRect();
    const relX = rect.width > 0 ? (evento.clientX - rect.left) / rect.width : 0.5;
    const accion = determinarAccionToque(relX);
    if (accion === "siguiente") {
      avanzarEscena();
    } else if (accion === "anterior") {
      retrocederEscena();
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
  const firmaFinal = escenaFinal?.tipo === "cierre" ? escenaFinal.firma : "";

  const textoEstadoAudio = audio.silenciado
    ? " · Silenciado"
    : pausado || audio.pausado
      ? " · En pausa"
      : "";

  return (
    <main className="fixed inset-0 flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#05030A] text-[#F5F2FF] antialiased">
      {/* Atmósfera ambiental suave en pantallas grandes detrás del escenario vertical */}
      {fotoAmbienteEscritorio && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        >
          <img
            src={fotoAmbienteEscritorio.src}
            alt=""
            className="h-full w-full scale-115 object-cover opacity-[0.22] blur-3xl transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.14),rgba(5,3,10,0.88)_68%)]" />
        </div>
      )}

      <div className="relative z-10 h-dvh w-full overflow-hidden bg-[#07040E] md:h-[min(92dvh,860px)] md:max-w-[430px] md:rounded-[2rem] md:border md:border-violet-200/18 md:shadow-[0_36px_100px_-20px_rgba(0,0,0,0.9)]">
        {estado === "telon" && (
          <section className="relative h-full w-full overflow-hidden">
            <img
              src={FOTOS_MARY[0]!.src}
              alt={FOTOS_MARY[0]!.titulo}
              className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
            />
            {nivelAnimacion === "high" && (
              <LightRays
                count={4}
                color="rgba(253, 230, 138, 0.10)"
                className="z-0 opacity-40"
              />
            )}
            {/* Velo editorial superior sutil + scrim profundo inferior para contraste nítido sobre las flores */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-[#07040E]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-linear-to-t from-[#07040E] via-[#07040E]/88 via-48% to-transparent"
            />
            <div
              className="absolute inset-x-6 z-10 flex flex-col items-center text-center"
              style={{ bottom: "calc(env(safe-area-inset-bottom) + 2.35rem)" }}
            >
              {TELON_INICIAL.etiqueta && (
                <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                  {TELON_INICIAL.etiqueta}
                </p>
              )}
              <h1 className="fuente-serif mt-2 max-w-[16ch] text-[2rem] leading-[1.15] font-bold text-balance drop-shadow-[0_4px_18px_rgba(7,4,14,0.95)]">
                <AuroraText colors={["#FFFDF7", "#F5F2FF", "#DDD6FE", "#FDE68A"]}>
                  {TELON_INICIAL.titulo}
                </AuroraText>
              </h1>
              <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-balance text-[#EAE3FB] drop-shadow-[0_1px_8px_rgba(7,4,14,0.95)]">
                {TELON_INICIAL.subtitulo}
              </p>
              <p className="mt-3.5 inline-flex items-center gap-1.5 text-xs tracking-wide text-[#C4B5FD]/90">
                <Volume2 size={14} aria-hidden="true" className="shrink-0 text-[#FDE68A]/85" />
                <span>{TELON_INICIAL.indicacionAudio}</span>
              </p>
              <ShimmerButton
                onClick={iniciarProyeccion}
                className="surface-glass mt-6 min-h-12 px-8"
              >
                <Play size={15} aria-hidden="true" className="fill-current" />
                <span>{TELON_INICIAL.textoBoton}</span>
              </ShimmerButton>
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
            {/* Barra de progreso interactiva con zona táctil generosa */}
            <div
              ref={barraProgresoRef}
              role="navigation"
              aria-label="Progreso de escenas"
              className="absolute inset-x-0 z-50 flex gap-1 px-3"
              style={{ top: "calc(env(safe-area-inset-top) + 0.35rem)" }}
            >
              {ESCENAS_CINE.map((item, indice) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Ir a la escena ${indice + 1} de ${ESCENAS_CINE.length}`}
                  aria-current={indice === indiceEscena ? "step" : undefined}
                  onClick={() => registrarInteraccionControles(() => irAEscena(indice))}
                  className="group flex flex-1 cursor-pointer items-center py-2.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation"
                >
                  <span className="h-[2.5px] w-full overflow-hidden rounded-full bg-white/22 transition-colors group-hover:bg-white/35">
                    <motion.span
                      className="block h-full origin-left bg-[#F5F2FF]"
                      style={{
                        scaleX: indice < indiceEscena ? 1 : indice === indiceEscena ? progresoEscenaMV : 0,
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>

            {/* Controles flotantes claros y accesibles */}
            <div
              ref={controlesRef}
              role="group"
              aria-label="Controles de reproducción"
              className={`surface-glass absolute right-3 z-50 flex items-center rounded-full ${
                controlesExpandidos ? "p-1" : "p-0.5"
              }`}
              style={{ top: "calc(env(safe-area-inset-top) + 2.15rem)" }}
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
                            ? 0.22
                            : 0.14,
                    }}
                    className="flex items-center"
                  >
                    <motion.button
                      type="button"
                      aria-label={INTERFAZ_CINE.controles.retrocederEscena}
                      disabled={indiceEscena === 0}
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 disabled:opacity-35 touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(retrocederEscena)}
                    >
                      <ChevronLeft size={20} />
                    </motion.button>
                    <motion.button
                      type="button"
                      aria-label={
                        pausado
                          ? INTERFAZ_CINE.controles.reanudar
                          : INTERFAZ_CINE.controles.pausar
                      }
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(alternarPausa)}
                    >
                      {pausado ? <Play size={18} /> : <Pause size={18} />}
                    </motion.button>
                    <motion.button
                      type="button"
                      aria-label={INTERFAZ_CINE.controles.avanzarEscena}
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(avanzarEscena)}
                    >
                      <ChevronRight size={20} />
                    </motion.button>
                    <motion.button
                      type="button"
                      aria-label={
                        audio.silenciado
                          ? INTERFAZ_CINE.controles.activarAudio
                          : INTERFAZ_CINE.controles.silenciar
                      }
                      className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 touch-manipulation"
                      whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                      transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                      onClick={() => registrarInteraccionControles(audio.alternarSilencio)}
                    >
                      {audio.silenciado ? <VolumeX size={18} /> : <Volume2 size={18} />}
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
                className="flex size-11 items-center justify-center rounded-full text-[#DDD6FE] transition-colors hover:bg-white/10 hover:text-[#F5F2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA] touch-manipulation"
                whileTap={nivelAnimacion !== "none" && !reduceMotion ? { scale: 0.92 } : undefined}
                transition={{ type: "spring", visualDuration: 0.2, bounce: 0.16 }}
                onClick={alternarControlesExpandidos}
              >
                {controlesExpandidos
                  ? <ChevronsRight size={18} />
                  : <SlidersHorizontal size={17} />}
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
                  className="absolute inset-0 bg-linear-to-b from-[#07040E]/90 via-[#07040E]/58 to-[#07040E]/95"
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
                            ? 0.62
                            : 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {escena.tipo === "apertura" && (
                    <section className="relative z-10 mx-auto flex flex-col items-center px-7 text-center">
                      {escena.etiqueta && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.etiqueta}
                        </p>
                      )}
                      <TextoCinetico
                        as="h2"
                        className="fuente-serif mt-4 max-w-[14ch] text-4xl leading-tight font-semibold text-balance"
                        texto={escena.lineaPrincipal}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.08}
                      />
                      <span
                        aria-hidden="true"
                        className="mt-5 h-px w-10 bg-linear-to-r from-transparent via-[#FDE68A]/55 to-transparent"
                      />
                      <TextoCinetico
                        as="p"
                        className="mt-5 max-w-[30ch] text-base leading-relaxed text-balance text-[#DDD6FE]"
                        texto={escena.lineaSecundaria}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.45}
                      />
                    </section>
                  )}
                  {escena.tipo === "verso" && (
                    <section className="relative z-10 mx-auto flex max-w-sm flex-col items-center px-7 text-center">
                      {escena.etiqueta && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.etiqueta}
                        </p>
                      )}
                      <TextoCinetico
                        as="p"
                        className="fuente-serif mt-4 text-[1.55rem] leading-[1.52] text-balance text-[#F5F2FF]"
                        texto={escena.texto}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.08}
                      />
                      {escena.fraseDestacada && (
                        <>
                          <motion.span
                            aria-hidden="true"
                            className="mt-6 h-px w-10 bg-linear-to-r from-transparent via-[#FDE68A]/55 to-transparent"
                            initial={{ opacity: 0, scaleX: 0.4 }}
                            animate={{ opacity: 1, scaleX: 1 }}
                            transition={{
                              duration: nivelAnimacion === "none" || reduceMotion ? 0 : 0.45,
                              delay: Math.max(
                                0,
                                calcularDelayFraseDestacada(escena.texto, nivelAnimacion) - 0.14,
                              ),
                            }}
                          />
                          <TextoCinetico
                            as="p"
                            className="mt-5 max-w-[28ch] text-base font-medium leading-relaxed text-balance text-[#FDE68A]/95"
                            texto={escena.fraseDestacada}
                            nivelAnimacion={nivelAnimacion}
                            delay={calcularDelayFraseDestacada(escena.texto, nivelAnimacion)}
                          />
                        </>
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
                      <div className="mt-7 flex min-h-16 items-center justify-center">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={escena.palabras[palabraInterludio]}
                            className="fuente-serif text-4xl font-semibold text-balance text-[#FDE68A] drop-shadow-[0_0_24px_rgba(253,230,138,0.22)]"
                            initial={{
                              opacity: 0,
                              y: nivelAnimacion === "high" && !reduceMotion ? 10 : 0,
                            }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                              opacity: 0,
                              y: nivelAnimacion === "high" && !reduceMotion ? -8 : 0,
                            }}
                            transition={{
                              duration:
                                nivelAnimacion === "high" && !reduceMotion
                                  ? 0.42
                                  : nivelAnimacion === "low" && !reduceMotion
                                    ? 0.22
                                    : 0,
                            }}
                          >
                            {escena.palabras[palabraInterludio]}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                      {/* Cadencia visual discreta de las palabras */}
                      <div aria-hidden="true" className="mt-6 flex items-center gap-2">
                        {escena.palabras.map((palabra, indice) => (
                          <span
                            key={palabra}
                            className={`h-0.5 rounded-full transition-all duration-300 ${
                              indice === palabraInterludio
                                ? "w-6 bg-[#FDE68A]"
                                : indice < palabraInterludio
                                  ? "w-2 bg-[#DDD6FE]/55"
                                  : "w-2 bg-white/18"
                            }`}
                          />
                        ))}
                      </div>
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
                      onCompletado={completarEscenaVelas}
                    />
                  )}
                  {escena.tipo === "cierre" && (
                    <section className="relative z-10 mx-auto flex max-w-sm flex-col items-center px-7 text-center">
                      {escena.titulo && (
                        <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                          {escena.titulo}
                        </p>
                      )}
                      <h2 className="fuente-serif mt-4 max-w-[14ch] text-4xl leading-tight font-semibold text-balance">
                        {nivelAnimacion === "high" ? (
                          <SparklesText sparklesCount={6}>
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
                        className="mt-5 max-w-[30ch] text-base leading-relaxed text-balance text-[#DDD6FE]"
                        texto={escena.mensaje}
                        nivelAnimacion={nivelAnimacion}
                        delay={0.28}
                      />
                      <span
                        aria-hidden="true"
                        className="mt-6 h-px w-10 bg-linear-to-r from-transparent via-[#FDE68A]/50 to-transparent"
                      />
                      <p className="fuente-manuscrita mt-4 text-3xl text-[#FDE68A]">
                        {escena.firma}
                      </p>
                    </section>
                  )}
                  {transicionActiva && fotoTransicion && fotoTransicion.orientacion === "vertical" && (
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
                  className="surface-glass absolute left-4 z-40 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#DDD6FE] uppercase"
                  style={{ top: "calc(env(safe-area-inset-top) + 2.55rem)" }}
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
                  <Pause size={11} aria-hidden="true" />
                  <span>{INTERFAZ_CINE.estadoPausa}</span>
                </motion.span>
              )}
            </AnimatePresence>

            {audio.errorAudio && (
              <p role="status" className="absolute top-20 right-4 z-40 max-w-56 text-right text-xs text-[#DDD6FE]/75">
                {INTERFAZ_CINE.audioNoDisponible}
              </p>
            )}

            {/* Crédito de banda sonora + pista sutil temporal de pausa */}
            <div
              className="pointer-events-none absolute inset-x-4 z-40 flex items-center justify-between gap-3 text-xs text-[#DDD6FE]/70"
              style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.85rem)" }}
            >
              <p className="truncate">
                ♪ {AUDIO_CINE.titulo} · {AUDIO_CINE.artista}
                {textoEstadoAudio && (
                  <span className="text-[#C4B5FD]/85">{textoEstadoAudio}</span>
                )}
              </p>
              <AnimatePresence>
                {mostrarPistaPausa && !pausado && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: transicionActiva ? 0.45 : 0 }}
                    className="shrink-0 text-[11px] text-[#C4B5FD]/75"
                  >
                    {INTERFAZ_CINE.pistaPausa}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {estado === "finalizado" && (
          <div className="relative h-full w-full overflow-hidden">
            <ReproductorFinalMary
              audio={audio}
              nivelAnimacion={nivelAnimacion}
              firma={firmaFinal}
              galeriaAbierta={galeriaAbierta}
              onAbrirGaleria={() => setGaleriaAbierta(true)}
              onReiniciar={reiniciarProyeccion}
              onCambioFoto={setIndiceFotoFinal}
            />
            <AnimatePresence>
              {galeriaAbierta && (
                <GaleriaFinalMary
                  nivelAnimacion={nivelAnimacion}
                  onCerrar={() => setGaleriaAbierta(false)}
                />
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}
