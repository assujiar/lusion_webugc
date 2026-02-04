"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring, useTransform, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Globe, Users, Clock, Package, Truck, Plane, Ship } from "lucide-react";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Metric {
  value: string;
  label: string;
  suffix?: string;
  icon?:
    | "shipments"
    | "countries"
    | "clients"
    | "onTime"
    | "packages"
    | "trucks"
    | "planes"
    | "ships";
  chartData?: number[]; // Mini bar chart data
  trend?: number; // Percentage change
}

interface GamifiedMetricsProps {
  metrics: Metric[];
  title?: string;
  subtitle?: string;
}

// Icon mapping
const iconMap = {
  shipments: Package,
  countries: Globe,
  clients: Users,
  onTime: Clock,
  packages: Package,
  trucks: Truck,
  planes: Plane,
  ships: Ship,
};

// Animated counter with physics
function AnimatedCounter({
  value,
  suffix,
  isInView,
  isHovered,
}: {
  value: string;
  suffix?: string;
  isInView: boolean;
  isHovered: boolean;
}) {
  const { prefersReducedMotion, isMobile } = useUIStore();
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
  const hasK = value.includes("K");

  // Spring physics for the counter
  const spring = useSpring(0, {
    stiffness: isMobile ? 100 : 50,
    damping: isMobile ? 30 : 20,
    mass: 0.5,
  });

  // Transform spring value to display
  const display = useTransform(spring, (current) => {
    if (hasK) {
      return `${Math.round(current)}K`;
    }
    return Math.round(current).toString();
  });

  // Bounce effect on hover
  const scale = useSpring(1, { stiffness: 300, damping: 20 });

  useEffect(() => {
    if (isInView && !prefersReducedMotion) {
      spring.set(numericValue);
    } else if (!isInView) {
      spring.set(0);
    } else {
      spring.set(numericValue);
    }
  }, [isInView, numericValue, spring, prefersReducedMotion]);

  useEffect(() => {
    if (isHovered && !prefersReducedMotion) {
      scale.set(1.1);
      setTimeout(() => scale.set(1), 150);
    }
  }, [isHovered, scale, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <span className="tabular-nums">
        {value}
        {suffix && <span className="text-2xl lg:text-3xl ml-1">{suffix}</span>}
      </span>
    );
  }

  return (
    <motion.span className="tabular-nums" style={{ scale }}>
      <motion.span>{display}</motion.span>
      {suffix && <span className="text-2xl lg:text-3xl ml-1">{suffix}</span>}
    </motion.span>
  );
}

