/**
 * 🎶 CHIMES FESTIVOS OPCIONALES CON WEB AUDIO API
 * Sin archivos MP3 externos ni dependencias pesadas; siempre respeta el estado silenciado.
 */

let ctxSingleton: AudioContext | null = null;

function obtenerAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!ctxSingleton) {
      ctxSingleton = new Ctx();
    }
    if (ctxSingleton.state === "suspended") {
      void ctxSingleton.resume();
    }
    return ctxSingleton;
  } catch {
    return null;
  }
}

function tocarNota(
  ctx: AudioContext,
  frecuencia: number,
  inicioOffset: number,
  duracion: number,
  pico: number,
  tipo: OscillatorType = "triangle",
): void {
  const ahora = ctx.currentTime + inicioOffset;
  const osc = ctx.createOscillator();
  const ganancia = ctx.createGain();

  osc.type = tipo;
  osc.frequency.setValueAtTime(frecuencia, ahora);

  ganancia.gain.setValueAtTime(0.0001, ahora);
  ganancia.gain.exponentialRampToValueAtTime(pico, ahora + 0.02);
  ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

  osc.connect(ganancia);
  ganancia.connect(ctx.destination);

  osc.start(ahora);
  osc.stop(ahora + duracion + 0.03);
}

/** Chime suave al cambiar deseo o abrir felicitación */
export function tocarDestello(silenciado: boolean): void {
  if (silenciado) return;
  const ctx = obtenerAudioContext();
  if (!ctx) return;
  try {
    tocarNota(ctx, 587.33, 0, 0.22, 0.06, "sine"); // D5
    tocarNota(ctx, 880.0, 0.07, 0.3, 0.055, "triangle"); // A5
  } catch {
    // Ignorar errores si el navegador bloquea reproducción sin gesto
  }
}

/** Pequeño tono descendente suave al apagar una vela */
export function tocarSoplido(silenciado: boolean): void {
  if (silenciado) return;
  const ctx = obtenerAudioContext();
  if (!ctx) return;
  try {
    tocarNota(ctx, 523.25, 0, 0.16, 0.05, "sine");
    tocarNota(ctx, 392.0, 0.06, 0.18, 0.035, "sine");
  } catch {
    // Silencioso en caso de restricción del navegador
  }
}

/** Arpegio festivo cálido al apagar todas las velas o lanzar confeti */
export function tocarFanfarriaCumpleanos(silenciado: boolean): void {
  if (silenciado) return;
  const ctx = obtenerAudioContext();
  if (!ctx) return;
  try {
    // Acorde mayor luminoso ascendente (C5 - E5 - G5 - C6)
    const notas = [523.25, 659.25, 783.99, 1046.5];
    notas.forEach((freq, idx) => {
      tocarNota(ctx, freq, idx * 0.085, 0.42, 0.065, "triangle");
    });
  } catch {
    // Silencioso en caso de restricción del navegador
  }
}
