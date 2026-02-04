"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Package,
  Truck,
  Ship,
  Plane,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  CloudRain,
  Sun,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

export type TrackingStatus = "completed" | "current" | "upcoming";

export interface TrackingCheckpoint {
  id: string;
  status: TrackingStatus;
  title: string;
  description: string;
  timestamp?: string;
  location?: string;
  icon: "package" | "truck" | "ship" | "plane" | "warehouse" | "delivered";
  weather?: "sunny" | "cloudy" | "rainy";
}

export interface TrackingData {
  trackingNumber: string;
  estimatedDelivery: string;
  origin: string;
  destination: string;
  carrier: string;
  checkpoints: TrackingCheckpoint[];
}

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  package: Package,
  truck: Truck,
  ship: Ship,
  plane: Plane,
  warehouse: Building2,
  delivered: CheckCircle2,
};

const weatherIcons: Record<string, LucideIcon> = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
};

// Animated checkpoint component
function TrackingCheckpointItem({
  checkpoint,
  index,
  isLast,
}: {
  checkpoint: TrackingCheckpoint;
  index: number;
  isLast: boolean;
}) {
  const { prefersReducedMotion } = useUIStore();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const Icon = iconMap[checkpoint.icon] || Package;
  const WeatherIcon = checkpoint.weather ? weatherIcons[checkpoint.weather] : null;

  const isCompleted = checkpoint.status === "completed";
  const isCurrent = checkpoint.status === "current";

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-4"
      initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        {/* Icon circle */}
        <motion.div
          className={cn(
            "relative z-10 w-12 h-12 rounded-full flex items-center justify-center",
            "border-2 transition-colors duration-300",
            isCompleted && "bg-green-500 border-green-500 text-white",
            isCurrent && "bg-[var(--brand-primary)] border-[var(--brand-primary)] text-white",
            !isCompleted &&
              !isCurrent &&
              "bg-[var(--surface-muted)] border-[var(--border-default)] text-[var(--text-muted)]"
          )}
          initial={isCurrent && !prefersReducedMotion ? { scale: 0.8 } : {}}
          animate={isCurrent ? { scale: [1, 1.05, 1] } : {}}
          transition={isCurrent ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}}
        >
          <Icon className="h-5 w-5" />

          {/* Pulse effect for current status */}
          {isCurrent && !prefersReducedMotion && (
            <motion.div
              className="absolute inset-0 rounded-full bg-[var(--brand-primary)]"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>

        {/* Connecting line */}
        {!isLast && (
          <div className="relative w-0.5 flex-1 min-h-[60px]">
            <div className="absolute inset-0 bg-[var(--border-default)]" />
            {isCompleted && (
              <motion.div
                className="absolute inset-0 bg-green-500"
                initial={{ height: 0 }}
                animate={isInView ? { height: "100%" } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              />
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3
              className={cn(
                "font-display font-bold text-lg",
                isCompleted || isCurrent ? "text-[var(--text)]" : "text-[var(--text-muted)]"
              )}
            >
              {checkpoint.title}
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-1">{checkpoint.description}</p>

            {/* Location */}
            {checkpoint.location && (
              <div className="flex items-center gap-1.5 mt-2 text-sm text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{checkpoint.location}</span>
              </div>
            )}
          </div>

          {/* Timestamp and weather */}
          <div className="flex flex-col items-end gap-2">
            {checkpoint.timestamp && (
              <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" />
                <span>{checkpoint.timestamp}</span>
              </div>
            )}
            {WeatherIcon && (
              <div
                className={cn(
                  "flex items-center gap-1 text-xs px-2 py-1 rounded-full",
                  checkpoint.weather === "sunny" && "bg-yellow-100 text-yellow-700",
                  checkpoint.weather === "cloudy" && "bg-gray-100 text-gray-600",
                  checkpoint.weather === "rainy" && "bg-blue-100 text-blue-600"
                )}
              >
                <WeatherIcon className="h-3 w-3" />
                <span className="capitalize">{checkpoint.weather}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Progress bar component
function TrackingProgressBar({ progress }: { progress: number }) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <div className="relative h-2 bg-[var(--surface-muted)] rounded-full overflow-hidden">
      <motion.div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 1, ease: "easeOut" }}
      />

      {/* Shimmer effect */}
      {!prefersReducedMotion && progress < 100 && (
        <motion.div
          className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{ x: ["-100%", "500%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

// Info card component
function InfoCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-3 p-4 bg-[var(--surface)] rounded-xl border border-[var(--border-default)]">
      <div className="w-10 h-10 rounded-lg bg-[var(--brand-primary)]/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-[var(--brand-primary)]" />
      </div>
      <div>
        <p className="text-xs text-[var(--text-muted)]">{label}</p>
        <p className="font-semibold text-[var(--text)]">{value}</p>
      </div>
    </div>
  );
}

interface TrackingTimelineProps {
  data: TrackingData;
  translations: {
    trackingNumber: string;
    estimatedDelivery: string;
    origin: string;
    destination: string;
    carrier: string;
    progress: string;
  };
}

export function TrackingTimeline({ data, translations }: TrackingTimelineProps) {
  const { prefersReducedMotion } = useUIStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Calculate progress
  const completedCount = data.checkpoints.filter((c) => c.status === "completed").length;
  const currentIndex = data.checkpoints.findIndex((c) => c.status === "current");
  const progress =
    currentIndex >= 0
      ? ((completedCount + 0.5) / data.checkpoints.length) * 100
      : (completedCount / data.checkpoints.length) * 100;

  return (
    <div className="space-y-8">
      {/* Header info cards */}
      <AnimatePresence>
        {mounted && (
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <InfoCard
              label={translations.trackingNumber}
              value={data.trackingNumber}
              icon={Package}
            />
            <InfoCard
              label={translations.estimatedDelivery}
              value={data.estimatedDelivery}
              icon={Clock}
            />
            <InfoCard label={translations.origin} value={data.origin} icon={MapPin} />
            <InfoCard label={translations.destination} value={data.destination} icon={MapPin} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar */}
      <motion.div
        className="space-y-2"
        initial={prefersReducedMotion ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex justify-between text-sm">
          <span className="text-[var(--text-muted)]">{translations.progress}</span>
          <span className="font-semibold text-[var(--brand-primary)]">{Math.round(progress)}%</span>
        </div>
        <TrackingProgressBar progress={progress} />
      </motion.div>

      {/* Timeline */}
      <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border-default)] p-6 md:p-8">
        <div className="space-y-0">
          {data.checkpoints.map((checkpoint, index) => (
            <TrackingCheckpointItem
              key={checkpoint.id}
              checkpoint={checkpoint}
              index={index}
              isLast={index === data.checkpoints.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrackingTimeline;
