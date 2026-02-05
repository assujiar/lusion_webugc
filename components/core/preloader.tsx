"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useUIPlayfulStore } from "@/lib/stores/ui-playful-store";
import { useUIStore } from "@/lib/stores/ui-store";

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * Preloader Component
 *
 * Clean, professional preloader with simple logo animation.
 * Only shows once per session (controlled by Zustand store).
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const { showPreloader, hasSeenPreloader, setPreloaderProgress, completePreloader } =
    useUIPlayfulStore();

  const { prefersReducedMotion } = useUIStore();
  const { resolvedTheme } = useTheme();

  // Use requestAnimationFrame to avoid eslint warning
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const isDark = resolvedTheme === "dark";
  // Note: "fordarktheme" logo is dark-colored (for light backgrounds), "forlighttheme" is light-colored (for dark backgrounds)
  const logoPath = `/logos/ugc/logougcprimerfor${isDark ? "light" : "dark"}theme.webp`;

  const handleComplete = useCallback(() => {
    completePreloader();
    onComplete?.();
  }, [completePreloader, onComplete]);

  useEffect(() => {
    // Skip preloader if already seen or reduced motion preferred
    if (hasSeenPreloader || prefersReducedMotion) {
      handleComplete();
      return;
    }

    // Simulate loading progress
    let currentProgress = 0;
    progressIntervalRef.current = setInterval(() => {
      currentProgress += Math.random() * 15 + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        if (progressIntervalRef.current) {
          clearInterval(progressIntervalRef.current);
        }
        setProgress(100);
        setPreloaderProgress(100);

        // Start exit animation after progress completes
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(handleComplete, 400);
        }, 300);
      } else {
        setProgress(Math.round(currentProgress));
        setPreloaderProgress(Math.round(currentProgress));
      }
    }, 100);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [hasSeenPreloader, prefersReducedMotion, setPreloaderProgress, handleComplete]);

  // Don't render if already seen
  if (hasSeenPreloader || prefersReducedMotion) {
    return null;
  }

  // Don't render if showPreloader is false
  if (!showPreloader) {
    return null;
  }

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--bg)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          aria-hidden="true"
          role="presentation"
        >
          <div className="flex flex-col items-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-40 sm:w-48 h-auto"
            >
              {mounted && (
                <Image
                  src={logoPath}
                  alt="UGC Logistics"
                  width={200}
                  height={80}
                  className="w-full h-auto object-contain"
                  priority
                />
              )}
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="mt-8 w-24 sm:w-32 h-1 bg-[var(--border-default)] rounded-full overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </motion.div>

            {/* Loading text */}
            <motion.p
              className="mt-4 text-xs text-[var(--text-muted)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              Loading...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
