import type { CSSProperties, HTMLAttributes } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";

export interface LightRaysProps extends HTMLAttributes<HTMLDivElement> {
  count?: number;
  color?: string;
  blur?: number;
  speed?: number;
  length?: string;
  className?: string;
  style?: CSSProperties;
}

/** Rayos luminosos suaves que descienden en el fondo amatista. */
export function LightRays({
  count = 7,
  color = "rgba(167, 139, 250, 0.22)",
  blur = 36,
  speed = 14,
  length = "70vh",
  className,
  style,
  ...props
}: LightRaysProps) {
  const reduceMotion = useReducedMotion();
  const total = Math.max(1, Math.min(Math.trunc(count) || 7, 24));
  const duracion = Math.max(1, Number.isFinite(speed) ? speed : 14);
  const desenfoque = Math.max(0, Number.isFinite(blur) ? blur : 36);
  const ancho = Math.max(4, 100 / total);

  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden",
        className,
      )}
      style={style}
    >
      {Array.from({ length: total }, (_, i) => (
        <motion.div
          key={i}
          className="absolute top-0"
          style={
            {
              left: `${((i + 0.5) * 100) / total}%`,
              width: `${ancho}%`,
              height: length,
              x: "-50%",
              filter: `blur(${desenfoque}px)`,
              background: `linear-gradient(180deg, ${color}, transparent)`,
            } as CSSProperties
          }
          initial={{ y: "-100%" }}
          animate={reduceMotion ? undefined : { y: ["-100%", "100%"] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: duracion,
                  delay: (i / total) * duracion,
                  repeat: Infinity,
                  ease: "linear",
                }
          }
        />
      ))}
    </div>
  );
}
