'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUIStore, useShouldEnhance } from '@/lib/stores/ui-store';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Metric {
  value: string;
  label: string;
  suffix?: string;
}

interface MetricsCinematicProps {
  metrics: Metric[];
  title?: string;
}

// Animated counter component
function AnimatedNumber({
  value,
  suffix,
  isInView,
}: {
  value: string;
  suffix?: string;
  isInView: boolean;
}) {
  const { prefersReducedMotion } = useUIStore();
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
  });

  const display = useTransform(spring, (current) => {
    if (value.includes('K')) {
      return `${Math.round(current)}K`;
    }
    return Math.round(current).toString();
  });

  useEffect(() => {
    if (isInView && !prefersReducedMotion) {
      spring.set(numericValue);
    } else if (!isInView) {
      spring.set(0);
    } else {
      spring.set(numericValue);
    }
  }, [isInView, numericValue, spring, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <span>
        {value}
        {suffix && <span className="text-2xl lg:text-3xl">{suffix}</span>}
      </span>
    );
  }

  return (
    <span>
      <motion.span>{display}</motion.span>
      {suffix && <span className="text-2xl lg:text-3xl">{suffix}</span>}
    </span>
  );
}

// Individual metric card with depth
function MetricCard({
  metric,
  index,
  isInView,
}: {
  metric: Metric;
  index: number;
  isInView: boolean;
}) {
  const { prefersReducedMotion } = useUIStore();
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      className="group relative"
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      {/* Card with glass effect */}
      <div className="surface-card relative overflow-hidden p-8 lg:p-10 text-center transition-all duration-500 group-hover:scale-105">
        {/* Background glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Animated accent line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Value */}
        <div className="relative mb-3 font-display text-4xl font-black text-[var(--brand-primary)] lg:text-5xl xl:text-6xl">
          <AnimatedNumber
            value={metric.value}
            suffix={metric.suffix}
            isInView={isInView}
          />
        </div>

        {/* Label */}
        <motion.p
          className="relative text-sm font-medium text-[var(--text-muted)] lg:text-base"
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
        >
          {metric.label}
        </motion.p>

        {/* Decorative corner accent */}
        <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[var(--brand-primary)]/10 to-transparent transform rotate-45 translate-x-16 translate-y-16 group-hover:translate-x-12 group-hover:translate-y-12 transition-transform duration-500" />
        </div>
      </div>
    </motion.div>
  );
}

export function MetricsCinematic({ metrics, title }: MetricsCinematicProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: '-20%' });
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion } = useUIStore();

  // GSAP ScrollTrigger for additional effects
  useEffect(() => {
    if (!shouldEnhance || prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Create a subtle parallax effect on the background
      gsap.to('.metrics-bg-element', {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [shouldEnhance, prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative py-16 lg:py-24 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid pattern */}
        <div className="metrics-bg-element absolute inset-0 bg-grid-pattern opacity-30" />

        {/* Gradient orbs */}
        <div className="metrics-bg-element absolute -top-40 -left-40 w-80 h-80 bg-[var(--brand-primary)]/10 rounded-full blur-3xl" />
        <div className="metrics-bg-element absolute -bottom-40 -right-40 w-96 h-96 bg-[var(--brand-accent)]/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        {/* Optional title */}
        {title && (
          <motion.h2
            className="mb-12 text-center font-display text-2xl font-bold lg:text-3xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {title}
          </motion.h2>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              metric={metric}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom accent line */}
        <motion.div
          className="mt-12 lg:mt-16 mx-auto max-w-md"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)]/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
