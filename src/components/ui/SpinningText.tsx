import type { CSSProperties } from "react";
import { motion, MotionConfig } from "motion/react";
import { cn } from "../../utils/cn";

export interface SpinningTextProps {
  children: string;
  duration?: number;
  reverse?: boolean;
  radius?: number;
  className?: string;
  style?: CSSProperties;
}

/** Sello circular con las letras dispuestas por trigonometría CSS. */
export function SpinningText({
  children,
  duration = 10,
  reverse = false,
  radius = 45,
  className,
  style,
}: SpinningTextProps) {
  const letras = (children + " ").split("");
  const radio = Math.max(0, Number.isFinite(radius) ? radius : 45);
  const duracion = Math.max(0.1, Number.isFinite(duration) ? duration : 10);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn("relative flex size-24 items-center justify-center", className)}
        style={{ "--radius": `${radio}px`, ...style } as CSSProperties}
      >
        <span className="sr-only">{children}</span>
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          animate={{ rotate: reverse ? -360 : 360 }}
          transition={{ duration: duracion, ease: "linear", repeat: Infinity }}
        >
          {letras.map((letra, i) => {
            const angulo = (i * 360) / letras.length;
            return (
              <span
                key={i}
                className="absolute left-1/2 top-1/2 inline-block text-sm font-semibold text-[#DDD6FE]"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angulo}deg) translateY(calc(var(--radius) * -1))`,
                }}
              >
                {letra === " " ? "\u00A0" : letra}
              </span>
            );
          })}
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
