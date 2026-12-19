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
import { BlurFade } from "./ui/BlurFade";
import { GlareHover } from "./ui/GlareHover";

/** Álbum completo por capítulos en paleta amatista nocturna */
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
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-violet-300/22 bg-[#171026] px-4 py-2 text-sm font-medium text-[#F5F2FF] shadow-lg shadow-black/45 transition hover:border-violet-300/45 hover:bg-[#23183A] active:scale-95 touch-manipulation"
        >
          <ArrowLeft className="h-4 w-4 text-[#F5C451]" aria-hidden />
          <span>{TEXTO_VOLVER_CELEBRACION}</span>
        </button>
      </div>

      <Aparecer className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/22 bg-[#1F1534] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#DDD6FE] uppercase">
          <Camera className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
          <span>{FOTOS_PLANAS.length} momentos</span>
        </span>
        <h1 className="fuente-serif mt-3 text-3xl font-bold text-[#F5F2FF] sm:text-4xl">
          {TEXTO_ALBUM_TITULO}
        </h1>
        <p className="fuente-manuscrita mt-1.5 text-2xl text-[#C4B5FD] sm:text-3xl">
          {TEXTO_ALBUM_SUBTITULO}
        </p>
      </Aparecer>

      <div className="space-y-16">
        {ALBUM.map((cap, c) => (
          <div key={cap.titulo}>
            <Aparecer className="mb-6 text-center">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FDE68A]/90 uppercase">
                {cap.fecha}
              </span>
              <h2 className="fuente-serif mt-1 text-2xl font-bold text-[#F5F2FF] sm:text-3xl">
                {cap.titulo}
              </h2>
              <p className="mt-1 text-sm text-[#C4B9DB] sm:text-base">{cap.frase}</p>
            </Aparecer>

            <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 md:columns-4 lg:gap-5">
              {cap.fotos.map((foto, i) => (
                <BlurFade key={foto.id} inView className="mb-3 break-inside-avoid sm:mb-4">
                  <GlareHover
                    className="surface-solid rounded-2xl p-1"
                    color="#FDE68A"
                    opacity={0.2}
                  >
                    <Miniatura
                      foto={foto}
                      etiqueta={`Ver foto ${foto.id}: ${foto.titulo}`}
                      onAbrir={() => onAbrir(INICIO_CAPITULO[c] + i)}
                    />
                  </GlareHover>
                </BlurFade>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <button
          type="button"
          onClick={onVolver}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet-300/22 bg-[#171026] px-6 py-3 text-sm font-semibold text-[#F5F2FF] shadow-lg shadow-black/45 transition hover:border-violet-300/45 hover:bg-[#23183A] active:scale-95 touch-manipulation"
        >
          <ArrowLeft className="h-4 w-4 text-[#F5C451]" aria-hidden />
          <span>{TEXTO_VOLVER_CELEBRACION}</span>
        </button>
      </div>
    </section>
  );
}
