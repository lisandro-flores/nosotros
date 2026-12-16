import { useRef, useState } from "react";
import type React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Calendar, Camera } from "lucide-react";
import type { Recuerdo } from "../types";
import { Aparecer } from "./Aparecer";

/**
 * 📷 TARJETA POLAROID AMATISTA CON INCLINACIÓN 3D TÁCTIL Y PARADA DE AUTO-SCROLL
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
    <Aparecer delay={indice * 60}>
      <div style={{ perspective: 1000 }} className="mx-auto w-full min-w-0 max-w-sm md:max-w-md">
        <motion.figure
          ref={cardRef}
          data-parada-foto={indice}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerLeave}
          whileHover={reduceMotion ? undefined : { scale: 1.015 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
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
          className="relative mx-auto w-full select-none rounded-2xl border border-violet-300/20 bg-[#171026] p-3.5 pb-5 shadow-2xl shadow-black/65 transition-colors duration-300 hover:border-violet-300/45"
        >
          {!reduceMotion && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
              style={{ opacity: sheenOpacity }}
            >
              <motion.div
                className="absolute h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.34)_0%,rgba(245,196,81,0.16)_38%,transparent_70%)]"
                style={{ left: sheenLeft, top: sheenTop }}
              />
            </motion.div>
          )}

          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0D0917] ring-1 ring-violet-300/15">
            {error ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#C4B9DB]">
                <Camera className="h-8 w-8 text-[#A78BFA]" aria-hidden />
                <span className="text-sm font-medium text-[#F5F2FF]">Foto no disponible</span>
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
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-violet-300/18 bg-[#23183A] px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wider text-[#DDD6FE] uppercase">
              <Calendar className="h-3 w-3 text-[#F5C451]" aria-hidden />
              <span>{recuerdo.fecha}</span>
            </div>
            <h3 className="fuente-serif text-lg font-bold text-[#F5F2FF]">{recuerdo.titulo}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#C4B9DB]">{recuerdo.pie}</p>
          </figcaption>
        </motion.figure>
      </div>
    </Aparecer>
  );
}
