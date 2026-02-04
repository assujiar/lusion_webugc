"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";
import { useUIPlayfulStore, useShouldEnablePlayful } from "@/lib/stores/ui-playful-store";
import { cn } from "@/lib/utils";

interface BlobConfig {
  id: string;
  size: "xs" | "sm" | "md" | "lg" | "xl";
  color: "primary" | "accent" | "secondary";
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  delay?: number;
}

interface BlobClusterProps {
  className?: string;
  variant?: "default" | "hero" | "subtle" | "footer";
  customBlobs?: BlobConfig[];
  disabled?: boolean;
}

// Preset blob configurations for different variants
const blobPresets: Record<string, BlobConfig[]> = {
  default: [
    { id: "blob-1", size: "lg", color: "primary", position: { top: "-10%", left: "-5%" } },
    {
      id: "blob-2",
      size: "md",
      color: "accent",
      position: { top: "20%", right: "-10%" },
      delay: 2,
    },
    {
      id: "blob-3",
      size: "sm",
      color: "secondary",
      position: { bottom: "10%", left: "20%" },
      delay: 4,
    },
  ],
  hero: [
    { id: "blob-1", size: "xl", color: "primary", position: { top: "-20%", left: "-10%" } },
    {
      id: "blob-2",
      size: "lg",
      color: "accent",
      position: { top: "10%", right: "-15%" },
      delay: 3,
    },
    {
      id: "blob-3",
      size: "md",
      color: "secondary",
      position: { bottom: "-5%", left: "30%" },
      delay: 6,
    },
    {
      id: "blob-4",
      size: "sm",
      color: "primary",
      position: { top: "40%", right: "10%" },
      delay: 1,
    },
    {
      id: "blob-5",
      size: "md",
      color: "accent",
      position: { bottom: "20%", right: "20%" },
      delay: 4,
    },
  ],
  subtle: [
    { id: "blob-1", size: "md", color: "primary", position: { top: "0%", right: "0%" } },
    { id: "blob-2", size: "sm", color: "accent", position: { bottom: "0%", left: "0%" }, delay: 2 },
  ],
  footer: [
    { id: "blob-1", size: "lg", color: "primary", position: { top: "-30%", left: "10%" } },
    {
      id: "blob-2",
      size: "md",
      color: "accent",
      position: { top: "-20%", right: "20%" },
      delay: 3,
    },
  ],
};

/**
 * BlobCluster Component
 *
 * Renders animated gradient blobs for organic, playful backgrounds.
 * Automatically disabled on mobile or when user prefers reduced motion.
 * Uses Framer Motion for smooth animations with CSS fallback.
 */
export function BlobCluster({
  className,
  variant = "default",
  customBlobs,
  disabled = false,
}: BlobClusterProps) {
  const { isMobile, prefersReducedMotion } = useUIStore();
  const { blobsEnabled } = useUIPlayfulStore();
  const { enableBlobs } = useShouldEnablePlayful();
  const shouldReduceMotion = useReducedMotion();

  // Determine if blobs should be rendered
  const shouldRender = useMemo(() => {
    if (disabled) return false;
    if (isMobile) return false;
    if (prefersReducedMotion || shouldReduceMotion) return false;
    if (!blobsEnabled) return false;
    return enableBlobs;
  }, [disabled, isMobile, prefersReducedMotion, shouldReduceMotion, blobsEnabled, enableBlobs]);

  // Get blob configuration
  const blobs = customBlobs || blobPresets[variant] || blobPresets.default;

  // Don't render anything if disabled
  if (!shouldRender) {
    return null;
  }

  return (
    <div className={cn("blob-cluster", className)} aria-hidden="true">
      {blobs.map((blob) => (
        <motion.div
          key={blob.id}
          className={cn("blob", `blob--${blob.size}`, `blob--${blob.color}`)}
          style={{
            ...blob.position,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            delay: (blob.delay || 0) * 0.1,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        />
      ))}
    </div>
  );
}

/**
 * AnimatedBlob Component
 *
 * Individual blob with more complex Framer Motion animations.
 * Used when you need more control over individual blob behavior.
 */
interface AnimatedBlobProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: "primary" | "accent" | "secondary";
  position?: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  intensity?: number; // 0-1, controls animation intensity
}

export function AnimatedBlob({
  className,
  size = "md",
  color = "primary",
  position = {},
  intensity = 1,
}: AnimatedBlobProps) {
  const { prefersReducedMotion } = useUIStore();
  const shouldReduceMotion = useReducedMotion();

  if (prefersReducedMotion || shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      className={cn("blob", `blob--${size}`, `blob--${color}`, className)}
      style={position}
      animate={{
        x: [0, 30 * intensity, -20 * intensity, 15 * intensity, 0],
        y: [0, -20 * intensity, 30 * intensity, 15 * intensity, 0],
        scale: [1, 1.1 * intensity, 0.95 * intensity, 1.05 * intensity, 1],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }}
      aria-hidden="true"
    />
  );
}

export default BlobCluster;
