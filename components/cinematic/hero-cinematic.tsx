'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUIStore, useShouldEnhance } from '@/lib/stores/ui-store';
import { LogisticsScene } from '@/components/three/logistics-scene';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper to get icon component from name
function getIcon(name?: string) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  const IconComponent = icons[name];
  return IconComponent || null;
}

interface HeroCinematicProps {
  badge?: {
    iconName?: string;
    text: string;
  };
  title: string;
  titleHighlight?: string;
  subtitle: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
    isWhatsApp?: boolean;
  };
}

// Animated text reveal component
function TextReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: '100%' }}
        animate={isInView ? { y: 0 } : { y: '100%' }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.25, 0.4, 0.25, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Staggered word reveal for headlines
function WordReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.1,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            {word}
            {i < words.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function HeroCinematic({
  badge,
  title,
  titleHighlight,
  subtitle,
  primaryCta,
  secondaryCta,
}: HeroCinematicProps) {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion, setHeroLoaded, setHeroVisible } = useUIStore();

  // Scroll-based parallax for content (only on desktop)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const smoothContentY = useSpring(contentY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setHeroLoaded(true);

    if (!shouldEnhance || !containerRef.current || prefersReducedMotion) return;

    // ScrollTrigger for visibility tracking
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom top',
      onEnter: () => setHeroVisible(true),
      onLeave: () => setHeroVisible(false),
      onEnterBack: () => setHeroVisible(true),
      onLeaveBack: () => setHeroVisible(false),
    });

    return () => {
      trigger.kill();
    };
  }, [shouldEnhance, prefersReducedMotion, setHeroLoaded, setHeroVisible]);

  // Simplified motion for mobile/reduced motion
  const simpleMotion = prefersReducedMotion || !shouldEnhance;

  return (
    <section
      ref={containerRef}
      className="hero-section relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* 3D Background Scene - Desktop only */}
      <LogisticsScene />

      {/* Gradient Overlays for depth */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {/* Top vignette */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[var(--bg)]/80 to-transparent" />
        {/* Bottom gradient for content readability */}
        <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/50 to-transparent" />
        {/* Side vignettes */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[var(--bg)]/60 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[var(--bg)]/60 to-transparent" />
      </div>

      {/* Animated blob backdrop (fallback for non-3D) */}
      <div className="blob-backdrop blob-backdrop-enhanced" aria-hidden="true" />

      {/* Content */}
      <motion.div
        ref={contentRef}
        className="container-custom relative z-10 py-24 lg:py-32"
        style={
          simpleMotion
            ? {}
            : {
                y: smoothContentY,
                opacity: contentOpacity,
              }
        }
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          {badge && (
            <motion.div
              className="mb-6 inline-flex"
              initial={simpleMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="chip chip-accent backdrop-blur-sm">
                {badge.iconName && (() => {
                  const BadgeIcon = getIcon(badge.iconName);
                  return BadgeIcon ? <BadgeIcon className="h-4 w-4" /> : null;
                })()}
                {badge.text}
              </span>
            </motion.div>
          )}

          {/* Headline with reveal animation */}
          <h1 className="mb-6 font-display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            {titleHighlight ? (
              <>
                <TextReveal delay={0.3}>
                  <span className="text-gradient">{titleHighlight}</span>
                </TextReveal>
                <TextReveal delay={0.5}>
                  <span className="text-[var(--text)]">{title}</span>
                </TextReveal>
              </>
            ) : (
              <TextReveal delay={0.3}>
                <span className="text-[var(--text)]">{title}</span>
              </TextReveal>
            )}
          </h1>

          {/* Subtitle */}
          <motion.p
            className="mb-10 max-w-2xl mx-auto text-lg text-[var(--text-secondary)] sm:text-xl lg:text-2xl"
            initial={simpleMotion ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col gap-4 sm:flex-row items-center justify-center"
            initial={simpleMotion ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Link
              href={primaryCta.href}
              className="btn btn-primary btn-lg w-full sm:w-auto group"
            >
              {primaryCta.text}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryCta && (
              secondaryCta.isWhatsApp ? (
                <a
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg w-full sm:w-auto backdrop-blur-sm"
                >
                  <MessageCircle className="h-5 w-5" />
                  {secondaryCta.text}
                </a>
              ) : (
                <Link
                  href={secondaryCta.href}
                  className="btn btn-secondary btn-lg w-full sm:w-auto backdrop-blur-sm"
                >
                  {secondaryCta.text}
                </Link>
              )
            )}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <motion.div
              className="w-6 h-10 rounded-full border-2 border-[var(--text-muted)] flex items-start justify-center p-2"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.div
                className="w-1 h-2 bg-[var(--text-muted)] rounded-full"
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom edge fade for seamless section transition */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
