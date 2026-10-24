import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Camera,
  Film,
  Music,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { CancionAmbiental, CapituloHistoria, Vista } from "../types";
import { CARTA_ESCRITA_A_MANO } from "../data/carta";

/**
 * 🎛️ CABECERA FLOTANTE MINIMALISTA (HUD CINEMATOGRÁFICO)
 * - Micro-cápsula de música con ecualizador animado
 * - Micro-indicador de capítulos emocionales (Story Beats)
 * - Botón siempre accesible para reiniciar la carta o recorrido
 * - Selector Cine / Manual (icono de cinta de cine, sin brillitos de IA)
 * - Acceso directo a Álbum / Carta
 * - Aviso flotante sutil al cambiar de pista en la playlist continua
 */
export function HeaderHUD({
  abierto,
  vista,
  capituloActivo,
  cancionActiva,
  silenciado,
  modoAuto,
  avisoCancion,
  onAlternarSonido,
  onAlternarModoAuto,
  onCambiarVista,
  onVolverAVerTodo,
  onIrACapitulo,
}: {
  abierto: boolean;
  vista: Vista;
  capituloActivo: CapituloHistoria;
  cancionActiva: CancionAmbiental;
  silenciado: boolean;
  modoAuto: boolean;
  recorridoTerminado?: boolean;
  avisoCancion: string | null;
  onAlternarSonido: () => void;
  onAlternarModoAuto: () => void;
  onCambiarVista: (vista: Vista) => void;
  onVolverAVerTodo: () => void;
  onIrACapitulo: (capitulo: CapituloHistoria) => void;
}) {
  return (
    <>
      <header
        aria-hidden={!abierto}
        style={{ paddingTop: "max(0.6rem, env(safe-area-inset-top))" }}
        className={`fixed inset-x-0 top-0 z-40 pointer-events-none transition-all duration-700 ease-out ${
          abierto ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-1.5 px-3 py-1.5 sm:px-6 transition-all duration-500 ${
            vista === "album" ? "max-w-6xl" : "max-w-2xl lg:max-w-3xl"
          }`}
        >
          {/* Indicador de música ambiental de fondo (micro-cápsula flotante) */}
          <button
            type="button"
            onClick={onAlternarSonido}
            className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-amber-200/20 bg-black/45 px-2.5 text-xs text-amber-200/90 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:border-amber-200/40 hover:bg-black/60 active:scale-95"
            aria-label={silenciado ? "Activar música" : "Silenciar música"}
            title={`${cancionActiva.titulo} · ${silenciado ? "Pausada" : "Sonando"}`}
          >
            <div className={`flex h-2.5 items-end gap-[2px] ${silenciado ? "opacity-30" : ""}`}>
              <span className="h-2 w-[2px] animate-pulse rounded-full bg-rose-400" />
              <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-amber-300" style={{ animationDelay: "200ms" }} />
              <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-rose-400" style={{ animationDelay: "400ms" }} />
            </div>
            <span className="hidden min-[400px]:inline text-[0.72rem] tracking-tight">{silenciado ? "Pausa" : "Música"}</span>
            {silenciado ? <VolumeX className="h-3.5 w-3.5 text-rose-400" /> : <Volume2 className="h-3.5 w-3.5 text-amber-300" />}
          </button>

          {/* Micro-indicador de capítulos (Story Beats) solo visible en vista historia */}
          {vista === "historia" && (
            <nav
              aria-label="Capítulos de nuestra historia"
              className="pointer-events-auto flex items-center gap-1 rounded-full border border-amber-200/15 bg-black/45 p-1 shadow-lg shadow-black/40 backdrop-blur-md"
            >
              {(
                CARTA_ESCRITA_A_MANO
                  ? [
                      { id: "recuerdos" as const, label: "Recuerdos" },
                      { id: "pregunta" as const, label: "Pregunta" },
                    ]
                  : [
                      { id: "carta" as const, label: "Carta" },
                      { id: "recuerdos" as const, label: "Recuerdos" },
                      { id: "pregunta" as const, label: "Pregunta" },
                    ]
              ).map((cap) => {
                const activo = capituloActivo === cap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => onIrACapitulo(cap.id)}
                    className={`flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.68rem] transition-all duration-300 ${
                      activo
                        ? "bg-amber-300/20 text-amber-200 font-medium shadow-[0_0_8px_rgba(251,191,36,0.25)]"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        activo
                          ? "bg-amber-300 scale-125 shadow-[0_0_5px_#fbbf24]"
                          : "bg-stone-500"
                      }`}
                    />
                    <span className={activo ? "inline" : "hidden sm:inline"}>
                      {cap.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Grupo de controles derechos */}
          <div className="flex items-center gap-1.5">
            {/* Botón Reiniciar historia (siempre disponible en vista historia) */}
            {vista === "historia" && (
              <button
                type="button"
                onClick={onVolverAVerTodo}
                className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-amber-300/25 bg-black/45 px-2.5 text-xs text-stone-200 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:border-amber-300/50 hover:text-amber-200 hover:bg-black/60 active:scale-95"
                title="Reiniciar toda la historia desde el inicio"
              >
                <RotateCcw className="h-3 w-3 text-amber-300" aria-hidden />
                <span className="text-[0.72rem] tracking-tight">Reiniciar</span>
              </button>
            )}

            {/* Selector de Modo Cine Automático vs Scroll Manual */}
            {vista === "historia" && (
              <button
                type="button"
                onClick={onAlternarModoAuto}
                className={`pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 active:scale-95 ${
                  modoAuto
                    ? "border-amber-300/40 bg-amber-950/60 text-amber-200 hover:bg-amber-900/60"
                    : "border-white/15 bg-black/45 text-stone-300 hover:bg-black/60"
                }`}
                title={modoAuto ? "Modo Cine activo: avance automático (toca para modo manual)" : "Modo manual activo (toca para modo cine)"}
              >
                <Film className={`h-3 w-3 ${modoAuto ? "text-amber-300" : "text-stone-400"}`} aria-hidden />
                <span className="text-[0.72rem] tracking-tight">{modoAuto ? "Cine" : "Manual"}</span>
              </button>
            )}

            {/* Botón de acceso al Álbum o volver a la Carta */}
            <button
              type="button"
              onClick={() => onCambiarVista(vista === "historia" ? "album" : "historia")}
              className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-amber-400/25 bg-black/45 px-2.5 text-xs font-medium text-amber-200 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:border-amber-400/40 hover:bg-black/60 active:scale-95"
            >
              {vista === "historia" ? (
                <>
                  <Camera className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                  <span className="text-[0.72rem] tracking-tight">Álbum</span>
                </>
              ) : (
                <>
                  <ArrowLeft className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                  <span className="text-[0.72rem] tracking-tight">
                    {CARTA_ESCRITA_A_MANO ? "Historia" : "Carta"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Aviso sutil al cambiar de canción en la playlist continua */}
      <AnimatePresence>
        {avisoCancion && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ top: "max(3.6rem, calc(env(safe-area-inset-top) + 3rem))" }}
            className="fixed inset-x-0 z-50 pointer-events-none flex justify-center px-4"
          >
            <div className="flex items-center gap-2 rounded-full border border-amber-200/30 bg-black/80 px-3.5 py-1.5 shadow-2xl backdrop-blur-md text-[0.72rem] text-amber-100">
              <Music className="h-3 w-3 text-amber-300 animate-pulse shrink-0" aria-hidden />
              <span className="text-stone-300">Ahora suena:</span>
              <span className="font-medium text-amber-200 truncate max-w-[220px]">{avisoCancion}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
