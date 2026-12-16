import { useMemo, type CSSProperties } from "react";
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
  "text-[#C4B5FD]",
  "text-[#A78BFA]",
  "text-[#FDE68A]",
  "text-[#F5F2FF]",
];

/**
 * ✨ DESTELLOS ESTELARES Y HALOS AMATISTA PARA FONDO NOCTURNO
 * Estrellas y chispas geométricas sin corazones, con distribución determinista por sesión.
 */
export function DestellosDeFondo({ count = 16 }: { count?: number }) {
  const destellos = useMemo<DestelloItem[]>(
    () =>
      Array.from({ length: count }, (_, i) => {
        const semillaA = ((i * 37 + 13) % 94) + 3;
        const semillaB = ((i * 53 + 19) % 88) + 6;
        return {
          id: i,
          left: semillaA,
          top: semillaB,
          size: 9 + (i % 4) * 3.5,
          duracion: 6.5 + (i % 5) * 1.8,
          retraso: -(i % 6) * 1.4,
          opacidadMin: i % 2 === 0 ? 0.16 : 0.1,
          opacidadMax: i % 2 === 0 ? 0.48 : 0.34,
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
      {/* Halos radiales en violeta real, amatista y un destello champán sutil */}
      <div
        className="absolute -top-32 left-1/2 h-[420px] w-[min(92vw,760px)] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.18) 0%, rgba(88, 28, 135, 0.28) 48%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[42%] -left-24 h-72 w-72 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute right-[-6rem] bottom-[12%] h-80 w-80 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(245, 196, 81, 0.08) 0%, transparent 72%)",
        }}
      />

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
              filter: "drop-shadow(0 0 6px rgba(167, 139, 250, 0.3))",
            } as CSSProperties
          }
        >
          {d.esEstrella ? (
            <Star style={{ width: d.size, height: d.size }} fill="currentColor" strokeWidth={0} />
          ) : (
            <Sparkles style={{ width: d.size, height: d.size }} strokeWidth={1.7} />
          )}
        </span>
      ))}
    </div>
  );
}
