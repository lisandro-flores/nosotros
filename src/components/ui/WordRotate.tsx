import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionProps,
} from "motion/react";
import { cn } from "../../utils/cn";

export interface WordRotateProps {
  words: string[];
  duration?: number;
  motionProps?: MotionProps;
  className?: string;
}

/** Rota frases en vertical. Nunca renderiza un encabezado: solo un <span>. */
export function WordRotate({
  words,
  duration = 2500,
  motionProps,
  className,
}: WordRotateProps) {
  const reduceMotion = useReducedMotion();
  const seguras = words.length > 0 ? words : [""];
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (reduceMotion || seguras.length <= 1) return;
    const intervalo = Math.max(400, Number.isFinite(duration) ? duration : 2500);
    const id = setInterval(
      () => setIndice((actual) => (actual + 1) % seguras.length),
      intervalo,
    );
    return () => clearInterval(id);
  }, [duration, reduceMotion, seguras.length]);

  if (reduceMotion) {
    return <span className={className}>{seguras[0]}</span>;
  }

  const indiceSeguro = indice % seguras.length;
  const palabra = seguras[indiceSeguro];

  return (
    <span className={cn("relative inline-block", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={`${palabra}-${indiceSeguro}`}
          className="inline-block"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          {...motionProps}
        >
          {palabra}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
