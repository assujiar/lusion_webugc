"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { Check, Package, MapPin, Box, User } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
  locale: string;
}

const stepIcons = [Package, MapPin, Box, User];

export function AnimatedProgressBar({ currentStep, totalSteps, labels, locale }: ProgressBarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isMobile } = useUIStore();

  // Calculate progress percentage
  const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;

  // Spring animation for smooth progress
  const springProgress = useSpring(progressPercent, {
    stiffness: 100,
    damping: 25,
  });

  const progressWidth = useTransform(springProgress, (value) => `${value}%`);

  // GSAP animation for step labels
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const labels = containerRef.current.querySelectorAll(".step-label");

    gsap.fromTo(
      labels[currentStep - 1],
      { y: 5, opacity: 0.5 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      }
    );
  }, [currentStep, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "w-full mb-16 sm:mb-20",
        isMobile && "sticky top-0 z-20 bg-[var(--bg)]/95 backdrop-blur-sm py-4 -mx-4 px-4 mb-12"
      )}
    >
      {/* Progress Track */}
      <div className="relative pb-12 sm:pb-8">
        {/* Background Track */}
        <div className="h-2 w-full rounded-full bg-[var(--border-default)] overflow-hidden">
          {/* Animated Progress Fill */}
          <motion.div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)] rounded-full"
            style={{ width: progressWidth }}
            initial={{ width: "0%" }}
          />
        </div>

        {/* Step Indicators */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between">
          {labels.map((label, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = stepNumber < currentStep;
            const Icon = stepIcons[index];

            return (
              <motion.div
                key={index}
                className="relative flex flex-col items-center"
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Step Circle */}
                <motion.div
                  className={cn(
                    "relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 transition-colors duration-300",
                    isCompleted
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                      : isActive
                        ? "border-[var(--brand-primary)] bg-[var(--bg)] text-[var(--brand-primary)]"
                        : "border-[var(--border-default)] bg-[var(--bg)] text-[var(--text-muted)]"
                  )}
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : undefined}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                      <Check className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.div>
                  ) : (
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  )}

                  {/* Active Pulse Ring */}
                  {isActive && !prefersReducedMotion && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[var(--brand-primary)]"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.8, 0, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </motion.div>

                {/* Step Label */}
                <motion.span
                  className={cn(
                    "step-label absolute top-12 sm:top-14 text-xs font-medium whitespace-nowrap",
                    isActive ? "text-[var(--brand-primary)]" : "text-[var(--text-muted)]"
                  )}
                  initial={false}
                  animate={{
                    opacity: isActive || isCompleted ? 1 : 0.5,
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{stepNumber}</span>
                </motion.span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Current Step Info - Mobile */}
      {isMobile && (
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={currentStep}
        >
          <span className="text-sm font-medium text-[var(--brand-primary)]">
            {locale === "id" ? "Langkah" : "Step"} {currentStep}/{totalSteps}:{" "}
            {labels[currentStep - 1]}
          </span>
        </motion.div>
      )}
    </div>
  );
}

export default AnimatedProgressBar;
