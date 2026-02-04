'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useUIStore, useShouldEnhance } from '@/lib/stores/ui-store';

interface CTACinematicProps {
  title: string;
  description: string;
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

export function CTACinematic({
  title,
  description,
  primaryCta,
  secondaryCta,
}: CTACinematicProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion } = useUIStore();
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Parallax effects
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={shouldEnhance ? { y: backgroundY } : {}}
      >
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-space-black)] via-[var(--brand-midnight-navy)] to-[var(--brand-space-black)]" />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 70, 0, 0.15) 0%, transparent 60%)',
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.7, 0.5],
                }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 159, 28, 0.12) 0%, transparent 60%)',
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.4, 0.6, 0.4],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />

        {/* Subtle scan lines */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="container-custom relative z-10"
        style={shouldEnhance ? { scale: contentScale } : {}}
      >
        <motion.div
          className="surface-glass mx-auto max-w-4xl p-8 md:p-12 lg:p-16 text-center"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{
            background: 'rgba(15, 26, 45, 0.6)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Accent line at top */}
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          {/* Title */}
          <motion.h2
            className="mb-4 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {title}
          </motion.h2>

          {/* Description */}
          <motion.p
            className="mb-8 text-lg text-gray-300 lg:text-xl max-w-2xl mx-auto"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col gap-4 sm:flex-row items-center justify-center"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href={primaryCta.href}
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium text-white transition-all duration-300 rounded-xl overflow-hidden w-full sm:w-auto"
            >
              {/* Button background with glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-sinopia)] transition-all duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-[var(--brand-sinopia)] to-[var(--brand-vivid-tangerine)]" />

              {/* Glow effect */}
              <div className="absolute inset-0 opacity-50 blur-xl bg-[var(--brand-primary)] group-hover:opacity-70 transition-opacity duration-300" />

              <span className="relative">{primaryCta.text}</span>
              <ArrowRight className="relative h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>

            {secondaryCta && (
              secondaryCta.isWhatsApp ? (
                <a
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium text-white transition-all duration-300 rounded-xl border border-white/20 hover:border-white/40 hover:bg-white/5 backdrop-blur-sm w-full sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" />
                  {secondaryCta.text}
                </a>
              ) : (
                <Link
                  href={secondaryCta.href}
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium text-white transition-all duration-300 rounded-xl border border-white/20 hover:border-white/40 hover:bg-white/5 backdrop-blur-sm w-full sm:w-auto"
                >
                  {secondaryCta.text}
                </Link>
              )
            )}
          </motion.div>

          {/* Bottom decorative elements */}
          <motion.div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.5 } : {}}
            transition={{ delay: 0.8 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]"
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        opacity: [0.3, 1, 0.3],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400"
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            ISO 9001 Certified
          </span>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            IATA Member
          </span>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            24/7 Support
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
