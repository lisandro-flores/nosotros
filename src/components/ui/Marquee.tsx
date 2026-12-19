import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: ReactNode;
  vertical?: boolean;
  repeat?: number;
}

/** Cinta infinita y fluida; se duplica `repeat` veces para sellar el bucle. */
export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(function Marquee(
  {
    className,
    reverse = false,
    pauseOnHover = false,
    children,
    vertical = false,
    repeat = 4,
    ...props
  },
  ref,
) {
  const copias = Math.max(1, Math.min(Math.trunc(repeat) || 4, 12));

  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        className,
      )}
    >
      {Array.from({ length: copias }, (_, i) => (
        <div
          key={i}
          className={cn(
            "flex shrink-0 motion-reduce:animate-none [gap:var(--gap)]",
            vertical ? "animate-marquee-vertical flex-col" : "animate-marquee flex-row",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
});
