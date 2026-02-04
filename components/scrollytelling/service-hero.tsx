"use client";

import { useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  MessageCircle,
  Package,
  Globe,
  Warehouse,
  Phone,
  Factory,
  HeartPulse,
  Cpu,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";
import { KineticHeadline } from "./kinetic-text";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Service/Industry type to icon mapping
const serviceIcons: Record<string, LucideIcon> = {
  domestic: Package,
  international: Globe,
  warehouse: Warehouse,
  consultation: Phone,
  manufacturing: Factory,
  healthcare: HeartPulse,
  technology: Cpu,
  retail: ShoppingCart,
};

// Animated icon decorations
function AnimatedIconDecoration({ iconName, isInView }: { iconName: string; isInView: boolean }) {
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const Icon = serviceIcons[iconName] || Package;

  // Generate floating icons positions
  const floatingIcons = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        id: i,
        x: 15 + ((i * 17) % 70),
        y: 10 + ((i * 23) % 80),
        scale: 0.5 + (i % 3) * 0.2,
        delay: i * 0.2,
        duration: 3 + (i % 2),
      })),
    []
  );

  if (prefersReducedMotion || !isDesktop) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main animated icon */}
      <motion.div
        className="absolute top-1/2 right-10 -translate-y-1/2 opacity-10"
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={isInView ? { opacity: 0.1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Icon className="w-64 h-64 lg:w-96 lg:h-96 text-[var(--brand-primary)]" />
      </motion.div>

      {/* Floating small icons */}
      {floatingIcons.map((icon) => (
        <motion.div
          key={icon.id}
          className="absolute text-[var(--brand-primary)]"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            scale: icon.scale,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={
            isInView
              ? {
                  opacity: [0, 0.15, 0.08],
                  y: [20, -10, 0],
                  rotate: [0, icon.id % 2 === 0 ? 10 : -10, 0],
                }
              : { opacity: 0 }
          }
          transition={{
            duration: icon.duration,
            delay: icon.delay,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <Icon className="w-8 h-8" />
        </motion.div>
      ))}
    </div>
  );
}

// Gradient orbs background
function GradientOrbs({ isInView }: { isInView: boolean }) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary orb */}
      <motion.div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--brand-primary) 0%, transparent 70%)",
          opacity: 0.08,
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 0.08 } : {}}
        transition={{ duration: 1.2 }}
      />

      {/* Secondary orb */}
      <motion.div
        className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--brand-accent) 0%, transparent 70%)",
          opacity: 0.06,
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 0.06 } : {}}
        transition={{ duration: 1.2, delay: 0.2 }}
      />

      {/* Animated ring */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[var(--brand-primary)]/10"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={isInView ? { scale: [0.5, 1.2, 1], opacity: [0, 0.3, 0] } : {}}
          transition={{ duration: 2, delay: 0.5 }}
        />
      )}
    </div>
  );
}

interface ServiceHeroProps {
  iconName: string;
  badge: string;
  title: string;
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
  variant?: "service" | "industry";
}

export function ServiceHero({
  iconName,
  badge,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  variant = "service",
}: ServiceHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const shouldEnhance = useShouldEnhance();
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const Icon = serviceIcons[iconName] || Package;

  // Determine highlight words (first 2 words for visual emphasis)
  const words = title.split(" ");
  const highlightWords = words.length > 2 ? [0, 1] : [0];

  return (
    <section
      ref={containerRef}
      className={cn("relative min-h-[70vh] flex items-center overflow-hidden", "hero-section")}
    >
      {/* Background effects */}
      <GradientOrbs isInView={isInView} />

      {/* Animated icon decoration */}
      <AnimatedIconDecoration iconName={iconName} isInView={isInView} />

      {/* Grid pattern */}
      {shouldEnhance && (
        <motion.div className="absolute inset-0 pointer-events-none" style={{ y: backgroundY }}>
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(var(--brand-primary) 1px, transparent 1px),
                linear-gradient(90deg, var(--brand-primary) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          />
        </motion.div>
      )}

      {/* Content */}
      <motion.div
        className="container-custom relative z-10 py-16 lg:py-24"
        style={shouldEnhance && isDesktop ? { opacity: contentOpacity } : {}}
      >
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            className="mb-6 inline-flex"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span
              className={cn(
                "chip backdrop-blur-sm",
                variant === "service" ? "chip-primary" : "chip-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              {badge}
            </span>
          </motion.div>

          {/* Title with kinetic typography */}
          <div className="mb-6">
            <KineticHeadline
              text={title}
              variant="weight"
              as="h1"
              highlightWords={highlightWords}
              className="text-4xl sm:text-5xl lg:text-6xl"
            />
          </div>

          {/* Subtitle */}
          <motion.p
            className="mb-8 text-lg text-[var(--text-secondary)] sm:text-xl lg:text-2xl max-w-2xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <motion.div
              whileHover={!prefersReducedMotion ? { scale: 1.03, y: -2 } : undefined}
              whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
            >
              <Link
                href={primaryCta.href}
                className="btn btn-primary btn-lg w-full sm:w-auto group"
              >
                {primaryCta.text}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {secondaryCta && (
              <motion.div
                whileHover={!prefersReducedMotion ? { scale: 1.03, y: -2 } : undefined}
                whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
              >
                {secondaryCta.isWhatsApp ? (
                  <a
                    href={secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-lg w-full sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    href={secondaryCta.href}
                    className="btn btn-secondary btn-lg w-full sm:w-auto"
                  >
                    {secondaryCta.text}
                  </Link>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent pointer-events-none" />
    </section>
  );
}

export default ServiceHero;
