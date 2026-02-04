"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";

interface PageTransitionProps {
  children: React.ReactNode;
}

// Transition variants with elegant easing
const pageVariants = {
  initial: {
    opacity: 0,
    scale: 0.98,
    filter: "blur(4px)",
  },
  enter: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    filter: "blur(4px)",
  },
};

// Reduced motion variants (no animation)
const reducedMotionVariants = {
  initial: { opacity: 1 },
  enter: { opacity: 1 },
  exit: { opacity: 1 },
};

// Elegant cubic bezier easing
const pageTransition = {
  type: "tween",
  ease: [0.25, 0.4, 0.25, 1],
  duration: 0.6,
};

// Instant transition for reduced motion
const reducedMotionTransition = {
  duration: 0,
};

/**
 * PageTransition component that wraps page content and provides
 * smooth morph transitions between routes using Framer Motion.
 *
 * Features:
 * - Fade + scale + blur effect on page change
 * - Respects prefers-reduced-motion
 * - Uses AnimatePresence for exit animations
 * - Supports shared element transitions via layoutId
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const { prefersReducedMotion } = useUIStore();

  const variants = prefersReducedMotion ? reducedMotionVariants : pageVariants;
  const transition = prefersReducedMotion ? reducedMotionTransition : pageTransition;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial="initial"
        animate="enter"
        exit="exit"
        variants={variants}
        transition={transition}
        className="flex-1"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default PageTransition;
