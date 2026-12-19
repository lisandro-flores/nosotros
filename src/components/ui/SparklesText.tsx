import { useMemo, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../utils/cn";

export interface SparklesTextProps {
  children: ReactNode;
  className?: string;
  sparklesCount?: number;
  colors?: { first: string; second: string };
}

interface Sparkle {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const COLORES_PREDETERMINADOS: { first: string; second: string } = {
  first: "#A78BFA",
  second: "#F5C451",
};

/** Posiciones deterministas (ángulo dorado) para evitar parpadeos entre renders. */
function construirSparkles(count: number, first: string, second: string): Sparkle[] {
  const total = Math.max(1, Math.min(Math.trunc(count) || 10, 40));
  return Array.from({ length: total }, (_, i) => {
    const angulo = i * 2.399963;
    const radio = 34 + (i % 5) * 8;
    return {
      left: `${50 + Math.cos(angulo) * radio}%`,
      top: `${50 + Math.sin(angulo) * radio * 0.62}%`,
      size: 6 + (i % 4) * 2,
      delay: (i % 7) * 0.22,
      duration: 1.6 + (i % 5) * 0.3,
      color: i % 2 === 0 ? first : second,
    };
  });
}

/**
 * Texto rodeado de estrellas SVG sutiles, en tonos amatista y champán.
 * La raíz es un <span> para poder usarse dentro de encabezados sin HTML inválido.
 */
export function SparklesText({
  children,
  className,
  sparklesCount = 10,
  colors = COLORES_PREDETERMINADOS,
}: SparklesTextProps) {
  const reduceMotion = useReducedMotion();
  const { first, second } = colors;
  const sparkles = useMemo(
    () => construirSparkles(sparklesCount, first, second),
    [sparklesCount, first, second],
  );

  return (
    <span className={cn("relative inline-block isolate", className)}>
      <span className="relative z-10">{children}</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
        {sparkles.map((sparkle, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            className="absolute"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: sparkle.size,
              height: sparkle.size,
              x: "-50%",
              y: "-50%",
            }}
            initial={
              reduceMotion
                ? { opacity: 0.38, scale: 0.9 }
                : { opacity: 0, scale: 0.4, rotate: 0 }
            }
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0, 1, 0], scale: [0.4, 1, 0.4], rotate: [0, 90, 180] }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: sparkle.duration,
                    delay: sparkle.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            <path
              d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
              fill={sparkle.color}
            />
          </motion.svg>
        ))}
      </span>
    </span>
  );
}
