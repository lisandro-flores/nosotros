import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

import type { Fase, SeccionCumpleanos, Vista } from "./types";
import {
  DURACION_FADE_OVERLAY_MS,
  DURACION_TRANSICION_MS,
  MODO_AUTOMATICO_INICIAL,
  PAUSA_EN_CADA_FOTO_MS,
  TEXTO_PIE,
  FRASES_ROTATIVAS_HOY,
  TIEMPO_LECTURA_FIRMA_MS,
  TITULO_PORTADA,
  VELOCIDAD_AUTOSCROLL_PX_SEG,
} from "./data/cumpleanos";
import { dispararChispaSuave, dispararConfetiCumpleanos } from "./utils/confetti";
import {
  tocarDestello,
  tocarFanfarriaCumpleanos,
  tocarSoplido,
} from "./utils/sonidoFestivo";
import { useHistorialCapas } from "./hooks/useHistorialCapas";
import { useNivelAnimacion } from "./hooks/useNivelAnimacion";
import { useWakeLock } from "./hooks/useWakeLock";

import { DestellosDeFondo } from "./components/DestellosDeFondo";
import { OverlayCumpleanos } from "./components/OverlayCumpleanos";
import { BarraCumpleanos } from "./components/BarraCumpleanos";
import { CartaCumpleanos } from "./components/CartaCumpleanos";
import { BentoEspecial } from "./components/BentoEspecial";
import { GaleriaMaryMCP } from "./components/GaleriaMaryMCP";
import { PastelInteractivo } from "./components/PastelInteractivo";
import { AlbumSeccion } from "./components/AlbumSeccion";
import { Visor } from "./components/Visor";
import { AuroraText } from "./components/ui/AuroraText";
import { LightRays } from "./components/ui/LightRays";
import { ScrollProgress } from "./components/ui/ScrollProgress";
import { SparklesText } from "./components/ui/SparklesText";
import { WordRotate } from "./components/ui/WordRotate";

function esPreviewRecorrido(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("preview") === "recorrido";
}

