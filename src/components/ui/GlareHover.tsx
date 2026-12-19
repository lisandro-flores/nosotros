import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface GlareHoverProps extends ComponentPropsWithoutRef<"div"> {
  width?: string;
  height?: string;
  background?: string;
  color?: `#${string}`;
  opacity?: number;
  angle?: number;
  size?: number;
  duration?: number;
  playOnce?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

function hexAToRgba(hex: `#${string}`, alpha: number): string {
  const corto = hex.slice(1);
  const completo =
    corto.length === 3
      ? corto
          .split("")
          .map((c) => c + c)
          .join("")
      : corto.padEnd(6, "0").slice(0, 6);
  const rojo = Number.parseInt(completo.slice(0, 2), 16);
  const verde = Number.parseInt(completo.slice(2, 4), 16);
  const azul = Number.parseInt(completo.slice(4, 6), 16);
  const opacidad = Math.min(1, Math.max(0, Number.isFinite(alpha) ? alpha : 0.28));
  return `rgba(${rojo}, ${verde}, ${azul}, ${opacidad})`;
}

/** Destello diagonal que aparece al pasar el cursor, en tonos amatista. */
export function GlareHover({
  width,
  height,
  background = "transparent",
  color = "#DDD6FE",
  opacity = 0.28,
  angle = -45,
  size = 250,
  duration = 650,
  playOnce = false,
  className,
  style,
  children,
  ...props
}: GlareHoverProps) {
  const angulo = Number.isFinite(angle) ? angle : -45;
  const tamano = Math.max(0, Number.isFinite(size) ? size : 250);
  const duracion = Math.max(0, Number.isFinite(duration) ? duration : 650);

  return (
    <div
      {...props}
      data-play-once={playOnce ? "true" : undefined}
      className={cn(
        "group relative isolate overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:content-['']",
        "before:bg-[linear-gradient(var(--gh-angle),transparent_calc(50%_-_var(--gh-size)/2),var(--gh-rgba)_50%,transparent_calc(50%_+_var(--gh-size)/2))]",
        "before:opacity-0 before:transition-opacity before:[transition-duration:var(--gh-duration)]",
        "group-hover:before:opacity-100 motion-reduce:before:transition-none",
        playOnce && "before:[animation-iteration-count:1]",
        className,
      )}
      style={
        {
          width,
          height,
          background,
          "--gh-angle": `${angulo}deg`,
          "--gh-duration": `${duracion}ms`,
          "--gh-size": `${tamano}%`,
          "--gh-rgba": hexAToRgba(color, opacity),
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
