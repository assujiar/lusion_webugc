"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
  /** Variant style of the divider */
  variant?: "wave" | "blob" | "curve" | "straight";
  /** Whether the divider points up or down */
  direction?: "up" | "down";
  /** Color of the divider (CSS variable or hex) */
  color?: string;
  /** Additional className */
  className?: string;
  /** Height of the divider */
  height?: number;
}

// SVG path data for different variants
const PATHS = {
  wave: {
    start: "M0,64 C160,32 320,96 480,64 C640,32 800,96 960,64 L960,0 L0,0 Z",
    end: "M0,64 C160,96 320,32 480,64 C640,96 800,32 960,64 L960,0 L0,0 Z",
  },
  blob: {
    start:
      "M0,96 C80,64 160,128 240,96 C320,64 400,128 480,96 C560,64 640,128 720,96 C800,64 880,128 960,96 L960,0 L0,0 Z",
    end: "M0,64 C80,96 160,32 240,64 C320,96 400,32 480,64 C560,96 640,32 720,64 C800,96 880,32 960,64 L960,0 L0,0 Z",
  },
  curve: {
    start: "M0,96 Q480,0 960,96 L960,0 L0,0 Z",
    end: "M0,64 Q480,128 960,64 L960,0 L0,0 Z",
  },
  straight: {
    start: "M0,32 L960,32 L960,0 L0,0 Z",
    end: "M0,32 L960,32 L960,0 L0,0 Z",
  },
};

/**
 * SectionDivider - Animated SVG divider between sections.
 *
 * Features:
 * - Multiple variants: wave, blob, curve, straight
 * - Scroll-based morph animation
 * - Respects prefers-reduced-motion
 * - Can point up or down
 *
 * @example
 * <SectionDivider variant="wave" direction="down" color="var(--bg-subtle)" />
 */
export function SectionDivider({
  variant = "wave",
  direction = "down",
  color = "var(--bg)",
  className,
  height = 64,
}: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();

  const shouldAnimate = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Morph progress for path animation
  const morphProgress = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const smoothProgress = useSpring(morphProgress, { stiffness: 100, damping: 30 });

  // Get path data for the variant
  const paths = PATHS[variant];

  // Interpolate between start and end paths based on scroll
  // For simplicity, we'll animate scale and translate instead of path morphing
  // (path morphing requires flubber or similar library)
  const scaleY = useTransform(smoothProgress, [0, 1], [1, 1.2]);
  const translateY = useTransform(smoothProgress, [0, 1], [0, 10]);

  const rotation = direction === "up" ? "rotate(180deg)" : "rotate(0deg)";

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden pointer-events-none",
        direction === "up" ? "-mt-px" : "-mb-px",
        className
      )}
      style={{ height }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 960 128"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{
          transform: rotation,
          scaleY: shouldAnimate ? scaleY : 1,
          translateY: shouldAnimate ? translateY : 0,
        }}
      >
        <motion.path d={paths.start} fill={color} initial={false} />
      </motion.svg>
    </div>
  );
}

/**
 * GradientDivider - A simple gradient fade divider.
 */
interface GradientDividerProps {
  /** Direction of the gradient */
  direction?: "up" | "down";
  /** Start color */
  fromColor?: string;
  /** End color */
  toColor?: string;
  /** Height of the divider */
  height?: number;
  className?: string;
}

export function GradientDivider({
  direction = "down",
  fromColor = "var(--bg)",
  toColor = "transparent",
  height = 64,
  className,
}: GradientDividerProps) {
  const gradientDirection = direction === "down" ? "to bottom" : "to top";

  return (
    <div
      className={cn("relative w-full pointer-events-none", className)}
      style={{
        height,
        background: `linear-gradient(${gradientDirection}, ${fromColor} 0%, ${toColor} 100%)`,
      }}
      aria-hidden="true"
    />
  );
}

export default SectionDivider;
