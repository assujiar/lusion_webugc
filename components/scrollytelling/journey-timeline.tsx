"use client";

import { useRef } from "react";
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

// Desktop horizontal timeline with curved line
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

  return (
    <div className="hidden lg:block">
      <div className="relative py-8">
        {/* SVG Curved connecting line */}
        <div className="absolute left-0 right-0 top-[4.5rem] h-20 pointer-events-none overflow-visible">
          <svg
            className="w-full h-full"
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            fill="none"
          >
            {/* Background track */}
            <path
              d="M 50 40 Q 250 10, 300 40 T 500 40 T 700 40 T 950 40"
              stroke="var(--border-default)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Gradient line */}
            <path
              d="M 50 40 Q 250 10, 300 40 T 500 40 T 700 40 T 950 40"
              stroke="url(#timeline-gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              className={prefersReducedMotion ? "" : "animate-dash"}
            />
            {/* Moving dots along path */}
            {!prefersReducedMotion && (
              <>
                <circle r="6" fill="var(--brand-accent)">
                  <animateMotion
                    dur="4s"
                    repeatCount="indefinite"
                    path="M 50 40 Q 250 10, 300 40 T 500 40 T 700 40 T 950 40"
                  />
                </circle>
                <circle r="4" fill="var(--brand-primary)" opacity="0.6">
                  <animateMotion
                    dur="4s"
                    repeatCount="indefinite"
                    begin="1s"
                    path="M 50 40 Q 250 10, 300 40 T 500 40 T 700 40 T 950 40"
                  />
                </circle>
              </>
            )}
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

            return (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Origin/Destination label */}
                {(isFirst || isLast) && (
                  <span className="mb-2 text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                    {isFirst ? originLabel : destinationLabel}
                  </span>
                )}
                {!isFirst && !isLast && <div className="mb-2 h-4" />}

                {/* Icon container with number badge */}
                <motion.div
                  className="relative"
                  whileHover={!prefersReducedMotion ? { scale: 1.08, y: -4 } : undefined}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-[var(--brand-primary)]/20 rounded-2xl blur-xl scale-110" />

                  {/* Main icon box */}
                  <div
                    className={cn(
                      "relative flex items-center justify-center w-18 h-18 md:w-20 md:h-20 rounded-2xl",
                      "bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]",
                      "text-white shadow-lg cursor-pointer",
                      "transition-all duration-300"
                    )}
                    style={{
                      boxShadow: "0 10px 40px -10px rgba(255, 70, 0, 0.4)",
                    }}
                  >
                    <DynamicIcon name={step.iconName} className="h-8 w-8 md:h-10 md:w-10" />
                  </div>

                  {/* Step number badge - positioned consistently */}
                  <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg)] border-2 border-[var(--brand-accent)] text-[var(--brand-accent)] text-sm font-black shadow-md">
                    {index + 1}
                  </div>
                </motion.div>

                {/* Content */}
                <div className="mt-6 max-w-[180px]">
                  <h4 className="font-display text-base md:text-lg font-bold text-[var(--text)] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Mobile vertical timeline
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

  return (
    <div className="lg:hidden">
      <div className="relative pl-6">
        {/* Vertical connecting line with gradient */}
        <div className="absolute left-[2rem] top-16 bottom-16 w-1 rounded-full bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]">
          {/* Animated glow */}
          {!prefersReducedMotion && (
            <div className="absolute inset-0 w-1 rounded-full bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-accent)] animate-pulse opacity-50" />
          )}
        </div>

        {/* Steps */}
        <div className="space-y-10">
          {steps.map((step, index) => {
            const isFirst = index === 0;
            const isLast = index === steps.length - 1;

            return (
              <motion.div
                key={index}
                className="relative flex gap-5"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Icon with badge */}
                <div className="relative flex-shrink-0">
                  {/* Origin/Destination label */}
                  {(isFirst || isLast) && (
                    <span className="absolute -top-6 left-0 text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                      {isFirst ? originLabel : destinationLabel}
                    </span>
                  )}

                  {/* Glow */}
                  <div className="absolute inset-0 bg-[var(--brand-primary)]/20 rounded-xl blur-lg scale-110" />

                  {/* Main icon box */}
                  <div
                    className={cn(
                      "relative flex items-center justify-center w-14 h-14 rounded-xl",
                      "bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]",
                      "text-white shadow-lg"
                    )}
                    style={{
                      boxShadow: "0 8px 24px -8px rgba(255, 70, 0, 0.4)",
                    }}
                  >
                    <DynamicIcon name={step.iconName} className="h-6 w-6" />
                  </div>

                  {/* Step number badge */}
                  <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg)] border-2 border-[var(--brand-accent)] text-[var(--brand-accent)] text-xs font-black shadow-md">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <h4 className="font-display text-base font-bold text-[var(--text)] mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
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
