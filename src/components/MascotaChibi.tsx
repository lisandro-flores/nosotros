import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, MessageCircle, Sparkles, X } from "lucide-react";
import { MENSAJES_MASCOTA } from "../data/textos";

export type EstadoMascota = "saludo" | "feliz" | "triste" | "fiesta";

interface MascotaChibiProps {
  estado: EstadoMascota;
  mensaje?: string;
  className?: string;
}

const MENSAJES_POR_DEFECTO: Record<EstadoMascota, string> = {
  saludo: MENSAJES_MASCOTA.saludo,
  feliz: MENSAJES_MASCOTA.feliz,
  triste: MENSAJES_MASCOTA.triste,
  fiesta: MENSAJES_MASCOTA.fiesta,
};

/**
 * 🐱 COMPONENTE VECTORIAL SVG DEL GATITO CHIBI
 * Reutilizable tanto en la esquina fija como viajando por la línea de tiempo.
 */
export function GatitoSvg({
  estado,
  className = "",
}: {
  estado: EstadoMascota;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`drop-shadow-[0_6px_14px_rgba(0,0,0,0.7)] ${
        estado === "fiesta"
          ? "animar-gatito-salto"
          : estado === "triste"
          ? "animar-gatito-temblor"
          : ""
      } ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sombra base suave */}
      <ellipse cx="50" cy="94" rx="28" ry="4" fill="rgba(0,0,0,0.4)" />

      {/* Cola esponjosa */}
      <path
        d="M26 82 C14 82 12 66 18 60 C22 56 26 62 25 66 C23 72 26 77 34 78 Z"
        fill="#f7f3eb"
        stroke="#e5ded2"
        strokeWidth="1.2"
      />

      {/* Cuerpo Chibi blanco cremoso */}
      <ellipse cx="50" cy="74" rx="23" ry="18" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.5" />

      {/* Patitas traseras */}
      <ellipse cx="33" cy="88" rx="7" ry="4.5" fill="#f7f3eb" stroke="#ece5d8" strokeWidth="1.2" />
      <ellipse cx="67" cy="88" rx="7" ry="4.5" fill="#f7f3eb" stroke="#ece5d8" strokeWidth="1.2" />

      {/* Orejitas */}
      {/* Oreja Izquierda */}
      <path
        d={
          estado === "triste"
            ? "M24 38 C22 28 14 36 12 45 C18 46 26 44 28 40 Z"
            : "M25 36 C22 20 16 16 32 23 C35 25 37 30 38 34 Z"
        }
        fill="#fffdfa"
        stroke="#ece5d8"
        strokeWidth="1.5"
      />
      <path
        d={
          estado === "triste"
            ? "M20 40 C18 34 16 38 15 43 C18 44 21 43 22 41 Z"
            : "M26 33 C25 24 21 21 30 26 C32 28 33 30 34 33 Z"
        }
        fill="#fbcfe8"
      />

      {/* Oreja Derecha */}
      <path
        d={
          estado === "triste"
            ? "M76 38 C78 28 86 36 88 45 C82 46 74 44 72 40 Z"
            : "M75 36 C78 20 84 16 68 23 C65 25 63 30 62 34 Z"
        }
        fill="#fffdfa"
        stroke="#ece5d8"
        strokeWidth="1.5"
      />
      <path
        d={
          estado === "triste"
            ? "M80 40 C82 34 84 38 85 43 C82 44 79 43 78 41 Z"
            : "M74 33 C75 24 79 21 70 26 C68 28 67 30 66 33 Z"
        }
        fill="#fbcfe8"
      />

      {/* Cabeza Chibi redondita */}
      <circle cx="50" cy="44" r="26" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.5" />

      {/* Mejillas sonrojadas tiernas */}
      <ellipse cx="32" cy="52" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.38" />
      <ellipse cx="68" cy="52" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.38" />

      {/* Naricita rosita */}
      <polygon points="48.5,47 51.5,47 50,49" fill="#f472b6" />

      {/* Bigotitos sutiles */}
      <path d="M24 48 L14 47 M24 51 L13 52" stroke="#d5ccc0" strokeWidth="1" strokeLinecap="round" />
      <path d="M76 48 L86 47 M76 51 L87 52" stroke="#d5ccc0" strokeWidth="1" strokeLinecap="round" />

      {/* Expresión facial según estado */}
      {estado === "triste" ? (
        <>
          <ellipse cx="37" cy="42" rx="4" ry="4.5" fill="#334155" />
          <ellipse cx="63" cy="42" rx="4" ry="4.5" fill="#334155" />
          <circle cx="36" cy="40.5" r="1.5" fill="#ffffff" />
          <circle cx="62" cy="40.5" r="1.5" fill="#ffffff" />
          <path d="M33 34 Q37 36 41 35" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M59 35 Q63 36 67 34" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <circle cx="33" cy="48" r="2" fill="#38bdf8" className="animar-gatito-lagrima" />
          <path d="M47 53 Q50 50.5 53 53" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </>
      ) : estado === "fiesta" ? (
        <>
          <path d="M32 43 Q37 37 42 43" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M58 43 Q63 37 68 43" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M47 50 Q50 56 53 50 Z" fill="#f43f5e" stroke="#e11d48" strokeWidth="1" />
        </>
      ) : (
        <>
          <ellipse cx="37" cy="42" rx="4.5" ry="5.2" fill="#1e293b" />
          <ellipse cx="63" cy="42" rx="4.5" ry="5.2" fill="#1e293b" />
          <circle cx="35.5" cy="40" r="1.8" fill="#ffffff" />
          <circle cx="61.5" cy="40" r="1.8" fill="#ffffff" />
          <circle cx="39" cy="44.5" r="0.8" fill="#ffffff" />
          <circle cx="65" cy="44.5" r="0.8" fill="#ffffff" />
          <path d="M47 50 Q48.5 52.5 50 50 Q51.5 52.5 53 50" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* 🧣 BUFANDA ROJA CARMESÍ ESTILO JOSÉ MADERO */}
      <path
        d="M30 62 C34 58 66 58 70 62 C71 66 69 70 64 70 C56 71 44 71 36 70 C31 70 29 66 30 62 Z"
        fill="#991b1b"
        stroke="#7f1d1d"
        strokeWidth="1.2"
      />
      <path
        d="M58 64 C60 64 66 65 67 76 C67 80 62 81 60 80 C58 77 56 68 58 64 Z"
        fill="#b91c1c"
        stroke="#7f1d1d"
        strokeWidth="1"
      />
      <path
        d="M62 67 C64 67 69 68 70 77 C70 80 66 81 64 80 C62 76 60 70 62 67 Z"
        fill="#991b1b"
      />
      <line x1="60" y1="78" x2="66" y2="78" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" />

      {/* Patitas delanteras */}
      {estado === "saludo" ? (
        <>
          <ellipse cx="40" cy="74" rx="4.5" ry="6" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.2" />
          <g className="animar-gatito-ola">
            <ellipse cx="68" cy="64" rx="4.8" ry="6.5" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.2" />
            <ellipse cx="68" cy="62" rx="2" ry="1.5" fill="#fbcfe8" />
          </g>
        </>
      ) : estado === "fiesta" ? (
        <>
          <ellipse cx="32" cy="58" rx="4.8" ry="6.5" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.2" />
          <ellipse cx="68" cy="58" rx="4.8" ry="6.5" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.2" />
        </>
      ) : (
        <>
          <ellipse cx="43" cy="74" rx="4.5" ry="6" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.2" />
          <ellipse cx="57" cy="74" rx="4.5" ry="6" fill="#fffdfa" stroke="#ece5d8" strokeWidth="1.2" />
        </>
      )}

      {/* Mini corazoncito flotando en fiesta */}
      {estado === "fiesta" && (
        <path
          d="M16 26 C16 22 20 20 23 23 C26 20 30 22 30 26 C30 31 23 35 23 35 C23 35 16 31 16 26 Z"
          fill="#f43f5e"
          className="animar-latido"
        />
      )}
    </svg>
  );
}

/**
 * 🐱 MASCOTA INTERACTIVA CHIBI FLOTANTE
 */
export function MascotaChibi({ estado, mensaje, className = "" }: MascotaChibiProps) {
  const [globoAbierto, setGloboAbierto] = useState(true);
  const [mimos, setMimos] = useState(0);
  const [reaccion, setReaccion] = useState(false);
  const [corazones, setCorazones] = useState(0);

  useEffect(() => {
    setGloboAbierto(true);
    // Auto-minimiza suavemente el mensaje a los 7s para no tapar fotos ni botones en móvil
    const timer = window.setTimeout(() => {
      setGloboAbierto(false);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [estado, mensaje]);

  useEffect(() => {
    if (!reaccion) return;
    const timer = window.setTimeout(() => setReaccion(false), 1100);
    return () => window.clearTimeout(timer);
  }, [reaccion]);

  const mimar = () => {
    setMimos((actuales) => actuales + 1);
    setCorazones((actuales) => actuales + 1);
    setReaccion(true);
    navigator.vibrate?.(18);
    window.setTimeout(() => setCorazones((actuales) => Math.max(0, actuales - 1)), 900);
  };

  const textoMostrar =
    reaccion && mimos > 0
      ? mimos === 1
        ? "¡Awww! Ese mimo llegó directo al corazón 🐾"
        : mimos < 4
          ? `Ya llevas ${mimos} mimos... me voy a poner rojito 🥹`
          : "¡Alerta de amor infinito! Este gatito ya es oficialmente tuyo 💖"
      : mimos >= 5
        ? "Desbloqueaste mi secreto: cada vez que vuelvas a tocarme, voy a recordar que me elegiste con amor ✨"
      : mensaje || MENSAJES_POR_DEFECTO[estado];

  return (
    <div
      className={`fixed bottom-3 right-3 z-30 flex items-end gap-2 select-none ${className}`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <AnimatePresence>
        {globoAbierto ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: reaccion ? [1, 1.04, 1] : 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: reaccion ? 0.5 : 0.28, ease: "easeOut" }}
            className="relative max-w-[205px] sm:max-w-[230px] rounded-2xl rounded-br-xs border border-amber-200/35 bg-[#170911]/95 px-3 py-2.5 text-[0.73rem] sm:text-xs leading-snug font-medium text-stone-100 shadow-xl shadow-black/80 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setGloboAbierto(false)}
              className="absolute -top-1.5 -left-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-stone-800 text-stone-300 hover:text-white border border-white/20 active:scale-90"
              title="Minimizar mensaje"
              aria-label="Cerrar mensaje"
            >
              <X className="h-2.5 w-2.5" />
            </button>
            <p className="pr-1">{textoMostrar}</p>
            <div className="mt-2 flex items-center gap-1.5 border-t border-white/10 pt-1.5 text-xs font-normal tracking-wide text-amber-200/70">
              <Heart className="h-3 w-3 text-rose-400" fill="currentColor" aria-hidden />
              <span>{mimos > 0 ? `${mimos} mimo${mimos === 1 ? "" : "s"}` : "Tócame para darle un mimo"}</span>
            </div>
            <AnimatePresence>
              {mimos >= 5 && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-300/10 px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide text-amber-200"
                >
                  <Sparkles className="h-2.5 w-2.5" aria-hidden />
                  Secreto desbloqueado
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setGloboAbierto(true)}
            className="mb-1 flex h-6 w-6 items-center justify-center rounded-full border border-amber-200/40 bg-stone-900/90 text-amber-200 shadow-lg active:scale-90"
            title="Ver mensaje del gatito"
          >
            <MessageCircle className="h-3 w-3" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {corazones > 0 && (
          <div className="pointer-events-none absolute -top-8 right-5 h-16 w-20" aria-hidden>
            {[...Array(Math.min(corazones, 4))].map((_, indice) => (
              <motion.div
                key={`${corazones}-${indice}`}
                initial={{ opacity: 0, y: 12, x: indice * 9 - 14, scale: 0.4, rotate: -12 + indice * 8 }}
                animate={{ opacity: [0, 1, 0], y: -30 - indice * 5, x: indice * 12 - 18, scale: [0.4, 1, 0.7] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, delay: indice * 0.06, ease: "easeOut" }}
              >
                <Heart className="h-4 w-4 text-rose-400" fill="currentColor" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          mimar();
          setGloboAbierto(true);
        }}
        className={`group relative flex flex-col items-center rounded-full p-1 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 active:scale-90 ${
          reaccion ? "mascota-mimada" : ""
        }`}
        title="Dale un mimo al gatito"
        aria-label={`Dale un mimo al gatito${mimos ? `, ${mimos} realizados` : ""}`}
      >
        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-amber-200/40 bg-[#170911]/95 text-amber-200 shadow-md">
          <Sparkles className="h-2.5 w-2.5" aria-hidden />
        </span>
        <GatitoSvg estado={estado} className="h-14 w-14 sm:h-16 sm:w-16" />
      </button>
    </div>
  );
}
