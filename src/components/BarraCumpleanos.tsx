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
 * 🎛️ BARRA SUPERIOR NOCTURNA DE CUMPLEAÑOS
 * - Progreso sutil de lectura en oro champán / salvia luminosa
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
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#F5C451] via-[#FDE68A] to-[#34D399]"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        style={{ paddingTop: "max(0.65rem, env(safe-area-inset-top))" }}
        className="fixed inset-x-0 top-0 z-40 border-b border-amber-200/12 bg-[#090B10]/82 backdrop-blur-xl"
      >
        <div
          className={`mx-auto flex items-center justify-between gap-2 px-3 py-2 sm:px-6 ${
            vista === "album" ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (vista === "album") {
                onCambiarVista("celebracion");
              } else {
                onIrASeccion("portada");
              }
            }}
            className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-full border border-amber-200/15 bg-[#11141D]/85 px-3.5 text-xs sm:text-sm font-medium text-[#F6F2EA] shadow-sm transition hover:border-amber-300/35 active:scale-95 touch-manipulation"
            aria-label="Ir al inicio de la felicitación"
          >
            <Cake className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden />
            <span className="truncate font-semibold tracking-tight">
              Cumpleaños · {NOMBRE_FESTEJADA}
            </span>
          </button>

          {vista === "celebracion" && (
            <nav
              aria-label="Secciones de la felicitación"
              className="hidden md:flex items-center gap-1 rounded-full border border-amber-200/15 bg-[#11141D]/85 p-1 backdrop-blur-xl"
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
                        ? "bg-[#F5C451] text-[#090B10] font-semibold shadow-sm"
                        : "text-[#B4B0A8] hover:bg-white/[0.06] hover:text-[#F6F2EA]"
                    }`}
                  >
                    {cap.label}
                  </button>
                );
              })}
            </nav>
          )}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onAlternarSonido}
              aria-label={silenciado ? "Activar efectos de sonido" : "Silenciar efectos de sonido"}
              aria-pressed={!silenciado}
              title={silenciado ? "Sonido silenciado" : "Efectos de sonido activos"}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-amber-200/15 bg-[#11141D]/85 px-2.5 text-[#B4B0A8] shadow-sm transition hover:border-amber-300/35 hover:text-[#F6F2EA] active:scale-95 touch-manipulation"
            >
              {silenciado ? (
                <VolumeX className="h-4 w-4 text-[#A8A29E]" aria-hidden />
              ) : (
                <Volume2 className="h-4 w-4 text-[#F5C451]" aria-hidden />
              )}
            </button>

            <button
              type="button"
              onClick={() => onCambiarVista(vista === "celebracion" ? "album" : "celebracion")}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-amber-200/18 bg-[#11141D]/85 px-3.5 text-xs sm:text-sm font-medium text-[#F6F2EA] shadow-sm transition hover:border-amber-300/40 hover:bg-[#171B26] active:scale-95 touch-manipulation"
            >
              {vista === "celebracion" ? (
                <>
                  <Camera className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden />
                  <span>Álbum</span>
                </>
              ) : (
                <>
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[#F5C451]" aria-hidden />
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