export default function App() {
  const { nivel: nivelAnimacion, cambiarNivel: cambiarNivelAnimacion } = useNivelAnimacion();
  const reduceMotion = useReducedMotion();
  const movimientoReducido = nivelAnimacion === "none" || Boolean(reduceMotion);
  const previewInicial = esPreviewRecorrido();

  const [fase, setFase] = useState<Fase>(previewInicial ? "abierto" : "bloqueado");
  const [overlayMontado, setOverlayMontado] = useState(!previewInicial);
  const [vista, setVista] = useState<Vista>("celebracion");
  const [seccionActiva, setSeccionActiva] = useState<SeccionCumpleanos>("mensaje");
  const [visor, setVisor] = useState<number | null>(null);
  const [silenciado, setSilenciado] = useState(false);

  const [modoAuto, setModoAuto] = useState(
    previewInicial || movimientoReducido ? false : MODO_AUTOMATICO_INICIAL,
  );
  const [cartaCompleta, setCartaCompleta] = useState(previewInicial || movimientoReducido);
  const [forzarCartaCompleta, setForzarCartaCompleta] = useState(
    previewInicial || movimientoReducido,
  );
  const [recorridoTerminado, setRecorridoTerminado] = useState(false);
  const [claveCarta, setClaveCarta] = useState(0);
  const [clavePastel, setClavePastel] = useState(0);

  const paradasFotosRef = useRef<Set<number>>(new Set());
  const timeoutsRef = useRef<number[]>([]);

  const abierto = fase === "abierto";
  const modoCineEfectivo = modoAuto && !movimientoReducido;

  // Sin movimiento: desactiva Modo Cine y muestra la carta completa
  useEffect(() => {
    if (!movimientoReducido) return;
    setModoAuto(false);
    setForzarCartaCompleta(true);
    setCartaCompleta(true);
  }, [movimientoReducido]);

  // Mantiene la pantalla activa solo en la vista principal mientras corre Modo Cine
  useWakeLock(abierto && vista === "celebracion" && modoCineEfectivo && !recorridoTerminado);

  // Botón/gesto "atrás" del celular: cierra visor o álbum sin salir de la página
  const capasAbiertas = (visor !== null ? 1 : 0) + (vista === "album" ? 1 : 0);
  useHistorialCapas(capasAbiertas, () => {
    if (visor !== null) setVisor(null);
    else if (vista === "album") cambiarVista("celebracion");
  });

  // Limpieza de timeouts pendientes al desmontar
  useEffect(() => {
    const timeouts = timeoutsRef;
    return () => {
      timeouts.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Bloquea el scroll del body mientras el overlay o el visor están abiertos
  useEffect(() => {
    document.body.style.overflow = abierto && visor === null ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto, visor]);

  // Detección de interacción manual: cede el control de inmediato si el usuario desliza o usa teclado
  useEffect(() => {
    if (!abierto || vista !== "celebracion") return;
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
      if (Math.abs(e.touches[0].clientY - touchInicioY) > 10) cederControlManual();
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
  }, [abierto, vista]);

  // Seguimiento de capítulo activo para el HUD
  useEffect(() => {
    if (!abierto || vista !== "celebracion") return;

    const actualizarSeccion = () => {
      const umbral = window.innerHeight * 0.45;
      const orden: SeccionCumpleanos[] = ["deseo", "recuerdos", "especial", "mensaje"];
      for (const id of orden) {
        const el = document.getElementById(`seccion-${id}`);
        if (el && el.getBoundingClientRect().top <= umbral) {
          setSeccionActiva(id);
          return;
        }
      }
      setSeccionActiva("mensaje");
    };

    actualizarSeccion();
    window.addEventListener("scroll", actualizarSeccion, { passive: true });
    return () => window.removeEventListener("scroll", actualizarSeccion);
  }, [abierto, vista]);

  // Motor de Auto-Scroll Cinematográfico con pausas en Polaroids y parada final en el pastel
  useEffect(() => {
    if (
      !abierto ||
      vista !== "celebracion" ||
      !modoCineEfectivo ||
      !cartaCompleta ||
      recorridoTerminado ||
      visor !== null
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

      const seccionClimax = document.querySelector<HTMLElement>("[data-parada-climax]");
      const centroPantalla = window.innerHeight * 0.5;
      if (seccionClimax) {
        const rectClimax = seccionClimax.getBoundingClientRect();
        const centroClimax = rectClimax.top + rectClimax.height / 2;
        if (centroClimax <= centroPantalla + 16) {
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

      const fotos = document.querySelectorAll<HTMLElement>("[data-parada-foto]");
      for (const el of fotos) {
        const idx = Number(el.dataset.paradaFoto);
        if (!paradasFotosRef.current.has(idx)) {
          const rect = el.getBoundingClientRect();
          const centroFoto = rect.top + rect.height / 2;
          if (Math.abs(centroFoto - centroPantalla) <= 22) {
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
  }, [abierto, vista, modoCineEfectivo, cartaCompleta, recorridoTerminado, visor]);

  const limpiarTimeouts = () => {
    timeoutsRef.current.forEach((t) => window.clearTimeout(t));
    timeoutsRef.current = [];
  };

  const abrirRecorridoAhora = () => {
    limpiarTimeouts();
    setFase("abierto");
    window.scrollTo({ top: 0 });
    timeoutsRef.current.push(
      window.setTimeout(() => setOverlayMontado(false), DURACION_FADE_OVERLAY_MS),
    );
  };

  const comenzarRecorrido = () => {
    if (fase !== "bloqueado") return;
    setFase("transicionando");
    dispararChispaSuave();
    tocarDestello(silenciado);

    timeoutsRef.current.push(
      window.setTimeout(abrirRecorridoAhora, DURACION_TRANSICION_MS),
    );
  };

  const avanzarDesdePrologo = () => {
    if (fase !== "transicionando") return;
    abrirRecorridoAhora();
  };

  const saltarIntro = () => {
    limpiarTimeouts();
    setFase("abierto");
    setOverlayMontado(false);
    setModoAuto(false);
    setForzarCartaCompleta(true);
    setCartaCompleta(true);
    dispararChispaSuave();
    tocarDestello(silenciado);
    window.scrollTo({ top: 0 });
  };

  const alternarModoAuto = () => {
    if (movimientoReducido) return;
    const nuevo = !modoAuto;
    setModoAuto(nuevo);
    if (nuevo) {
      setRecorridoTerminado(false);
      setForzarCartaCompleta(true);
      setCartaCompleta(true);
    }
  };

  const reiniciarRecorrido = () => {
    setVisor(null);
    setVista("celebracion");
    paradasFotosRef.current.clear();
    setRecorridoTerminado(false);
    const usarCine = !movimientoReducido && MODO_AUTOMATICO_INICIAL;
    setModoAuto(usarCine);
    setCartaCompleta(movimientoReducido);
    setForzarCartaCompleta(movimientoReducido);
    setClaveCarta((k) => k + 1);
    setClavePastel((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cambiarVista = (nuevaVista: Vista) => {
    setVisor(null);
    setModoAuto(false);
    if (nuevaVista === "celebracion") {
      paradasFotosRef.current.clear();
      setForzarCartaCompleta(true);
      setCartaCompleta(true);
    }
    setVista(nuevaVista);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const irASeccion = (seccion: SeccionCumpleanos) => {
    const el = document.getElementById(`seccion-${seccion}`);
    if (el) {
      setModoAuto(false);
      setForzarCartaCompleta(true);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const manejarCartaCompleta = useCallback(() => {
    setCartaCompleta(true);
  }, []);

  const celebrarDeseoBento = () => {
    dispararChispaSuave();
    tocarDestello(silenciado);
  };

  const manejarSoplarVela = () => {
    tocarSoplido(silenciado);
  };

  const manejarCelebrarVelas = () => {
    dispararConfetiCumpleanos();
    tocarFanfarriaCumpleanos(silenciado);
  };

  return (
    <MotionConfig reducedMotion={nivelAnimacion === "none" ? "always" : "user"}>
      <div className="fondo-editorial relative min-h-dvh overflow-x-hidden font-sans text-[#F5F2FF] antialiased">
        {nivelAnimacion === "high" && <DestellosDeFondo count={16} />}
        {abierto && <ScrollProgress className="z-[60]" />}

        <BarraCumpleanos
          abierto={abierto}
          vista={vista}
          seccionActiva={seccionActiva}
          silenciado={silenciado}
          modoAuto={modoCineEfectivo}
          nivelAnimacion={nivelAnimacion}
          reduceMotion={movimientoReducido}
          onCambiarNivelAnimacion={cambiarNivelAnimacion}
          onAlternarSonido={() => setSilenciado((s) => !s)}
          onAlternarModoAuto={alternarModoAuto}
          onCambiarVista={cambiarVista}
          onReiniciar={reiniciarRecorrido}
          onIrASeccion={irASeccion}
        />

        <main
          aria-hidden={!abierto}
          inert={!abierto ? true : undefined}
          className={`relative z-10 mx-auto px-4 pt-20 pb-14 transition-all duration-700 ease-out sm:px-6 sm:pt-24 sm:pb-16 ${
            vista === "album" ? "max-w-6xl" : "max-w-4xl"
          } ${abierto ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
        >
          {nivelAnimacion === "high" && (
            <LightRays count={6} color="rgba(167, 139, 250, 0.12)" className="z-0 opacity-60" />
          )}
          <div className="relative z-10">
            {vista === "celebracion" ? (
              <>
              {/* Cabecera compacta del recorrido con el único <h1> de la vista */}
              <header className="mx-auto max-w-2xl pt-2 pb-2 text-center">
                <h1 className="fuente-serif text-2xl leading-tight font-bold tracking-tight text-[#F5F2FF] sm:text-4xl">
                  {nivelAnimacion === "high" ? (
                    <SparklesText>
                      <AuroraText>{TITULO_PORTADA}</AuroraText>
                    </SparklesText>
                  ) : (
                    <AuroraText>{TITULO_PORTADA}</AuroraText>
                  )}
                </h1>
                <p className="mt-2 text-sm text-[#DDD6FE] sm:text-base">
                  {nivelAnimacion === "high" ? (
                    <WordRotate words={FRASES_ROTATIVAS_HOY} />
                  ) : (
                    <span>{FRASES_ROTATIVAS_HOY[0]}</span>
                  )}
                </p>
              </header>

              <CartaCumpleanos
                key={`carta-${claveCarta}`}
                abierto={abierto}
                modoAuto={modoCineEfectivo}
                forzarCompleta={forzarCartaCompleta}
                nivelAnimacion={nivelAnimacion}
                onCartaCompleta={manejarCartaCompleta}
              />

              <BentoEspecial onNuevoDeseo={celebrarDeseoBento} nivelAnimacion={nivelAnimacion} />

              <GaleriaMaryMCP
                onAbrirFoto={(indice) => setVisor(indice)}
                onAbrirAlbum={() => cambiarVista("album")}
                nivelAnimacion={nivelAnimacion}
              />

              <PastelInteractivo
                key={`pastel-${clavePastel}`}
                onSoplarVela={manejarSoplarVela}
                onCelebrarVelas={manejarCelebrarVelas}
                onAbrirAlbum={() => cambiarVista("album")}
                onReiniciar={reiniciarRecorrido}
                nivelAnimacion={nivelAnimacion}
              />
              </>
            ) : (
              <AlbumSeccion onAbrir={setVisor} onVolver={() => cambiarVista("celebracion")} />
            )}

            <footer className="mt-8 border-t border-violet-300/15 pt-6 text-center text-xs text-[#A79AC2]">
              {TEXTO_PIE}
            </footer>
          </div>
        </main>

        {overlayMontado && (
          <OverlayCumpleanos
            fase={fase}
            nivelAnimacion={nivelAnimacion}
            onComenzar={comenzarRecorrido}
            onSaltarIntro={saltarIntro}
            onAvanzarPrologo={avanzarDesdePrologo}
          />
        )}

        {visor !== null && (
          <Visor indice={visor} onCambiar={setVisor} onCerrar={() => setVisor(null)} />
        )}
      </div>
    </MotionConfig>
  );
}
