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

// World Map with Animated Routes
function WorldMapBackground() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { prefersReducedMotion } = useUIStore();
  // Sequential route cycling: show routes in groups of 3
  const [routeGroupIndex, setRouteGroupIndex] = useState(0);

  // Define shipping route coordinates (simplified world map points)
  const cities = useMemo(
    () => [
      { name: "Jakarta", x: 680, y: 340 }, // Indonesia
      { name: "Singapore", x: 665, y: 320 }, // Singapore
      { name: "Shanghai", x: 720, y: 220 }, // China
      { name: "Tokyo", x: 780, y: 200 }, // Japan
      { name: "Dubai", x: 530, y: 250 }, // UAE
      { name: "Rotterdam", x: 405, y: 150 }, // Netherlands
      { name: "Los Angeles", x: 120, y: 220 }, // USA West
      { name: "New York", x: 220, y: 195 }, // USA East
      { name: "Sydney", x: 790, y: 410 }, // Australia
      { name: "Mumbai", x: 560, y: 280 }, // India
    ],
    []
  );

  // Define routes between cities - organized in groups of 3
  const routeGroups = useMemo(
    () => [
      // Group 1: Asia Pacific routes
      [
        { from: 0, to: 1 }, // Jakarta - Singapore
        { from: 1, to: 2 }, // Singapore - Shanghai
        { from: 2, to: 3 }, // Shanghai - Tokyo
      ],
      // Group 2: Middle East & Europe routes
      [
        { from: 0, to: 4 }, // Jakarta - Dubai
        { from: 4, to: 5 }, // Dubai - Rotterdam
        { from: 9, to: 4 }, // Mumbai - Dubai
      ],
      // Group 3: Trans-Pacific routes
      [
        { from: 2, to: 6 }, // Shanghai - LA
        { from: 6, to: 7 }, // LA - New York
        { from: 5, to: 7 }, // Rotterdam - New York
      ],
      // Group 4: Australia & Southeast Asia routes
      [
        { from: 0, to: 8 }, // Jakarta - Sydney
        { from: 3, to: 8 }, // Tokyo - Sydney
        { from: 1, to: 9 }, // Singapore - Mumbai
      ],
    ],
    []
  );

  // Generate curved path between two points
  const getRoutePath = (fromCity: (typeof cities)[0], toCity: (typeof cities)[0]) => {
    const midX = (fromCity.x + toCity.x) / 2;
    const midY = (fromCity.y + toCity.y) / 2 - 30; // Arc upward
    return `M ${fromCity.x} ${fromCity.y} Q ${midX} ${midY} ${toCity.x} ${toCity.y}`;
  };

  // Sequential rotation through route groups
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setRouteGroupIndex((prev) => (prev + 1) % routeGroups.length);
    }, 3000); // Change group every 3 seconds

    return () => clearInterval(interval);
  }, [prefersReducedMotion, routeGroups.length]);

  // Get current active routes
  const activeRoutes = routeGroups[routeGroupIndex];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-60 dark:opacity-40">
      <svg
        ref={svgRef}
        viewBox="0 0 900 500"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Simplified World Map outline */}
        <g
          className="world-map"
          fill="none"
          stroke="var(--brand-primary)"
          strokeWidth="0.5"
          opacity="0.3"
        >
          {/* North America */}
          <path d="M80,120 Q100,100 150,90 Q200,85 230,100 Q260,115 250,150 Q240,180 220,200 Q200,220 170,230 Q140,240 110,230 Q80,220 70,190 Q60,160 80,120" />
          {/* South America */}
          <path d="M180,280 Q200,270 220,290 Q240,320 230,360 Q220,400 200,420 Q180,440 160,420 Q150,380 160,340 Q170,300 180,280" />
          {/* Europe */}
          <path d="M380,100 Q420,90 450,100 Q480,110 490,140 Q500,170 480,180 Q460,190 430,185 Q400,180 380,160 Q360,140 380,100" />
          {/* Africa */}
          <path d="M400,200 Q440,190 470,210 Q500,240 510,290 Q520,340 500,380 Q480,410 450,420 Q420,430 400,400 Q380,360 380,310 Q380,260 400,200" />
          {/* Asia */}
          <path d="M520,100 Q580,80 650,90 Q720,100 770,130 Q820,160 800,200 Q780,240 730,260 Q680,280 620,270 Q560,260 520,230 Q480,200 490,150 Q500,100 520,100" />
          {/* Australia */}
          <path d="M720,360 Q780,350 820,370 Q850,400 840,430 Q820,460 780,470 Q740,480 710,460 Q680,440 690,400 Q700,360 720,360" />
          {/* Indonesia/Southeast Asia */}
          <path d="M640,300 Q680,290 720,310 Q750,330 740,360 Q720,380 680,370 Q640,360 630,340 Q620,320 640,300" />
        </g>

        {/* City dots */}
        {cities.map((city, index) => (
          <g key={city.name}>
            {/* Outer glow */}
            <circle cx={city.x} cy={city.y} r="6" fill="var(--brand-primary)" opacity="0.2" />
            {/* Main dot */}
            <circle cx={city.x} cy={city.y} r="3" fill="var(--brand-primary)" className="city-dot">
              {!prefersReducedMotion && (
                <animate
                  attributeName="r"
                  values="3;4;3"
                  dur={`${2 + index * 0.3}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          </g>
        ))}

        {/* Animated shipping routes - show current 3 routes sequentially */}
        {activeRoutes.map((route, index) => {
          const fromCity = cities[route.from];
          const toCity = cities[route.to];
          const path = getRoutePath(fromCity, toCity);

          return (
            <g key={`route-${routeGroupIndex}-${index}`}>
              {/* Animated route line with staggered start */}
              {!prefersReducedMotion && (
                <path
                  d={path}
                  fill="none"
                  stroke="url(#routeGradient)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.9"
                >
                  <animate
                    attributeName="stroke-dasharray"
                    values="0,1000;300,1000"
                    dur="2.5s"
                    begin={`${index * 0.3}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="stroke-dashoffset"
                    values="0;-400"
                    dur="2.5s"
                    begin={`${index * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </path>
              )}

              {/* Moving dot along route - staggered */}
              {!prefersReducedMotion && (
                <circle r="5" fill="var(--brand-accent)">
                  <animateMotion
                    dur="2.5s"
                    begin={`${index * 0.3}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.6;1"
                    dur="2.5s"
                    begin={`${index * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Endpoint highlight pulses */}
              {!prefersReducedMotion && (
                <>
                  <circle
                    cx={fromCity.x}
                    cy={fromCity.y}
                    r="8"
                    fill="var(--brand-primary)"
                    opacity="0.3"
                  >
                    <animate
                      attributeName="r"
                      values="6;12;6"
                      dur="2s"
                      begin={`${index * 0.3}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.4;0.1;0.4"
                      dur="2s"
                      begin={`${index * 0.3}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle
                    cx={toCity.x}
                    cy={toCity.y}
                    r="8"
                    fill="var(--brand-accent)"
                    opacity="0.3"
                  >
                    <animate
                      attributeName="r"
                      values="6;12;6"
                      dur="2s"
                      begin={`${index * 0.3 + 1}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.4;0.1;0.4"
                      dur="2s"
                      begin={`${index * 0.3 + 1}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                </>
              )}
            </g>
          );
        })}

        {/* Gradient definitions */}
        <defs>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--brand-primary)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.5" />
          </linearGradient>
        </defs>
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
