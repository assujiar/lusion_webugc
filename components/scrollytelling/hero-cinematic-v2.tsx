"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ArrowRight, MessageCircle, Ship, Plane, Truck } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";
// HeroGlobe removed - replaced with video background

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Pointer-following transport icon component
function PointerFollowingIcon() {
  const { prefersReducedMotion, isMobile, isDesktop } = useUIStore();
  const [iconType, setIconType] = useState<"ship" | "plane" | "truck">("ship");

  // Mouse position with spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotation = useMotionValue(0);

  // Smooth spring animation for position
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20, mass: 0.5 });
  const smoothRotation = useSpring(rotation, { stiffness: 100, damping: 30 });

  // Previous position for calculating direction
  const prevX = useRef(0);

  // Cycle through icons periodically
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;

    const icons: ("ship" | "plane" | "truck")[] = ["ship", "plane", "truck"];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % icons.length;
      setIconType(icons[index]);
    }, 5000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, isMobile]);

  // Track mouse movement
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (prefersReducedMotion || isMobile) return;

      const x = e.clientX;
      const y = e.clientY;

      // Calculate rotation based on movement direction
      const deltaX = x - prevX.current;
      const targetRotation = deltaX > 0 ? 15 : deltaX < 0 ? -15 : 0;

      mouseX.set(x);
      mouseY.set(y);
      rotation.set(targetRotation);

      prevX.current = x;
    },
    [mouseX, mouseY, rotation, prefersReducedMotion, isMobile]
  );

  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) return;

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove, prefersReducedMotion, isDesktop]);

  if (prefersReducedMotion || !isDesktop) return null;

  const IconComponent = iconType === "ship" ? Ship : iconType === "plane" ? Plane : Truck;

  return (
    <motion.div
      className="fixed pointer-events-none z-30"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={iconType}
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
          transition={{ duration: 0.3 }}
          style={{ rotate: smoothRotation }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-[var(--brand-primary)]/20 rounded-full blur-xl scale-150" />

          {/* Icon container */}
          <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center shadow-lg">
            <IconComponent className="w-5 h-5 text-white" />
          </div>

          {/* Trail effect */}
          <motion.div
            className="absolute top-1/2 right-full w-8 h-0.5 bg-gradient-to-l from-[var(--brand-primary)]/50 to-transparent"
            style={{ translateY: "-50%" }}
          />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// Helper to get icon component from name
function getIcon(name?: string) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  return icons[name] || null;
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
  taglines?: string[];
}

// Animated text with character reveal - words stay together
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
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.6,
        stagger: 0.02,
        delay,
        ease: "power3.out",
      }
    );
  }, [delay, prefersReducedMotion]);

  // Split into words first to prevent word-breaking
  const words = text.split(" ");

  return (
    <span ref={containerRef} className={cn("inline", className)}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((char, charIndex) => (
            <span
              key={charIndex}
              className={cn("char inline-block overflow-hidden", highlighted && "text-gradient")}
            >
              <span className="inline-block">{char}</span>
            </span>
          ))}
          {/* Add space after each word except the last */}
          {wordIndex < words.length - 1 && <span className="char inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

// Dynamic tagline rotator - light text for video background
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
          className="absolute inset-0 flex items-center justify-center text-sm font-medium text-[var(--brand-accent)] drop-shadow-md"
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
  const { prefersReducedMotion, setHeroLoaded, setHeroVisible } = useUIStore();

  // Scroll-based parallax for content
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const smoothContentY = useSpring(contentY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setHeroLoaded(true);

    if (!shouldEnhance || !containerRef.current || prefersReducedMotion) return;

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
    <section
      ref={containerRef}
      className="hero-section hero-video-section relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Pointer-following transport icon */}
      <PointerFollowingIcon />

      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          poster="/videos/herovideo-poster.jpg"
        >
          <source src="/videos/herovideo.webm" type="video/webm" />
        </video>

        {/* Dark overlay for text readability - works for both themes */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        {/* Brand color accent overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/10 via-transparent to-[var(--brand-accent)]/10" />
      </div>

      {/* Top and bottom gradients for smooth edge blending */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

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
          {/* Badge - enhanced for video background */}
          {badge && (
            <motion.div
              className="mb-6 inline-flex"
              initial={simpleMotion ? {} : { opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="chip chip-accent backdrop-blur-md shadow-lg">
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

          {/* Headline - white text for video background */}
          <h1 className="mb-6 font-display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl drop-shadow-lg">
            {titleHighlight && (
              <span className="block mb-2">
                <AnimatedHeadline text={titleHighlight} highlighted delay={0.4} />
              </span>
            )}
            <span className="block text-white">
              <AnimatedHeadline text={title} delay={0.6} />
            </span>
          </h1>

          {/* Subtitle - light text for video background */}
          <motion.p
            className="mb-10 max-w-2xl mx-auto text-lg text-white/90 sm:text-xl lg:text-2xl drop-shadow-md"
            initial={simpleMotion ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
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
                    className="btn btn-lg w-full sm:w-auto backdrop-blur-md bg-white/10 text-white border border-white/30 hover:bg-white/20 hover:border-white/50 transition-all"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {secondaryCta.text}
                  </a>
                ) : (
                  <Link
                    href={secondaryCta.href}
                    className="btn btn-lg w-full sm:w-auto backdrop-blur-md bg-white/10 text-white border border-white/30 hover:bg-white/20 hover:border-white/50 transition-all"
                  >
                    {secondaryCta.text}
                  </Link>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Scroll indicator - light colors for video background */}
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
              <span className="text-xs text-white/70 uppercase tracking-wider drop-shadow-sm">
                Scroll
              </span>
              <motion.div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
                <motion.div
                  className="w-1 h-2 bg-[var(--brand-accent)] rounded-full"
                  animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroCinematicV2;