// Mini bar chart that appears on hover
function MiniBarChart({ data, isVisible }: { data: number[]; isVisible: boolean }) {
  const { prefersReducedMotion } = useUIStore();
  const maxValue = Math.max(...data);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="absolute -top-20 left-1/2 -translate-x-1/2 flex items-end gap-1 h-16 px-3 py-2 bg-[var(--bg)]/90 backdrop-blur-sm rounded-lg shadow-lg border border-[var(--border-default)]"
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          {data.map((value, index) => (
            <motion.div
              key={index}
              className="w-2 bg-gradient-to-t from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-sm"
              initial={{ height: 0 }}
              animate={{ height: `${(value / maxValue) * 100}%` }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: [0.25, 0.4, 0.25, 1],
              }}
            />
          ))}
          {/* Tooltip arrow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[var(--border-default)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Trend indicator
function TrendIndicator({ trend }: { trend: number }) {
  const isPositive = trend > 0;

  return (
    <motion.div
      className={cn(
        "flex items-center gap-1 text-xs font-medium",
        isPositive ? "text-green-500" : "text-red-500"
      )}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
    >
      <TrendingUp className={cn("h-3 w-3", !isPositive && "rotate-180")} />
      <span>
        {isPositive ? "+" : ""}
        {trend}%
      </span>
    </motion.div>
  );
}

// Individual metric card with gamification
function MetricCard({
  metric,
  index,
  isInView,
}: {
  metric: Metric;
  index: number;
  isInView: boolean;
}) {
  const { prefersReducedMotion, isMobile, isDesktop } = useUIStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const Icon = metric.icon ? iconMap[metric.icon] : Package;

  // Generate mock chart data if not provided
  const chartData = metric.chartData || [30, 45, 60, 40, 70, 55, 80, 65, 90, 75];

  // Pre-defined particle positions (deterministic to satisfy render purity rules)
  const particlePositions = [
    { x: 25, y: 35 },
    { x: 75, y: 25 },
    { x: 65, y: 70 },
    { x: 30, y: 65 },
    { x: 85, y: 50 },
  ];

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
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Mini chart on hover - Desktop only */}
      {isDesktop && <MiniBarChart data={chartData} isVisible={isHovered} />}

      {/* Card */}
      <motion.div
        className={cn(
          "surface-card relative overflow-hidden p-6 lg:p-8 text-center transition-all duration-500",
          "hover:scale-105"
        )}
        whileHover={!prefersReducedMotion ? { y: -5 } : undefined}
      >
        {/* Background pulse on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/10 to-transparent"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Animated accent line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          style={{ transformOrigin: "left" }}
        />

        {/* Icon */}
        <motion.div
          className={cn(
            "mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300",
            isHovered
              ? "bg-[var(--brand-primary)] text-white"
              : "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]"
          )}
          animate={
            isHovered && !prefersReducedMotion
              ? { rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }
              : {}
          }
          transition={{ duration: 0.5 }}
        >
          <Icon className="h-6 w-6" />
        </motion.div>

        {/* Value with spring animation */}
        <div className="relative mb-2 font-display text-4xl font-black text-[var(--brand-primary)] lg:text-5xl xl:text-6xl">
          <AnimatedCounter
            value={metric.value}
            suffix={metric.suffix}
            isInView={isInView}
            isHovered={isHovered}
          />
        </div>

        {/* Trend indicator */}
        {metric.trend !== undefined && (
          <div className="mb-2 flex justify-center">
            <TrendIndicator trend={metric.trend} />
          </div>
        )}

        {/* Label */}
        <motion.p
          className="relative text-sm font-medium text-[var(--text-muted)] lg:text-base"
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
        >
          {metric.label}
        </motion.p>

        {/* Decorative particles on hover */}
        <AnimatePresence>
          {isHovered && !prefersReducedMotion && isDesktop && (
            <>
              {particlePositions.map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-[var(--brand-primary)]/30 rounded-full"
                  initial={{
                    x: "50%",
                    y: "50%",
                    scale: 0,
                  }}
                  animate={{
                    x: `${pos.x}%`,
                    y: `${pos.y}%`,
                    scale: [0, 1, 0],
                  }}
                  exit={{ scale: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Corner decoration */}
        <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden">
          <motion.div
            className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[var(--brand-primary)]/10 to-transparent transform rotate-45 translate-x-16 translate-y-16"
            animate={{
              translateX: isHovered ? 12 : 16,
              translateY: isHovered ? 12 : 16,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Globe visualization placeholder (simplified)
function GlobeVisualization({ isInView }: { isInView: boolean }) {
  const { prefersReducedMotion, isDesktop } = useUIStore();

  // Pre-defined dot positions (deterministic to satisfy render purity rules)
  const dotPositions = [
    { left: 35, top: 25 },
    { left: 65, top: 30 },
    { left: 45, top: 55 },
    { left: 70, top: 65 },
    { left: 25, top: 45 },
    { left: 55, top: 75 },
    { left: 80, top: 40 },
    { left: 40, top: 35 },
  ];

  if (!isDesktop || prefersReducedMotion) return null;

  return (
    <motion.div
      className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 lg:w-80 lg:h-80 pointer-events-none"
      initial={{ opacity: 0, scale: 0.8, x: 50 }}
      animate={isInView ? { opacity: 0.3, scale: 1, x: 0 } : {}}
      transition={{ duration: 1, delay: 0.5 }}
    >
      {/* Simplified globe representation with circles */}
      <div className="relative w-full h-full">
        {/* Globe outline */}
        <div className="absolute inset-0 rounded-full border-2 border-[var(--brand-primary)]/20" />
        <div className="absolute inset-4 rounded-full border border-[var(--brand-primary)]/10" />
        <div className="absolute inset-8 rounded-full border border-dashed border-[var(--brand-primary)]/10" />

        {/* Latitude lines */}
        <div className="absolute top-1/4 left-0 right-0 h-px bg-[var(--brand-primary)]/10" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-[var(--brand-primary)]/20" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-[var(--brand-primary)]/10" />

        {/* Animated dots representing shipments */}
        {dotPositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[var(--brand-primary)] rounded-full"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Animated route arcs */}
        <motion.svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none">
          <motion.path
            d="M20 50 Q50 20 80 50"
            stroke="var(--brand-primary)"
            strokeWidth="0.5"
            strokeDasharray="5 5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <motion.path
            d="M30 70 Q50 40 70 30"
            stroke="var(--brand-accent)"
            strokeWidth="0.5"
            strokeDasharray="5 5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
            transition={{ duration: 2, delay: 0.8 }}
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}

export function GamifiedMetrics({ metrics, title, subtitle }: GamifiedMetricsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-20%" });
  const shouldEnhance = useShouldEnhance();
  const { prefersReducedMotion } = useUIStore();

  // GSAP parallax for background
  useEffect(() => {
    if (!shouldEnhance || prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".metrics-bg-element", {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [shouldEnhance, prefersReducedMotion]);

  return (
    <section ref={containerRef} className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid pattern */}
        <div className="metrics-bg-element absolute inset-0 bg-grid-pattern opacity-20" />

        {/* Gradient orbs */}
        <div className="metrics-bg-element absolute -top-40 -left-40 w-80 h-80 bg-[var(--brand-primary)]/10 rounded-full blur-3xl" />
        <div className="metrics-bg-element absolute -bottom-40 -right-40 w-96 h-96 bg-[var(--brand-accent)]/10 rounded-full blur-3xl" />
      </div>

      {/* Globe visualization */}
      <GlobeVisualization isInView={isInView} />

      <div className="container-custom relative">
        {/* Section Header */}
        {(title || subtitle) && (
          <motion.div
            className="mb-12 text-center"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {title && (
              <h2 className="mb-4 font-display text-2xl font-extrabold lg:text-3xl">{title}</h2>
            )}
            {subtitle && <p className="text-[var(--text-muted)] max-w-2xl mx-auto">{subtitle}</p>}
          </motion.div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {metrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} index={index} isInView={isInView} />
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

export default GamifiedMetrics;
