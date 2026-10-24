import { useState } from "react";
import { recurso } from "../utils/ruta";
import type { FotoAlbum } from "../types";

/** Miniatura del álbum: aparece con fade suave cuando termina de cargar */
export function Miniatura({ foto, onAbrir }: { foto: FotoAlbum; onAbrir: () => void }) {
  const [cargada, setCargada] = useState(false);

  return (
    <button
      type="button"
      onClick={onAbrir}
      aria-label="Ver foto en grande"
      className="block w-full overflow-hidden rounded-xl bg-gradient-to-br from-stone-900 to-rose-950/60 shadow-lg shadow-black/40 ring-1 ring-white/10 transition active:scale-[0.97]"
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
        className={`h-full w-full object-cover transition-opacity duration-700 ${cargada ? "opacity-100" : "opacity-0"}`}
      />
    </button>
  );
}

