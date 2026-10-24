import { ArrowLeft, Camera } from "lucide-react";
import {
  ALBUM,
  FOTOS_PLANAS,
  INICIO_CAPITULO,
  TEXTO_ALBUM_SUBTITULO,
  TEXTO_ALBUM_TITULO,
  TEXTO_VOLVER_CARTA,
} from "../data/album";
import { Aparecer } from "./Aparecer";
import { Miniatura } from "./Miniatura";

/** Álbum en su propia sección independiente: capítulos con collage y botón para volver a la carta */
export function AlbumSeccion({
  onAbrir,
  onVolver,
}: {
  onAbrir: (indice: number) => void;
  onVolver: () => void;
}) {
  return (
    <section className="animar-cambio-texto py-6">
      <div className="mb-8 flex justify-start">
        <button
          type="button"
          onClick={onVolver}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-stone-900/70 px-4 py-2 text-sm text-stone-200 backdrop-blur-sm transition active:scale-95 active:bg-stone-800"
        >
          <ArrowLeft className="h-4 w-4 text-amber-400" aria-hidden />
          {TEXTO_VOLVER_CARTA}
        </button>
      </div>

      <Aparecer className="mb-12 text-center">
        <Camera className="mx-auto mb-3 h-5 w-5 sm:h-6 sm:w-6 text-amber-400" aria-hidden />
        <h2 className="fuente-serif text-3xl sm:text-4xl text-stone-100">{TEXTO_ALBUM_TITULO}</h2>
        <p className="fuente-manuscrita mt-1 text-2xl sm:text-3xl text-amber-400/90">{TEXTO_ALBUM_SUBTITULO}</p>
        <p className="mt-3 text-xs tracking-[0.2em] text-stone-400 uppercase">{FOTOS_PLANAS.length} momentos</p>
      </Aparecer>

      <div className="space-y-16">
        {ALBUM.map((cap, c) => (
          <div key={cap.titulo}>
            <Aparecer className="mb-6 text-center">
              <span className="text-[0.7rem] sm:text-xs font-medium tracking-[0.2em] text-amber-400/90 uppercase">{cap.fecha}</span>
              <h3 className="fuente-serif mt-1 text-2xl sm:text-3xl text-stone-100">{cap.titulo}</h3>
              <p className="fuente-manuscrita mt-1 text-xl sm:text-2xl text-rose-300/90">{cap.frase}</p>
            </Aparecer>

            <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-4 gap-3 sm:gap-4 lg:gap-5">
              {cap.fotos.map((foto, i) => (
                <Aparecer key={foto.id} delay={(i % 2) * 120} className="mb-3 sm:mb-4 break-inside-avoid">
                  <Miniatura foto={foto} onAbrir={() => onAbrir(INICIO_CAPITULO[c] + i)} />
                </Aparecer>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <button
          type="button"
          onClick={onVolver}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-stone-900/70 px-6 py-3 text-sm text-stone-200 transition active:scale-95 active:bg-stone-800"
        >
          <ArrowLeft className="h-4 w-4 text-amber-400" aria-hidden />
          {TEXTO_VOLVER_CARTA}
        </button>
      </div>
    </section>
  );
}

