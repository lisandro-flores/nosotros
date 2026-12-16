import { useState } from "react";
import { recurso } from "../utils/ruta";
import type { FotoAlbum } from "../types";

/** Miniatura del álbum con marco cálido editorial y carga suave */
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

  return (
    <button
      type="button"
      onClick={onAbrir}
      aria-label={etiqueta}
      className="block w-full overflow-hidden rounded-xl bg-[#EFE4D4] shadow-md shadow-amber-950/10 ring-1 ring-amber-900/12 transition hover:ring-amber-700/35 active:scale-[0.97] touch-manipulation"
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
    </button>
  );
}
