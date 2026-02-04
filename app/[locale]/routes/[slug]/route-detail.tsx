"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  Ship,
  Truck,
  Clock,
  Calendar,
  MapPin,
  Building2,
  Globe,
} from "lucide-react";
import type { Route, TransportMode } from "@/lib/data/routes";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface RouteWithTranslation extends Route {
  title: string;
  description: string;
}

interface RouteDetailProps {
  route: Route;
  title: string;
  description: string;
  locale: string;
  relatedRoutes: RouteWithTranslation[];
  translations: {
    overview: string;
    transitTimes: string;
    transportModes: string;
    serviceLevels: string;
    portInfo: string;
    originPort: string;
    destinationPort: string;
    originAirport: string;
    destinationAirport: string;
    relatedRoutes: string;
    backToRoutes: string;
    express: string;
    standard: string;
    economy: string;
    frequency: string;
    from: string;
    to: string;
    viewDetails: string;
    requestQuote: string;
    air: string;
    sea: string;
    land: string;
  };
}

// Transport mode icons
const modeIcons: Record<TransportMode, React.ComponentType<{ className?: string }>> = {
  air: Plane,
  sea: Ship,
  land: Truck,
  multimodal: Truck,
};

const modeColors: Record<TransportMode, string> = {
  air: "from-blue-500 to-cyan-500",
  sea: "from-teal-500 to-emerald-500",
  land: "from-orange-500 to-amber-500",
  multimodal: "from-purple-500 to-pink-500",
};

