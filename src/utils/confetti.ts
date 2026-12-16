import confetti from "canvas-confetti";

const PALETA_NOCTURNA = [
  "#F5C451", // oro champán
  "#FDE68A", // oro luminoso
  "#D97706", // ámbar profundo
  "#F6F2EA", // marfil cálido
  "#94A3B8", // plata estelar
  "#34D399", // salvia luminosa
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
 * Estrellas, círculos y cuadrados en paleta nocturna oro champán, marfil y salvia (cero corazones).
 */
export function dispararConfetiCumpleanos(): void {
  if (typeof window === "undefined") return;
  const formaEstrella = obtenerFormaEstrella();

  const base = {
    zIndex: 200,
    colors: PALETA_NOCTURNA,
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
    colors: PALETA_NOCTURNA,
    shapes: [formaEstrella, "circle"],
    disableForReducedMotion: true,
  });
}
