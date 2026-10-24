import confetti from "canvas-confetti";

/**
 * 🎊 MOTOR DE CELEBRACIÓN DE CONFETI DE LUJO
 * - Corazones reales usando Path2D con fallback automático
 * - Paleta de terciopelo: oro champán, rosa pétalo y perla
 * - Disparo trifásico: explosión central, cañones laterales y lluvia etérea de 3.5s
 */
export function dispararConfetiCelebracion() {
  let formaCorazon: confetti.Shape = "circle";
  try {
    if (
      typeof window !== "undefined" &&
      typeof Path2D !== "undefined" &&
      typeof confetti.shapeFromPath === "function"
    ) {
      formaCorazon = confetti.shapeFromPath({
        path: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
      });
    }
  } catch {
    formaCorazon = "circle";
  }

  const paletaLujo = [
    "#f43f5e", // rosa vivo
    "#fb7185", // rosa pétalo
    "#fda4af", // rosa perla suave
    "#f59e0b", // oro ámbar
    "#fbbf24", // oro champán
    "#fde68a", // oro brillante
    "#ffffff", // blanco perla
  ];

  const base = {
    zIndex: 200,
    colors: paletaLujo,
    disableForReducedMotion: true,
  };

  // 1) Explosión central jubilosa con corazones y destellos
  confetti({
    ...base,
    particleCount: 120,
    spread: 90,
    startVelocity: 42,
    origin: { y: 0.62 },
    shapes: [formaCorazon, "circle"],
    scalar: 1.15,
  });

  // 2) Cañones laterales ascendentes
  confetti({
    ...base,
    particleCount: 45,
    angle: 60,
    spread: 60,
    startVelocity: 50,
    origin: { x: 0.05, y: 0.8 },
    shapes: [formaCorazon, "circle"],
  });

  confetti({
    ...base,
    particleCount: 45,
    angle: 120,
    spread: 60,
    startVelocity: 50,
    origin: { x: 0.95, y: 0.8 },
    shapes: [formaCorazon, "circle"],
  });

  // 3) Lluvia etérea suave cayendo durante 3.5 segundos (oro y pétalos flotantes)
  const fin = Date.now() + 3500;
  (function lluviaEterea() {
    confetti({
      ...base,
      particleCount: 3,
      spread: 80,
      startVelocity: 12,
      gravity: 0.5,
      drift: (Math.random() - 0.5) * 0.8,
      scalar: Math.random() * 0.5 + 0.8,
      shapes: [formaCorazon, "circle"],
      origin: { x: Math.random(), y: -0.05 },
    });
    if (Date.now() < fin) {
      requestAnimationFrame(lluviaEterea);
    }
  })();
}

