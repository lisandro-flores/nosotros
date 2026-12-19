import { Play, Sparkles } from "lucide-react";
import {
  DURACION_FADE_OVERLAY_MS,
  ETIQUETA_PORTADA,
  SUBTITULO_PORTADA,
  TEXTO_BOTON_RECORRIDO,
  TEXTO_BOTON_SALTAR_INTRO,
  TEXTO_PROLOGO_TRANSICION,
  TITULO_PORTADA,
} from "../data/cumpleanos";
import { FOTOS_MARY } from "../data/maryFotos";
import type { Fase } from "../types";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";
import { DestellosDeFondo } from "./DestellosDeFondo";
import { AuroraText } from "./ui/AuroraText";
import { LightRays } from "./ui/LightRays";
import { Meteors } from "./ui/Meteors";
import { ShineBorder } from "./ui/ShineBorder";
import { ShimmerButton } from "./ui/ShimmerButton";
import { SparklesText } from "./ui/SparklesText";
import { SpinningText } from "./ui/SpinningText";

/**
 * ✨ OVERLAY DE APERTURA Y TRANSICIÓN CINEMATOGRÁFICA (FASES 1 → 2 → 3)
 * - Fase 1 ("bloqueado"): pantalla de bienvenida con medallón, título AuroraText y CTA del recorrido.
 * - Fase 2 ("transicionando"): prólogo breve en penumbra preparando el inicio de la carta.
 * - Fase 3 ("abierto"): fundido suave hacia el recorrido guiado.
 */
export function OverlayCumpleanos({
  fase,
  nivelAnimacion,
  onComenzar,
  onSaltarIntro,
  onAvanzarPrologo,
}: {
  fase: Fase;
  nivelAnimacion: NivelAnimacion;
  onComenzar: () => void;
  onSaltarIntro: () => void;
  onAvanzarPrologo?: () => void;
}) {
  const abierto = fase === "abierto";

  return (
    <div
      style={{ transitionDuration: `${DURACION_FADE_OVERLAY_MS}ms` }}
      className={`fondo-editorial fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-center transition-opacity ease-in-out ${
        abierto ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {nivelAnimacion === "high" && (
        <>
          <DestellosDeFondo count={14} />
          <LightRays count={7} color="rgba(167, 139, 250, 0.18)" className="z-0" />
          <Meteors number={10} className="z-0" />
        </>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.08) 42%, transparent 72%)",
        }}
      />

      {/* Fase 1: bienvenida */}
      <div
        className={`surface-glass relative z-10 mx-auto flex max-w-xl flex-col items-center rounded-2xl p-6 transition-[transform,opacity] duration-700 ease-out sm:p-8 ${
          fase === "bloqueado"
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <div className="relative mb-8 flex h-32 w-32 items-center justify-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(167, 139, 250, 0.34) 0%, rgba(139, 92, 246, 0.12) 48%, transparent 74%)",
            }}
          />
          {nivelAnimacion === "high" ? (
            <ShineBorder className="relative z-10 h-24 w-24 rounded-full border border-violet-300/30 bg-[#1B1130] p-1 shadow-[0_0_32px_rgba(139,92,246,0.32)]">
              <div className="h-full w-full overflow-hidden rounded-full">
                <img
                  src={FOTOS_MARY[0].src}
                  alt="Retrato de Mary"
                  width={FOTOS_MARY[0].w}
                  height={FOTOS_MARY[0].h}
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
            </ShineBorder>
          ) : (
            <div className="relative z-10 h-24 w-24 rounded-full border border-violet-300/30 bg-[#1B1130] p-1 shadow-[0_0_32px_rgba(139,92,246,0.32)]">
              <div className="h-full w-full overflow-hidden rounded-full">
                <img
                  src={FOTOS_MARY[0].src}
                  alt="Retrato de Mary"
                  width={FOTOS_MARY[0].w}
                  height={FOTOS_MARY[0].h}
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
          )}
          {nivelAnimacion === "high" && (
            <SpinningText
              duration={28}
              radius={59}
              className="absolute inset-0 z-20 size-32"
            >
              {"✦ HOY ES TU CUMPLEAÑOS · MARY · "}
            </SpinningText>
          )}
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-[#150E22] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#DDD6FE] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden />
          <span>{ETIQUETA_PORTADA}</span>
        </div>

        <p className="fuente-serif text-4xl leading-[1.12] font-bold tracking-tight text-[#F5F2FF] sm:text-5xl md:text-6xl">
          {nivelAnimacion === "high" ? (
            <SparklesText>
              <AuroraText>{TITULO_PORTADA}</AuroraText>
            </SparklesText>
          ) : (
            <AuroraText>{TITULO_PORTADA}</AuroraText>
          )}
        </p>

        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#C4B9DB] sm:text-lg">
          {SUBTITULO_PORTADA}
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          {nivelAnimacion === "high" ? (
            <ShimmerButton onClick={onComenzar}>
              <Play className="h-4 w-4 text-[#F5C451]" fill="currentColor" aria-hidden />
              <span>{TEXTO_BOTON_RECORRIDO}</span>
            </ShimmerButton>
          ) : (
            <button
              type="button"
              onClick={onComenzar}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-violet-300/30 bg-[#1B1130] px-7 py-3.5 text-sm font-semibold text-[#F5F2FF] shadow-lg shadow-black/50 transition hover:border-violet-200/55 active:scale-[0.98] touch-manipulation sm:text-base"
            >
              <Play className="h-4 w-4 text-[#F5C451]" fill="currentColor" aria-hidden />
              <span>{TEXTO_BOTON_RECORRIDO}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onSaltarIntro}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-violet-300/20 bg-[#150E22] px-5 py-2.5 text-sm font-medium text-[#C4B9DB] transition hover:border-violet-300/45 hover:text-[#F5F2FF] active:scale-95 touch-manipulation"
          >
            {TEXTO_BOTON_SALTAR_INTRO}
          </button>
        </div>
      </div>

      {/* Fase 2: susurro en penumbra (omitible al tocar) */}
      <div
        aria-live="polite"
        className={`absolute inset-0 flex flex-col items-center justify-center gap-7 px-8 sm:px-12 transition-opacity duration-700 ease-in-out ${
          fase === "transicionando"
            ? "pointer-events-auto opacity-100 delay-200"
            : "pointer-events-none opacity-0"
        }`}
        onClick={fase === "transicionando" ? onAvanzarPrologo : undefined}
      >
        <p className="fuente-serif max-w-md text-2xl leading-relaxed text-[#DDD6FE] italic sm:max-w-xl sm:text-3xl md:text-4xl">
          “{TEXTO_PROLOGO_TRANSICION}”
        </p>
        {onAvanzarPrologo && fase === "transicionando" && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAvanzarPrologo();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-violet-300/25 bg-[#150E22] px-5 py-2 text-xs font-medium text-[#C4B9DB] transition hover:border-violet-300/50 hover:text-[#F5F2FF] active:scale-95 touch-manipulation"
          >
            Toca para continuar
          </button>
        )}
      </div>
    </div>
  );
}
