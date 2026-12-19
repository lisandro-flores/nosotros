import { useId, type ReactElement } from "react";
import { cn } from "../../utils/cn";

export interface BacklightProps {
  blur?: number;
  className?: string;
  children?: ReactElement;
}

/** Halo SVG saturado y difuminado, recortado para no desbordar el contenedor. */
export function Backlight({ blur = 20, className, children }: BacklightProps) {
  const id = useId();
  const desenfoque = Math.max(0, Number.isFinite(blur) ? blur : 20);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <svg
        aria-hidden="true"
        className="size-full"
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
      >
        <defs>
          <filter
            id={id}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation={desenfoque} result="difuminado" />
            <feColorMatrix
              in="difuminado"
              type="saturate"
              values="2.5"
              result="saturado"
            />
            <feComposite in="SourceGraphic" in2="saturado" operator="over" />
          </filter>
        </defs>
        <g filter={`url(#${id})`}>{children}</g>
      </svg>
    </div>
  );
}
