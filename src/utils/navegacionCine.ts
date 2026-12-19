import type { NivelAnimacion } from "../hooks/useNivelAnimacion";

export type AccionToqueEscena = "anterior" | "siguiente" | "ninguna";

/**
 * Determina qué acción corresponde a un toque breve según la posición
 * horizontal relativa [0, 1] dentro del escenario.
 */
export function determinarAccionToque(posicionRelativaX: number): AccionToqueEscena {
  if (!Number.isFinite(posicionRelativaX)) return "ninguna";
  if (posicionRelativaX < 0.3) return "anterior";
  if (posicionRelativaX > 0.65) return "siguiente";
  return "ninguna";
}

/**
 * Calcula el índice anterior válido dentro de las escenas del cortometraje.
 */
export function calcularIndiceAnterior(indiceActual: number): number {
  if (!Number.isFinite(indiceActual) || indiceActual <= 0) return 0;
  return Math.trunc(indiceActual) - 1;
}

/**
 * Calcula el delay ideal (en segundos) para que la frase destacada entre
 * justo después de que termine de revelarse el verso principal.
 */
export function calcularDelayFraseDestacada(
  textoPrincipal: string,
  nivelAnimacion: NivelAnimacion,
): number {
  if (nivelAnimacion === "none") return 0;
  if (nivelAnimacion === "low") return 0.38;

  const palabras = textoPrincipal.trim().split(/\s+/).filter(Boolean).length;
  // TextoCinetico usa delay 0.08 + stagger 0.028 por palabra + 0.34s de entrada
  const duracionEstimada = 0.08 + palabras * 0.028 + 0.36;
  return Number(Math.min(1.45, Math.max(0.55, duracionEstimada)).toFixed(2));
}

/**
 * Resuelve el índice de palabra actual en una escena de interludio,
 * siempre acotado a [0, totalPalabras - 1].
 */
export function resolverIndicePalabraInterludio(
  fraccionEscena: number,
  totalPalabras: number,
): number {
  if (totalPalabras <= 1 || !Number.isFinite(fraccionEscena)) return 0;
  const fraccionAcotada = Math.min(1, Math.max(0, fraccionEscena));
  return Math.min(totalPalabras - 1, Math.floor(fraccionAcotada * totalPalabras));
}

/**
 * Calcula la intensidad ambiental de luz cálida [0, 1] en función de cuántas
 * velas siguen encendidas.
 */
export function calcularIntensidadLuzVelas(velasEncendidas: readonly boolean[]): number {
  if (velasEncendidas.length === 0) return 0;
  const encendidas = velasEncendidas.filter(Boolean).length;
  return Number((encendidas / velasEncendidas.length).toFixed(2));
}

/**
 * Formatea segundos a "m:ss" de forma segura para el reproductor final.
 */
export function formatearTiempoAudio(segundos: number): string {
  if (!Number.isFinite(segundos) || segundos <= 0) return "0:00";
  const total = Math.floor(segundos);
  const minutos = Math.floor(total / 60);
  const resto = total % 60;
  return `${minutos}:${String(resto).padStart(2, "0")}`;
}

/**
 * Avanza un índice de forma circular dentro de [0, total - 1].
 */
export function siguienteIndiceCircular(actual: number, total: number): number {
  if (total <= 0) return 0;
  const normalizado = ((Math.trunc(actual) % total) + total) % total;
  return (normalizado + 1) % total;
}

/**
 * Retrocede un índice de forma circular dentro de [0, total - 1].
 */
export function anteriorIndiceCircular(actual: number, total: number): number {
  if (total <= 0) return 0;
  const normalizado = ((Math.trunc(actual) % total) + total) % total;
  return (normalizado - 1 + total) % total;
}
