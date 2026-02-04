"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { TrendingUp, Info } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { formatCurrency } from "@/lib/validations/quote";
import { cn } from "@/lib/utils";

interface EstimateRangeBarProps {
  min: number;
  max: number;
  locale: string;
  notes?: string[];
  className?: string;
}

export function EstimateRangeBar({
  min,
  max,
  locale,
  notes = [],
  className,
}: EstimateRangeBarProps) {
  const { prefersReducedMotion } = useUIStore();
  const [isExpanded, setIsExpanded] = useState(false);

  // Spring animations for values
  const springMin = useSpring(0, { stiffness: 50, damping: 20 });
  const springMax = useSpring(0, { stiffness: 50, damping: 20 });

  // Animate on mount and value changes
  useEffect(() => {
    springMin.set(min);
    springMax.set(max);
  }, [min, max, springMin, springMax]);

  // Format animated values
  const displayMin = useTransform(springMin, (v) => formatCurrency(Math.round(v), locale));
  const displayMax = useTransform(springMax, (v) => formatCurrency(Math.round(v), locale));
  const displayMid = useTransform(springMin, (v) =>
    formatCurrency(Math.round((v + max) / 2), locale)
  );

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[var(--brand-primary)]" />
          <h4 className="font-semibold text-[var(--text)]">
            {locale === "id" ? "Estimasi Biaya" : "Cost Estimate"}
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors"
        >
          <Info className="h-4 w-4" />
        </button>
      </div>

      {/* Range Bar Visualization */}
      <div className="relative">
        {/* Background Track */}
        <div className="h-4 rounded-full bg-[var(--border-default)] overflow-hidden">
          {/* Gradient Fill */}
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #FF9F1C 0%, #FF4600 50%, #E35935 100%)",
            }}
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: prefersReducedMotion ? 0 : 1, delay: 0.2 }}
          />
        </div>

        {/* Value Markers */}
        <div className="flex justify-between mt-2">
          {/* Min Value */}
          <motion.div
            className="text-sm font-medium text-[var(--brand-accent)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.span>{displayMin}</motion.span>
          </motion.div>

          {/* Max Value */}
          <motion.div
            className="text-sm font-medium text-[var(--brand-sinopia)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.span>{displayMax}</motion.span>
          </motion.div>
        </div>

        {/* Midpoint Indicator */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          {/* Arrow */}
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-[var(--text)]" />

          {/* Estimated Value Card */}
          <motion.div
            className="mt-1 px-3 py-1.5 bg-[var(--bg)] border border-[var(--border-default)] rounded-lg shadow-md"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
          >
            <div className="text-xs text-[var(--text-muted)] text-center">
              {locale === "id" ? "Perkiraan" : "Estimated"}
            </div>
            <motion.div className="text-sm font-bold text-[var(--brand-primary)] text-center">
              {displayMid}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Range Labels */}
      <div className="flex justify-between text-xs text-[var(--text-muted)]">
        <span>{locale === "id" ? "Minimum" : "Minimum"}</span>
        <span>{locale === "id" ? "Maksimum" : "Maximum"}</span>
      </div>

      {/* Notes (expandable) */}
      <motion.div
        initial={false}
        animate={{
          height: isExpanded ? "auto" : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        className="overflow-hidden"
      >
        {notes.length > 0 && (
          <div className="pt-4 border-t border-[var(--border-default)] space-y-2">
            {notes.map((note, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-2 text-xs text-[var(--text-muted)]"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-1 h-1 rounded-full bg-[var(--brand-primary)] mt-1.5 flex-shrink-0" />
                <span>{note}</span>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Disclaimer */}
      <p className="text-xs text-[var(--text-muted)] italic">
        {locale === "id"
          ? "* Estimasi ini bersifat indikatif. Harga final akan ditentukan setelah konsultasi."
          : "* This estimate is indicative. Final pricing will be determined after consultation."}
      </p>
    </div>
  );
}

export default EstimateRangeBar;
