"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ArrowRight, MessageCircle, Ship, Plane, Truck } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { LogisticsScene } from "@/components/three/logistics-scene";
import { BlobCluster } from "@/components/core/blob-cluster";
import { IndustrialGrid } from "@/components/core/industrial-grid";
import { cn } from "@/lib/utils";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // SplitText is a premium plugin, we'll use a custom implementation
}

// Helper to get icon component from name
function getIcon(name?: string) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const IconComponent = icons[name];
  return IconComponent || null;
}

interface HeroCinematicV2Props {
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
  taglines?: string[]; // Dynamic rotating taglines
}

// Animated text with GSAP split reveal
function AnimatedHeadline({
  text,
  highlighted,
  className,
  delay = 0,
}: {
  text: string;
  highlighted?: boolean;
  className?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const { prefersReducedMotion } = useUIStore();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const chars = containerRef.current.querySelectorAll(".char");

    gsap.fromTo(
      chars,
      {
        y: "100%",
        opacity: 0,
        rotateX: -90,
      },
      {
        y: "0%",
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.03,
        delay,
        ease: "power3.out",
      }
    );
  }, [delay, prefersReducedMotion]);

  // Split text into characters
  const chars = text.split("");

  return (
    <span
      ref={containerRef}
      className={cn("inline-block overflow-hidden", highlighted && "text-gradient", className)}
      style={{ perspective: "500px" }}
    >
      {chars.map((char, i) => (
        <span
          key={i}
          className="char inline-block"
          style={{
            transformStyle: "preserve-3d",
            display: char === " " ? "inline" : "inline-block",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

// Pointer-following floating icon
function PointerFollowingIcon({
  Icon,
  mouseX,
  mouseY,
  delay = 0,
  className,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  delay?: number;
  className?: string;
}) {
  const { prefersReducedMotion, isDesktop } = useUIStore();

  const springConfig = { stiffness: 50, damping: 20, mass: 0.5 };
  const x = useSpring(
    useTransform(mouseX, (v) => v * 0.1 + delay * 50),
    springConfig
  );
  const y = useSpring(
    useTransform(mouseY, (v) => v * 0.08 + Math.sin(delay) * 30),
    springConfig
  );
  const rotate = useSpring(useTransform(mouseX, [-500, 500], [-15, 15]), springConfig);

  if (prefersReducedMotion || !isDesktop) return null;

  return (
    <motion.div
      className={cn("absolute pointer-events-none z-20 text-[var(--brand-primary)]/30", className)}
      style={{ x, y, rotate }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -20, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay: delay * 0.2 },
        scale: { duration: 0.5, delay: delay * 0.2 },
        y: { duration: 3 + delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <Icon className="h-12 w-12 lg:h-16 lg:w-16" />
    </motion.div>
  );
}

// Dynamic tagline rotator
function TaglineRotator({ taglines }: { taglines: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { prefersReducedMotion } = useUIStore();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % taglines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [taglines.length, prefersReducedMotion]);

  return (
    <div className="relative h-8 overflow-hidden">
      {taglines.map((tagline, index) => (
        <motion.span
          key={tagline}
          className="absolute inset-0 flex items-center justify-center text-sm font-medium text-[var(--brand-primary)]"
          initial={{ y: "100%", opacity: 0 }}
          animate={{
            y: currentIndex === index ? "0%" : "-100%",
            opacity: currentIndex === index ? 1 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        >
          {tagline}
        </motion.span>
      ))}
    </div>
  );
}

// Scroll progress indicator
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)] z-50 origin-left"
      style={{ scaleX }}
    />
  );
}

export function HeroCinematicV2({
  badge,
  title,
  titleHighlight,
  subtitle,
  primaryCta,
  secondaryCta,
  taglines = ["Origin to Destination", "Seamless Logistics", "Global Reach"],
}: HeroCinematicV2Props) {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion, setHeroLoaded, setHeroVisible, isDesktop, isMobile } = useUIStore();

  // Mouse tracking for floating icons
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Handle mouse move
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDesktop || prefersReducedMotion) return;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    },
    [isDesktop, prefersReducedMotion, mouseX, mouseY]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  // Scroll-based parallax for content
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const smoothContentY = useSpring(contentY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setHeroLoaded(true);

    if (!shouldEnhance || !containerRef.current || prefersReducedMotion) return;

    // ScrollTrigger for visibility tracking
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom top",
      onEnter: () => setHeroVisible(true),
      onLeave: () => setHeroVisible(false),
      onEnterBack: () => setHeroVisible(true),
      onLeaveBack: () => setHeroVisible(false),
    });

    return () => {
      trigger.kill();
    };
  }, [shouldEnhance, prefersReducedMotion, setHeroLoaded, setHeroVisible]);

  const simpleMotion = prefersReducedMotion || !shouldEnhance;

  return (
    <>
      <ScrollProgress />

      <section
        ref={containerRef}
        className="hero-section relative min-h-[100vh] flex items-center overflow-hidden"
      >
        {/* 3D Background Scene - Desktop only */}
        <LogisticsScene />

        {/* Industrial Grid Background */}
        {!isMobile && <IndustrialGrid className="opacity-20" variant="subtle" />}

        {/* Blob Cluster - Enhanced */}
        <BlobCluster variant="hero" className="opacity-50" />

        {/* Pointer-following floating icons */}
        {isDesktop && !prefersReducedMotion && (
          <>
            <PointerFollowingIcon
              Icon={Ship}
              mouseX={mouseX}
              mouseY={mouseY}
              delay={0}
              className="top-1/4 left-1/4"
            />
            <PointerFollowingIcon
              Icon={Plane}
              mouseX={mouseX}
              mouseY={mouseY}
              delay={1}
              className="top-1/3 right-1/4"
            />
            <PointerFollowingIcon
              Icon={Truck}
              mouseX={mouseX}
              mouseY={mouseY}
              delay={2}
              className="bottom-1/3 left-1/3"
            />
          </>
        )}

        {/* Gradient Overlays for depth */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[var(--bg)]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/50 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[var(--bg)]/60 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[var(--bg)]/60 to-transparent" />
        </div>

        {/* Animated blob backdrop fallback */}
        <div className="blob-backdrop blob-backdrop-enhanced" aria-hidden="true" />

        {/* Heat haze effect (CSS only) */}
        <div className="absolute inset-0 z-[2] pointer-events-none heat-haze" aria-hidden="true" />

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
                  scale: contentScale,
                }
          }
        >
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            {badge && (
              <motion.div
                className="mb-6 inline-flex"
                initial={simpleMotion ? {} : { opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="chip chip-accent backdrop-blur-sm">
                  {badge.iconName &&
                    (() => {
                      const BadgeIcon = getIcon(badge.iconName);
                      return BadgeIcon ? <BadgeIcon className="h-4 w-4" /> : null;
                    })()}
                  {badge.text}
                </span>
              </motion.div>
            )}

            {/* Dynamic Tagline Rotator */}
            {taglines.length > 0 && (
              <motion.div
                className="mb-4"
                initial={simpleMotion ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <TaglineRotator taglines={taglines} />
              </motion.div>
            )}

            {/* Headline with GSAP character reveal */}
            <h1 className="mb-6 font-display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              {titleHighlight && (
                <span className="block mb-2">
                  <AnimatedHeadline text={titleHighlight} highlighted delay={0.4} />
                </span>
              )}
              <span className="block text-[var(--text)]">
                <AnimatedHeadline text={title} delay={0.6} />
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              className="mb-10 max-w-2xl mx-auto text-lg text-[var(--text-secondary)] sm:text-xl lg:text-2xl"
              initial={simpleMotion ? {} : { opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              {subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col gap-4 sm:flex-row items-center justify-center"
              initial={simpleMotion ? {} : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <motion.div
                whileHover={!prefersReducedMotion ? { scale: 1.05, y: -2 } : undefined}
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
                  whileHover={!prefersReducedMotion ? { scale: 1.05, y: -2 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
                >
                  {secondaryCta.isWhatsApp ? (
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
                  )}
                </motion.div>
              )}
            </motion.div>

            {/* Scroll indicator with enhanced animation */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              <motion.div
                className="flex flex-col items-center gap-2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                  Scroll
                </span>
                <motion.div className="w-6 h-10 rounded-full border-2 border-[var(--text-muted)] flex items-start justify-center p-2">
                  <motion.div
                    className="w-1 h-2 bg-[var(--brand-primary)] rounded-full"
                    animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom edge fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent z-[5] pointer-events-none" />
      </section>
    </>
  );
}

export default HeroCinematicV2;
