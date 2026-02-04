"use client";

import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/stores/ui-store";

interface SkeletonProps {
  className?: string;
  variant?: "default" | "playful";
}

/**
 * Base Skeleton Component
 *
 * Animated loading placeholder with shimmer effect.
 * Has "playful" variant with blob-based pulsing animation.
 */
export function Skeleton({ className, variant = "default" }: SkeletonProps) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <div
      className={cn(
        variant === "playful" ? "skeleton-playful" : "skeleton",
        prefersReducedMotion && "animate-none",
        className
      )}
      aria-hidden="true"
      role="presentation"
    />
  );
}

/**
 * Text Skeleton
 *
 * For placeholder text lines.
 */
interface TextSkeletonProps extends SkeletonProps {
  width?: "sm" | "md" | "lg" | "full";
  lines?: number;
}

export function TextSkeleton({
  className,
  variant = "default",
  width = "full",
  lines = 1,
}: TextSkeletonProps) {
  const widthClasses = {
    sm: "w-[40%]",
    md: "w-[70%]",
    lg: "w-[90%]",
    full: "w-full",
  };

  if (lines === 1) {
    return (
      <Skeleton
        className={cn("skeleton-text h-4", widthClasses[width], className)}
        variant={variant}
      />
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            "skeleton-text h-4",
            // Last line is shorter
            i === lines - 1 ? "w-[60%]" : widthClasses[width]
          )}
          variant={variant}
        />
      ))}
    </div>
  );
}

/**
 * Card Skeleton
 *
 * For placeholder cards (e.g., service cards, blog cards).
 */
interface CardSkeletonProps extends SkeletonProps {
  hasImage?: boolean;
  hasTitle?: boolean;
  hasDescription?: boolean;
  hasAction?: boolean;
}

export function CardSkeleton({
  className,
  variant = "default",
  hasImage = true,
  hasTitle = true,
  hasDescription = true,
  hasAction = false,
}: CardSkeletonProps) {
  return (
    <div className={cn("surface-card p-4 space-y-4", className)}>
      {hasImage && <Skeleton className="skeleton-card w-full h-40" variant={variant} />}
      {hasTitle && <TextSkeleton width="lg" variant={variant} />}
      {hasDescription && <TextSkeleton lines={3} variant={variant} />}
      {hasAction && <Skeleton className="skeleton-button w-32" variant={variant} />}
    </div>
  );
}

/**
 * Avatar Skeleton
 *
 * For placeholder avatars/profile images.
 */
interface AvatarSkeletonProps extends SkeletonProps {
  size?: "sm" | "md" | "lg" | "xl";
}

export function AvatarSkeleton({
  className,
  variant = "default",
  size = "md",
}: AvatarSkeletonProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  return (
    <Skeleton className={cn("skeleton-avatar", sizeClasses[size], className)} variant={variant} />
  );
}

/**
 * Grid Skeleton
 *
 * For placeholder grids (e.g., service grids, team grids).
 */
interface GridSkeletonProps {
  className?: string;
  variant?: "default" | "playful";
  columns?: 1 | 2 | 3 | 4;
  items?: number;
  itemType?: "card" | "text" | "avatar";
}

export function GridSkeleton({
  className,
  variant = "default",
  columns = 3,
  items = 6,
  itemType = "card",
}: GridSkeletonProps) {
  const gridClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  const renderItem = (index: number) => {
    switch (itemType) {
      case "text":
        return <TextSkeleton key={index} lines={3} variant={variant} />;
      case "avatar":
        return (
          <div key={index} className="flex items-center gap-3">
            <AvatarSkeleton variant={variant} />
            <div className="flex-1 space-y-2">
              <TextSkeleton width="md" variant={variant} />
              <TextSkeleton width="sm" variant={variant} />
            </div>
          </div>
        );
      case "card":
      default:
        return <CardSkeleton key={index} variant={variant} />;
    }
  };

  return (
    <div className={cn("grid gap-6", gridClasses[columns], className)}>
      {Array.from({ length: items }).map((_, i) => renderItem(i))}
    </div>
  );
}

/**
 * Hero Skeleton
 *
 * For placeholder hero sections.
 */
interface HeroSkeletonProps {
  className?: string;
  variant?: "default" | "playful";
}

export function HeroSkeleton({ className, variant = "default" }: HeroSkeletonProps) {
  return (
    <div className={cn("py-20 md:py-32", className)}>
      <div className="container-custom">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <Skeleton className="h-8 w-32 rounded-full" variant={variant} />

          {/* Title */}
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" variant={variant} />
            <Skeleton className="h-12 w-3/4" variant={variant} />
          </div>

          {/* Description */}
          <TextSkeleton lines={3} variant={variant} className="max-w-2xl" />

          {/* CTA Buttons */}
          <div className="flex gap-4 pt-4">
            <Skeleton className="skeleton-button w-40" variant={variant} />
            <Skeleton className="skeleton-button w-32" variant={variant} />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * PageSkeleton
 *
 * Full page loading skeleton with hero and content sections.
 */
interface PageSkeletonProps {
  className?: string;
  variant?: "default" | "playful";
  sections?: number;
}

export function PageSkeleton({ className, variant = "playful", sections = 3 }: PageSkeletonProps) {
  return (
    <div className={cn("min-h-screen", className)}>
      <HeroSkeleton variant={variant} />

      {Array.from({ length: sections }).map((_, i) => (
        <section key={i} className="py-16 md:py-24">
          <div className="container-custom">
            {/* Section Header */}
            <div className="text-center mb-12">
              <Skeleton className="h-8 w-48 mx-auto mb-4" variant={variant} />
              <TextSkeleton width="md" className="mx-auto" variant={variant} />
            </div>

            {/* Grid Content */}
            <GridSkeleton columns={i === 0 ? 3 : 2} items={i === 0 ? 6 : 4} variant={variant} />
          </div>
        </section>
      ))}
    </div>
  );
}

export default Skeleton;
