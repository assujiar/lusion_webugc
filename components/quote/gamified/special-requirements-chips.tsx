"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Package,
  Thermometer,
  Shield,
  Zap,
  FileText,
  Biohazard,
  Heart,
  Truck,
  LucideIcon,
} from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface Requirement {
  key: string;
  labelId: string;
  labelEn: string;
  icon: LucideIcon;
  color: string;
}

const requirements: Requirement[] = [
  {
    key: "fragile",
    labelId: "Barang Pecah Belah",
    labelEn: "Fragile",
    icon: AlertTriangle,
    color: "#EF4444", // red
  },
  {
    key: "stackable",
    labelId: "Boleh Ditumpuk",
    labelEn: "Stackable",
    icon: Package,
    color: "#3B82F6", // blue
  },
  {
    key: "temperature",
    labelId: "Kontrol Suhu",
    labelEn: "Temperature Controlled",
    icon: Thermometer,
    color: "#06B6D4", // cyan
  },
  {
    key: "insurance",
    labelId: "Perlu Asuransi",
    labelEn: "Insurance Required",
    icon: Shield,
    color: "#8B5CF6", // purple
  },
  {
    key: "express",
    labelId: "Pengiriman Ekspres",
    labelEn: "Express Delivery",
    icon: Zap,
    color: "#F59E0B", // amber
  },
  {
    key: "documentation",
    labelId: "Bantuan Dokumen",
    labelEn: "Documentation Assistance",
    icon: FileText,
    color: "#10B981", // green
  },
  {
    key: "hazardous",
    labelId: "Bahan Berbahaya",
    labelEn: "Hazardous Material",
    icon: Biohazard,
    color: "#DC2626", // dark red
  },
  {
    key: "medical",
    labelId: "Perawatan Medis",
    labelEn: "Medical Care",
    icon: Heart,
    color: "#EC4899", // pink
  },
  {
    key: "oversized",
    labelId: "Ukuran Besar",
    labelEn: "Oversized",
    icon: Truck,
    color: "#FF4600", // brand primary
  },
];

interface SpecialRequirementsChipsProps {
  selected: string[];
  onChange: (selected: string[]) => void;
  locale: string;
  visibleRequirements?: string[]; // Filter which to show, if not provided show all
}

export function SpecialRequirementsChips({
  selected,
  onChange,
  locale,
  visibleRequirements,
}: SpecialRequirementsChipsProps) {
  const { prefersReducedMotion } = useUIStore();

  const filteredRequirements = visibleRequirements
    ? requirements.filter((r) => visibleRequirements.includes(r.key))
    : requirements.slice(0, 6); // Default to first 6 common ones

  const toggleRequirement = (key: string) => {
    const current = [...selected];
    const index = current.indexOf(key);
    if (index === -1) {
      current.push(key);
    } else {
      current.splice(index, 1);
    }
    onChange(current);
  };

  const isSelected = (key: string) => selected.includes(key);

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium">
        {locale === "id" ? "Persyaratan Khusus" : "Special Requirements"}
      </label>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {filteredRequirements.map((req) => {
            const Icon = req.icon;
            const selected = isSelected(req.key);

            return (
              <motion.button
                key={req.key}
                type="button"
                onClick={() => toggleRequirement(req.key)}
                className={cn(
                  "group relative flex items-center gap-2 px-3 py-2 rounded-xl border-2 transition-all duration-200",
                  selected
                    ? "border-transparent text-white shadow-lg"
                    : "border-[var(--border-default)] bg-[var(--surface-card)] hover:border-[var(--brand-primary)]/50"
                )}
                style={{
                  backgroundColor: selected ? req.color : undefined,
                  boxShadow: selected ? `0 4px 14px ${req.color}40` : undefined,
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: 1.02,
                        y: -2,
                      }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                {/* Icon with rotation animation */}
                <motion.div
                  animate={{
                    rotate: selected ? [0, -10, 10, 0] : 0,
                    scale: selected ? [1, 1.2, 1] : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon
                    className={cn("h-4 w-4", selected ? "text-white" : "text-[var(--text-muted)]")}
                    style={{ color: selected ? "white" : req.color }}
                  />
                </motion.div>

                {/* Label */}
                <span
                  className={cn(
                    "text-sm font-medium",
                    selected ? "text-white" : "text-[var(--text)]"
                  )}
                >
                  {locale === "id" ? req.labelId : req.labelEn}
                </span>

                {/* Checkmark indicator */}
                <AnimatePresence>
                  {selected && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-md"
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke={req.color}
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Hover glow effect */}
                {!prefersReducedMotion && !selected && (
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at center, ${req.color}10 0%, transparent 70%)`,
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Selected count badge */}
      {selected.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-[var(--brand-primary)] font-medium"
        >
          {locale === "id"
            ? `${selected.length} persyaratan dipilih`
            : `${selected.length} requirement${selected.length > 1 ? "s" : ""} selected`}
        </motion.div>
      )}
    </div>
  );
}

export default SpecialRequirementsChips;
