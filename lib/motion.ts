"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Transition, Variants, TargetAndTransition } from "framer-motion";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ==========================================================================
   GSAP EASING PRESETS
   Custom easing functions for consistent motion language
   ========================================================================== */

export const easing = {
  // Standard easings
  smooth: "power2.out",
  smoothInOut: "power2.inOut",

  // Cinematic easings
  cinematic: "power3.out",
  cinematicIn: "power3.in",
  cinematicInOut: "power3.inOut",

  // Elastic/bouncy
  elastic: "elastic.out(1, 0.5)",
  bounce: "bounce.out",

  // Expo for dramatic reveals
  expo: "expo.out",
  expoIn: "expo.in",
  expoInOut: "expo.inOut",

  // Back for overshoot effects
  back: "back.out(1.7)",
  backIn: "back.in(1.7)",
  backInOut: "back.inOut(1.7)",

  // Custom cubic beziers
  snappy: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  anticipate: "cubic-bezier(0.36, 0, 0.66, -0.56)",
} as const;

/* ==========================================================================
   GSAP TIMELINE HELPERS
   Utility functions for creating consistent GSAP timelines
   ========================================================================== */

interface TimelineConfig {
  defaults?: gsap.TweenVars;
  paused?: boolean;
  onComplete?: () => void;
  onStart?: () => void;
  onUpdate?: () => void;
}

/**
 * Create a preconfigured GSAP timeline with defaults
 */
export function createTimeline(config: TimelineConfig = {}) {
  return gsap.timeline({
    defaults: {
      duration: 0.6,
      ease: easing.cinematic,
      ...config.defaults,
    },
    paused: config.paused ?? false,
    onComplete: config.onComplete,
    onStart: config.onStart,
    onUpdate: config.onUpdate,
  });
}

/**
 * Create a staggered reveal animation
 */
export function staggerReveal(
  targets: gsap.TweenTarget,
  options: {
    y?: number;
    opacity?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    onComplete?: () => void;
  } = {}
) {
  const {
    y = 40,
    opacity = 0,
    duration = 0.8,
    stagger = 0.1,
    ease = easing.cinematic,
    onComplete,
  } = options;

  return gsap.fromTo(
    targets,
    { y, opacity },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease,
      onComplete,
    }
  );
}

/**
 * Create a scroll-triggered animation
 */
export function scrollReveal(
  target: gsap.TweenTarget,
  triggerElement: string | Element,
  options: {
    y?: number;
    opacity?: number;
    duration?: number;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    markers?: boolean;
    onEnter?: () => void;
    onLeave?: () => void;
  } = {}
) {
  const {
    y = 60,
    opacity = 0,
    duration = 1,
    start = "top 80%",
    end = "bottom 20%",
    scrub = false,
    markers = false,
    onEnter,
    onLeave,
  } = options;

  return gsap.fromTo(
    target,
    { y, opacity },
    {
      y: 0,
      opacity: 1,
      duration,
      ease: easing.cinematic,
      scrollTrigger: {
        trigger: triggerElement,
        start,
        end,
        scrub,
        markers,
        onEnter,
        onLeave,
      },
    }
  );
}

/**
 * Create a parallax scroll effect
 */
export function parallax(
  target: gsap.TweenTarget,
  triggerElement: string | Element,
  options: {
    yPercent?: number;
    speed?: number;
    scrub?: boolean | number;
  } = {}
) {
  const { yPercent = -20, speed = 1, scrub = true } = options;

  return gsap.to(target, {
    yPercent: yPercent * speed,
    ease: "none",
    scrollTrigger: {
      trigger: triggerElement,
      start: "top bottom",
      end: "bottom top",
      scrub,
    },
  });
}

/**
 * Kill all ScrollTriggers - useful for cleanup
 */
export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

/**
 * Refresh all ScrollTriggers - useful after layout changes
 */
export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

/* ==========================================================================
   FRAMER MOTION VARIANTS
   Reusable animation variants for consistent motion
   ========================================================================== */

/**
 * Fade in from bottom with stagger
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

/**
 * Scale in with fade
 */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

/**
 * Slide in from left
 */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

/**
 * Slide in from right
 */
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

/**
 * Blur reveal (premium effect)
 */
export const blurReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

/**
 * Stagger container for children
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/**
 * Stagger container with faster animation
 */
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

/**
 * Letter-by-letter text reveal
 */
export const letterReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: custom * 0.03,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

/**
 * Word-by-word text reveal
 */
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: custom * 0.08,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

/* ==========================================================================
   FRAMER MOTION TRANSITION PRESETS
   Reusable transition configurations
   ========================================================================== */

export const transitions = {
  // Standard transitions
  smooth: {
    duration: 0.3,
    ease: [0.25, 0.4, 0.25, 1],
  } as Transition,

  // Spring transitions
  spring: {
    type: "spring",
    stiffness: 300,
    damping: 30,
  } as Transition,

  springBouncy: {
    type: "spring",
    stiffness: 400,
    damping: 20,
  } as Transition,

  springStiff: {
    type: "spring",
    stiffness: 500,
    damping: 35,
  } as Transition,

  // Tween transitions
  cinematic: {
    duration: 0.8,
    ease: [0.25, 0.4, 0.25, 1],
  } as Transition,

  slow: {
    duration: 1.2,
    ease: [0.25, 0.4, 0.25, 1],
  } as Transition,

  // Page transitions
  pageEnter: {
    duration: 0.6,
    ease: [0.25, 0.4, 0.25, 1],
  } as Transition,

  pageExit: {
    duration: 0.4,
    ease: [0.4, 0, 0.6, 1],
  } as Transition,
} as const;

/* ==========================================================================
   FRAMER MOTION HOVER/TAP ANIMATIONS
   Micro-interaction presets
   ========================================================================== */

export const hoverScale: TargetAndTransition = {
  scale: 1.02,
  transition: transitions.spring,
};

export const hoverScaleLarge: TargetAndTransition = {
  scale: 1.05,
  transition: transitions.spring,
};

export const tapScale: TargetAndTransition = {
  scale: 0.98,
  transition: transitions.springStiff,
};

export const hoverLift: TargetAndTransition = {
  y: -4,
  transition: transitions.spring,
};

export const hoverGlow = (color: string = "rgba(255, 70, 0, 0.3)"): TargetAndTransition => ({
  boxShadow: `0 0 20px ${color}`,
  transition: transitions.smooth,
});

/* ==========================================================================
   UTILITY FUNCTIONS
   ========================================================================== */

/**
 * Split text into spans for character-level animation
 */
export function splitTextToChars(text: string): string[] {
  return text.split("");
}

/**
 * Split text into word spans for word-level animation
 */
export function splitTextToWords(text: string): string[] {
  return text.split(" ");
}

/**
 * Create a delay sequence for stagger animations
 */
export function createStaggerDelay(index: number, baseDelay: number = 0.1): number {
  return index * baseDelay;
}

/**
 * Lerp (linear interpolation) utility
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Map a value from one range to another
 */
export function mapRange(
  value: number,
  inputMin: number,
  inputMax: number,
  outputMin: number,
  outputMax: number
): number {
  return outputMin + ((value - inputMin) * (outputMax - outputMin)) / (inputMax - inputMin);
}

/**
 * Check if we should use reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Get motion-safe animation properties
 * Returns reduced/no animation if user prefers reduced motion
 */
export function getMotionSafeProps<T extends object>(animatedProps: T, staticProps: T): T {
  if (prefersReducedMotion()) {
    return staticProps;
  }
  return animatedProps;
}
