import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { recurso } from "../utils/ruta";
import type { FotoAlbum } from "../types";

/** Miniatura del álbum con marco nocturno y carga suave */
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
      className="block w-full overflow-hidden rounded-xl bg-[#141824] shadow-lg shadow-black/50 ring-1 ring-amber-200/15 transition-shadow hover:ring-amber-300/45 touch-manipulation"
      style={{ aspectRatio: `${foto.w} / ${foto.h}` }}
    >
      <img
        src={recurso(`album/thumbs/${foto.id}.webp`)}
        width={foto.w}
        height={foto.h}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={() => setCargada(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          cargada ? "opacity-100" : "opacity-0"
        }`}
      />
    </motion.button>
  );
}
