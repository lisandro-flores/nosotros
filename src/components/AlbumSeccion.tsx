import { ArrowLeft, Camera } from "lucide-react";
import {
  ALBUM,
  FOTOS_PLANAS,
  INICIO_CAPITULO,
  TEXTO_ALBUM_SUBTITULO,
  TEXTO_ALBUM_TITULO,
  TEXTO_VOLVER_CELEBRACION,
} from "../data/cumpleanos";
import { Aparecer } from "./Aparecer";
import { Miniatura } from "./Miniatura";

/** Álbum completo por capítulos en paleta editorial cálida */
export function AlbumSeccion({
  onAbrir,
  onVolver,
}: {
  onAbrir: (indice: number) => void;
  onVolver: () => void;
}) {
  return (
    <section className="py-6 sm:py-10">
      <div className="mb-8 flex justify-start">
        <button
          type="button"
          onClick={onVolver}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-amber-900/18 bg-white px-4 py-2 text-sm font-medium text-[#1F1812] shadow-xs transition hover:border-amber-700/35 hover:bg-amber-50/70 active:scale-95 touch-manipulation"
        >
          <ArrowLeft className="h-4 w-4 text-[#9A5B13]" aria-hidden />
          <span>{TEXTO_VOLVER_CELEBRACION}</span>
        </button>
      </div>

      <Aparecer className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/20 bg-amber-100/65 px-3.5 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#8A4B08] uppercase">
          <Camera className="h-3.5 w-3.5 text-[#D95D39]" aria-hidden />
          <span>{FOTOS_PLANAS.length} momentos</span>
        </span>
        <h1 className="fuente-serif mt-3 text-3xl font-bold text-[#1F1812] sm:text-4xl">
          {TEXTO_ALBUM_TITULO}
        </h1>
        <p className="fuente-manuscrita mt-1.5 text-2xl text-[#9A5B13] sm:text-3xl">
          {TEXTO_ALBUM_SUBTITULO}
        </p>
      </Aparecer>

      <div className="space-y-16">
        {ALBUM.map((cap, c) => (
          <div key={cap.titulo}>
            <Aparecer className="mb-6 text-center">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#8A4B08] uppercase">
                {cap.fecha}
              </span>
              <h2 className="fuente-serif mt-1 text-2xl font-bold text-[#1F1812] sm:text-3xl">
                {cap.titulo}
              </h2>
              <p className="mt-1 text-sm text-[#5C4D41] sm:text-base">{cap.frase}</p>
            </Aparecer>

            <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 md:columns-4 lg:gap-5">
              {cap.fotos.map((foto, i) => (
                <Aparecer key={foto.id} delay={(i % 2) * 80} className="mb-3 break-inside-avoid sm:mb-4">
                  <Miniatura
                    foto={foto}
                    etiqueta={`Ver foto ${foto.id} de ${cap.titulo}`}
                    onAbrir={() => onAbrir(INICIO_CAPITULO[c] + i)}
                  />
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
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-amber-900/18 bg-white px-6 py-3 text-sm font-semibold text-[#1F1812] shadow-xs transition hover:border-amber-700/35 hover:bg-amber-50/70 active:scale-95 touch-manipulation"
        >
          <ArrowLeft className="h-4 w-4 text-[#9A5B13]" aria-hidden />
          <span>{TEXTO_VOLVER_CELEBRACION}</span>
        </button>
      </div>
    </section>
  );
}
