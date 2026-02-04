"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("bg-[var(--surface-muted)] rounded", className)}
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function RouteSkeleton() {
  return (
    <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border-default)] overflow-hidden">
      {/* Header */}
      <div className="relative p-6 bg-gradient-to-br from-[var(--surface-muted)]/50 to-transparent">
        {/* Badge skeleton */}
        <div className="absolute top-4 right-4">
          <SkeletonPulse className="h-6 w-16 rounded-full" />
        </div>

        {/* Route visualization skeleton */}
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <SkeletonPulse className="h-3 w-12 mb-2" />
            <SkeletonPulse className="h-6 w-24 mb-1" />
            <SkeletonPulse className="h-4 w-16" />
          </div>

          {/* Arrow section */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex gap-1">
              <SkeletonPulse className="w-6 h-6 rounded-full" />
              <SkeletonPulse className="w-6 h-6 rounded-full" />
            </div>
            <SkeletonPulse className="w-16 h-px" />
          </div>

          <div className="flex-1">
            <SkeletonPulse className="h-3 w-8 mb-2 ml-auto" />
            <SkeletonPulse className="h-6 w-20 mb-1 ml-auto" />
            <SkeletonPulse className="h-4 w-14 ml-auto" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-4">
        {/* Description skeleton */}
        <div className="mb-4 space-y-2">
          <SkeletonPulse className="h-4 w-full" />
          <SkeletonPulse className="h-4 w-3/4" />
        </div>

        {/* Transit times skeleton */}
        <div className="flex flex-wrap gap-2 mb-4">
          <SkeletonPulse className="h-7 w-28 rounded-full" />
          <SkeletonPulse className="h-7 w-24 rounded-full" />
        </div>

        {/* Footer skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            <SkeletonPulse className="w-8 h-8 rounded-lg" />
            <SkeletonPulse className="w-8 h-8 rounded-lg" />
          </div>
          <SkeletonPulse className="h-5 w-24" />
        </div>
      </div>
    </div>
  );
}

// Grid of route skeletons
export function RouteSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <RouteSkeleton />
        </motion.div>
      ))}
    </div>
  );
}

// Filter skeleton
export function FilterSkeleton() {
  return (
    <div className="space-y-4">
      <div>
        <SkeletonPulse className="h-4 w-16 mb-3" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonPulse key={i} className="h-10 w-20 rounded-full" />
          ))}
        </div>
      </div>
      <div>
        <SkeletonPulse className="h-4 w-24 mb-3" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonPulse key={i} className="h-10 w-16 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default RouteSkeleton;
