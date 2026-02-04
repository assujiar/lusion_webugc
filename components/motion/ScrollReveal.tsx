"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Animation direction */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Delay before animation starts (in seconds) */
  delay?: number;
  /** Duration of the animation */
  duration?: number;
  /** Distance to travel during animation */
  distance?: number;
  /** Whether to only animate once */
  once?: boolean;
  /** Threshold for triggering animation (0-1) */
  threshold?: number;
}

/**
 * ScrollReveal - Wrapper component for scroll-triggered reveal animations.
 *
 * @example
 * <ScrollReveal direction="up" delay={0.2}>
 *   <Card>Content</Card>
 * </ScrollReveal>
 */
export function ScrollReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.6,
  distance = 30,
  once = true,
  threshold = 0.1,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const isInView = useInView(ref, { once, amount: threshold });

  const shouldAnimate = isDesktop && !prefersReducedMotion;

  // Calculate initial position based on direction
  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { y: distance, x: 0 };
      case "down":
        return { y: -distance, x: 0 };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
      default:
        return { x: 0, y: 0 };
    }
  };

  const initialPosition = getInitialPosition();

  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{
        opacity: 0,
        ...initialPosition,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              x: 0,
              y: 0,
            }
          : {
              opacity: 0,
              ...initialPosition,
            }
      }
      transition={{
        duration,
        delay,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxProps {
  children: React.ReactNode;
  className?: string;
  /** Speed of parallax effect (-1 to 1, negative = opposite direction) */
  speed?: number;
  /** Additional style */
  style?: React.CSSProperties;
}

/**
 * ScrollParallax - Wrapper for parallax scroll effects.
 *
 * @example
 * <ScrollParallax speed={0.5}>
 *   <BackgroundImage />
 * </ScrollParallax>
 */
export function ScrollParallax({ children, className, speed = 0.3, style }: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();

  const shouldAnimate = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yRaw = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);
  const y = useSpring(yRaw, { stiffness: 100, damping: 30 });

  if (!shouldAnimate) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={cn(className)} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Delay between each child animation */
  staggerDelay?: number;
  /** Initial delay before first child */
  delayChildren?: number;
}

/**
 * StaggerContainer - Container for staggered child animations.
 *
 * @example
 * <StaggerContainer staggerDelay={0.1}>
 *   <StaggerItem><Card /></StaggerItem>
 *   <StaggerItem><Card /></StaggerItem>
 * </StaggerContainer>
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
  delayChildren = 0.1,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const shouldAnimate = isDesktop && !prefersReducedMotion;

  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * StaggerItem - Child component for StaggerContainer.
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={{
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
      }}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
