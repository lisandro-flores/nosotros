import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type MotionProps,
  type UseInViewOptions,
  type Variants,
} from "motion/react";

type MarginType = UseInViewOptions["margin"];

export interface BlurFadeProps extends MotionProps {
  children: ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number; opacity?: number; filter?: string };
    visible: { y: number; opacity?: number; filter?: string };
  };
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  inView?: boolean;
  inViewMargin?: MarginType;
  blur?: string;
}

const getFilter = (v: Variants[string]) => (typeof v === "function" ? undefined : v.filter);

export function BlurFade({
  children,
  className,
  variant,
  duration = 0.22,
  delay = 0,
  offset = 6,
  direction = "up",
  inView = false,
  inViewMargin = "0px",
  blur = "2px",
  ...props
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
  const reduceMotion = useReducedMotion();
  const isInView = !inView || inViewResult;

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const initialOffset = direction === "right" || direction === "down" ? -offset : offset;
  const useBlur = !reduceMotion && blur !== "0px" && blur !== "0";

  const defaultVariants: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }
    : {
        hidden: {
          [axis]: initialOffset,
          opacity: 0,
          ...(useBlur ? { filter: `blur(${blur})` } : {}),
        },
        visible: {
          [axis]: 0,
          opacity: 1,
          ...(useBlur ? { filter: "blur(0px)" } : {}),
        },
      };

  const combinedVariants = variant ?? defaultVariants;
  const hiddenFilter = getFilter(combinedVariants.hidden);
  const visibleFilter = getFilter(combinedVariants.visible);
  const shouldTransitionFilter =
    useBlur && hiddenFilter != null && visibleFilter != null && hiddenFilter !== visibleFilter;

  const effectiveDuration = reduceMotion ? 0.15 : duration;
  const effectiveDelay = reduceMotion ? 0 : delay;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={combinedVariants}
      transition={{
        delay: effectiveDelay,
        duration: effectiveDuration,
        ease: [0.16, 1, 0.3, 1],
        ...(shouldTransitionFilter ? { filter: { duration: effectiveDuration } } : {}),
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
