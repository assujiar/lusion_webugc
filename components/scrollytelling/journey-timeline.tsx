"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Dynamic icon component
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const IconComponent = icons[name] || icons.Circle;
  return <IconComponent className={className} />;
}

interface JourneyStep {
  iconName: string;
  title: string;
  description: string;
  label?: string;
}

interface JourneyTimelineProps {
  title: string;
  subtitle?: string;
  steps: JourneyStep[];
  originLabel?: string;
  destinationLabel?: string;
}

// Desktop horizontal timeline with progressive animation
function DesktopTimeline({
  steps,
  originLabel,
  destinationLabel,
}: {
  steps: JourneyStep[];
  originLabel?: string;
  destinationLabel?: string;
}) {
  const { prefersReducedMotion } = useUIStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  // Progressive activation state: tracks how many steps are currently active
  // Initialize with steps.length for reduced motion or SSR
  const [activeCount, setActiveCount] = useState(steps.length);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStartedRef = useRef(false);

  // Progressive animation: activate cards one by one, then reset
  useEffect(() => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (prefersReducedMotion || !isInView) {
      // Keep all steps visible when reduced motion or not in view
      return;
    }

    // Start animation when entering view
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      // Use setTimeout to avoid synchronous setState
      const timeout = setTimeout(() => setActiveCount(1), 0);
      return () => clearTimeout(timeout);
    }

    intervalRef.current = setInterval(() => {
      setActiveCount((prev) => {
        if (prev >= steps.length) {
          return 1;
        }
        return prev + 1;
      });
    }, 1500);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [prefersReducedMotion, isInView, steps.length]);

  return (
    <div ref={containerRef} className="hidden lg:block">
      <div className="relative py-8">
        {/* SVG Connecting lines - segmented for progressive animation */}
        <div className="absolute left-0 right-0 top-[4.5rem] h-20 pointer-events-none overflow-visible">
          <svg
            className="w-full h-full"
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            fill="none"
          >
            {/* Background track (always visible) */}
            <path
              d="M 50 40 L 275 40 L 500 40 L 725 40 L 950 40"
              stroke="var(--border-default)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />

            {/* Animated line segments between cards */}
            {steps.slice(0, -1).map((_, index) => {
              const startX = 50 + index * 225;
              const endX = startX + 225;
              const isAnimating = activeCount === index + 1;
              const isComplete = activeCount > index + 1;

              return (
                <g key={`line-${index}`}>
                  {/* Completed segment */}
                  {isComplete && (
                    <path
                      d={`M ${startX} 40 L ${endX} 40`}
                      stroke="url(#timeline-gradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}

                  {/* Animating segment */}
                  {isAnimating && !prefersReducedMotion && (
                    <>
                      <path
                        d={`M ${startX} 40 L ${endX} 40`}
                        stroke="url(#timeline-gradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray="225"
                        strokeDashoffset="225"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="225"
                          to="0"
                          dur="1.2s"
                          fill="freeze"
                        />
                      </path>

                      {/* Moving dot along the line */}
                      <circle r="6" fill="var(--brand-accent)">
                        <animate
                          attributeName="cx"
                          from={startX}
                          to={endX}
                          dur="1.2s"
                          fill="freeze"
                        />
                        <animate attributeName="cy" values="40" dur="1.2s" />
                      </circle>
                    </>
                  )}
                </g>
              );
            })}

            <defs>
              <linearGradient id="timeline-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--brand-primary)" />
                <stop offset="50%" stopColor="var(--brand-accent)" />
                <stop offset="100%" stopColor="var(--brand-primary)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Steps grid */}
        <div className="relative grid grid-cols-5 gap-6">
          {steps.map((step, index) => {
            const isFirst = index === 0;
            const isLast = index === steps.length - 1;
            const isActive = index < activeCount;
            const isCurrentlyActivating = index === activeCount - 1;

            return (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0.5, y: 0 }}
                animate={{
                  opacity: isActive ? 1 : 0.4,
                  y: 0,
                  scale: isCurrentlyActivating ? 1.05 : 1,
                }}
                transition={{ duration: 0.5 }}
              >
                {/* Origin/Destination label */}
                {(isFirst || isLast) && (
                  <motion.span
                    className="mb-2 text-xs font-bold uppercase tracking-widest"
                    animate={{
                      color: isActive ? "var(--brand-primary)" : "var(--text-muted)",
                    }}
                  >
                    {isFirst ? originLabel : destinationLabel}
                  </motion.span>
                )}
                {!isFirst && !isLast && <div className="mb-2 h-4" />}

                {/* Icon container with number badge */}
                <motion.div
                  className="relative"
                  whileHover={!prefersReducedMotion ? { scale: 1.08, y: -4 } : undefined}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  {/* Glow effect - only when active */}
                  <motion.div
                    className="absolute inset-0 bg-[var(--brand-primary)]/20 rounded-2xl blur-xl scale-110"
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isCurrentlyActivating ? 1.3 : 1.1,
                    }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Main icon box */}
                  <motion.div
                    className={cn(
                      "relative flex items-center justify-center w-18 h-18 md:w-20 md:h-20 rounded-2xl",
                      "text-white shadow-lg cursor-pointer",
                      "transition-all duration-300"
                    )}
                    animate={{
                      background: isActive
                        ? "linear-gradient(to bottom right, var(--brand-primary), var(--brand-accent))"
                        : "linear-gradient(to bottom right, var(--text-muted), var(--border-default))",
                      boxShadow: isActive
                        ? "0 10px 40px -10px rgba(255, 70, 0, 0.5)"
                        : "0 4px 20px -5px rgba(0, 0, 0, 0.2)",
                    }}
                  >
                    <DynamicIcon name={step.iconName} className="h-8 w-8 md:h-10 md:w-10" />

                    {/* Pulse ring when activating */}
                    {isCurrentlyActivating && !prefersReducedMotion && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl border-2 border-[var(--brand-primary)]"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                      />
                    )}
                  </motion.div>

                  {/* Step number badge */}
                  <motion.div
                    className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full text-sm font-black shadow-md"
                    animate={{
                      backgroundColor: isActive ? "var(--bg)" : "var(--surface-muted)",
                      borderColor: isActive ? "var(--brand-accent)" : "var(--border-default)",
                      color: isActive ? "var(--brand-accent)" : "var(--text-muted)",
                      borderWidth: "2px",
                    }}
                  >
                    {index + 1}
                  </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div
                  className="mt-6 max-w-[180px]"
                  animate={{
                    opacity: isActive ? 1 : 0.5,
                  }}
                >
                  <h4 className="font-display text-base md:text-lg font-bold text-[var(--text)] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Mobile vertical timeline with progressive animation
function MobileTimeline({
  steps,
  originLabel,
  destinationLabel,
}: {
  steps: JourneyStep[];
  originLabel?: string;
  destinationLabel?: string;
}) {
  const { prefersReducedMotion } = useUIStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-50px" });

  // Progressive activation state - initialize with all steps visible
  const [activeCount, setActiveCount] = useState(steps.length);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStartedRef = useRef(false);

  // Progressive animation: activate cards one by one, then reset
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (prefersReducedMotion || !isInView) {
      return;
    }

    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      const timeout = setTimeout(() => setActiveCount(1), 0);
      return () => clearTimeout(timeout);
    }

    intervalRef.current = setInterval(() => {
      setActiveCount((prev) => {
        if (prev >= steps.length) {
          return 1;
        }
        return prev + 1;
      });
    }, 1500);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [prefersReducedMotion, isInView, steps.length]);

  return (
    <div ref={containerRef} className="lg:hidden">
      <div className="relative pl-6">
        {/* Vertical connecting line - background track */}
        <div className="absolute left-[2rem] top-16 bottom-16 w-1 rounded-full bg-[var(--border-default)] opacity-50" />

        {/* Animated progress line */}
        <motion.div
          className="absolute left-[2rem] top-16 w-1 rounded-full bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]"
          initial={{ height: 0 }}
          animate={{
            height: `${((activeCount - 1) / (steps.length - 1)) * 100}%`,
          }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ maxHeight: "calc(100% - 8rem)" }}
        />

        {/* Steps */}
        <div className="space-y-10">
          {steps.map((step, index) => {
            const isFirst = index === 0;
            const isLast = index === steps.length - 1;
            const isActive = index < activeCount;
            const isCurrentlyActivating = index === activeCount - 1;

            return (
              <motion.div
                key={index}
                className="relative flex gap-5"
                initial={{ opacity: 0.4 }}
                animate={{
                  opacity: isActive ? 1 : 0.4,
                  x: 0,
                }}
                transition={{ duration: 0.5 }}
              >
                {/* Icon with badge */}
                <div className="relative flex-shrink-0">
                  {/* Origin/Destination label */}
                  {(isFirst || isLast) && (
                    <motion.span
                      className="absolute -top-6 left-0 text-xs font-bold uppercase tracking-widest"
                      animate={{
                        color: isActive ? "var(--brand-primary)" : "var(--text-muted)",
                      }}
                    >
                      {isFirst ? originLabel : destinationLabel}
                    </motion.span>
                  )}

                  {/* Glow - only when active */}
                  <motion.div
                    className="absolute inset-0 bg-[var(--brand-primary)]/20 rounded-xl blur-lg scale-110"
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isCurrentlyActivating ? 1.3 : 1.1,
                    }}
                  />

                  {/* Main icon box */}
                  <motion.div
                    className={cn(
                      "relative flex items-center justify-center w-14 h-14 rounded-xl",
                      "text-white shadow-lg"
                    )}
                    animate={{
                      background: isActive
                        ? "linear-gradient(to bottom right, var(--brand-primary), var(--brand-accent))"
                        : "linear-gradient(to bottom right, var(--text-muted), var(--border-default))",
                      boxShadow: isActive
                        ? "0 8px 24px -8px rgba(255, 70, 0, 0.5)"
                        : "0 4px 12px -4px rgba(0, 0, 0, 0.2)",
                    }}
                  >
                    <DynamicIcon name={step.iconName} className="h-6 w-6" />

                    {/* Pulse ring when activating */}
                    {isCurrentlyActivating && !prefersReducedMotion && (
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-[var(--brand-primary)]"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                      />
                    )}
                  </motion.div>

                  {/* Step number badge */}
                  <motion.div
                    className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-black shadow-md"
                    animate={{
                      backgroundColor: isActive ? "var(--bg)" : "var(--surface-muted)",
                      borderColor: isActive ? "var(--brand-accent)" : "var(--border-default)",
                      color: isActive ? "var(--brand-accent)" : "var(--text-muted)",
                      borderWidth: "2px",
                    }}
                  >
                    {index + 1}
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div className="flex-1 pt-2" animate={{ opacity: isActive ? 1 : 0.5 }}>
                  <h4 className="font-display text-base font-bold text-[var(--text)] mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function JourneyTimeline({
  title,
  subtitle,
  steps,
  originLabel = "Origin",
  destinationLabel = "Destination",
}: JourneyTimelineProps) {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });
  const { prefersReducedMotion } = useUIStore();

  return (
    <section ref={containerRef} className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--brand-primary)]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-12 md:mb-16 lg:mb-20">
          <motion.h2
            className="mb-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl text-[var(--text)]"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p
              className="text-lg text-[var(--text-muted)] lg:text-xl max-w-2xl mx-auto"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {/* Desktop Timeline */}
        <DesktopTimeline
          steps={steps}
          originLabel={originLabel}
          destinationLabel={destinationLabel}
        />

        {/* Mobile Timeline */}
        <MobileTimeline
          steps={steps}
          originLabel={originLabel}
          destinationLabel={destinationLabel}
        />
      </div>
    </section>
  );
}

export default JourneyTimeline;
