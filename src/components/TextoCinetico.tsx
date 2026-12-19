import { motion, useReducedMotion } from "motion/react";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";

interface TextoCineticoProps {
  texto: string;
  className?: string;
  delay?: number;
  nivelAnimacion: NivelAnimacion;
  as?: "h1" | "h2" | "p" | "span";
}

const variantesContenedor = {
  oculto: {},
  visible: {},
};

const variantesPalabra = {
  oculto: { y: "35%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function TextoCinetico({
  texto,
  className,
  delay = 0,
  nivelAnimacion,
  as = "p",
}: TextoCineticoProps) {
  const reduceMotion = useReducedMotion();
  const Elemento = motion[as];

  if (nivelAnimacion === "none" || reduceMotion) {
    const ElementoEstatico = as;
    return (
      <ElementoEstatico className={className} aria-label={texto}>
        {texto}
      </ElementoEstatico>
    );
  }

  if (nivelAnimacion === "low") {
    return (
      <Elemento
        className={className}
        aria-label={texto}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, delay }}
      >
        {texto}
      </Elemento>
    );
  }

  return (
    <Elemento
      className={className}
      aria-label={texto}
      variants={variantesContenedor}
      initial="oculto"
      animate="visible"
      transition={{ delayChildren: delay, staggerChildren: 0.028 }}
    >
      {texto.split(/\s+/).filter(Boolean).map((palabra, indice) => (
        <span
          key={`${palabra}-${indice}`}
          aria-hidden="true"
          className="mr-[0.28em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span className="inline-block" variants={variantesPalabra}>
            {palabra}
          </motion.span>
        </span>
      ))}
    </Elemento>
  );
}
