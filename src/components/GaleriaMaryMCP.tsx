import { Camera, Images, Sparkles } from "lucide-react";
import { FOTOS_MARY } from "../data/maryFotos";
import {
  SECCION_RECUERDOS_ETIQUETA,
  SECCION_RECUERDOS_SUBTITULO,
  SECCION_RECUERDOS_TITULO,
  TEXTO_ABRIR_ALBUM,
} from "../data/cumpleanos";
import { Aparecer } from "./Aparecer";
import { MazoFotosMary } from "./MazoFotosMary";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { GlareHover } from "./ui/GlareHover";
import { Lens } from "./ui/Lens";
import { Marquee } from "./ui/Marquee";
import { ShineBorder } from "./ui/ShineBorder";

const indiceDestacada = Math.max(0, FOTOS_MARY.findIndex((foto) => foto.destacada));
const fotoDestacada = FOTOS_MARY[indiceDestacada];

export function GaleriaMaryMCP({
  onAbrirFoto,
  onAbrirAlbum,
  nivelAnimacion,
}: {
  onAbrirFoto: (indice: number) => void;
  onAbrirAlbum: () => void;
  nivelAnimacion: NivelAnimacion;
}) {
  const miniaturas = FOTOS_MARY.map((foto, indice) => (
    <GlareHover
      key={foto.id}
      className="surface-solid w-36 shrink-0 snap-start rounded-2xl p-1 sm:w-44"
      color="#FDE68A"
      opacity={0.24}
    >
      <button
        type="button"
        onClick={() => onAbrirFoto(indice)}
        aria-label={`Abrir foto ${indice + 1}: ${foto.titulo}`}
        className="block w-full overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451] touch-manipulation"
      >
        <div
          className={`w-full overflow-hidden ${foto.orientacion === "horizontal" ? "aspect-video" : "aspect-[3/4]"}`}
        >
          <img
            src={foto.thumb}
            alt=""
            loading="lazy"
            className={`h-full w-full object-cover ${
              foto.orientacion === "vertical" ? "object-[50%_22%]" : "object-center"
            }`}
          />
        </div>
        <span className="block truncate px-2.5 py-2 text-xs font-semibold text-[#DDD6FE]">
          {foto.etiqueta}
        </span>
      </button>
    </GlareHover>
  ));

  return (
    <section id="seccion-recuerdos" className="min-w-0 overflow-hidden py-12 sm:py-16">
      <Aparecer className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/22 bg-[#1F1534] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#DDD6FE] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
          {SECCION_RECUERDOS_ETIQUETA}
        </span>
        <h2 className="fuente-serif mt-3 text-3xl font-bold text-[#F5F2FF] sm:text-4xl">
          {SECCION_RECUERDOS_TITULO}
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#C4B9DB] sm:text-base">
          {SECCION_RECUERDOS_SUBTITULO}
        </p>
      </Aparecer>

      <Aparecer className="relative mx-auto mb-12 max-w-3xl px-1 sm:mb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-8 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, rgba(139, 92, 246, 0.08) 48%, transparent 76%)",
          }}
        />
        <div className="surface-solid relative z-10 rounded-2xl p-1.5 shadow-2xl shadow-black/50">
          <Lens
            ariaLabel={`Ampliación de ${fotoDestacada.titulo}`}
            lensSize={170}
            zoomFactor={1.45}
            defaultPosition={{ x: 250, y: 180 }}
          >
            <button
              type="button"
              onClick={() => onAbrirFoto(indiceDestacada)}
              aria-label={`Abrir foto destacada: ${fotoDestacada.titulo}`}
              className="group relative block w-full overflow-hidden rounded-[1.3rem] bg-[#0D0917] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451] touch-manipulation"
            >
              <div className="aspect-[4/3] max-h-[34rem] w-full overflow-hidden sm:aspect-[16/8]">
                <img
                  src={fotoDestacada.src}
                  alt={fotoDestacada.titulo}
                  width={fotoDestacada.w}
                  height={fotoDestacada.h}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] ${
                    fotoDestacada.orientacion === "vertical" ? "object-[50%_22%]" : "object-center"
                  }`}
                />
              </div>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0714]/95 via-[#0B0714]/75 to-transparent px-5 pb-5 pt-14 sm:px-8 sm:pb-7">
                <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#FDE68A] uppercase">
                  <Camera className="h-4 w-4" aria-hidden />
                  {fotoDestacada.etiqueta}
                </span>
                <span className="fuente-serif mt-1 block text-xl font-bold text-white sm:text-2xl">
                  {fotoDestacada.titulo}
                </span>
                <span className="mt-1 block max-w-2xl text-sm leading-relaxed text-[#F5F2FF]/90">
                  {fotoDestacada.pie}
                </span>
              </span>
            </button>
          </Lens>
          {nivelAnimacion === "high" && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <ShineBorder className="h-full w-full rounded-2xl" />
            </div>
          )}
        </div>
      </Aparecer>

      <div data-parada-foto="0" className="mx-auto min-w-0 max-w-3xl">
        <Aparecer className="mb-6 text-center">
          <h3 className="fuente-serif text-2xl font-bold text-[#F5F2FF] sm:text-3xl">
            Un mazo de momentos
          </h3>
          <p className="mt-2 text-sm text-[#C4B9DB]">
            Arrastra las fotos o usa las flechas para recorrerlas.
          </p>
        </Aparecer>
        <MazoFotosMary onAbrirFoto={onAbrirFoto} nivelAnimacion={nivelAnimacion} />
      </div>

      <Aparecer className="mt-16">
        <h3 className="fuente-serif mb-4 text-center text-xl font-bold text-[#F5F2FF] sm:text-2xl">
          Un vistazo a toda la galería
        </h3>
        <div
          className="relative min-w-0"
          style={{ maskImage: "linear-gradient(to right, transparent, black 7%, black 93%, transparent)" }}
        >
          {nivelAnimacion === "high" ? (
            <Marquee pauseOnHover className="py-3" repeat={3}>
              {miniaturas}
            </Marquee>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
              {miniaturas}
            </div>
          )}
        </div>
      </Aparecer>

      <div className="mt-9 flex justify-center">
        <button
          type="button"
          onClick={onAbrirAlbum}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-amber-200/35 bg-[#F5C451] px-6 py-3 text-sm font-bold text-[#0B0714] shadow-lg shadow-black/35 transition hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] active:scale-95 touch-manipulation"
        >
          <Images className="h-4 w-4" aria-hidden />
          <span>{TEXTO_ABRIR_ALBUM} ({FOTOS_MARY.length})</span>
        </button>
      </div>
    </section>
  );
}
