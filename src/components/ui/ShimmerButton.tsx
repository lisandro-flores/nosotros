import React, { type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from "react";

export interface ShimmerButtonProps extends ComponentPropsWithoutRef<"button"> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: ReactNode;
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      shimmerColor = "#FDE68A",
      shimmerSize = "0.08em",
      shimmerDuration = "3.2s",
      borderRadius = "9999px",
      background = "linear-gradient(135deg, #1A1F2E 0%, #11141D 100%)",
      className,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as CSSProperties
        }
        className={[
          "group relative z-0 inline-flex min-h-13 cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-amber-200/25 px-7 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap text-[#F6F2EA] [background:var(--bg)] shadow-lg shadow-black/40",
          "transform-gpu transition-all duration-300 ease-in-out hover:border-amber-300/50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 touch-manipulation",
          "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F5C451]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        <div
          aria-hidden
          className="pointer-events-none -z-30 blur-[2px] @container-[size] absolute inset-0 overflow-visible motion-reduce:hidden"
        >
          <div className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]">
            <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>

        <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
          {children}
        </span>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full rounded-[inherit] shadow-[inset_0_-8px_12px_rgba(245,196,81,0.12)] transition-all duration-300 ease-in-out group-hover:shadow-[inset_0_-6px_14px_rgba(245,196,81,0.22)] group-active:shadow-[inset_0_-10px_14px_rgba(245,196,81,0.26)]"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]"
        />
      </button>
    );
  },
);

ShimmerButton.displayName = "ShimmerButton";
