import { useMemo } from "react";
import type { CSSProperties } from "react";
import { Sparkles, Star } from "lucide-react";

interface DestelloItem {
  id: number;
  left: number;
  top: number;
  size: number;
  duracion: number;
  retraso: number;
  opacidadMin: number;
  opacidadMax: number;
  color: string;
  rotInicial: number;
  rotFinal: number;
  esEstrella: boolean;
}

const COLORES_DESTELLO = [
  "text-amber-500",
  "text-[#D95D39]",
  "text-[#4B7F6E]",
  "text-amber-600",
];

/**
 * ✨ DESTELLOS AMBIENTALES SUTILES PARA FONDO CLARO EDITORIAL
 * Estrellas y chispas geométricas sin corazones, con valores estables por sesión.
 */
export function DestellosDeFondo({ count = 16 }: { count?: number }) {
  const destellos = useMemo<DestelloItem[]>(
    () =>
      Array.from({ length: count }, (_, i) => {
        // Distribución determinista suave para evitar saltos entre renders
        const semillaA = ((i * 37 + 13) % 94) + 3;
        const semillaB = ((i * 53 + 19) % 88) + 6;
        return {
          id: i,
          left: semillaA,
          top: semillaB,
          size: 10 + (i % 4) * 4,
          duracion: 6 + (i % 5) * 1.8,
          retraso: -(i % 6) * 1.4,
          opacidadMin: i % 2 === 0 ? 0.14 : 0.1,
          opacidadMax: i % 2 === 0 ? 0.34 : 0.24,
          color: COLORES_DESTELLO[i % COLORES_DESTELLO.length],
          rotInicial: (i % 3) * 12 - 12,
          rotFinal: (i % 3) * 16 + 10,
          esEstrella: i % 3 !== 0,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {destellos.map((d) => (
        <span
          key={d.id}
          className={`destello-flotante absolute ${d.color}`}
          style={
            {
              left: `${d.left}%`,
              top: `${d.top}%`,
              animationDuration: `${d.duracion}s`,
              animationDelay: `${d.retraso}s`,
              "--opacidad-min": d.opacidadMin,
              "--opacidad-max": d.opacidadMax,
              "--rot-inicial": `${d.rotInicial}deg`,
              "--rot-final": `${d.rotFinal}deg`,
            } as CSSProperties
          }
        >
          {d.esEstrella ? (
            <Star style={{ width: d.size, height: d.size }} fill="currentColor" strokeWidth={0} />
          ) : (
            <Sparkles style={{ width: d.size, height: d.size }} strokeWidth={1.8} />
          )}
        </span>
      ))}
    </div>
  );
}
