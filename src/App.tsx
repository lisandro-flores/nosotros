import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Camera, Heart, Quote } from "lucide-react";

import type { CapituloHistoria, Fase, Vista } from "./types";
import {
  CARTA_ESCRITA_A_MANO,
  DURACION_FADE_OVERLAY_MS,
  DURACION_TRANSICION_MS,
  FRASES_PENSAR,
  MODO_AUTOMATICO_INICIAL,
  PAUSA_EN_CADA_FOTO_MS,
  TEXTO_BOTON_PENSAR,
  TEXTO_BOTON_SI,
  TEXTO_INTRO_PREGUNTA,
  TEXTO_PREGUNTA,
  TIEMPO_LECTURA_FIRMA_MS,
  VELOCIDAD_AUTOSCROLL_PX_SEG,
} from "./data/carta";
import { RECUERDOS } from "./data/album";
import {
  COMENTARIOS_RECUERDOS,
  MENSAJES_MASCOTA,
  TEXTO_PIE,
  TEXTO_RECUERDOS_SUBTITULO,
  TEXTO_RECUERDOS_TITULO,
} from "./data/textos";
import { avisarAlCelular } from "./data/notificacion";
import { dispararConfetiCelebracion } from "./utils/confetti";

import { useAudioPlaylist } from "./hooks/useAudioPlaylist";
import { useWakeLock } from "./hooks/useWakeLock";
import { useHistorialCapas } from "./hooks/useHistorialCapas";

import { Aparecer } from "./components/Aparecer";
import { CorazonesDeFondo } from "./components/CorazonesDeFondo";
import { CartaInteractiva } from "./components/CartaInteractiva";
import { LineaDeTiempoRecuerdos } from "./components/LineaDeTiempoRecuerdos";
import { AlbumSeccion } from "./components/AlbumSeccion";
import { Visor } from "./components/Visor";
import { CelebracionEpilogo } from "./components/CelebracionEpilogo";
import { HeaderHUD } from "./components/HeaderHUD";
import { OverlayBienvenida } from "./components/OverlayBienvenida";
import { MascotaChibi, type EstadoMascota } from "./components/MascotaChibi";

