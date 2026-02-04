'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as LucideIcons from 'lucide-react';
import { useUIStore, useShouldEnhance } from '@/lib/stores/ui-store';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper to get icon component from name
function getIcon(name: string) {
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  const IconComponent = icons[name];
  return IconComponent || icons.Circle;
}

interface Step {
  iconName: string;
  title: string;
  description: string;
}

interface ProcessCinematicProps {
  title: string;
  subtitle?: string;
  steps: Step[];
}

// Individual step with scroll-triggered animation
function ProcessStep({
  step,
  index,
  totalSteps,
  isActive,
  progress,
}: {
  step: Step;
  index: number;
  totalSteps: number;
  isActive: boolean;
  progress: number;
}) {
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepRef, { once: false, margin: '-20%' });
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion } = useUIStore();

  const Icon = getIcon(step.iconName);

  // Calculate step-specific values for the animated line
  const stepProgress = Math.max(0, Math.min(1, (progress - (index / totalSteps)) * totalSteps));
  const lineHeight = isActive ? '100%' : stepProgress > 0.5 ? '100%' : '0%';

  return (
    <motion.div
      ref={stepRef}
      className="relative flex gap-6 lg:gap-8"
      initial={prefersReducedMotion ? {} : { opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      {/* Timeline line and node */}
      <div className="relative flex flex-col items-center">
        {/* Node */}
        <motion.div
          className={`relative z-10 flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl transition-all duration-500 ${
            isActive || progress > (index + 0.5) / totalSteps
              ? 'bg-[var(--brand-primary)] text-white shadow-lg'
              : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
          }`}
          style={{
            boxShadow: isActive ? 'var(--glow-primary)' : 'none',
          }}
          animate={
            isActive
              ? {
                  scale: [1, 1.05, 1],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Icon className="h-7 w-7 lg:h-8 lg:w-8" />

          {/* Step number badge */}
          <div
            className={`absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
              isActive || progress > (index + 0.5) / totalSteps
                ? 'bg-[var(--brand-accent)] text-white'
                : 'bg-[var(--border-default)] text-[var(--text-muted)]'
            }`}
          >
            {index + 1}
          </div>
        </motion.div>

        {/* Connecting line */}
        {index < totalSteps - 1 && (
          <div className="relative w-0.5 flex-1 min-h-[80px] bg-[var(--border-default)]">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-accent)]"
              initial={{ height: '0%' }}
              animate={{ height: lineHeight }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-12 lg:pb-16">
        <motion.div
          className={`surface-card p-6 lg:p-8 transition-all duration-500 ${
            isActive ? 'ring-2 ring-[var(--brand-primary)]/30' : ''
          }`}
          style={{
            transform: isActive ? 'translateX(8px)' : 'translateX(0)',
          }}
        >
          <h3
            className={`mb-3 font-display text-xl lg:text-2xl font-bold transition-colors duration-300 ${
              isActive ? 'text-[var(--brand-primary)]' : 'text-[var(--text)]'
            }`}
          >
            {step.title}
          </h3>
          <p className="text-[var(--text-secondary)] leading-relaxed lg:text-lg">
            {step.description}
          </p>

          {/* Progress indicator for active step */}
          {isActive && (
            <motion.div
              className="mt-4 h-1 rounded-full bg-[var(--border-default)] overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]"
                initial={{ width: '0%' }}
                animate={{ width: `${stepProgress * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

// Horizontal timeline for desktop
function HorizontalTimeline({
  steps,
  activeIndex,
  progress,
}: {
  steps: Step[];
  activeIndex: number;
  progress: number;
}) {
  return (
    <div className="hidden xl:block relative mb-16">
      {/* Background line */}
      <div className="absolute top-8 left-0 right-0 h-0.5 bg-[var(--border-default)]" />

      {/* Animated progress line */}
      <motion.div
        className="absolute top-8 left-0 h-0.5 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]"
        style={{
          width: `${Math.max(0, Math.min(100, progress * 100))}%`,
        }}
      />

      {/* Step indicators */}
      <div className="relative flex justify-between">
        {steps.map((step, index) => {
          const Icon = getIcon(step.iconName);
          const isCompleted = progress > (index + 0.5) / steps.length;
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Node */}
              <motion.div
                className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-500 ${
                  isActive
                    ? 'bg-[var(--brand-primary)] text-white scale-110'
                    : isCompleted
                      ? 'bg-[var(--brand-primary)] text-white'
                      : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
                }`}
                style={{
                  boxShadow: isActive ? 'var(--glow-primary)' : 'none',
                }}
                animate={isActive ? { scale: [1.1, 1.15, 1.1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon className="h-7 w-7" />
                <div
                  className={`absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    isActive || isCompleted
                      ? 'bg-[var(--brand-accent)] text-white'
                      : 'bg-[var(--border-default)] text-[var(--text-muted)]'
                  }`}
                >
                  {index + 1}
                </div>
              </motion.div>

              {/* Label */}
              <motion.div
                className={`mt-4 text-center max-w-[150px] transition-colors duration-300 ${
                  isActive
                    ? 'text-[var(--brand-primary)]'
                    : isCompleted
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-muted)]'
                }`}
              >
                <p className="font-display font-semibold text-sm">{step.title}</p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function ProcessCinematic({ title, subtitle, steps }: ProcessCinematicProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Calculate which step is active based on scroll
  const progressValue = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  useEffect(() => {
    const unsubscribe = progressValue.on('change', (v) => {
      const newIndex = Math.min(steps.length - 1, Math.floor(v * steps.length));
      setActiveIndex(newIndex);
    });
    return unsubscribe;
  }, [progressValue, steps.length]);

  // GSAP ScrollTrigger for enhanced animations
  useEffect(() => {
    if (!shouldEnhance || prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Pin the horizontal timeline on desktop for a sticky effect
      if (isDesktop) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top 20%',
          end: 'bottom 80%',
          toggleClass: { targets: containerRef.current, className: 'is-active' },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [shouldEnhance, prefersReducedMotion, isDesktop]);

  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--brand-primary)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--brand-accent)]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div ref={titleRef} className="mx-auto mb-16 lg:mb-20 max-w-3xl text-center">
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
        </div>

        {/* Horizontal Timeline - Desktop only */}
        {isDesktop && (
          <HorizontalTimeline
            steps={steps}
            activeIndex={activeIndex}
            progress={progressValue.get()}
          />
        )}

        {/* Vertical Steps - Mobile and tablet, or fallback */}
        <div className={isDesktop ? 'hidden' : 'block'}>
          <div className="max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <ProcessStep
                key={index}
                step={step}
                index={index}
                totalSteps={steps.length}
                isActive={activeIndex === index}
                progress={progressValue.get()}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Expanded step cards */}
        {isDesktop && (
          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-12">
            {steps.map((step, index) => {
              const Icon = getIcon(step.iconName);
              const isActive = activeIndex === index;

              return (
                <motion.div
                  key={index}
                  className={`surface-card p-6 transition-all duration-500 ${
                    isActive ? 'ring-2 ring-[var(--brand-primary)]/30 scale-105' : ''
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
