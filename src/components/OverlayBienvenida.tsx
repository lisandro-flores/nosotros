import { Heart } from "lucide-react";
import {
  DURACION_FADE_OVERLAY_MS,
  TEXTO_BIENVENIDA,
  TEXTO_BOTON_BIENVENIDA,
  TEXTO_PROLOGO_TRANSICION,
} from "../data/carta";
import { TEXTO_KICKER_BIENVENIDA } from "../data/textos";
import type { Fase } from "../types";
import { CorazonesDeFondo } from "./CorazonesDeFondo";

/**
 * 💌 OVERLAY DE BIENVENIDA Y TRANSICIÓN DE APERTURA (FASES 1 Y 2)
 * - Fase 1: Latido con mensaje de bienvenida y botón "Abrir nuestra historia"
 * - Fase 2: Susurro íntimo en penumbra con música fade-in preparando la atmósfera
 * - Fase 3: Desvanecimiento suave de cine hacia la carta
 */
export function OverlayBienvenida({
  fase,
  onAbrirCarta,
}: {
  fase: Fase;
  onAbrirCarta: () => void;
}) {
  const abierto = fase === "abierto";

  return (
    <div
      style={{ transitionDuration: `${DURACION_FADE_OVERLAY_MS}ms` }}
      className={`fondo-terciopelo fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-8 text-center transition-opacity ease-in-out ${
        abierto ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Corazones flotantes en la pantalla de bienvenida */}
      <CorazonesDeFondo count={14} />
      <div aria-hidden className="absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-500/10 blur-3xl" />

      {/* Fase 1: contenido de bienvenida (se desvanece en la fase 2) */}
      <div
        className={`relative flex flex-col items-center max-w-lg mx-auto transition-all duration-1200 ease-in-out ${
          fase === "bloqueado" ? "scale-100 opacity-100 blur-0" : "pointer-events-none scale-95 opacity-0 blur-sm"
        }`}
      >
        <Heart
          className="animar-latido mb-8 h-16 w-16 sm:h-20 sm:w-20 text-rose-500 drop-shadow-[0_0_18px_rgba(244,63,94,0.85)]"
          fill="currentColor"
          strokeWidth={0}
          aria-hidden
        />
        <p className="mb-3 text-xs font-medium tracking-[0.28em] text-amber-200/80 uppercase">
          {TEXTO_KICKER_BIENVENIDA}
        </p>
        <p className="fuente-serif max-w-sm sm:max-w-md text-xl sm:text-2xl md:text-3xl leading-relaxed text-stone-200">
          {TEXTO_BIENVENIDA}
        </p>
        <button
          type="button"
          onClick={onAbrirCarta}
          className="brillo-boton mt-10 sm:mt-12 inline-flex min-h-14 items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-8 py-4 text-lg sm:text-xl font-medium text-white transition active:scale-95"
        >
          <Heart className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
          {TEXTO_BOTON_BIENVENIDA}
        </button>
      </div>

      {/* Fase 2: susurro de bienvenida antes de desplegar la carta */}
      <div
        aria-live="polite"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center px-8 sm:px-12 transition-opacity duration-1200 ease-in-out ${
          fase === "transicionando" ? "opacity-100 delay-700" : "opacity-0"
        }`}
      >
        <p className="fuente-serif brillo-texto max-w-sm sm:max-w-xl text-2xl sm:text-3xl md:text-4xl leading-relaxed text-amber-100 italic">
          “{TEXTO_PROLOGO_TRANSICION}”
        </p>
      </div>
    </div>
  );
}
