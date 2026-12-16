import { motion, useScroll } from "motion/react";
import { ArrowLeft, Cake, Camera, Volume2, VolumeX } from "lucide-react";
import { NOMBRE_FESTEJADA } from "../data/cumpleanos";
import type { SeccionCumpleanos, Vista } from "../types";

const CAPITULOS: { id: Exclude<SeccionCumpleanos, "portada">; label: string }[] = [
  { id: "mensaje", label: "Carta" },
  { id: "especial", label: "Lo especial" },
  { id: "recuerdos", label: "Recuerdos" },
  { id: "deseo", label: "Deseo" },
];

/**
 * 🎛️ BARRA SUPERIOR EDITORIAL DE CUMPLEAÑOS
 * - Progreso sutil de lectura en oro miel / coral
 * - Navegación rápida en md+ para mantener 360px despejado y sin overflow
 * - Controles táctiles (>= 44px) de sonido y acceso al álbum
 */
export function BarraCumpleanos({
  vista,
  seccionActiva,
  silenciado,
  onAlternarSonido,
  onCambiarVista,
  onIrASeccion,
}: {
  vista: Vista;
  seccionActiva: SeccionCumpleanos;
  silenciado: boolean;
  onAlternarSonido: () => void;
  onCambiarVista: (vista: Vista) => void;
  onIrASeccion: (seccion: SeccionCumpleanos) => void;
}) {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#D97706] via-[#D95D39] to-[#4B7F6E]"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        style={{ paddingTop: "max(0.65rem, env(safe-area-inset-top))" }}
        className="fixed inset-x-0 top-0 z-40 border-b border-amber-900/10 bg-[#FCF8F2]/88 backdrop-blur-md"
      >
        <div
          className={`mx-auto flex items-center justify-between gap-2 px-3 py-2 sm:px-6 ${
            vista === "album" ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          {/* Marca editorial compacta */}
          <button
            type="button"
            onClick={() => {
              if (vista === "album") {
                onCambiarVista("celebracion");
              } else {
                onIrASeccion("portada");
              }
            }}
            className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-full border border-amber-900/12 bg-white/85 px-3.5 text-xs sm:text-sm font-medium text-[#1F1812] shadow-xs transition hover:border-amber-700/30 active:scale-95 touch-manipulation"
            aria-label="Ir al inicio de la felicitación"
          >
            <Cake className="h-4 w-4 shrink-0 text-[#D95D39]" aria-hidden />
            <span className="truncate font-semibold tracking-tight">
              Cumpleaños · {NOMBRE_FESTEJADA}
            </span>
          </button>

          {/* Navegación de capítulos solo en tablet/escritorio para evitar saturación en móvil */}
          {vista === "celebracion" && (
            <nav
              aria-label="Secciones de la felicitación"
              className="hidden md:flex items-center gap-1 rounded-full border border-amber-900/10 bg-white/80 p-1 shadow-xs"
            >
              {CAPITULOS.map((cap) => {
                const activo = seccionActiva === cap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => onIrASeccion(cap.id)}
                    className={`min-h-9 rounded-full px-3 py-1.5 text-xs font-medium transition touch-manipulation ${
                      activo
                        ? "bg-[#1F1812] text-[#FCF8F2] shadow-xs"
                        : "text-[#5C4D41] hover:bg-amber-900/5 hover:text-[#1F1812]"
                    }`}
                  >
                    {cap.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Controles derechos */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onAlternarSonido}
              aria-label={silenciado ? "Activar efectos de sonido" : "Silenciar efectos de sonido"}
              aria-pressed={!silenciado}
              title={silenciado ? "Sonido silenciado" : "Efectos de sonido activos"}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-amber-900/12 bg-white/85 px-2.5 text-[#5C4D41] shadow-xs transition hover:border-amber-700/30 hover:text-[#1F1812] active:scale-95 touch-manipulation"
            >
              {silenciado ? (
                <VolumeX className="h-4 w-4 text-[#5C4D41]" aria-hidden />
              ) : (
                <Volume2 className="h-4 w-4 text-[#9A5B13]" aria-hidden />
              )}
            </button>

            <button
              type="button"
              onClick={() => onCambiarVista(vista === "celebracion" ? "album" : "celebracion")}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-amber-900/15 bg-white/90 px-3.5 text-xs sm:text-sm font-medium text-[#1F1812] shadow-xs transition hover:border-amber-700/35 hover:bg-amber-50/70 active:scale-95 touch-manipulation"
            >
              {vista === "celebracion" ? (
                <>
                  <Camera className="h-4 w-4 shrink-0 text-[#9A5B13]" aria-hidden />
                  <span>Álbum</span>
                </>
              ) : (
                <>
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[#9A5B13]" aria-hidden />
                  <span>Inicio</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
