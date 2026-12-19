import { useCallback, useEffect, useRef, useState } from "react";
import { AUDIO_CINE } from "../data/guionCine";

export interface EstadoAudioCine {
  reproduciendo: boolean;
  pausado: boolean;
  silenciado: boolean;
  errorAudio: boolean;
  tiempoActual: number;
  duracion: number;
  iniciar: () => Promise<boolean>;
  alternarPausa: () => void;
  alternarSilencio: () => void;
  buscar: (segundos: number) => void;
  desvanecerYDetener: () => void;
  reiniciar: () => Promise<boolean>;
}

interface BanderasAudio {
  reproduciendo: boolean;
  pausado: boolean;
  silenciado: boolean;
}

/**
 * Motor de audio del cortometraje: un único HTMLAudioElement, fades con RAF
 * cancelables y estado espejo en refs para no depender de closures obsoletos.
 */
export function useAudioCine(): EstadoAudioCine {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const montadoRef = useRef(true);
  const banderasRef = useRef<BanderasAudio>({
    reproduciendo: false,
    pausado: false,
    silenciado: false,
  });

  const [reproduciendo, setReproduciendo] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [silenciado, setSilenciado] = useState(false);
  const [errorAudio, setErrorAudio] = useState(false);
  const [tiempoActual, setTiempoActual] = useState(0);
  const [duracion, setDuracion] = useState<number>(AUDIO_CINE.duracionSeg);

  const fijarBanderas = useCallback((cambios: Partial<BanderasAudio>) => {
    banderasRef.current = { ...banderasRef.current, ...cambios };
    if (cambios.reproduciendo !== undefined) setReproduciendo(cambios.reproduciendo);
    if (cambios.pausado !== undefined) setPausado(cambios.pausado);
    if (cambios.silenciado !== undefined) setSilenciado(cambios.silenciado);
  }, []);

  const manejarFin = useCallback(() => {
    fijarBanderas({ reproduciendo: false, pausado: true });
    if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
      setTiempoActual(audioRef.current.duration);
    }
  }, [fijarBanderas]);

  const manejarTiempo = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.currentTime)) return;
    setTiempoActual(audio.currentTime);
  }, []);

  const manejarDuracion = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    setDuracion(audio.duration);
  }, []);

  const cancelarFade = useCallback(() => {
    if (rafRef.current !== null) {
      if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const asegurarAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === "undefined") return null;
    if (audioRef.current) return audioRef.current;

    const audio = new Audio(AUDIO_CINE.src);
    audio.preload = "auto";
    audio.loop = false;
    audio.volume = 0;
    audio.addEventListener("ended", manejarFin);
    audio.addEventListener("timeupdate", manejarTiempo);
    audio.addEventListener("loadedmetadata", manejarDuracion);
    audio.addEventListener("durationchange", manejarDuracion);
    audioRef.current = audio;
    return audio;
  }, [manejarDuracion, manejarFin, manejarTiempo]);

  /** Fade lineal con RAF. Si el usuario silencia, el volumen efectivo es 0. */
  const hacerFade = useCallback(
    (
      audio: HTMLAudioElement,
      desde: number,
      hasta: number,
      duracionMs: number,
      alTerminar?: () => void,
    ) => {
      cancelarFade();
      const aplicar = (valor: number): void => {
        audio.volume = banderasRef.current.silenciado
          ? 0
          : Math.min(1, Math.max(0, valor));
      };

      if (duracionMs <= 0 || typeof requestAnimationFrame !== "function") {
        aplicar(hasta);
        alTerminar?.();
        return;
      }

      const inicio =
        typeof performance !== "undefined" && typeof performance.now === "function"
          ? performance.now()
          : Date.now();

      const paso = (ahora: number): void => {
        if (!montadoRef.current) return;
        const transcurrido = ahora - inicio;
        const proporcion = Math.min(1, Math.max(0, transcurrido / duracionMs));
        aplicar(desde + (hasta - desde) * proporcion);

        if (proporcion < 1) {
          rafRef.current = requestAnimationFrame(paso);
        } else {
          rafRef.current = null;
          alTerminar?.();
        }
      };

      rafRef.current = requestAnimationFrame(paso);
    },
    [cancelarFade],
  );

  const iniciar = useCallback(async (): Promise<boolean> => {
    const audio = asegurarAudio();
    if (!audio) return false;

    cancelarFade();
    audio.volume = 0;
    audio.muted = banderasRef.current.silenciado;

    try {
      await audio.play();
    } catch {
      setErrorAudio(true);
      fijarBanderas({ reproduciendo: false });
      return false;
    }

    setErrorAudio(false);
    fijarBanderas({ reproduciendo: true, pausado: false });
    hacerFade(audio, 0, AUDIO_CINE.volumenObjetivo, AUDIO_CINE.fadeInMs);
    return true;
  }, [asegurarAudio, cancelarFade, fijarBanderas, hacerFade]);

  const reiniciar = useCallback(async (): Promise<boolean> => {
    cancelarFade();
    const audio = asegurarAudio();
    if (!audio) return false;

    audio.pause();
    audio.volume = 0;
    try {
      audio.currentTime = 0;
    } catch {
      // Algunos navegadores bloquean el seek antes de que cargue la pista.
    }
    setTiempoActual(0);
    return iniciar();
  }, [asegurarAudio, cancelarFade, iniciar]);

  const alternarPausa = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !banderasRef.current.reproduciendo) {
      void reiniciar();
      return;
    }

    if (banderasRef.current.pausado) {
      try {
        const resultado = audio.play();
        if (resultado && typeof resultado.catch === "function") {
          resultado.catch(() => setErrorAudio(true));
        }
        setErrorAudio(false);
        fijarBanderas({ pausado: false });
      } catch {
        setErrorAudio(true);
      }
      return;
    }

    audio.pause();
    fijarBanderas({ pausado: true });
  }, [fijarBanderas, reiniciar]);

  const alternarSilencio = useCallback(() => {
    const audio = audioRef.current;
    const siguiente = !banderasRef.current.silenciado;
    fijarBanderas({ silenciado: siguiente });

    if (!audio) return;
    audio.muted = siguiente;
    if (!siguiente && banderasRef.current.reproduciendo && rafRef.current === null) {
      audio.volume = AUDIO_CINE.volumenObjetivo;
    }
  }, [fijarBanderas]);

  const buscar = useCallback((segundos: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(segundos)) return;
    const limite = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : AUDIO_CINE.duracionSeg;
    const destino = Math.min(limite, Math.max(0, segundos));
    try {
      audio.currentTime = destino;
      setTiempoActual(destino);
    } catch {
      // Ignorar si el navegador aún no permite hacer seek.
    }
  }, []);

  const desvanecerYDetener = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    hacerFade(audio, audio.volume, 0, AUDIO_CINE.fadeOutMs, () => {
      audio.pause();
      fijarBanderas({ reproduciendo: false, pausado: true });
    });
  }, [fijarBanderas, hacerFade]);

  useEffect(() => {
    montadoRef.current = true;
    return () => {
      montadoRef.current = false;
      cancelarFade();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeEventListener("ended", manejarFin);
        audio.removeEventListener("timeupdate", manejarTiempo);
        audio.removeEventListener("loadedmetadata", manejarDuracion);
        audio.removeEventListener("durationchange", manejarDuracion);
        audioRef.current = null;
      }
    };
  }, [cancelarFade, manejarDuracion, manejarFin, manejarTiempo]);

  return {
    reproduciendo,
    pausado,
    silenciado,
    errorAudio,
    tiempoActual,
    duracion,
    iniciar,
    alternarPausa,
    alternarSilencio,
    buscar,
    desvanecerYDetener,
    reiniciar,
  };
}
