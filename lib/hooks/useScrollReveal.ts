"use client";

import { useRef } from "react";
import { useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";

interface UseScrollRevealOptions {
  /** Offset for scroll trigger: [start, end] */
  offset?: [string, string];
  /** Output range for Y translation (in pixels) */
  yRange?: [number, number];
  /** Output range for opacity */
  opacityRange?: [number, number];
  /** Output range for scale */
  scaleRange?: [number, number];
  /** Spring config for smoother animations */
  springConfig?: {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
}

interface ScrollRevealValues {
  ref: React.RefObject<HTMLDivElement | null>;
  scrollYProgress: MotionValue<number>;
  y: MotionValue<number>;
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  shouldAnimate: boolean;
}

/**
 * Custom hook for scroll-based reveal animations.
 *
 * @example
 * const { ref, y, opacity, shouldAnimate } = useScrollReveal();
 *
 * return (
 *   <motion.div
 *     ref={ref}
 *     style={shouldAnimate ? { y, opacity } : undefined}
 *   >
 *     Content
 *   </motion.div>
 * );
 */
export function useScrollReveal(options: UseScrollRevealOptions = {}): ScrollRevealValues {
  const {
    offset = ["start end", "end start"],
    yRange = [30, 0],
    opacityRange = [0, 1],
    scaleRange = [0.95, 1],
    springConfig = { stiffness: 100, damping: 30, mass: 1 },
  } = options;

  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();

  // Only animate on desktop and when reduced motion is not preferred
  const shouldAnimate = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ["start end", "end start"],
  });

  // Transform scroll progress to animation values
  const yRaw = useTransform(scrollYProgress, [0, 0.5], yRange);
  const opacityRaw = useTransform(scrollYProgress, [0, 0.3], opacityRange);
  const scaleRaw = useTransform(scrollYProgress, [0, 0.5], scaleRange);

  // Apply spring for smoother animations
  const y = useSpring(yRaw, springConfig);
  const opacity = useSpring(opacityRaw, springConfig);
  const scale = useSpring(scaleRaw, springConfig);

  return {
    ref,
    scrollYProgress,
    y,
    opacity,
    scale,
    shouldAnimate,
  };
}

interface UseParallaxOptions {
  /** Speed multiplier for parallax effect (negative = opposite direction) */
  speed?: number;
  /** Offset for scroll trigger */
  offset?: [string, string];
}

interface ParallaxValues {
  ref: React.RefObject<HTMLDivElement | null>;
  y: MotionValue<number>;
  shouldAnimate: boolean;
}

/**
 * Custom hook for parallax scroll effects.
 *
 * @example
 * const { ref, y, shouldAnimate } = useParallax({ speed: 0.5 });
 *
 * return (
 *   <motion.div ref={ref} style={shouldAnimate ? { y } : undefined}>
 *     Background
 *   </motion.div>
 * );
 */
export function useParallax(options: UseParallaxOptions = {}): ParallaxValues {
  const { speed = 0.3, offset = ["start end", "end start"] } = options;

  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();

  const shouldAnimate = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ["start end", "end start"],
  });

  // Calculate parallax offset based on speed
  const yRaw = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);
  const y = useSpring(yRaw, { stiffness: 100, damping: 30 });

  return {
    ref,
    y,
    shouldAnimate,
  };
}

interface UseStaggerRevealOptions {
  /** Base delay between items */
  staggerDelay?: number;
}

/**
 * Generate stagger animation variants for list items.
 */
export function getStaggerVariants(options: UseStaggerRevealOptions = {}) {
  const { staggerDelay = 0.1 } = options;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return { containerVariants, itemVariants };
}

export default useScrollReveal;
