import { useCallback, useEffect, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import {
  CANCIONES,
  DURACION_FADE_MS,
  PASO_FADE_MS,
  PLAYLIST_POR_DEFECTO,
  VOLUMEN_FINAL,
  VOLUMEN_INICIAL,
} from "../data/musica";
import type { ProgresoAudio } from "../types";

/** Volumen inicial al encadenar con la siguiente canción y duración de su fundido de entrada */
const VOLUMEN_ENTRADA_SIGUIENTE = 0.04;
const FADE_SIGUIENTE_MS = 2600;
/** Cuánto sube el volumen cuando ella acepta (la canción se vuelve protagonista) */
const SUBIDA_CELEBRACION = 0.15;

/**
 * 🎵 MOTOR DE AUDIO CON PLAYLIST CONTINUA
 * - El volumen se controla con Web Audio (GainNode): funciona también en iPhone/Safari,
 *   donde `audio.volume` es de solo lectura y los fundidos no existirían.
 *   Si Web Audio no está disponible, hace fallback a `audio.volume`.
 * - Precarga la siguiente canción para que el cambio no tenga espera.
 */
export function useAudioPlaylist({
  aceptado,
  seguirProgreso,
  onPistaTerminada,
}: {
  aceptado: boolean;
  /** Solo se actualiza el progreso (re-render) cuando alguien lo está mostrando */
  seguirProgreso: boolean;
  onPistaTerminada: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gananciaRef = useRef<GainNode | null>(null);
  const fadeRef = useRef<number | null>(null);
  const timeoutsRef = useRef<number[]>([]);
  const precargaRef = useRef<HTMLAudioElement | null>(null);

  const [indiceCancion, setIndiceCancion] = useState(0);
  const [avisoCancion, setAvisoCancion] = useState<string | null>(null);
  const [silenciado, setSilenciado] = useState(false);
  const [progresoAudio, setProgresoAudio] = useState<ProgresoAudio>({ actual: 0, duracion: 0 });

  // Espejo del estado "silenciado" para leerlo dentro de intervalos sin cierres obsoletos
  const silenciadoRef = useRef(false);
  useEffect(() => {
    silenciadoRef.current = silenciado;
  }, [silenciado]);

  const cancionActiva = CANCIONES[PLAYLIST_POR_DEFECTO[indiceCancion]];

  // La fuente se gestiona de forma imperativa para no relanzar la carga al cambiar de pista
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && !audio.getAttribute("src")) {
      audio.src = CANCIONES[PLAYLIST_POR_DEFECTO[0]].src;
    }
  }, []);

  const ponerVolumen = useCallback((v: number) => {
    const vol = Math.min(1, Math.max(0, v));
    const ganancia = gananciaRef.current;
    if (ganancia) ganancia.gain.value = vol;
    else if (audioRef.current) audioRef.current.volume = vol;
  }, []);

  const detenerFade = useCallback(() => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  }, []);

  const fadeHasta = useCallback(
    (desde: number, hasta: number, duracionMs: number) => {
      detenerFade();
      const pasos = Math.max(1, duracionMs / PASO_FADE_MS);
      const incremento = (hasta - desde) / pasos;
      let paso = 0;
      ponerVolumen(desde);
      fadeRef.current = window.setInterval(() => {
        paso += 1;
        ponerVolumen(desde + incremento * paso);
        if (paso >= pasos) detenerFade();
      }, PASO_FADE_MS);
    },
    [detenerFade, ponerVolumen],
  );

  /** Crea el grafo Web Audio (debe llamarse dentro de un gesto del usuario) */
  const prepararWebAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (ctxRef.current) {
      void ctxRef.current.resume();
      return;
    }
    try {
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const fuente = ctx.createMediaElementSource(audio);
      const ganancia = ctx.createGain();
      ganancia.gain.value = VOLUMEN_INICIAL;
      fuente.connect(ganancia);
      ganancia.connect(ctx.destination);
      audio.volume = 1; // el control real pasa a ser el GainNode
      ctxRef.current = ctx;
      gananciaRef.current = ganancia;
      void ctx.resume();
    } catch {
      ctxRef.current = null;
      gananciaRef.current = null;
    }
  }, []);

  /** Descarga en segundo plano la canción que viene para evitar esperas al encadenar */
  const precargarSiguiente = useCallback((indiceActual: number) => {
    if (PLAYLIST_POR_DEFECTO.length < 2) return;
    const siguiente = CANCIONES[PLAYLIST_POR_DEFECTO[(indiceActual + 1) % PLAYLIST_POR_DEFECTO.length]];
    const pre = precargaRef.current ?? new Audio();
    pre.preload = "auto";
    pre.src = siguiente.src;
    precargaRef.current = pre;
  }, []);

  /** Inicia la música con un fade-in suave (se llama desde el toque de "Abrir nuestra historia") */
  const iniciar = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    prepararWebAudio();
    audio.muted = false;
    ponerVolumen(VOLUMEN_INICIAL);

    const posicionar = () => {
      if (cancionActiva.segundoInicio > 0) audio.currentTime = cancionActiva.segundoInicio;
    };
    if (audio.readyState >= 1) posicionar();
    else audio.addEventListener("loadedmetadata", posicionar, { once: true });

    audio.play().catch(() => undefined);
    fadeHasta(VOLUMEN_INICIAL, VOLUMEN_FINAL, DURACION_FADE_MS);
    precargarSiguiente(indiceCancion);
  }, [cancionActiva.segundoInicio, fadeHasta, indiceCancion, ponerVolumen, precargarSiguiente, prepararWebAudio]);

  /** Pasa a la siguiente canción de la lista sin cortar la inmersión */
  const avanzarSiguienteCancion = useCallback(() => {
    const nuevoIndice = (indiceCancion + 1) % PLAYLIST_POR_DEFECTO.length;
    const siguiente = CANCIONES[PLAYLIST_POR_DEFECTO[nuevoIndice]];
    setIndiceCancion(nuevoIndice);

    const audio = audioRef.current;
    if (!audio) return;

    setAvisoCancion(siguiente.titulo);
    timeoutsRef.current.push(window.setTimeout(() => setAvisoCancion(null), 4200));

    audio.src = siguiente.src;
    audio.currentTime = siguiente.segundoInicio;
    ponerVolumen(VOLUMEN_ENTRADA_SIGUIENTE);
    audio.play().catch(() => undefined);
    fadeHasta(VOLUMEN_ENTRADA_SIGUIENTE, VOLUMEN_FINAL, FADE_SIGUIENTE_MS);
    precargarSiguiente(nuevoIndice);
  }, [fadeHasta, indiceCancion, ponerVolumen, precargarSiguiente]);

  const alternarSonido = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nuevo = !silenciadoRef.current;
    audio.muted = nuevo;
    setSilenciado(nuevo);
    if (!nuevo) {
      void ctxRef.current?.resume();
      if (audio.paused) audio.play().catch(() => undefined);
    }
  }, []);

  /** Si el navegador bloqueó el autoplay o iOS suspendió el audio, un toque lo reactiva */
  const reanudarSiPausado = useCallback(() => {
    const audio = audioRef.current;
    if (ctxRef.current?.state === "suspended") void ctxRef.current.resume();
    if (audio && audio.paused && !silenciadoRef.current) audio.play().catch(() => undefined);
  }, []);

  /** Vuelve a la primera canción desde el inicio (botón Reiniciar) */
  const reiniciarPlaylist = useCallback(() => {
    detenerFade();
    setIndiceCancion(0);
    setAvisoCancion(null);
    setProgresoAudio({ actual: 0, duracion: 0 });
    const audio = audioRef.current;
    if (!audio) return;
    const primera = CANCIONES[PLAYLIST_POR_DEFECTO[0]];
    audio.src = primera.src;
    audio.currentTime = primera.segundoInicio;
    ponerVolumen(VOLUMEN_FINAL);
    audio.play().catch(() => undefined);
    precargarSiguiente(0);
  }, [detenerFade, ponerVolumen, precargarSiguiente]);

  /** Repite la pista actual desde su inicio (botón "Repetir momentos") */
  const repetirCancion = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    detenerFade();
    audio.currentTime = cancionActiva.segundoInicio;
    ponerVolumen(VOLUMEN_FINAL);
    audio.play().catch(() => undefined);
  }, [cancionActiva.segundoInicio, detenerFade, ponerVolumen]);

  /** Al aceptar: la canción sube un poco para acompañar la celebración */
  const subirVolumenCelebracion = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    detenerFade();
    if (audio.paused) audio.play().catch(() => undefined);
    ponerVolumen(VOLUMEN_FINAL + SUBIDA_CELEBRACION);
  }, [detenerFade, ponerVolumen]);

  const alActualizarTiempo = (e: SyntheticEvent<HTMLAudioElement>) => {
    const audio = e.currentTarget;
    if (seguirProgreso) setProgresoAudio({ actual: audio.currentTime, duracion: audio.duration || 0 });
    if (silenciadoRef.current || !audio.duration) return;

    // Fade-out suave al aproximarse al final de la pista
    const restante = Math.max(0, audio.duration - audio.currentTime);
    if (aceptado && restante <= 4.5) {
      ponerVolumen((restante / 4.5) * (VOLUMEN_FINAL + SUBIDA_CELEBRACION));
    } else if (!aceptado && restante <= 3.5) {
      ponerVolumen(Math.max(VOLUMEN_ENTRADA_SIGUIENTE, (restante / 3.5) * VOLUMEN_FINAL));
    }
  };

  const alTerminar = () => {
    if (aceptado) onPistaTerminada();
    else avanzarSiguienteCancion();
  };

  // Limpieza al desmontar
  useEffect(() => {
    const timeouts = timeoutsRef;
    return () => {
      detenerFade();
      timeouts.current.forEach((t) => window.clearTimeout(t));
      void ctxRef.current?.close();
      ctxRef.current = null;
      gananciaRef.current = null;
    };
  }, [detenerFade]);

  return {
    audioRef,
    cancionActiva,
    avisoCancion,
    silenciado,
    progresoAudio,
    iniciar,
    alternarSonido,
    reanudarSiPausado,
    reiniciarPlaylist,
    repetirCancion,
    subirVolumenCelebracion,
    alActualizarTiempo,
    alTerminar,
  };
}

