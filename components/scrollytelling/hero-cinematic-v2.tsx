"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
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

// Minimal animated network background - no messy map, just clean connections
function WorldMapBackground() {
  const { prefersReducedMotion } = useUIStore();
  const [activeRouteIndex, setActiveRouteIndex] = useState(0);

  // City nodes positioned as percentage for responsive layout
  const nodes = useMemo(
    () => [
      { id: "jkt", label: "JKT", x: 75, y: 58 },
      { id: "sin", label: "SIN", x: 70, y: 52 },
      { id: "sha", label: "SHA", x: 78, y: 35 },
      { id: "dxb", label: "DXB", x: 52, y: 42 },
      { id: "rtm", label: "RTM", x: 38, y: 28 },
      { id: "lax", label: "LAX", x: 15, y: 38 },
      { id: "nyc", label: "NYC", x: 25, y: 32 },
    ],
    []
  );

  // Route corridors that animate one at a time
  const corridors = useMemo(
    () => [
      [0, 1, 2], // Jakarta → Singapore → Shanghai
      [0, 3, 4], // Jakarta → Dubai → Rotterdam
      [2, 5, 6], // Shanghai → LA → NYC
    ],
    []
  );

  // Cycle through corridors
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveRouteIndex((prev) => (prev + 1) % corridors.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, corridors.length]);

  const activeCorridor = corridors[activeRouteIndex];

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {/* Decorative circles */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 border border-[var(--brand-primary)]/10 rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-[var(--brand-accent)]/10 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[var(--brand-primary)]/5 rounded-full" />

      {/* City nodes */}
      {nodes.map((node, idx) => {
        const isActive = activeCorridor.includes(idx);

        return (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            {/* Pulse ring for active nodes */}
            {isActive && !prefersReducedMotion && (
              <motion.div
                className="absolute -inset-2 border-2 border-[var(--brand-primary)] rounded-full"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />
            )}

            {/* Node dot */}
            <motion.div
              className="w-3 h-3 rounded-full"
              animate={{
                backgroundColor: isActive ? "var(--brand-primary)" : "var(--border-default)",
                scale: isActive ? 1.5 : 1,
                boxShadow: isActive ? "0 0 20px var(--brand-primary)" : "0 0 0px transparent",
              }}
              transition={{ duration: 0.4 }}
            />

            {/* Label */}
            <motion.span
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-wider"
              animate={{
                color: isActive ? "var(--brand-primary)" : "var(--text-muted)",
                opacity: isActive ? 1 : 0.3,
              }}
            >
              {node.label}
            </motion.span>
          </div>
        );
      })}

      {/* Animated route lines */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="routeLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-primary)" />
            <stop offset="100%" stopColor="var(--brand-accent)" />
          </linearGradient>
        </defs>

        {/* Draw lines between consecutive nodes in corridor */}
        {activeCorridor.slice(0, -1).map((nodeIdx, i) => {
          const from = nodes[nodeIdx];
          const to = nodes[activeCorridor[i + 1]];
          const midX = (from.x + to.x) / 2;
          const midY = Math.min(from.y, to.y) - 10;

          return (
            <g key={`line-${activeRouteIndex}-${i}`}>
              {/* Background dashed line */}
              <path
                d={`M ${from.x}% ${from.y}% Q ${midX}% ${midY}% ${to.x}% ${to.y}%`}
                fill="none"
                stroke="var(--border-default)"
                strokeWidth="1"
                strokeDasharray="4,4"
                opacity="0.3"
              />

              {/* Animated solid line */}
              {!prefersReducedMotion && (
                <motion.path
                  d={`M ${from.x}% ${from.y}% Q ${midX}% ${midY}% ${to.x}% ${to.y}%`}
                  fill="none"
                  stroke="url(#routeLine)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.8 }}
                  transition={{
                    pathLength: { duration: 1.2, delay: i * 1, ease: "easeInOut" },
                    opacity: { duration: 0.3, delay: i * 1 },
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Moving dot along the route */}
        {!prefersReducedMotion && activeCorridor.length > 1 && (
          <motion.circle
            r="4"
            fill="var(--brand-accent)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.5, times: [0, 0.1, 0.9, 1] }}
            key={activeRouteIndex}
          >
            <animateMotion
              dur="3.5s"
              fill="freeze"
              path={(() => {
                const pathNodes = activeCorridor.map((idx) => nodes[idx]);
                let path = `M ${pathNodes[0].x}% ${pathNodes[0].y}%`;
                for (let i = 0; i < pathNodes.length - 1; i++) {
                  const from = pathNodes[i];
                  const to = pathNodes[i + 1];
                  const midX = (from.x + to.x) / 2;
                  const midY = Math.min(from.y, to.y) - 10;
                  path += ` Q ${midX}% ${midY}% ${to.x}% ${to.y}%`;
                }
                return path;
              })()}
            />
          </motion.circle>
        )}
      </svg>
    </div>
  );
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

// Animated text with character reveal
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

  const chars = text.split("");

  return (
    <span
      ref={containerRef}
      className={cn("inline-block overflow-hidden", highlighted && "text-gradient", className)}
    >
      {chars.map((char, i) => (
        <span
          key={i}
          className="char inline-block"
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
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
      className="hero-section relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Clean gradient background */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)] to-[var(--surface-muted)]" />

        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-[var(--brand-primary)]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-[var(--brand-accent)]/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--brand-primary)]/5 rounded-full blur-3xl" />
      </div>

      {/* World Map with animated shipping routes */}
      <WorldMapBackground />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 z-[1] bg-grid-pattern opacity-[0.02] pointer-events-none" />

      {/* Top and bottom gradients for depth */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--bg)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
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

          {/* Headline */}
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

          {/* Scroll indicator */}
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
    </section>
  );
}

export default HeroCinematicV2;
