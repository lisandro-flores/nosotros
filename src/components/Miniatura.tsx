import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { FotoAlbum } from "../types";

/** Miniatura del álbum con marco amatista nocturno y carga suave */
export function Miniatura({
  foto,
  etiqueta = "Ver foto en grande",
  onAbrir,
}: {
  foto: FotoAlbum;
  etiqueta?: string;
  onAbrir: () => void;
}) {
  const [cargada, setCargada] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onAbrir}
      aria-label={etiqueta}
      whileHover={reduceMotion ? undefined : { scale: 1.01 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="block w-full overflow-hidden rounded-xl bg-[#171026] shadow-lg shadow-black/55 ring-1 ring-violet-300/18 transition-shadow hover:ring-violet-300/45 touch-manipulation"
      style={{ aspectRatio: `${foto.w} / ${foto.h}` }}
    >
      <img
        src={foto.thumb}
        width={foto.w}
        height={foto.h}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={() => setCargada(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          foto.orientacion === "vertical" ? "object-[50%_22%]" : "object-center"
        } ${cargada ? "opacity-100" : "opacity-0"}`}
      />
    </motion.button>
  );
}
