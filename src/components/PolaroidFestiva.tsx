import { useRef, useState } from "react";
import type React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Calendar, Camera } from "lucide-react";
import type { Recuerdo } from "../types";
import { Aparecer } from "./Aparecer";

/**
 * 📷 TARJETA POLAROID FESTIVA EN PAPEL CREMA CON INCLINACIÓN 3D TÁCTIL
 */
export function PolaroidFestiva({
  recuerdo,
  indice,
}: {
  recuerdo: Recuerdo;
  indice: number;
}) {
  const [error, setError] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const rotacionBase = indice % 2 === 0 ? -1.4 : 1.4;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const rotateX = useTransform(springY, [-1, 1], [5.5, -5.5]);
  const rotateY = useTransform(springX, [-1, 1], [-5.5, 5.5]);

  // Declarar siempre todos los hooks en el nivel superior
  const sheenLeft = useTransform(springX, [-1, 1], ["20%", "80%"]);
  const sheenTop = useTransform(springY, [-1, 1], ["20%", "80%"]);
  const sheenOpacity = useTransform(
    [springX, springY],
    ([currX, currY]) => Math.min(0.24, Math.hypot(Number(currX), Number(currY)) * 0.22),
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
    <Aparecer delay={indice * 70}>
      <div style={{ perspective: 1000 }} className="mx-auto w-full min-w-0 max-w-sm">
        <motion.figure
          ref={cardRef}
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
          className="relative mx-auto w-full select-none rounded-2xl border border-amber-900/12 bg-white p-3.5 pb-5 shadow-xl shadow-amber-950/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-amber-950/15"
        >
          {!reduceMotion && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
              style={{ opacity: sheenOpacity }}
            >
              <motion.div
                className="absolute h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.45)_0%,rgba(245,158,11,0.12)_38%,transparent_70%)]"
                style={{ left: sheenLeft, top: sheenTop }}
              />
            </motion.div>
          )}

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F4ECE0] ring-1 ring-amber-900/10">
            {error ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#5C4D41]">
                <Camera className="h-8 w-8 text-[#9A5B13]" aria-hidden />
                <span className="text-sm font-medium">Foto no disponible</span>
                <code className="text-xs opacity-75">{recuerdo.src}</code>
              </div>
            ) : (
              <img
                src={recuerdo.src}
                alt={`${recuerdo.titulo}: ${recuerdo.pie}`}
                loading="lazy"
                onError={() => setError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <figcaption className="mt-4 px-1 text-center">
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-amber-100/70 px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wider text-[#8A4B08] uppercase">
              <Calendar className="h-3 w-3" aria-hidden />
              <span>{recuerdo.fecha}</span>
            </div>
            <h3 className="fuente-serif text-lg font-bold text-[#1F1812]">{recuerdo.titulo}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#5C4D41]">{recuerdo.pie}</p>
          </figcaption>
        </motion.figure>
      </div>
    </Aparecer>
  );
}
