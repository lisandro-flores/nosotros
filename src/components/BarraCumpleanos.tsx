import { motion, useScroll } from "motion/react";
import {
  ArrowLeft,
  Camera,
  Film,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { SeccionCumpleanos, Vista } from "../types";
import type { NivelAnimacion } from "../hooks/useNivelAnimacion";

const CAPITULOS: { id: SeccionCumpleanos; label: string }[] = [
  { id: "mensaje", label: "Carta" },
  { id: "especial", label: "Lo especial" },
  { id: "recuerdos", label: "Recuerdos" },
  { id: "deseo", label: "Deseo" },
];

const NIVELES_ANIMACION: readonly NivelAnimacion[] = ["high", "low", "none"];

/**
 * 🎛️ HUD FLOTANTE DEL RECORRIDO (AMATISTA NOCTURNA)
 * - Barra de progreso violeta-champán superior
 * - Control de sonido, navegación de capítulos (md+), Reiniciar, Modo Cine/Manual y Álbum
 * - Controles >= 44px y compactos para caber holgadamente en 360px
 */
export function BarraCumpleanos({
  abierto,
  vista,
  seccionActiva,
  silenciado,
  modoAuto,
  nivelAnimacion,
  reduceMotion = false,
  onAlternarSonido,
  onAlternarModoAuto,
  onCambiarVista,
  onReiniciar,
  onIrASeccion,
  onCambiarNivelAnimacion,
}: {
  abierto: boolean;
  vista: Vista;
  seccionActiva: SeccionCumpleanos;
  silenciado: boolean;
  modoAuto: boolean;
  nivelAnimacion: NivelAnimacion;
  reduceMotion?: boolean;
  onAlternarSonido: () => void;
  onAlternarModoAuto: () => void;
  onCambiarVista: (vista: Vista) => void;
  onReiniciar: () => void;
  onIrASeccion: (seccion: SeccionCumpleanos) => void;
  onCambiarNivelAnimacion: (nivel: NivelAnimacion) => void;
}) {
  const { scrollYProgress } = useScroll();
  const indiceNivel = NIVELES_ANIMACION.indexOf(nivelAnimacion);
  const siguienteNivel =
    NIVELES_ANIMACION[(indiceNivel + 1) % NIVELES_ANIMACION.length] ?? "high";
  const etiquetaNivel =
    nivelAnimacion === "high" ? "Vidrio" : nivelAnimacion === "low" ? "Bajas" : "Ninguna";
  const etiquetaSiguiente =
    siguienteNivel === "high" ? "Vidrio" : siguienteNivel === "low" ? "Bajas" : "Ninguna";

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#F5C451]"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        aria-hidden={!abierto}
        inert={!abierto ? true : undefined}
        style={{ paddingTop: "max(0.6rem, env(safe-area-inset-top))" }}
        className={`surface-glass fixed inset-x-0 top-0 z-40 border-b border-violet-300/15 transition-[transform,opacity] duration-500 ${
          abierto ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-2 px-3 py-2 sm:px-6 ${
            vista === "album" ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          {/* Izquierda: Sonido */}
          <button
            type="button"
            onClick={onAlternarSonido}
            aria-label={silenciado ? "Activar efectos de sonido" : "Silenciar efectos de sonido"}
            aria-pressed={!silenciado}
            title={silenciado ? "Sonido silenciado" : "Efectos de sonido activos"}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-violet-300/20 bg-[#150E22]/90 px-2.5 sm:px-3.5 text-xs font-medium text-[#C4B9DB] shadow-sm transition hover:border-violet-300/45 hover:text-[#F5F2FF] active:scale-95 touch-manipulation"
          >
            {silenciado ? (
              <VolumeX className="h-4 w-4 text-[#A79AC2]" aria-hidden />
            ) : (
              <Volume2 className="h-4 w-4 text-[#F5C451]" aria-hidden />
            )}
            <span className="hidden sm:inline">{silenciado ? "Pausa" : "Sonido"}</span>
          </button>

          {/* Centro (md+): Capítulos del recorrido */}
          {vista === "celebracion" && (
            <nav
              aria-label="Capítulos del recorrido"
              className="hidden md:flex items-center gap-1 rounded-full border border-violet-300/18 bg-[#150E22] p-1"
            >
              {CAPITULOS.map((cap) => {
                const activo = seccionActiva === cap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => onIrASeccion(cap.id)}
                    className={`min-h-11 rounded-full px-3.5 py-2 text-xs font-medium transition touch-manipulation ${
                      activo
                        ? "bg-[#8B5CF6] text-[#F5F2FF] font-semibold shadow-sm shadow-violet-950/50"
                        : "text-[#C4B9DB] hover:bg-white/[0.06] hover:text-[#F5F2FF]"
                    }`}
                  >
                    {cap.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Derecha: Reiniciar, Modo Cine/Manual y Álbum */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {vista === "celebracion" && (
              <>
                <button
                  type="button"
                  onClick={onReiniciar}
                  aria-label="Reiniciar recorrido"
                  title="Reiniciar recorrido desde el principio"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-violet-300/20 bg-[#150E22]/90 px-2.5 sm:px-3 text-xs font-medium text-[#C4B9DB] shadow-sm transition hover:border-violet-300/45 hover:text-[#F5F2FF] active:scale-95 touch-manipulation"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden />
                  <span className="hidden sm:inline">Reiniciar</span>
                </button>

                <button
                  type="button"
                  onClick={onAlternarModoAuto}
                  disabled={Boolean(reduceMotion)}
                  aria-pressed={modoAuto && !reduceMotion}
                  title={
                    reduceMotion
                      ? "Modo Cine desactivado por la preferencia de movimiento actual"
                      : modoAuto
                        ? "Modo Cine activo: avance automático (toca para modo manual)"
                        : "Modo manual activo (toca para activar Modo Cine)"
                  }
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-xs font-medium shadow-sm transition touch-manipulation ${
                    reduceMotion
                      ? "cursor-not-allowed border-violet-300/15 bg-[#150E22]/60 text-[#A79AC2] opacity-60"
                      : modoAuto
                        ? "border-violet-300/45 bg-violet-900/55 text-[#DDD6FE] hover:bg-violet-900/75 active:scale-95"
                        : "border-violet-300/20 bg-[#150E22]/90 text-[#C4B9DB] hover:border-violet-300/45 hover:text-[#F5F2FF] active:scale-95"
                  }`}
                >
                  <Film
                    className={`h-3.5 w-3.5 ${
                      modoAuto && !reduceMotion ? "text-[#F5C451]" : "text-[#A79AC2]"
                    }`}
                    aria-hidden
                  />
                  <span>{modoAuto && !reduceMotion ? "Cine" : "Manual"}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => onCambiarNivelAnimacion(siguienteNivel)}
              aria-label={`Nivel de animaciones: ${etiquetaNivel}. Cambiar a ${etiquetaSiguiente}`}
              title={`Nivel de animaciones: ${etiquetaNivel}. Toca para cambiar a ${etiquetaSiguiente}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-violet-300/20 bg-[#150E22] px-2.5 text-xs font-medium text-[#DDD6FE] shadow-sm transition hover:border-violet-300/45 hover:text-[#F5F2FF] active:scale-95 touch-manipulation sm:px-3"
            >
              <Sparkles className="h-4 w-4 text-[#F5C451]" aria-hidden />
              <span className="hidden sm:inline">{etiquetaNivel}</span>
            </button>

            <button
              type="button"
              onClick={() => onCambiarVista(vista === "celebracion" ? "album" : "celebracion")}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-violet-300/25 bg-[#150E22]/90 px-3 text-xs font-semibold text-[#F5F2FF] shadow-sm transition hover:border-violet-300/50 hover:bg-[#1F1534] active:scale-95 touch-manipulation"
            >
              {vista === "celebracion" ? (
                <>
                  <Camera className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden />
                  <span>Álbum</span>
                </>
              ) : (
                <>
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden />
                  <span>Recorrido</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
