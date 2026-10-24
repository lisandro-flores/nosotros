import { useEffect, useRef, useState } from "react";
import { recurso } from "../utils/ruta";
import { useAtraparFoco } from "../hooks/useAtraparFoco";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Music,
  RotateCcw,
  X,
} from "lucide-react";
import { FOTOS_PLANAS, TEXTO_ABRIR_ALBUM } from "../data/album";
import {
  CARTA_FIRMA,
  TEXTO_EPILOGO_ETIQUETA,
  TEXTO_EPILOGO_MENSAJE,
  TEXTO_EPILOGO_TITULO,
  TEXTO_FINAL,
  TEXTO_FINAL_TITULO,
  TIEMPO_FOTO_CELEBRACION_MS,
} from "../data/carta";
import type { CancionAmbiental, ProgresoAudio } from "../types";

/** Formatea segundos como M:SS (ej. 3:45) */
function formatearTiempo(seg: number): string {
  if (!Number.isFinite(seg) || seg < 0) return "0:00";
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/**
 * 🎬 CELEBRACIÓN Y EPÍLOGO FINAL CON PROYECCIÓN DE MOMENTOS JUNTOS:
 * - Proyección Ken Burns de las 39 fotos con frases y música de fondo.
 * - Promesa disponible bajo demanda (botón "Mi promesa"), sin estorbar al inicio.
 * - Cierre final de película al terminar la pista invitándola a abrazarte.
 */
export function CelebracionEpilogo({
  cancion,
  pistaTerminada,
  progresoAudio,
  silenciado,
  onAlternarSonido,
  onForzarCierrePista,
  onRepetirCancion,
  onAbrirAlbum,
  onCerrar,
  onVolverAVerTodo,
}: {
  cancion: CancionAmbiental;
  pistaTerminada: boolean;
  progresoAudio: ProgresoAudio;
  silenciado: boolean;
  onAlternarSonido: () => void;
  onForzarCierrePista: () => void;
  onRepetirCancion: () => void;
  onAbrirAlbum: () => void;
  onCerrar: () => void;
  onVolverAVerTodo: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [indiceFoto, setIndiceFoto] = useState(0);
  const [mostrarTarjetaPromesa, setMostrarTarjetaPromesa] = useState(true);
  const totalFotos = FOTOS_PLANAS.length;
  const fotoActual = FOTOS_PLANAS[indiceFoto];
  const esHorizontal = fotoActual.w > fotoActual.h;

  useAtraparFoco(dialogRef);

  // Avanza automáticamente de recuerdo cada TIEMPO_FOTO_CELEBRACION_MS mientras suena la pista y no está leyendo la promesa
  useEffect(() => {
    if (pistaTerminada || mostrarTarjetaPromesa) return;
    const timer = window.setInterval(() => {
      setIndiceFoto((i) => (i + 1) % totalFotos);
    }, TIEMPO_FOTO_CELEBRACION_MS);
    return () => window.clearInterval(timer);
  }, [pistaTerminada, mostrarTarjetaPromesa, totalFotos]);

  // Precarga las siguientes 2 fotos para que el crossfade sea instantáneo
  useEffect(() => {
    [1, 2].forEach((offset) => {
      const sig = FOTOS_PLANAS[(indiceFoto + offset) % totalFotos];
      const img = new Image();
      img.src = recurso(`album/${sig.id}.webp`);
    });
  }, [indiceFoto, totalFotos]);

  const porcentajeCancion =
    progresoAudio.duracion > 0
      ? Math.min(100, (progresoAudio.actual / progresoAudio.duracion) * 100)
      : 0;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Celebración de nuestra nueva etapa"
      className="fixed inset-0 z-[70] flex flex-col justify-between overflow-hidden bg-[#0a0407] text-stone-100 select-none"
    >
      {/* =============== FONDO AMBIENTAL CON NUESTROS MOMENTOS (KEN BURNS) =============== */}
      <AnimatePresence mode="sync">
        <motion.div
          key={fotoActual.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.25, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {/* Foto de fondo nítida y envolvente (difuminado mínimo para apreciar el momento) */}
          <img
            src={recurso(`album/${fotoActual.id}.webp`)}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-60 blur-[3px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0407]/65 via-[#0a0407]/25 to-[#0a0407]/80" />
        </motion.div>
      </AnimatePresence>

      {/* =============== BARRA SUPERIOR DEL EPÍLOGO =============== */}
      <div
        style={{ paddingTop: "max(0.85rem, env(safe-area-inset-top))" }}
        className="relative z-20 mx-auto flex w-full max-w-md sm:max-w-xl md:max-w-2xl items-center justify-between px-4 pb-2"
      >
        <button
          type="button"
          onClick={onAlternarSonido}
          className="inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-black/45 px-3 py-1.5 text-xs text-amber-200 backdrop-blur-md transition active:scale-95"
        >
          <div className={`flex h-3 items-end gap-[2px] ${silenciado ? "opacity-30" : ""}`}>
            <span className="h-2 w-[2px] animate-pulse rounded-full bg-rose-400" />
            <span className="h-3 w-[2px] animate-pulse rounded-full bg-amber-300" style={{ animationDelay: "200ms" }} />
            <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-rose-400" style={{ animationDelay: "400ms" }} />
          </div>
          <span>{silenciado ? "Activar sonido" : "Sonando"}</span>
        </button>

        {!pistaTerminada && (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMostrarTarjetaPromesa((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1.5 text-xs backdrop-blur-md transition active:scale-95 ${
                mostrarTarjetaPromesa
                  ? "border-rose-400/50 bg-rose-950/70 text-rose-200"
                  : "border-amber-200/25 bg-black/45 text-amber-200 hover:border-amber-200/50 hover:bg-black/60"
              }`}
            >
              <Heart className="h-3.5 w-3.5 text-rose-400" fill={mostrarTarjetaPromesa ? "currentColor" : "none"} aria-hidden />
              <span>{mostrarTarjetaPromesa ? "Ver fotos" : "Mi promesa"}</span>
            </button>

            <button
              type="button"
              onClick={onAbrirAlbum}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-black/45 px-2.5 sm:px-3 py-1.5 text-xs text-amber-200 backdrop-blur-md transition hover:border-amber-200/50 hover:bg-black/60 active:scale-95"
            >
              <Camera className="h-3.5 w-3.5 text-amber-300" aria-hidden />
              <span className="hidden min-[380px]:inline">Álbum</span>
            </button>

            <button
              type="button"
              onClick={onCerrar}
              aria-label="Volver a nuestra historia"
              className="rounded-full border border-white/15 bg-black/45 p-1.5 text-stone-300 backdrop-blur-md transition hover:bg-black/60 active:scale-95"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* =============== ESCENARIO CENTRAL =============== */}
      <div className="relative z-10 mx-auto flex w-full max-w-md sm:max-w-xl md:max-w-2xl flex-1 flex-col items-center justify-center px-5 py-2">
        <AnimatePresence mode="wait">
          {pistaTerminada ? (
            /* ---------- ESCENA FINAL DE PELÍCULA (CUANDO TERMINA LA PISTA) ---------- */
            <motion.div
              key="cierre-pelicula"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="tarjeta-terciopelo w-full rounded-3xl p-7 text-center shadow-2xl shadow-black/80 backdrop-blur-xl"
            >
              <Heart
                className="animar-latido mx-auto mb-5 h-12 w-12 text-rose-500 drop-shadow-[0_0_16px_rgba(244,63,94,0.75)]"
                fill="currentColor"
                strokeWidth={0}
                aria-hidden
              />

              <p className="text-[0.68rem] font-semibold tracking-[0.28em] text-amber-300/90 uppercase">
                {TEXTO_EPILOGO_ETIQUETA}
              </p>

              <h3 className="fuente-serif brillo-texto mt-3 text-2xl leading-snug text-amber-100">
                {TEXTO_EPILOGO_TITULO}
              </h3>

              <p className="fuente-serif mt-4 text-base leading-relaxed text-stone-200 italic">
                “{TEXTO_EPILOGO_MENSAJE}”
              </p>

              <p className="fuente-manuscrita mt-5 text-4xl text-rose-400">{CARTA_FIRMA} ❤️</p>

              <div className="mt-7 flex flex-col gap-2.5 border-t border-amber-200/15 pt-5">
                <button
                  type="button"
                  onClick={onRepetirCancion}
                  className="brillo-boton inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition active:scale-95"
                >
                  <Heart className="h-4 w-4" fill="currentColor" aria-hidden />
                  Repetir momentos
                </button>
                <button
                  type="button"
                  onClick={onVolverAVerTodo}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-stone-900/70 px-5 py-2.5 text-xs font-medium text-stone-200 transition active:scale-95 hover:border-amber-300/40 hover:text-amber-200"
                >
                  <RotateCcw className="h-4 w-4 text-amber-300" aria-hidden />
                  Volver al inicio
                </button>
                <button
                  type="button"
                  onClick={onAbrirAlbum}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-5 py-2.5 text-xs font-medium text-amber-200 transition active:scale-95"
                >
                  <Camera className="h-4 w-4" aria-hidden />
                  {TEXTO_ABRIR_ALBUM} ({totalFotos})
                </button>
              </div>
            </motion.div>
          ) : (
            /* ---------- PROYECCIÓN DE MOMENTOS JUNTOS EN VIVO MIENTRAS TERMINA LA PISTA ---------- */
            <motion.div
              key="proyeccion-viva"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex w-full flex-col items-center"
            >
              {/* Marco fotográfico con Ken Burns */}
              <div className="tarjeta-terciopelo relative w-full max-w-[310px] sm:max-w-[360px] md:max-w-[400px] overflow-hidden rounded-2xl p-2.5 pb-4 shadow-2xl shadow-black/80">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-stone-900">
                  <AnimatePresence mode="sync">
                    <motion.div
                      key={fotoActual.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      className="absolute inset-0 h-full w-full"
                    >
                      {esHorizontal && (
                        <img
                          src={recurso(`album/${fotoActual.id}.webp`)}
                          alt=""
                          aria-hidden
                          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-md"
                        />
                      )}
                      <img
                        src={recurso(`album/${fotoActual.id}.webp`)}
                        alt={fotoActual.nota ?? fotoActual.capitulo}
                        className={`relative h-full w-full ${
                          esHorizontal
                            ? "object-contain"
                            : `object-cover ${indiceFoto % 2 === 0 ? "ken-burns-par" : "ken-burns-impar"}`
                        }`}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Gradiente sutil inferior y contador */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent" />
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[0.65rem] tracking-widest text-amber-200/90 backdrop-blur-sm">
                    {indiceFoto + 1} / {totalFotos}
                  </span>

                  {/* Controles discretos para cambiar de foto si ella quiere */}
                  <button
                    type="button"
                    onClick={() => setIndiceFoto((i) => (i - 1 + totalFotos) % totalFotos)}
                    aria-label="Recuerdo anterior"
                    className="absolute top-1/2 left-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white/85 backdrop-blur-sm active:scale-90"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndiceFoto((i) => (i + 1) % totalFotos)}
                    aria-label="Siguiente recuerdo"
                    className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white/85 backdrop-blur-sm active:scale-90"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Pie de foto dinámico del recuerdo actual */}
                <div className="mt-3 px-2 text-center">
                  <p className="text-[0.65rem] font-medium tracking-[0.22em] text-amber-300/90 uppercase">
                    {fotoActual.fecha} · {fotoActual.capitulo}
                  </p>
                  <p className="fuente-manuscrita mt-0.5 text-2xl leading-snug text-stone-100">
                    {fotoActual.nota ?? fotoActual.frase}
                  </p>
                </div>
              </div>

              {/* Tarjeta con tu promesa (accesible a demanda con el botón "Mi promesa", nunca estorba al inicio) */}
              <AnimatePresence>
                {mostrarTarjetaPromesa && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 14, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-x-2 bottom-2 z-30 rounded-3xl border border-amber-200/35 bg-[#16080f]/95 p-5 text-center shadow-2xl shadow-black/90 backdrop-blur-xl"
                  >
                    <Heart className="mx-auto mb-1.5 h-5 w-5 text-rose-500" fill="currentColor" aria-hidden />
                    <h3 className="fuente-manuscrita text-3xl text-amber-200">{TEXTO_FINAL_TITULO}</h3>
                    <p className="fuente-serif mt-2 text-sm leading-relaxed text-stone-200">
                      {TEXTO_FINAL}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMostrarTarjetaPromesa(false)}
                      className="brillo-boton mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-5 py-2 text-xs font-semibold text-white transition active:scale-95"
                    >
                      <Camera className="h-3.5 w-3.5" aria-hidden />
                      Seguir viendo fotos
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =============== BARRA INFERIOR: PROGRESO DE LA PISTA Y CIERRE =============== */}
      {!pistaTerminada && (
        <div
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
          className="relative z-20 mx-auto w-full max-w-md sm:max-w-xl md:max-w-2xl px-5 pt-2"
        >
          <div className="rounded-2xl border border-amber-200/15 bg-black/55 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center justify-between text-[0.7rem] text-amber-100/90">
              <span className="flex items-center gap-1.5 truncate font-medium">
                <Music className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden />
                <span className="truncate">{cancion.titulo}</span>
              </span>
              <span className="ml-2 shrink-0 tabular-nums text-amber-200/75">
                {formatearTiempo(progresoAudio.actual)} / {formatearTiempo(progresoAudio.duracion)}
              </span>
            </div>

            {/* Barra de progreso de la canción hacia el cierre final */}
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-300 to-rose-400 transition-all duration-300"
                style={{ width: `${porcentajeCancion}%` }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[0.68rem] text-stone-400">
              <span className="truncate">Nuestra canción...</span>
              <button
                type="button"
                onClick={onForzarCierrePista}
                className="ml-2 shrink-0 font-medium text-amber-300 underline decoration-amber-300/40 underline-offset-2 active:opacity-75"
              >
                Cierre final →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

