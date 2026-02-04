"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArticleSkeletonProps {
  featured?: boolean;
}

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("bg-[var(--surface-muted)] rounded", className)}
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function ArticleSkeleton({ featured = false }: ArticleSkeletonProps) {
  return (
    <div
      className={cn(
        "bg-[var(--surface)] rounded-2xl overflow-hidden",
        "border border-[var(--border-default)]",
        featured && "md:col-span-2"
      )}
    >
      {/* Image Section */}
      <div className={cn("relative", featured ? "h-56 md:h-64" : "h-44")}>
        <SkeletonPulse className="absolute inset-0 rounded-none" />

        {/* Category Badge Skeleton */}
        <div className="absolute top-3 left-3">
          <SkeletonPulse className="h-6 w-24 rounded-full" />
        </div>
      </div>

      {/* Content Section */}
      <div className={cn("p-5", featured && "p-6")}>
        {/* Title Skeleton */}
        <div className="mb-3 space-y-2">
          <SkeletonPulse className={cn("h-6 w-full", featured && "h-7")} />
          <SkeletonPulse className={cn("h-6 w-3/4", featured && "h-7")} />
        </div>

        {/* Excerpt Skeleton */}
        <div className="mb-4 space-y-2">
          <SkeletonPulse className="h-4 w-full" />
          <SkeletonPulse className="h-4 w-5/6" />
        </div>

        {/* Meta Footer Skeleton */}
        <div className="flex items-center justify-between">
          <SkeletonPulse className="h-4 w-20" />
          <SkeletonPulse className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

// Grid of skeletons for initial loading state
export function ArticleSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <ArticleSkeleton featured={i < 2} />
        </motion.div>
      ))}
    </div>
  );
}

// Featured article skeleton
export function FeaturedArticleSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ArticleSkeleton featured />
      <ArticleSkeleton featured />
    </div>
  );
}

export default ArticleSkeleton;