export default function App() {
  const [fase, setFase] = useState<Fase>("bloqueado");
  const [overlayMontado, setOverlayMontado] = useState(true);
  const [indicePensar, setIndicePensar] = useState(-1); // -1 = texto original
  const [aceptado, setAceptado] = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [visor, setVisor] = useState<number | null>(null); // índice de la foto abierta en el visor
  const [vista, setVista] = useState<Vista>("historia"); // sección activa: historia principal o álbum separado
  const [capituloActivo, setCapituloActivo] = useState<CapituloHistoria>(
    CARTA_ESCRITA_A_MANO ? "recuerdos" : "carta",
  );
  const [pistaTerminada, setPistaTerminada] = useState(false);
  const [modoAuto, setModoAuto] = useState(MODO_AUTOMATICO_INICIAL);
  const [cartaCompleta, setCartaCompleta] = useState(CARTA_ESCRITA_A_MANO);
  const [forzarCartaCompleta, setForzarCartaCompleta] = useState(false);
  const [recorridoTerminado, setRecorridoTerminado] = useState(false);
  const [claveCarta, setClaveCarta] = useState(0);
  const [hitoRecuerdoActivo, setHitoRecuerdoActivo] = useState(0);

  const paradasFotosRef = useRef<Set<number>>(new Set());
  const timeoutsRef = useRef<number[]>([]);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // 🎵 Motor de audio con soporte Web Audio (GainNode para iOS), playlist y precarga
  const {
    audioRef,
    cancionActiva,
    avisoCancion,
    silenciado,
    progresoAudio,
    iniciar: iniciarAudio,
    alternarSonido,
    reanudarSiPausado,
    reiniciarPlaylist,
    repetirCancion,
    subirVolumenCelebracion,
    alActualizarTiempo,
    alTerminar: alTerminarPista,
  } = useAudioPlaylist({
    aceptado,
    seguirProgreso: modalAbierto,
    onPistaTerminada: () => {
      setPistaTerminada(true);
      dispararConfetiCelebracion();
    },
  });

  // 🔆 Mantiene la pantalla encendida durante el recorrido para evitar que el celular se apague
  useWakeLock(fase === "abierto" && !recorridoTerminado);

  // 📱 Botón/gesto "atrás" del celular: cierra visores y modales sin salir de la página
  const capasAbiertas = (visor !== null ? 1 : 0) + (modalAbierto ? 1 : 0) + (vista === "album" ? 1 : 0);
  useHistorialCapas(capasAbiertas, () => {
    if (visor !== null) setVisor(null);
    else if (modalAbierto) setModalAbierto(false);
    else if (vista === "album") cambiarVista("historia");
  });

  /** Bloquea el scroll del body mientras el visor está abierto o no ha comenzado la experiencia */
  useEffect(() => {
    document.body.style.overflow = fase === "abierto" && visor === null ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [fase, visor]);

  /** Si el navegador pausó el audio por falta de interacción, un toque lo reactiva */
  useEffect(() => {
    const alTocar = () => {
      if (fase === "abierto") reanudarSiPausado();
    };
    window.addEventListener("touchstart", alTocar, { passive: true });
    window.addEventListener("click", alTocar);
    return () => {
      window.removeEventListener("touchstart", alTocar);
      window.removeEventListener("click", alTocar);
    };
  }, [fase, reanudarSiPausado]);

  /**
   * Detección de scroll manual:
   * Si ella desliza con el dedo o rueda, pausamos el modo automático al instante.
   */
  useEffect(() => {
    if (fase !== "abierto" || vista !== "historia") return;
    let touchInicioY: number | null = null;

    const cederControlManual = () => {
      setModoAuto(false);
      setForzarCartaCompleta(true);
    };

    const alTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) touchInicioY = e.touches[0].clientY;
    };

    const alTouchMove = (e: TouchEvent) => {
      if (touchInicioY === null || e.touches.length !== 1) return;
      const dy = Math.abs(e.touches[0].clientY - touchInicioY);
      if (dy > 10) cederControlManual();
    };

    const alWheel = () => cederControlManual();
    const alKeyDown = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(e.key)) {
        cederControlManual();
      }
    };

    window.addEventListener("touchstart", alTouchStart, { passive: true });
    window.addEventListener("touchmove", alTouchMove, { passive: true });
    window.addEventListener("wheel", alWheel, { passive: true });
    window.addEventListener("keydown", alKeyDown);

    return () => {
      window.removeEventListener("touchstart", alTouchStart);
      window.removeEventListener("touchmove", alTouchMove);
      window.removeEventListener("wheel", alWheel);
      window.removeEventListener("keydown", alKeyDown);
    };
  }, [fase, vista]);

  // Detección en tiempo real del capítulo actual para el micro-indicador del HUD
  useEffect(() => {
    if (vista !== "historia" || fase !== "abierto") return;

    const actualizarCapitulo = () => {
      const elPregunta = document.getElementById("capitulo-pregunta");
      const elRecuerdos = document.getElementById("capitulo-recuerdos");
      const umbral = window.innerHeight * 0.45;

      if (elPregunta && elPregunta.getBoundingClientRect().top <= umbral) {
        setCapituloActivo("pregunta");
      } else if (CARTA_ESCRITA_A_MANO || (elRecuerdos && elRecuerdos.getBoundingClientRect().top <= umbral)) {
        setCapituloActivo("recuerdos");
      } else {
        setCapituloActivo("carta");
      }
    };

    actualizarCapitulo();
    window.addEventListener("scroll", actualizarCapitulo, { passive: true });
    return () => window.removeEventListener("scroll", actualizarCapitulo);
  }, [vista, fase]);

  /** Motor de Auto-Scroll Cinematográfico */
  useEffect(() => {
    if (
      fase !== "abierto" ||
      vista !== "historia" ||
      !modoAuto ||
      !cartaCompleta ||
      recorridoTerminado ||
      visor !== null ||
      modalAbierto ||
      reduceMotion
    ) {
      return;
    }

    let rafId: number | null = null;
    let ultimoTiempo: number | null = null;
    let pausadoHasta = performance.now() + TIEMPO_LECTURA_FIRMA_MS;
    let scrollAcumulado = window.scrollY;

    const pasoScroll = (ahora: number) => {
      if (ultimoTiempo === null) ultimoTiempo = ahora;
      const dt = Math.min(64, ahora - ultimoTiempo);
      ultimoTiempo = ahora;

      if (ahora < pausadoHasta) {
        scrollAcumulado = window.scrollY;
        rafId = requestAnimationFrame(pasoScroll);
        return;
      }

      // Comprobar si llegamos al centro de la sección de la Gran Pregunta
      const seccionClimax = document.querySelector<HTMLElement>("[data-parada-climax]");
      const centroPantalla = window.innerHeight * 0.5;
      if (seccionClimax) {
        const rectClimax = seccionClimax.getBoundingClientRect();
        const centroClimax = rectClimax.top + rectClimax.height / 2;
        if (centroClimax <= centroPantalla + 8) {
          setRecorridoTerminado(true);
          setModoAuto(false);
          return;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) {
        setRecorridoTerminado(true);
        setModoAuto(false);
        return;
      }

      // Pausa para contemplar cada Polaroid
      const fotos = document.querySelectorAll<HTMLElement>("[data-parada-foto]");
      for (const el of fotos) {
        const idx = Number(el.dataset.paradaFoto);
        if (!paradasFotosRef.current.has(idx)) {
          const rect = el.getBoundingClientRect();
          const centroFoto = rect.top + rect.height / 2;
          if (Math.abs(centroFoto - centroPantalla) <= 18) {
            paradasFotosRef.current.add(idx);
            pausadoHasta = ahora + PAUSA_EN_CADA_FOTO_MS;
            rafId = requestAnimationFrame(pasoScroll);
            return;
          }
        }
      }

      scrollAcumulado += (VELOCIDAD_AUTOSCROLL_PX_SEG * dt) / 1000;
      window.scrollTo({ top: scrollAcumulado, behavior: "instant" });
      rafId = requestAnimationFrame(pasoScroll);
    };

    rafId = requestAnimationFrame(pasoScroll);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [fase, vista, modoAuto, cartaCompleta, recorridoTerminado, visor, modalAbierto, reduceMotion]);

  const alternarModoAuto = () => {
    setModoAuto((actual) => {
      const nuevo = !actual;
      if (nuevo) {
        setRecorridoTerminado(false);
        setForzarCartaCompleta(true);
        setCartaCompleta(true);
      }
      return nuevo;
    });
  };

  /** Limpieza al desmontar: timeouts pendientes */
  useEffect(() => {
    const timeouts = timeoutsRef;
    return () => {
      timeouts.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  /** Fase 1 → 2 → 3: Transición de apertura */
  const abrirCarta = () => {
    if (fase !== "bloqueado") return;
    setFase("transicionando");
    iniciarAudio();
    avisarAlCelular("abrio");

    timeoutsRef.current.push(
      window.setTimeout(() => {
        setFase("abierto");
        window.scrollTo({ top: 0 });
        timeoutsRef.current.push(
          window.setTimeout(() => setOverlayMontado(false), DURACION_FADE_OVERLAY_MS),
        );
      }, DURACION_TRANSICION_MS),
    );
  };

  const aceptar = () => {
    setAceptado(true);
    setModalAbierto(true);
    setPistaTerminada(false);
    dispararConfetiCelebracion();
    subirVolumenCelebracion();
    avisarAlCelular("acepto");
  };

  const pensarlo = () => {
    setIndicePensar((i) => (i + 1 >= FRASES_PENSAR.length ? 0 : i + 1));
    navigator.vibrate?.(30);
  };

  // Cerrar modal con Escape
  useEffect(() => {
    if (!modalAbierto) return;
    const alPulsar = (e: KeyboardEvent) => e.key === "Escape" && setModalAbierto(false);
    window.addEventListener("keydown", alPulsar);
    return () => window.removeEventListener("keydown", alPulsar);
  }, [modalAbierto]);

  /** Reinicia la experiencia completa para volver a vivir la historia */
  const volverAVerTodo = () => {
    setModalAbierto(false);
    setVisor(null);
    setVista("historia");
    setPistaTerminada(false);
    paradasFotosRef.current.clear();
    setRecorridoTerminado(false);
    setCartaCompleta(CARTA_ESCRITA_A_MANO);
    setForzarCartaCompleta(false);
    setModoAuto(true);
    setIndicePensar(-1);
    setAceptado(false);
    setClaveCarta((k) => k + 1);

    reiniciarPlaylist();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Cambia entre la historia principal y el álbum completo */
  const cambiarVista = (nuevaVista: Vista) => {
    setModalAbierto(false);
    setVista(nuevaVista);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const irACapitulo = (capitulo: CapituloHistoria) => {
    const el = document.getElementById(`capitulo-${capitulo}`);
    if (el) {
      setModoAuto(false);
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const textoPensar = indicePensar === -1 ? TEXTO_BOTON_PENSAR : FRASES_PENSAR[indicePensar];
  const abierto = fase === "abierto";

  // Estado y mensaje dinámico para la mascota Chibi
  let estadoMascota: EstadoMascota = "feliz";
  let mensajeMascota: string | undefined = undefined;

  if (aceptado) {
    estadoMascota = "fiesta";
    mensajeMascota = MENSAJES_MASCOTA.fiesta;
  } else if (indicePensar >= 0) {
    estadoMascota = "triste";
    mensajeMascota = FRASES_PENSAR[indicePensar];
  } else if (fase === "bloqueado") {
    estadoMascota = "saludo";
    mensajeMascota = MENSAJES_MASCOTA.saludo;
  } else if (capituloActivo === "recuerdos") {
    mensajeMascota = COMENTARIOS_RECUERDOS[hitoRecuerdoActivo] ?? MENSAJES_MASCOTA.recuerdos;
  } else if (capituloActivo === "pregunta") {
    mensajeMascota = MENSAJES_MASCOTA.pregunta;
  } else {
    estadoMascota = "feliz";
  }

  return (
    <div className="fondo-terciopelo relative min-h-dvh overflow-x-hidden font-sans text-stone-100 antialiased">
      {/* Elemento de audio gestionado por el hook useAudioPlaylist */}
      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={alActualizarTiempo}
        onEnded={alTerminarPista}
      />

      {/* Barra de progreso de lectura superior */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400 opacity-90 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Corazones flotantes de fondo ambiental (optimizado para rendimiento móvil) */}
      <CorazonesDeFondo count={16} />

      {/* Cabecera flotante minimalista (HUD Cinematográfico con reinicio siempre a mano) */}
      <HeaderHUD
        abierto={abierto}
        vista={vista}
        capituloActivo={capituloActivo}
        cancionActiva={cancionActiva}
        silenciado={silenciado}
        modoAuto={modoAuto}
        avisoCancion={avisoCancion}
        onAlternarSonido={alternarSonido}
        onAlternarModoAuto={alternarModoAuto}
        onCambiarVista={cambiarVista}
        onVolverAVerTodo={volverAVerTodo}
        onIrACapitulo={irACapitulo}
      />

      {/* Contenido principal */}
      <main
        aria-hidden={!abierto}
        inert={!abierto ? true : undefined}
        className={`relative z-10 mx-auto transition-all duration-1000 ease-out px-4 pt-12 pb-12 sm:px-6 sm:pt-14 sm:pb-16 ${
          vista === "album" ? "max-w-6xl" : "max-w-2xl lg:max-w-3xl"
        } ${abierto ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"}`}
      >
        {vista === "historia" ? (
          <>
            {/* SECCIÓN A: LA CARTA DE SINCERIDAD (oculta cuando se entrega escrita a mano) */}
            {!CARTA_ESCRITA_A_MANO && (
              <section id="capitulo-carta" className="flex min-h-[78dvh] flex-col justify-center py-8 sm:min-h-[85dvh] sm:py-10">
                <Aparecer>
                  <CartaInteractiva
                    key={claveCarta}
                    abierto={abierto}
                    modoAuto={modoAuto}
                    forzarCompleta={forzarCartaCompleta}
                    onCartaCompleta={() => setCartaCompleta(true)}
                  />
                </Aparecer>
              </section>
            )}

            {/* SECCIÓN B: LÍNEA DE TIEMPO DE NUESTROS RECUERDOS */}
            <section id="capitulo-recuerdos" className="py-10 sm:py-16">
              <Aparecer className="mb-12 text-center">
                <Camera className="mx-auto mb-3 h-5 w-5 sm:h-6 sm:w-6 text-amber-400" aria-hidden />
                <h2 className="fuente-serif text-3xl sm:text-4xl text-stone-100">{TEXTO_RECUERDOS_TITULO}</h2>
                <p className="fuente-manuscrita mt-1 text-2xl sm:text-3xl text-amber-400/90">{TEXTO_RECUERDOS_SUBTITULO}</p>
              </Aparecer>

              <LineaDeTiempoRecuerdos
                recuerdos={RECUERDOS}
                onCambioHito={setHitoRecuerdoActivo}
              />
            </section>

            {/* CITA INTRODUCTORIA AL CLÍMAX (Momento musical exclusivo de José Madero / PXNDX) */}
            <section className="flex min-h-[55dvh] flex-col items-center justify-center py-12 sm:py-16 text-center">
              <Aparecer>
                <blockquote
                  data-parada-foto="99"
                  className="relative mx-auto max-w-xl rounded-2xl border border-amber-400/20 bg-gradient-to-b from-stone-900/80 to-rose-950/40 px-6 py-8 sm:px-10 sm:py-10 shadow-xl shadow-rose-950/30"
                >
                  <Quote className="mx-auto mb-3 h-6 w-6 text-amber-400/80" aria-hidden />
                  <p className="fuente-serif brillo-texto text-xl sm:text-2xl leading-relaxed text-amber-100 italic">
                    “{cancionActiva.cita}”
                  </p>
                  <footer className="mt-4 text-xs tracking-[0.2em] text-stone-400 uppercase">— {cancionActiva.autor}</footer>
                </blockquote>
              </Aparecer>
            </section>

            {/* SECCIÓN C: LA GRAN PREGUNTA (100% CENTRADA EN PANTALLA) */}
            <section
              id="capitulo-pregunta"
              data-parada-climax
              className="flex min-h-dvh flex-col items-center justify-center py-8 text-center"
            >
              <div className="flex w-full max-w-lg flex-col items-center justify-center">
                <Aparecer delay={100}>
                  <Heart
                    className="animar-latido mx-auto mb-5 h-12 w-12 sm:h-14 sm:w-14 text-rose-500 drop-shadow-[0_0_18px_rgba(244,63,94,0.75)]"
                    fill="currentColor"
                    strokeWidth={0}
                    aria-hidden
                  />
                  <p className="fuente-serif text-lg sm:text-xl leading-relaxed text-stone-300 italic">{TEXTO_INTRO_PREGUNTA}</p>
                  <motion.h2
                    className="fuente-serif mt-6 sm:mt-8 text-3xl sm:text-4xl lg:text-5xl leading-snug font-bold text-amber-300"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                    whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.65 }}
                    transition={reduceMotion ? { duration: 0.2 } : { type: "spring", stiffness: 120, damping: 18 }}
                  >
                    <em>{TEXTO_PREGUNTA}</em>
                  </motion.h2>
                </Aparecer>

                <Aparecer delay={250} className="mt-8 sm:mt-10 flex w-full max-w-sm sm:max-w-md flex-col items-center gap-3.5">
                  <button
                    type="button"
                    onClick={aceptar}
                    className="brillo-boton min-h-14 w-full rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-6 py-4 text-lg font-semibold text-white shadow-xl shadow-rose-900/40 transition active:scale-95"
                  >
                    {TEXTO_BOTON_SI}
                  </button>

                  {!aceptado && (
                    <div className="w-full flex flex-col items-center gap-2">
                      <button
                        type="button"
                        onClick={pensarlo}
                        className="min-h-12 w-full rounded-full border border-white/15 bg-stone-900/60 px-6 py-3 text-base text-stone-300 transition active:scale-95 active:bg-stone-800"
                      >
                        <span key={textoPensar} className="animar-cambio-texto inline-block">
                          {textoPensar}
                        </span>
                      </button>
                      <p className="text-xs text-stone-400/80 italic text-center">
                        Tómate tu tiempo; cualquier respuesta está bien y lo hablamos en persona ❤️
                      </p>
                    </div>
                  )}
                </Aparecer>
              </div>
            </section>
          </>
        ) : (
          <AlbumSeccion onAbrir={setVisor} onVolver={() => cambiarVista("historia")} />
        )}

        <footer className="pt-6 text-center text-xs text-stone-500">
          {TEXTO_PIE}
        </footer>
      </main>

      {/* OVERLAY DE BIENVENIDA Y TRANSICIÓN (FASES 1 Y 2) */}
      {overlayMontado && (
        <OverlayBienvenida
          fase={fase}
          onAbrirCarta={abrirCarta}
        />
      )}

      {/* VISOR DE FOTOS DEL ÁLBUM */}
      {visor !== null && <Visor indice={visor} onCambiar={setVisor} onCerrar={() => setVisor(null)} />}

      {/* MASCOTA INTERACTIVA CHIBI (GATITO CON BUFANDA CARMESÍ) */}
      {visor === null && !modalAbierto && (
        <MascotaChibi
          estado={estadoMascota}
          mensaje={mensajeMascota}
          className={fase === "bloqueado" ? "z-[60]" : "z-30"}
        />
      )}

      {/* CELEBRACIÓN Y EPÍLOGO FINAL (MOMENTOS + CIERRE DE LA PISTA) */}
      {modalAbierto && (
        <CelebracionEpilogo
          cancion={cancionActiva}
          pistaTerminada={pistaTerminada}
          progresoAudio={progresoAudio}
          silenciado={silenciado}
          onAlternarSonido={alternarSonido}
          onForzarCierrePista={() => {
            setPistaTerminada(true);
            dispararConfetiCelebracion();
          }}
          onRepetirCancion={() => {
            setPistaTerminada(false);
            repetirCancion();
          }}
          onAbrirAlbum={() => {
            setModalAbierto(false);
            cambiarVista("album");
          }}
          onCerrar={() => setModalAbierto(false)}
          onVolverAVerTodo={volverAVerTodo}
        />
      )}
    </div>
  );
}
