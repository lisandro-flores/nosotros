import { useMemo } from "react";
import type React from "react";
import { Heart } from "lucide-react";

interface CorazonItem {
  id: number;
  left: number;
  size: number;
  duracion: number;
  retraso: number;
  opacidad: number;
  color: string;
  rotInicial: number;
  rotFinal: number;
}

/** Fondo decorativo ambiental: corazones tenues y poéticos flotando */
export function CorazonesDeFondo({ count = 22 }: { count?: number }) {
  const corazones = useMemo<CorazonItem[]>(
    () =>
      Array.from({ length: count }, (_, i) => {
        const calido = i % 3 === 0;
        const tenue = i % 2 === 0;
        return {
          id: i,
          left: Math.random() * 94 + 3,
          size: 10 + Math.random() * 16,
          duracion: 14 + Math.random() * 14,
          retraso: -Math.random() * 28,
          opacidad: tenue ? 0.16 : 0.28,
          color: calido ? "text-amber-300" : "text-rose-400",
          rotInicial: (Math.random() - 0.5) * 35,
          rotFinal: (Math.random() - 0.5) * 70,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {corazones.map((c) => (
        <span
          key={c.id}
          className={`corazon-flotante absolute ${c.color}`}
          style={
            {
              left: `${c.left}%`,
              bottom: "-30px",
              animationDuration: `${c.duracion}s`,
              animationDelay: `${c.retraso}s`,
              "--opacidad-max": c.opacidad,
              "--rot-inicial": `${c.rotInicial}deg`,
              "--rot-final": `${c.rotFinal}deg`,
            } as React.CSSProperties
          }
        >
          <Heart
            style={{ width: c.size, height: c.size }}
            fill="currentColor"
            strokeWidth={0}
          />
        </span>
      ))}
    </div>
  );
}

