"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as LucideIcons from "lucide-react";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Dynamic icon component - defined outside render to satisfy static component rules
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
  label?: string; // e.g., "Origin", "Processing", "Destination"
}

interface JourneyTimelineProps {
  title: string;
  subtitle?: string;
  steps: JourneyStep[];
  originLabel?: string;
  destinationLabel?: string;
}

// Pre-defined dust particle configurations (deterministic to satisfy render purity)
const DUST_PARTICLES = [
  { left: 10, top: 20, xOffset: 5, duration: 2.5, delay: 0.2 },
  { left: 25, top: 45, xOffset: -8, duration: 3.0, delay: 0.5 },
  { left: 40, top: 15, xOffset: 3, duration: 2.8, delay: 1.0 },
  { left: 55, top: 70, xOffset: -5, duration: 3.5, delay: 0.3 },
  { left: 70, top: 35, xOffset: 8, duration: 2.2, delay: 1.5 },
  { left: 85, top: 55, xOffset: -3, duration: 3.2, delay: 0.8 },
  { left: 15, top: 80, xOffset: 6, duration: 2.6, delay: 1.2 },
  { left: 30, top: 25, xOffset: -7, duration: 3.8, delay: 0.4 },
  { left: 45, top: 60, xOffset: 4, duration: 2.4, delay: 1.8 },
  { left: 60, top: 40, xOffset: -6, duration: 3.1, delay: 0.6 },
  { left: 75, top: 85, xOffset: 7, duration: 2.7, delay: 1.4 },
  { left: 90, top: 30, xOffset: -4, duration: 3.4, delay: 0.9 },
  { left: 5, top: 50, xOffset: 5, duration: 2.9, delay: 1.6 },
  { left: 20, top: 75, xOffset: -8, duration: 3.6, delay: 0.1 },
  { left: 35, top: 10, xOffset: 3, duration: 2.3, delay: 1.1 },
  { left: 50, top: 90, xOffset: -5, duration: 3.3, delay: 0.7 },
  { left: 65, top: 5, xOffset: 8, duration: 2.1, delay: 1.9 },
  { left: 80, top: 65, xOffset: -3, duration: 3.7, delay: 0.0 },
  { left: 95, top: 45, xOffset: 6, duration: 2.0, delay: 1.3 },
  { left: 12, top: 55, xOffset: -7, duration: 3.9, delay: 1.7 },
];

