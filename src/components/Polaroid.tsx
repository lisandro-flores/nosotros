import { useRef, useState } from "react";
import type React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Heart } from "lucide-react";
import type { Recuerdo } from "../types";
import { Aparecer } from "./Aparecer";

/**
 * 📷 TARJETA POLAROID NOCTURNA CON INCLINACIÓN 3D TÁCTIL Y RESPLANDOR SATINADO
 */
export function Polaroid({ recuerdo, indice }: { recuerdo: Recuerdo; indice: number }) {
  const [error, setError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Rotación base sutil alternada (-1.5deg o 1.8deg)
  const rotacionBase = indice % 2 === 0 ? -1.5 : 1.8;

  // Valores de inclinación interactiva (-1 a 1)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Amortiguación con springs para un tacto analógico suave y orgánico
  const springConfig = { stiffness: 220, damping: 24 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Rotación 3D en los ejes X e Y (máximo 6.5 grados para no perder legibilidad)
  const rotateX = useTransform(springY, [-1, 1], [6.5, -6.5]);
  const rotateY = useTransform(springX, [-1, 1], [-6.5, 6.5]);

  // Resplandor especular dinámico que sigue el ángulo del reflejo
  const sheenX = useTransform(springX, [-1, 1], [20, 80]);
  const sheenY = useTransform(springY, [-1, 1], [20, 80]);
  const sheenOpacity = useTransform(
    [springX, springY],
    ([currX, currY]) => Math.min(0.32, Math.hypot(Number(currX), Number(currY)) * 0.28),
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const posX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const posY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    x.set(Math.max(-1, Math.min(1, posX)));
    y.set(Math.max(-1, Math.min(1, posY)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Aparecer delay={100}>
      <div style={{ perspective: 1000 }} className="mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md">
        <motion.figure
          ref={cardRef}
          data-parada-foto={indice}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerLeave}
          style={
            reduceMotion
              ? { transform: `rotate(${rotacionBase}deg)` }
              : {
                  rotateX,
                  rotateY,
                  rotateZ: rotacionBase,
                  transformStyle: "preserve-3d",
                }
          }
          className="tarjeta-terciopelo relative mx-auto w-full select-none rounded-2xl p-3 sm:p-4 pb-5 sm:pb-6 shadow-2xl shadow-black/70 transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(244,63,94,0.22)]"
        >
          {/* Capa de reflejo especular satinado sobre la foto */}
          {!reduceMotion && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 rounded-2xl overflow-hidden"
              style={{ opacity: sheenOpacity }}
            >
              <motion.div
                className="absolute h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.28)_0%,rgba(251,191,36,0.12)_35%,transparent_70%)]"
                style={{
                  left: useTransform(sheenX, (val) => `${val}%`),
                  top: useTransform(sheenY, (val) => `${val}%`),
                }}
              />
            </motion.div>
          )}

          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-stone-900 ring-1 ring-white/10">
            {error ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-900 to-rose-950 p-4 text-center text-rose-300/80">
                <Heart className="h-8 w-8 text-rose-400" aria-hidden />
                <span className="text-sm font-medium">FOTO NO DISPONIBLE</span>
                <code className="text-xs opacity-70">{recuerdo.src}</code>
              </div>
            ) : (
              <img
                src={recuerdo.src}
                alt={recuerdo.pie}
                loading="lazy"
                onError={() => setError(true)}
                className="h-full w-full object-cover"
              />
            )}
            {/* Viñeta nocturna */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/50 via-transparent to-transparent" />
          </div>

          <figcaption className="mt-4 px-1 text-center">
            {recuerdo.titulo && (
              <span className="mb-1 block text-xs sm:text-sm font-semibold tracking-wider text-amber-200/90 uppercase">
                {recuerdo.titulo}
              </span>
            )}
            <span className="fuente-manuscrita text-[1.55rem] sm:text-3xl leading-snug text-stone-200">{recuerdo.pie}</span>
          </figcaption>
        </motion.figure>
      </div>
    </Aparecer>
  );
}
