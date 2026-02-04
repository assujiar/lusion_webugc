"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface MotionCardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  /** Unique identifier for shared element transition */
  layoutId?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * MotionCard - A motion wrapper for cards with shared element transition support.
 *
 * Use this to wrap cards that should morph between pages.
 * The layoutId should be consistent across pages for the morphing effect.
 *
 * @example
 * // On listing page
 * <MotionCard layoutId={`card-${item.id}`}>
 *   <Card>{item.title}</Card>
 * </MotionCard>
 *
 * // On detail page
 * <MotionCard layoutId={`card-${item.id}`}>
 *   <CardDetail>{item.title}</CardDetail>
 * </MotionCard>
 */
export function MotionCard({ layoutId, children, className, ...props }: MotionCardProps) {
  const { prefersReducedMotion } = useUIStore();

  // If reduced motion, render without motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      layoutId={layoutId}
      className={cn(className)}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * MotionElement - Generic motion wrapper for any HTML element.
 */
interface MotionElementProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  layoutId?: string;
  as?: "div" | "section" | "article" | "span";
  children: React.ReactNode;
  className?: string;
}

export function MotionElement({
  layoutId,
  as = "div",
  children,
  className,
  ...props
}: MotionElementProps) {
  const { prefersReducedMotion } = useUIStore();

  if (prefersReducedMotion) {
    const Element = as;
    return <Element className={className}>{children}</Element>;
  }

  const MotionComponent = motion[as];

  return (
    <MotionComponent
      layoutId={layoutId}
      className={cn(className)}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

export default MotionCard;