// Particle dust effect
function DustParticles({ isActive }: { isActive: boolean }) {
  const { prefersReducedMotion } = useUIStore();

  if (prefersReducedMotion) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {DUST_PARTICLES.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[var(--brand-primary)]/20 rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={
            isActive
              ? {
                  y: [0, -30, 0],
                  x: [0, particle.xOffset, 0],
                  opacity: [0, 0.5, 0],
                  scale: [0, 1.5, 0],
                }
              : {}
          }
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// 3D Mini Icon with industrial styling
function JourneyIcon({
  iconName,
  isActive,
  isComplete,
  index,
}: {
  iconName: string;
  isActive: boolean;
  isComplete: boolean;
  index: number;
}) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <motion.div
      className={cn(
        "relative z-10 flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-2xl transition-all duration-500",
        isActive
          ? "bg-[var(--brand-primary)] text-white shadow-2xl"
          : isComplete
            ? "bg-[var(--brand-primary)]/80 text-white"
            : "bg-[var(--surface-muted)] text-[var(--text-secondary)]"
      )}
      style={{
        boxShadow: isActive ? "0 0 40px rgba(255, 70, 0, 0.4)" : "none",
      }}
      animate={
        isActive && !prefersReducedMotion
          ? {
              scale: [1, 1.1, 1],
              rotateY: [0, 10, -10, 0],
            }
          : {}
      }
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Industrial frame decoration */}
      <div className="absolute inset-0 rounded-2xl border-2 border-[var(--brand-primary)]/20" />
      <div className="absolute -inset-1 rounded-2xl border border-dashed border-[var(--brand-primary)]/10" />

      {/* Icon */}
      <DynamicIcon name={iconName} className="h-8 w-8 lg:h-10 lg:w-10" />

      {/* Step number badge */}
      <div
        className={cn(
          "absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
          isActive || isComplete
            ? "bg-[var(--brand-accent)] text-white"
            : "bg-[var(--border-default)] text-[var(--text-muted)]"
        )}
      >
        {index + 1}
      </div>

      {/* Active glow ring */}
      {isActive && (
        <motion.div
          className="absolute -inset-4 rounded-3xl border-2 border-[var(--brand-primary)]/30"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}

// Horizontal Journey Step
function HorizontalStep({
  step,
  index,
  totalSteps,
  isActive,
  isComplete,
  progress,
}: {
  step: JourneyStep;
  index: number;
  totalSteps: number;
  isActive: boolean;
  isComplete: boolean;
  progress: number;
}) {
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepRef, { once: false, margin: "-10%" });
  const { prefersReducedMotion } = useUIStore();

  return (
    <motion.div
      ref={stepRef}
      className="flex-shrink-0 w-[280px] lg:w-[320px] relative"
      initial={prefersReducedMotion ? {} : { opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Connecting line */}
      {index < totalSteps - 1 && (
        <div className="absolute top-8 lg:top-10 left-16 lg:left-20 right-0 h-1 bg-[var(--border-default)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]"
            style={{
              width: isComplete ? "100%" : isActive ? `${Math.min(100, progress * 100)}%` : "0%",
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      {/* Step Content */}
      <div className="flex flex-col items-center text-center">
        {/* Label (Origin/Processing/Destination) */}
        {step.label && (
          <motion.span
            className={cn(
              "mb-3 text-xs font-bold uppercase tracking-wider",
              isActive ? "text-[var(--brand-primary)]" : "text-[var(--text-muted)]"
            )}
            animate={isActive ? { y: [0, -3, 0] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {step.label}
          </motion.span>
        )}

        {/* Icon */}
        <JourneyIcon
          iconName={step.iconName}
          isActive={isActive}
          isComplete={isComplete}
          index={index}
        />

        {/* Title & Description */}
        <motion.div
          className="mt-4"
          animate={isActive ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <h4
            className={cn(
              "font-display text-lg lg:text-xl font-bold mb-2 transition-colors duration-300",
              isActive ? "text-[var(--brand-primary)]" : "text-[var(--text)]"
            )}
          >
            {step.title}
          </h4>
          <p className="text-sm text-[var(--text-muted)] max-w-[240px] leading-relaxed">
            {step.description}
          </p>
        </motion.div>

        {/* Dust particles on active */}
        {isActive && <DustParticles isActive={isActive} />}
      </div>
    </motion.div>
  );
}

// Vertical Journey Step (Mobile)
function VerticalStep({
  step,
  index,
  totalSteps,
  isActive,
  isComplete,
  progress,
}: {
  step: JourneyStep;
  index: number;
  totalSteps: number;
  isActive: boolean;
  isComplete: boolean;
  progress: number;
}) {
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepRef, { once: false, margin: "-20%" });
  const { prefersReducedMotion } = useUIStore();

  return (
    <motion.div
      ref={stepRef}
      className="relative flex gap-6"
      initial={prefersReducedMotion ? {} : { opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Timeline line and node */}
      <div className="relative flex flex-col items-center">
        <JourneyIcon
          iconName={step.iconName}
          isActive={isActive}
          isComplete={isComplete}
          index={index}
        />

        {/* Connecting line */}
        {index < totalSteps - 1 && (
          <div className="relative w-0.5 flex-1 min-h-[100px] bg-[var(--border-default)] mt-4">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-accent)]"
              style={{
                height: isComplete ? "100%" : isActive ? `${progress * 100}%` : "0%",
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        {step.label && (
          <span
            className={cn(
              "inline-block mb-2 text-xs font-bold uppercase tracking-wider",
              isActive ? "text-[var(--brand-primary)]" : "text-[var(--text-muted)]"
            )}
          >
            {step.label}
          </span>
        )}

        <motion.div
          className={cn(
            "surface-card p-6 transition-all duration-500",
            isActive && "ring-2 ring-[var(--brand-primary)]/30"
          )}
          style={{ transform: isActive ? "translateX(8px)" : "translateX(0)" }}
        >
          <h4
            className={cn(
              "font-display text-xl font-bold mb-2 transition-colors duration-300",
              isActive ? "text-[var(--brand-primary)]" : "text-[var(--text)]"
            )}
          >
            {step.title}
          </h4>
          <p className="text-[var(--text-muted)] leading-relaxed">{step.description}</p>

          {/* Progress bar for active step */}
          {isActive && (
            <motion.div
              className="mt-4 h-1 rounded-full bg-[var(--border-default)] overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]"
                style={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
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
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const progressValue = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  // Update active index based on scroll
  useEffect(() => {
    const unsubscribe = progressValue.on("change", (v) => {
      const newIndex = Math.min(steps.length - 1, Math.floor(v * steps.length));
      setActiveIndex(Math.max(0, newIndex));
    });
    return unsubscribe;
  }, [progressValue, steps.length]);

  // GSAP horizontal scroll for desktop
  useEffect(() => {
    if (!shouldEnhance || prefersReducedMotion || !containerRef.current || !isDesktop) return;

    const ctx = gsap.context(() => {
      // Horizontal scroll animation
      if (scrollContainerRef.current) {
        gsap.to(scrollContainerRef.current, {
          x: () => -(scrollContainerRef.current!.scrollWidth - window.innerWidth + 200),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${scrollContainerRef.current!.scrollWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [shouldEnhance, prefersReducedMotion, isDesktop]);

  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  // Add labels to first and last steps
  const stepsWithLabels = steps.map((step, index) => ({
    ...step,
    label: index === 0 ? originLabel : index === steps.length - 1 ? destinationLabel : step.label,
  }));

  return (
    <section
      ref={containerRef}
      className={cn("relative overflow-hidden", isDesktop ? "min-h-[200vh]" : "py-24 lg:py-32")}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--brand-primary)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--brand-accent)]/5 rounded-full blur-3xl" />

        {/* Industrial grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      </div>

      {/* Heat haze effect */}
      <div
        className="absolute inset-0 heat-haze opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      {/* Section Header - Fixed on desktop during scroll */}
      <div
        ref={titleRef}
        className={cn(
          "relative z-10",
          isDesktop ? "fixed top-24 left-0 right-0" : "container-custom mb-16"
        )}
      >
        <div className={cn("mx-auto max-w-3xl text-center", isDesktop && "container-custom")}>
          <motion.h2
            className="mb-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p
              className="text-lg text-[var(--text-muted)] lg:text-xl"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {subtitle}
            </motion.p>
          )}

          {/* Progress indicator */}
          <motion.div
            className="mt-6 mx-auto max-w-xs h-1 bg-[var(--border-default)] rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]"
              style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </div>
      </div>

      {/* Desktop: Horizontal scrolling timeline */}
      {isDesktop && (
        <div className="pt-48">
          <div
            ref={scrollContainerRef}
            className="flex gap-8 px-16"
            style={{ width: "fit-content" }}
          >
            {stepsWithLabels.map((step, index) => (
              <HorizontalStep
                key={index}
                step={step}
                index={index}
                totalSteps={steps.length}
                isActive={activeIndex === index}
                isComplete={index < activeIndex}
                progress={activeIndex === index ? (progressValue.get() * steps.length) % 1 : 0}
              />
            ))}
          </div>
        </div>
      )}

      {/* Mobile/Tablet: Vertical timeline */}
      {!isDesktop && (
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            {stepsWithLabels.map((step, index) => (
              <VerticalStep
                key={index}
                step={step}
                index={index}
                totalSteps={steps.length}
                isActive={activeIndex === index}
                isComplete={index < activeIndex}
                progress={activeIndex === index ? (progressValue.get() * steps.length) % 1 : 0}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default JourneyTimeline;
