"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useUIStore } from "@/lib/stores/ui-store";
import { useUIPlayfulStore, useShouldEnablePlayful } from "@/lib/stores/ui-playful-store";
import { cn } from "@/lib/utils";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface IndustrialGridProps {
  className?: string;
  variant?: "default" | "subtle" | "intense";
  scrollAnimated?: boolean;
  disabled?: boolean;
}

/**
 * IndustrialGrid Component
 *
 * Animated grid background with industrial aesthetic.
 * Grid transforms (scale, skew) based on scroll position.
 * Automatically disabled on mobile or reduced motion.
 */
export function IndustrialGrid({
  className,
  variant = "default",
  scrollAnimated = true,
  disabled = false,
}: IndustrialGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const { isMobile, prefersReducedMotion } = useUIStore();
  const { gridMorphEnabled } = useUIPlayfulStore();
  const { enableGridMorph } = useShouldEnablePlayful();

  // Determine if grid should be rendered with animation
  const shouldAnimate =
    !disabled &&
    !isMobile &&
    !prefersReducedMotion &&
    gridMorphEnabled &&
    enableGridMorph &&
    scrollAnimated;

  useEffect(() => {
    if (!shouldAnimate || !gridRef.current) return;

    const grid = gridRef.current;

    // Create scroll-triggered animation
    const animation = gsap.to(grid, {
      scale: 1.05,
      skewX: 2,
      rotation: 1,
      ease: "none",
      scrollTrigger: {
        trigger: grid.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === grid.parentElement) {
          trigger.kill();
        }
      });
    };
  }, [shouldAnimate]);

  // Get variant-specific classes
  const variantClasses = {
    default: "",
    subtle: "grid-morph-subtle",
    intense: "",
  };

  // If mobile or reduced motion, show static version
  if (isMobile || prefersReducedMotion || disabled) {
    return (
      <div
        className={cn("industrial-grid", className)}
        style={{ opacity: 0.3 }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={gridRef}
      className={cn("grid-morph", variantClasses[variant], className)}
      aria-hidden="true"
    />
  );
}

/**
 * ScrollGrid Component
 *
 * A version of IndustrialGrid with more complex scroll-linked animations.
 * Creates a parallax-like depth effect with the grid.
 */
interface ScrollGridProps {
  className?: string;
  triggerElement?: string;
  depth?: number; // Parallax depth multiplier
}

export function ScrollGrid({ className, triggerElement, depth = 0.5 }: ScrollGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return;

    const grid = gridRef.current;
    const trigger = triggerElement || grid.parentElement;

    // Create parallax effect
    gsap.to(grid, {
      yPercent: -20 * depth,
      scale: 1 + 0.1 * depth,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Create grid morph effect
    gsap.to(grid, {
      skewX: 3 * depth,
      skewY: 1 * depth,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top 80%",
        end: "bottom 20%",
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === trigger) {
          t.kill();
        }
      });
    };
  }, [prefersReducedMotion, triggerElement, depth]);

  if (prefersReducedMotion) {
    return null;
  }

  return <div ref={gridRef} className={cn("grid-morph", className)} aria-hidden="true" />;
}

export default IndustrialGrid;
