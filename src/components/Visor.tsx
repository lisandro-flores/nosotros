import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { FOTOS_PLANAS } from "../data/cumpleanos";
import type { FotoPlana } from "../types";
import { useAtraparFoco } from "../hooks/useAtraparFoco";
import { recurso } from "../utils/ruta";

/** Imagen grande del visor: usa la miniatura como base difuminada mientras carga la versión completa. */
function ImagenVisor({ foto }: { foto: FotoPlana }) {
  const [cargada, setCargada] = useState(false);
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <img
        src={recurso(`album/thumbs/${foto.id}.webp`)}
        alt=""
        aria-hidden
        className="absolute max-h-full max-w-full rounded-lg object-contain blur-sm"
      />
      <img
        src={recurso(`album/${foto.id}.webp`)}
        alt={foto.nota ?? `${foto.capitulo}, ${foto.fecha}`}
        onLoad={() => setCargada(true)}
        draggable={false}
        className={`relative max-h-full max-w-full rounded-lg object-contain shadow-2xl shadow-black/75 transition-opacity duration-500 ${
          cargada ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

/** Visor a pantalla completa: swipe, flechas del teclado, botones accesibles y precarga. */
export function Visor({
  indice,
  onCambiar,
  onCerrar,
}: {
  indice: number;
  onCambiar: (indice: number) => void;
  onCerrar: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const inicioX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const total = FOTOS_PLANAS.length;
  const foto = FOTOS_PLANAS[indice];

  useAtraparFoco(dialogRef);

  const anterior = () => onCambiar((indice - 1 + total) % total);
  const siguiente = () => onCambiar((indice + 1) % total);

  useEffect(() => {
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
      else if (e.key === "ArrowLeft") onCambiar((indice - 1 + total) % total);
      else if (e.key === "ArrowRight") onCambiar((indice + 1) % total);
    };
    window.addEventListener("keydown", alPulsar);
    return () => window.removeEventListener("keydown", alPulsar);
  }, [indice, total, onCambiar, onCerrar]);

  useEffect(() => {
    [(indice + 1) % total, (indice - 1 + total) % total].forEach((i) => {
      const img = new Image();
      img.src = recurso(`album/${FOTOS_PLANAS[i].id}.webp`);
    });
  }, [indice, total]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Visor de fotos"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduceMotion ? 0.12 : 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[70] flex flex-col bg-[#07090E]/96 text-[#F6F2EA] backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
      onTouchStart={(e) => {
        inicioX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (inicioX.current === null) return;
        const delta = e.changedTouches[0].clientX - inicioX.current;
        inicioX.current = null;
        if (Math.abs(delta) > 50) (delta < 0 ? siguiente : anterior)();
      }}
    >
      {/* Barra superior */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-3">
        <span className="text-sm font-medium text-[#FDE68A]/85 tabular-nums">
          {indice + 1} / {total}
        </span>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar visor"
          className="flex h-11 w-11 items-center justify-center rounded-full text-[#F6F2EA] transition hover:bg-white/10 hover:text-[#FDE68A] active:scale-90 touch-manipulation"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Imagen + flechas */}
      <div className="relative mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center px-3">
        <ImagenVisor key={foto.id} foto={foto} />
        <button
          type="button"
          onClick={anterior}
          aria-label="Foto anterior"
          className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-amber-200/20 bg-[#141824]/80 text-[#F6F2EA] backdrop-blur-sm transition hover:border-amber-300/45 hover:bg-[#1C2130] active:scale-90 sm:left-4 touch-manipulation"
        >
          <ChevronLeft className="h-6 w-6 text-[#FDE68A]" />
        </button>
        <button
          type="button"
          onClick={siguiente}
          aria-label="Foto siguiente"
          className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-amber-200/20 bg-[#141824]/80 text-[#F6F2EA] backdrop-blur-sm transition hover:border-amber-300/45 hover:bg-[#1C2130] active:scale-90 sm:right-4 touch-manipulation"
        >
          <ChevronRight className="h-6 w-6 text-[#FDE68A]" />
        </button>
      </div>

      {/* Pie: capítulo, fecha y nota */}
      <div className="mx-auto w-full max-w-xl px-6 py-4 text-center">
        <p className="text-xs tracking-[0.2em] text-[#F5C451] uppercase">{foto.fecha}</p>
        <p className="fuente-serif mt-0.5 text-lg text-[#F6F2EA] sm:text-xl">{foto.capitulo}</p>
        {foto.nota && (
          <p className="fuente-manuscrita mt-1 text-xl text-[#FDE68A] sm:text-2xl">{foto.nota}</p>
        )}
      </div>
    </motion.div>
  );
}