// Animated route map visualization
function RouteMapVisualization({
  origin,
  destination,
  transportModes,
}: {
  origin: Route["origin"];
  destination: Route["destination"];
  transportModes: TransportMode[];
}) {
  const { prefersReducedMotion } = useUIStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Calculate positions
    const originX = rect.width * 0.15;
    const originY = rect.height * 0.5;
    const destX = rect.width * 0.85;
    const destY = rect.height * 0.5;

    let animationFrame: number;
    let progress = 0;

    function draw() {
      if (!ctx) return;

      ctx.clearRect(0, 0, rect.width, rect.height);

      // Draw background grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < rect.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, rect.height);
        ctx.stroke();
      }
      for (let i = 0; i < rect.height; i += 30) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(rect.width, i);
        ctx.stroke();
      }

      // Draw curved path
      const controlY = rect.height * 0.2;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.quadraticCurveTo((originX + destX) / 2, controlY, destX, destY);
      ctx.strokeStyle = "rgba(255, 70, 0, 0.2)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw animated path
      if (!prefersReducedMotion) {
        const gradient = ctx.createLinearGradient(originX, 0, destX, 0);
        gradient.addColorStop(0, "rgba(255, 70, 0, 0.8)");
        gradient.addColorStop(0.5, "rgba(255, 140, 0, 1)");
        gradient.addColorStop(1, "rgba(255, 70, 0, 0.8)");

        ctx.beginPath();
        ctx.moveTo(originX, originY);

        const steps = 100;
        const currentStep = Math.floor(progress * steps);

        for (let i = 0; i <= currentStep; i++) {
          const t = i / steps;
          const x =
            (1 - t) * (1 - t) * originX + 2 * (1 - t) * t * ((originX + destX) / 2) + t * t * destX;
          const y = (1 - t) * (1 - t) * originY + 2 * (1 - t) * t * controlY + t * t * destY;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw moving dot
        if (progress < 1) {
          const t = progress;
          const dotX =
            (1 - t) * (1 - t) * originX + 2 * (1 - t) * t * ((originX + destX) / 2) + t * t * destX;
          const dotY = (1 - t) * (1 - t) * originY + 2 * (1 - t) * t * controlY + t * t * destY;

          ctx.beginPath();
          ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
          ctx.fillStyle = "#ff4600";
          ctx.fill();

          // Glow effect
          ctx.beginPath();
          ctx.arc(dotX, dotY, 12, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 70, 0, 0.3)";
          ctx.fill();
        }
      }

      // Draw origin point
      ctx.beginPath();
      ctx.arc(originX, originY, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#ff4600";
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw destination point
      ctx.beginPath();
      ctx.arc(destX, destY, 10, 0, Math.PI * 2);
      ctx.fillStyle = prefersReducedMotion || progress >= 1 ? "#ff4600" : "rgba(255, 70, 0, 0.3)";
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Animate
      if (!prefersReducedMotion) {
        progress += 0.005;
        if (progress > 1.5) progress = 0; // Reset with delay
        animationFrame = requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [origin, destination, prefersReducedMotion]);

  return (
    <div className="relative w-full h-64 md:h-80 lg:h-96 bg-gradient-to-br from-[var(--surface)] to-[var(--surface-muted)] rounded-2xl overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Origin label */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-left">
        <div className="flex items-center gap-2 mb-1">
          <MapPin className="h-4 w-4 text-[var(--brand-primary)]" />
          <span className="text-xs text-[var(--text-muted)]">Origin</span>
        </div>
        <p className="font-display font-bold text-lg md:text-xl text-[var(--text)]">
          {origin.city}
        </p>
        <p className="text-sm text-[var(--text-muted)]">{origin.country}</p>
      </div>

      {/* Destination label */}
      <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-right">
        <div className="flex items-center justify-end gap-2 mb-1">
          <span className="text-xs text-[var(--text-muted)]">Destination</span>
          <MapPin className="h-4 w-4 text-[var(--brand-accent)]" />
        </div>
        <p className="font-display font-bold text-lg md:text-xl text-[var(--text)]">
          {destination.city}
        </p>
        <p className="text-sm text-[var(--text-muted)]">{destination.country}</p>
      </div>

      {/* Transport mode badges */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {transportModes.map((mode) => {
          const Icon = modeIcons[mode];
          return (
            <div
              key={mode}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r text-white text-xs font-medium",
                modeColors[mode]
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="capitalize">{mode}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Info card component
function InfoCard({
  icon: Icon,
  title,
  children,
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const { prefersReducedMotion } = useUIStore();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-[var(--surface)] rounded-xl border border-[var(--border-default)] p-6"
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-[var(--brand-primary)]/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-[var(--brand-primary)]" />
        </div>
        <h3 className="font-display font-bold text-[var(--text)]">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

// Related route card
function RelatedRouteCard({
  route,
  locale,
  viewDetailsText,
  index,
}: {
  route: RouteWithTranslation;
  locale: string;
  viewDetailsText: string;
  index: number;
}) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/${locale}/routes/${route.slug}`}
        className="group block bg-[var(--surface)] rounded-xl border border-[var(--border-default)] hover:border-[var(--brand-primary)]/30 p-5 transition-all duration-300 hover:shadow-lg"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-[var(--text)]">{route.origin.city}</span>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
            <span className="font-display font-bold text-[var(--text)]">
              {route.destination.city}
            </span>
          </div>
          <div className="flex gap-1">
            {route.transportModes.slice(0, 2).map((mode) => {
              const Icon = modeIcons[mode];
              return (
                <div
                  key={mode}
                  className="w-6 h-6 rounded-full bg-[var(--surface-muted)] flex items-center justify-center"
                >
                  <Icon className="h-3 w-3 text-[var(--text-muted)]" />
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-sm text-[var(--text-muted)] mb-3 line-clamp-2">{route.description}</p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] group-hover:gap-2 transition-all">
          {viewDetailsText}
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </motion.div>
  );
}

export function RouteDetail({
  route,
  title,
  description,
  locale,
  relatedRoutes,
  translations,
}: RouteDetailProps) {
  const { prefersReducedMotion } = useUIStore();
  const heroRef = useRef<HTMLElement>(null);

  // Parallax effect
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <>
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative py-16 lg:py-24 overflow-hidden"
        style={!prefersReducedMotion ? { y: heroY } : undefined}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/5 via-[var(--bg)] to-[var(--brand-accent)]/5" />

        <div className="container-custom relative z-10">
          {/* Back link */}
          <motion.div
            className="mb-8"
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href={`/${locale}/routes`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {translations.backToRoutes}
            </Link>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-[var(--text)] mb-4"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="text-lg text-[var(--text-secondary)] mb-8 max-w-2xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {description}
          </motion.p>

          {/* Route Map Visualization */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <RouteMapVisualization
              origin={route.origin}
              destination={route.destination}
              transportModes={route.transportModes}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Details Section */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Transit Times */}
            <InfoCard icon={Clock} title={translations.transitTimes} delay={0}>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-[var(--border-default)]">
                  <span className="text-sm text-[var(--text-muted)]">{translations.express}</span>
                  <span className="font-semibold text-[var(--brand-primary)]">
                    {route.transitTime.express}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[var(--border-default)]">
                  <span className="text-sm text-[var(--text-muted)]">{translations.standard}</span>
                  <span className="font-semibold text-[var(--text)]">
                    {route.transitTime.standard}
                  </span>
                </div>
                {route.transitTime.economy && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-[var(--text-muted)]">{translations.economy}</span>
                    <span className="font-semibold text-[var(--text)]">
                      {route.transitTime.economy}
                    </span>
                  </div>
                )}
              </div>
            </InfoCard>

            {/* Transport Modes */}
            <InfoCard icon={Globe} title={translations.transportModes} delay={0.1}>
              <div className="flex flex-wrap gap-2">
                {route.transportModes.map((mode) => {
                  const Icon = modeIcons[mode];
                  const modeLabel = translations[mode as keyof typeof translations] || mode;
                  return (
                    <div
                      key={mode}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r text-white",
                        modeColors[mode]
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{modeLabel}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <Calendar className="h-4 w-4" />
                <span>
                  {translations.frequency}: <strong>{route.frequency}</strong>
                </span>
              </div>
            </InfoCard>

            {/* Port Information */}
            <InfoCard icon={Building2} title={translations.portInfo} delay={0.2}>
              <div className="space-y-4">
                {route.origin.port && (
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-1">
                      {translations.originPort}
                    </p>
                    <p className="font-medium text-[var(--text)]">{route.origin.port}</p>
                  </div>
                )}
                {route.destination.port && (
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-1">
                      {translations.destinationPort}
                    </p>
                    <p className="font-medium text-[var(--text)]">{route.destination.port}</p>
                  </div>
                )}
                {route.origin.airport && (
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-1">
                      {translations.originAirport}
                    </p>
                    <p className="font-medium text-[var(--text)]">{route.origin.airport}</p>
                  </div>
                )}
                {route.destination.airport && (
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-1">
                      {translations.destinationAirport}
                    </p>
                    <p className="font-medium text-[var(--text)]">{route.destination.airport}</p>
                  </div>
                )}
              </div>
            </InfoCard>
          </div>

          {/* CTA */}
          <motion.div
            className="mt-12 text-center"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href={`/${locale}/quote`}
              className="btn btn-primary btn-lg inline-flex items-center gap-2"
            >
              {translations.requestQuote}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Related Routes */}
      {relatedRoutes.length > 0 && (
        <section className="py-16 lg:py-24 bg-[var(--surface-muted)]">
          <div className="container-custom">
            <motion.h2
              className="font-display text-2xl lg:text-3xl font-bold text-[var(--text)] mb-8"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {translations.relatedRoutes}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRoutes.map((relatedRoute, index) => (
                <RelatedRouteCard
                  key={relatedRoute.id}
                  route={relatedRoute}
                  locale={locale}
                  viewDetailsText={translations.viewDetails}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default RouteDetail;
