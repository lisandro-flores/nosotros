import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  calcularProgresoCine,
  ESCENAS_CINE,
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
import { SpinningText } from "./ui/SpinningText";
import { EscenaRetratoCine } from "./EscenaRetratoCine";
import { VelasEfimeras } from "./VelasEfimeras";

interface ExperienciaEfimeraProps {
  nivelAnimacion: NivelAnimacion;
}

type EstadoExperiencia = "telon" | "reproduciendo" | "finalizado";

export function ExperienciaEfimera({ nivelAnimacion }: ExperienciaEfimeraProps) {
  const audio = useAudioCine();
  const [estado, setEstado] = useState<EstadoExperiencia>("telon");
  const [indiceEscena, setIndiceEscena] = useState(0);
  const [fraccionEscena, setFraccionEscena] = useState(0);
  const [pausado, setPausado] = useState(false);
  const transcurridoRef = useRef(0);
  const escena = ESCENAS_CINE[indiceEscena]!;
  const notaEfimera = escena.tipo === "cierre" ? escena.notaEfimera : "";

  useWakeLock(estado === "reproduciendo" && !pausado);

  const finalizarEscena = useCallback(
    (siguienteIndice: number) => {
      transcurridoRef.current = 0;
      setFraccionEscena(0);
      if (siguienteIndice >= ESCENAS_CINE.length) {
        setEstado("finalizado");
        audio.desvanecerYDetener();
        return;
      }
      setIndiceEscena(siguienteIndice);
    },
    [audio.desvanecerYDetener],
  );

  const avanzarEscena = useCallback(() => {
    finalizarEscena(indiceEscena + 1);
  }, [finalizarEscena, indiceEscena]);

  useEffect(() => {
    if (estado !== "reproduciendo" || escena.tipo !== "cierre") return;
    dispararConfetiCumpleanos();
  }, [estado, escena.tipo]);

  useEffect(() => {
    if (
      estado !== "reproduciendo" ||
      pausado ||
      escena.tipo === "deseo"
    ) {
      return;
    }

    let frameId: number | null = null;
    let ultimoFrame: number | null = null;
    const actualizar = (ahora: number) => {
      if (ultimoFrame !== null) transcurridoRef.current += ahora - ultimoFrame;
      ultimoFrame = ahora;
      const fraccion = Math.min(1, transcurridoRef.current / escena.duracionMs);
      setFraccionEscena(fraccion);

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
  }, [avanzarEscena, estado, escena, pausado]);

  const iniciarProyeccion = () => {
    void audio.iniciar();
    dispararChispaSuave();
    FOTOS_MARY.forEach((foto) => {
      const imagen = new Image();
      imagen.src = foto.src;
    });
    transcurridoRef.current = 0;
    setIndiceEscena(0);
    setFraccionEscena(0);
    setPausado(false);
    setEstado("reproduciendo");
  };

  const reiniciarProyeccion = () => {
    transcurridoRef.current = 0;
    setIndiceEscena(0);
    setFraccionEscena(0);
    setPausado(false);
    setEstado("reproduciendo");
    void audio.reiniciar();
  };

  const alternarPausa = () => {
    audio.alternarPausa();
    setPausado((anterior) => !anterior);
  };

  const resaltarFrase = (texto: string, frase?: string) => {
    if (!frase) return texto;
    const inicio = texto.indexOf(frase);
    if (inicio < 0) return texto;
    return (
      <>
        {texto.slice(0, inicio)}
        <span className="subrayado-festivo">{frase}</span>
        {texto.slice(inicio + frase.length)}
      </>
    );
  };

  const palabraInterludio = escena.tipo === "interludio"
    ? Math.min(
        escena.palabras.length - 1,
        Math.floor(fraccionEscena * escena.palabras.length),
      )
    : 0;

  return (
    <main className="fixed inset-0 h-dvh w-screen select-none overflow-hidden bg-[#07040E] text-[#F5F2FF] antialiased">
      {estado === "telon" && (
        <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-5 text-center">
          {nivelAnimacion === "high" && (
            <>
              <LightRays count={7} color="rgba(167, 139, 250, 0.18)" className="z-0 opacity-60" />
              <Meteors number={18} className="z-0" />
            </>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[16%] size-72 rounded-full bg-[radial-gradient(circle,_rgba(167,139,250,0.28)_0%,_rgba(88,28,135,0.12)_42%,_transparent_72%)] sm:size-96"
          />
          <div className="relative z-10 mb-7 flex size-40 items-center justify-center sm:mb-8 sm:size-48">
            <img
              src={FOTOS_MARY[0]!.src}
              alt=""
              className="size-32 rounded-full border border-violet-200/35 object-cover object-[50%_20%] shadow-2xl shadow-violet-950/60 sm:size-40"
            />
            {nivelAnimacion === "high" && (
              <SpinningText
                className="absolute inset-0 size-full text-[10px]"
                radius={88}
                duration={24}
              >
                {"✦ HOY ES TU CUMPLEAÑOS · MARY · "}
              </SpinningText>
            )}
          </div>
          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
              {TELON_INICIAL.etiqueta}
            </p>
            <h1 className="fuente-serif mt-3 text-3xl leading-tight font-bold sm:text-5xl">
              {nivelAnimacion === "high" ? (
                <SparklesText>
                  <AuroraText>{TELON_INICIAL.titulo}</AuroraText>
                </SparklesText>
              ) : (
                <AuroraText>{TELON_INICIAL.titulo}</AuroraText>
              )}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#DDD6FE] sm:text-base">
              {TELON_INICIAL.subtitulo}
            </p>
            <p className="mt-4 text-xs tracking-wide text-[#B9A9D1] sm:text-sm">
              {TELON_INICIAL.indicacionAudio}
            </p>
            <div className="surface-glass mt-7 inline-flex rounded-full p-1.5">
              <ShimmerButton onClick={iniciarProyeccion}>{TELON_INICIAL.textoBoton}</ShimmerButton>
            </div>
          </div>
        </section>
      )}

      {estado === "reproduciendo" && (
        <>
          <div
            aria-hidden="true"
            className="fixed top-0 inset-x-0 z-50 h-[2px] origin-left bg-linear-to-r from-[#A78BFA] via-[#F5C451] to-[#DDD6FE]"
            style={{ transform: `scaleX(${calcularProgresoCine(indiceEscena, fraccionEscena)})` }}
          />
          <div className="fixed top-4 right-4 z-50 flex items-center gap-1 rounded-full surface-glass p-1 sm:top-5 sm:right-6">
            <button
              type="button"
              aria-label={audio.silenciado ? "Activar audio" : "Silenciar audio"}
              className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation"
              onClick={audio.alternarSilencio}
            >
              {audio.silenciado ? <VolumeX size={19} /> : <Volume2 size={19} />}
            </button>
            <button
              type="button"
              aria-label={pausado ? "Reanudar" : "Pausar"}
              className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation"
              onClick={alternarPausa}
            >
              {pausado ? <Play size={19} /> : <Pause size={19} />}
            </button>
            <button
              type="button"
              aria-label="Avanzar escena"
              className="flex size-11 items-center justify-center rounded-full text-[#F5F2FF] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A78BFA] touch-manipulation"
              onClick={avanzarEscena}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={escena.id}
              className="absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              {escena.tipo === "apertura" && (
                <section className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                    {escena.etiqueta}
                  </p>
                  <h2 className="fuente-serif mt-5 text-4xl font-semibold sm:text-6xl">
                    {escena.lineaPrincipal}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#DDD6FE] sm:text-xl">
                    {escena.lineaSecundaria}
                  </p>
                </section>
              )}

              {escena.tipo === "verso" && (
                <section className="mx-auto max-w-3xl px-7 text-center">
                  {escena.etiqueta && (
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                      {escena.etiqueta}
                    </p>
                  )}
                  <p className="fuente-serif mt-5 text-2xl leading-relaxed text-[#F5F2FF] sm:text-4xl">
                    {escena.texto}
                  </p>
                  {escena.fraseDestacada && (
                    <p className="mt-6 text-lg text-[#DDD6FE] sm:text-2xl">
                      {resaltarFrase(escena.fraseDestacada, escena.fraseDestacada)}
                    </p>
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
                <section className="mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                    {escena.etiqueta}
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={escena.palabras[palabraInterludio]}
                      className="fuente-serif mt-8 text-4xl font-semibold text-[#FDE68A] sm:text-6xl"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.5 }}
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
                  onCompletado={avanzarEscena}
                />
              )}

              {escena.tipo === "cierre" && (
                <section className="mx-auto max-w-3xl px-7 text-center">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                    {escena.titulo}
                  </p>
                  <h2 className="fuente-serif mt-5 text-4xl font-semibold sm:text-6xl">
                    {nivelAnimacion === "high" ? (
                      <SparklesText>
                        <AuroraText>¡Feliz cumpleaños, Mary!</AuroraText>
                      </SparklesText>
                    ) : (
                      <AuroraText>¡Feliz cumpleaños, Mary!</AuroraText>
                    )}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#DDD6FE] sm:text-xl">
                    {escena.mensaje}
                  </p>
                  <p className="fuente-manuscrita mt-7 text-3xl text-[#FDE68A] sm:text-4xl">
                    {escena.firma}
                  </p>
                </section>
              )}
            </motion.div>
          </AnimatePresence>

          {audio.errorAudio && (
            <p
              role="status"
              className="fixed top-16 right-5 z-40 max-w-56 text-right text-xs text-[#DDD6FE]/75 sm:right-7"
            >
              El audio no está disponible; la proyección continúa.
            </p>
          )}
          <p className="fixed bottom-4 left-5 z-40 text-xs text-[#DDD6FE]/65 sm:bottom-6 sm:left-7">
            ♪ Noche de brujas · José Madero
          </p>
        </>
      )}

      {estado === "finalizado" && (
        <motion.section
          className="flex h-full w-full flex-col items-center justify-center bg-[#07040E] px-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        >
          <p className="max-w-2xl text-sm leading-relaxed text-[#B9A9D1] sm:text-base">
            {notaEfimera}
          </p>
          <h2 className="fuente-serif mt-7 text-3xl font-semibold text-[#F5F2FF] sm:text-5xl">
            ¡Feliz cumpleaños, Mary!
          </h2>
          <button
            type="button"
            className="mt-9 min-h-11 rounded-full border border-violet-200/20 px-5 py-2.5 text-sm text-[#DDD6FE] transition-colors hover:border-violet-200/50 hover:text-[#F5F2FF] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A78BFA] touch-manipulation"
            onClick={reiniciarProyeccion}
          >
            Ver de nuevo
          </button>
        </motion.section>
      )}
    </main>
  );
}
