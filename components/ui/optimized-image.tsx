"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OptimizedImageProps extends Omit<ImageProps, "onLoad"> {
  wrapperClassName?: string;
  showSkeleton?: boolean;
}

// Generate a shimmer SVG for blur placeholder
function shimmer(w: number, h: number): string {
  return `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#e5e5e5" offset="20%" />
      <stop stop-color="#f5f5f5" offset="50%" />
      <stop stop-color="#e5e5e5" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#e5e5e5" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`;
}

function toBase64(str: string): string {
  return typeof window === "undefined" ? Buffer.from(str).toString("base64") : window.btoa(str);
}

/**
 * Optimized Image Component
 *
 * Wraps next/image with:
 * - Automatic shimmer placeholder
 * - Fade-in animation on load
 * - Skeleton loading state
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  wrapperClassName,
  showSkeleton = true,
  priority = false,
  ...props
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Generate placeholder based on dimensions
  const w = typeof width === "number" ? width : 700;
  const h = typeof height === "number" ? height : 475;
  const blurDataURL = `data:image/svg+xml;base64,${toBase64(shimmer(w, h))}`;

  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      {/* Skeleton overlay */}
      {showSkeleton && !isLoaded && (
        <div
          className="absolute inset-0 bg-[var(--surface-muted)] animate-pulse"
          style={{ aspectRatio: `${w}/${h}` }}
        />
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={className}
          placeholder="blur"
          blurDataURL={blurDataURL}
          priority={priority}
          onLoad={() => setIsLoaded(true)}
          {...props}
        />
      </motion.div>
    </div>
  );
}

/**
 * Responsive Hero Image
 *
 * Optimized for hero sections with:
 * - Full-width responsive sizing
 * - Higher priority loading
 * - Aspect ratio preservation
 */
export function HeroImage({
  src,
  alt,
  className,
  priority = true,
  ...props
}: Omit<OptimizedImageProps, "width" | "height">) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full">
      {!isLoaded && <div className="absolute inset-0 bg-[var(--surface-muted)] animate-pulse" />}
      <motion.div
        className="w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className={cn("object-cover", className)}
          sizes="100vw"
          priority={priority}
          onLoad={() => setIsLoaded(true)}
          {...props}
        />
      </motion.div>
    </div>
  );
}

export default OptimizedImage;
