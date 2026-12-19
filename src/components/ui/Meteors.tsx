import type { CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";

export interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}

/** Valor pseudoaleatorio determinista para que el render sea estable. */
function pseudo(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** Lluvia sutil de estrellas fugaces en tonos violetas y champán. */
export function Meteors({
  number = 20,
  minDelay = 0.2,
  maxDelay = 2,
  minDuration = 2,
  maxDuration = 5,
  angle = 45,
  className,
}: MeteorsProps) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  const total = Math.max(1, Math.min(Math.trunc(number) || 20, 60));
  const delayMin = Math.max(0, minDelay);
  const delayMax = Math.max(delayMin, maxDelay);
  const durationMin = Math.max(0.1, minDuration);
  const durationMax = Math.max(durationMin, maxDuration);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden",
        className,
      )}
      style={{ "--angle": `${Number.isFinite(angle) ? angle : 45}deg` } as CSSProperties}
    >
      {Array.from({ length: total }, (_, i) => {
        const retardo = delayMin + pseudo(i + 1) * (delayMax - delayMin);
        const duracion = durationMin + pseudo(i + 101) * (durationMax - durationMin);
        return (
          <span
            key={i}
            className="animate-meteor absolute inline-block h-[2px] w-[2px] rounded-full bg-violet-200/80"
            style={{
              top: `${pseudo(i + 201) * 80}%`,
              left: `${pseudo(i + 301) * 100}%`,
              animationDelay: `${retardo}s`,
              animationDuration: `${duracion}s`,
            }}
          >
            <span className="absolute top-1/2 h-px w-14 -translate-y-1/2 bg-linear-to-r from-violet-300/70 to-transparent" />
          </span>
        );
      })}
    </div>
  );
}
