import confetti from "canvas-confetti";

const PALETA_FESTIVA = [
  "#D97706", // oro miel
  "#F59E0B", // ámbar vivo
  "#FBBF24", // dorado champán
  "#D95D39", // coral festivo
  "#FB923C", // mandarina cálido
  "#4B7F6E", // salvia celebración
  "#34D399", // menta luminosa
  "#FFF7ED", // crema perla
];

function obtenerFormaEstrella(): confetti.Shape {
  try {
    if (
      typeof window !== "undefined" &&
      typeof Path2D !== "undefined" &&
      typeof confetti.shapeFromPath === "function"
    ) {
      return confetti.shapeFromPath({
        path: "M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z",
      });
    }
  } catch {
    return "circle";
  }
  return "circle";
}

/**
 * 🎊 EXPLOSIÓN FESTIVA DE CUMPLEAÑOS
 * Estrellas, círculos y confeti en tonos oro, coral y salvia (sin corazones).
 */
export function dispararConfetiCumpleanos(): void {
  if (typeof window === "undefined") return;
  const formaEstrella = obtenerFormaEstrella();

  const base = {
    zIndex: 200,
    colors: PALETA_FESTIVA,
    disableForReducedMotion: true,
    shapes: [formaEstrella, "circle", "square"] as confetti.Shape[],
  };

  confetti({
    ...base,
    particleCount: 95,
    spread: 86,
    startVelocity: 40,
    origin: { y: 0.62 },
    scalar: 1.1,
  });

  confetti({
    ...base,
    particleCount: 40,
    angle: 60,
    spread: 58,
    startVelocity: 48,
    origin: { x: 0.06, y: 0.78 },
  });

  confetti({
    ...base,
    particleCount: 40,
    angle: 120,
    spread: 58,
    startVelocity: 48,
    origin: { x: 0.94, y: 0.78 },
  });
}

/**
 * ✨ CHISPA LIGERA PARA INTERACCIONES (DESEOS / VELAS)
 */
export function dispararChispaSuave(): void {
  if (typeof window === "undefined") return;
  const formaEstrella = obtenerFormaEstrella();
  confetti({
    zIndex: 200,
    particleCount: 28,
    spread: 60,
    startVelocity: 26,
    scalar: 0.9,
    origin: { y: 0.68 },
    colors: PALETA_FESTIVA,
    shapes: [formaEstrella, "circle"],
    disableForReducedMotion: true,
  });
}
