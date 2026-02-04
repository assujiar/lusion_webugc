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

// Step icon with badge
function StepIcon({
  iconName,
  index,
  isFirst,
  isLast,
  originLabel,
  destinationLabel,
}: {
  iconName: string;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  originLabel?: string;
  destinationLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center relative">
      {/* Origin/Destination label */}
      {(isFirst || isLast) && (
        <span className="absolute -top-6 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {isFirst ? originLabel : destinationLabel}
        </span>
      )}

      {/* Icon container */}
      <div
        className={cn(
          "relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl transition-all duration-300",
          "bg-[var(--brand-primary)] text-white shadow-lg",
          "hover:scale-105 hover:shadow-xl"
        )}
        style={{
          boxShadow: "0 8px 32px rgba(255, 70, 0, 0.25)",
        }}
      >
        <DynamicIcon name={iconName} className="h-7 w-7 md:h-9 md:w-9" />

        {/* Step number badge */}
        <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold shadow-md">
          {index + 1}
        </div>
      </div>
    </div>
  );
}

// Desktop horizontal timeline
function DesktopTimeline({
  steps,
  originLabel,
  destinationLabel,
}: {
  steps: JourneyStep[];
  originLabel?: string;
  destinationLabel?: string;
}) {
  return (
    <div className="hidden lg:block">
      <div className="relative">
        {/* Connecting line - positioned behind icons */}
        <div className="absolute top-10 left-[10%] right-[10%] h-1 bg-[var(--border-default)]">
          <div
            className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]"
            style={{ width: "100%" }}
          />
        </div>

        {/* Steps grid */}
        <div className="relative grid grid-cols-5 gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center pt-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StepIcon
                iconName={step.iconName}
                index={index}
                isFirst={index === 0}
                isLast={index === steps.length - 1}
                originLabel={originLabel}
                destinationLabel={destinationLabel}
              />

              {/* Content */}
              <div className="mt-6 max-w-[200px]">
                <h4 className="font-display text-lg font-bold text-[var(--text)] mb-2">
                  {step.title}
                </h4>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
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
  return (
    <div className="lg:hidden">
      <div className="relative pl-8">
        {/* Vertical connecting line */}
        <div className="absolute left-[2.25rem] top-12 bottom-12 w-0.5 bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-accent)]" />

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative flex gap-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Icon */}
              <div className="relative flex-shrink-0">
                {/* Origin/Destination label for mobile */}
                {(index === 0 || index === steps.length - 1) && (
                  <span className="absolute -top-5 left-0 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {index === 0 ? originLabel : destinationLabel}
                  </span>
                )}

                <div
                  className={cn(
                    "flex items-center justify-center w-14 h-14 rounded-xl",
                    "bg-[var(--brand-primary)] text-white shadow-lg"
                  )}
                >
                  <DynamicIcon name={step.iconName} className="h-6 w-6" />
                </div>

                {/* Step number */}
                <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold">
                  {index + 1}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <h4 className="font-display text-lg font-bold text-[var(--text)] mb-1">
                  {step.title}
                </h4>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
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
