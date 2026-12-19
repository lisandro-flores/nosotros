import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface ShineBorderProps extends HTMLAttributes<HTMLDivElement> {
  borderWidth?: number;
  duration?: number;
  shineColor?: string | string[];
  className?: string;
  style?: CSSProperties;
}

/** Borde luminoso giratorio, enmascarado para dejar solo el contorno. */
export function ShineBorder({
  borderWidth = 1,
  duration = 14,
  shineColor = ["#A78BFA", "#F5C451", "#C4B5FD"],
  className,
  style,
  children,
  ...props
}: ShineBorderProps) {
  const colores = Array.isArray(shineColor) ? shineColor : [shineColor];
  const seguros = colores.length > 0 ? colores : ["#A78BFA"];
  const gradiente = `linear-gradient(var(--shine-angle, 135deg), ${seguros.join(", ")}, ${seguros[0]})`;
  const ancho = Math.max(0, Number.isFinite(borderWidth) ? borderWidth : 1);

  return (
    <div
      {...props}
      className={cn("relative overflow-hidden rounded-xl", className)}
      style={
        {
          "--shine-angle": "0deg",
          "--duration": `${Math.max(0.1, Number.isFinite(duration) ? duration : 14)}s`,
          ...style,
        } as CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className="motion-safe:animate-shine pointer-events-none absolute inset-0 size-full rounded-[inherit]"
        style={{
          padding: ancho,
          background: gradiente,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      {children}
    </div>
  );
}
