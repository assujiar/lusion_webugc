"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const { showPreloader, hasSeenPreloader, setPreloaderProgress, completePreloader } =
    useUIPlayfulStore();

  const { prefersReducedMotion } = useUIStore();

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
            >
              <svg
                viewBox="0 0 120 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-28 h-auto sm:w-32"
              >
                {/* Package/Box Icon */}
                <g>
                  <motion.path
                    d="M20 20L30 15L40 20L40 35L30 40L20 35Z"
                    stroke="var(--brand-primary)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M30 15L30 30L40 35"
                    stroke="var(--brand-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M20 20L30 25L40 20"
                    stroke="var(--brand-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 0.3, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M30 25L30 40"
                    stroke="var(--brand-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3, delay: 0.4, ease: "easeInOut" }}
                  />
                </g>

                {/* UGC Text */}
                <motion.text
                  x="50"
                  y="32"
                  className="font-display font-bold text-[18px]"
                  fill="url(#preloader-gradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  UGC
                </motion.text>

                {/* Gradient definition */}
                <defs>
                  <linearGradient id="preloader-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--brand-primary)" />
                    <stop offset="100%" stopColor="var(--brand-accent)" />
                  </linearGradient>
                </defs>
              </svg>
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
