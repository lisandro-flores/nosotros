import { motion, useScroll } from "motion/react";
import { cn } from "../../utils/cn";

export interface ScrollProgressProps {
  className?: string;
}

/** Barra fija superior que refleja el progreso de lectura de la página. */
export function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-linear-to-r from-[#A78BFA] via-[#F472B6] to-[#F5C451]",
        className,
      )}
      style={{ scaleX: scrollYProgress }}
    />
  );
}
