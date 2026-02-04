"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { ArticleCategory } from "@/lib/data/articles";
import { articleCategories } from "@/lib/data/articles";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Dynamic icon component
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const IconComponent = icons[name] || icons.Circle;
  return <IconComponent className={className} />;
}

interface CategoryFilterProps {
  activeCategory: ArticleCategory | null;
  onCategoryChange: (category: ArticleCategory | null) => void;
  labels: {
    all: string;
    [key: string]: string;
  };
}

export function CategoryFilter({ activeCategory, onCategoryChange, labels }: CategoryFilterProps) {
  const { prefersReducedMotion } = useUIStore();

  const categories = [{ id: null, labelKey: "all", iconName: "Filter" }, ...articleCategories];

  return (
    <div className="relative">
      {/* Mobile: Horizontal scroll */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide lg:flex-wrap lg:overflow-visible lg:pb-0">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          const label = labels[category.labelKey] || category.labelKey;

          return (
            <motion.button
              key={category.id || "all"}
              onClick={() => onCategoryChange(category.id as ArticleCategory | null)}
              className={cn(
                "relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap",
                "border transition-all duration-200",
                isActive
                  ? "bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]"
                  : "bg-[var(--surface)] text-[var(--text-muted)] border-[var(--border-default)] hover:border-[var(--brand-primary)]/50 hover:text-[var(--text)]"
              )}
              whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
            >
              <DynamicIcon name={category.iconName} className="h-4 w-4" />
              <span>{label}</span>

              {/* Active indicator animation */}
              {isActive && !prefersReducedMotion && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 rounded-full bg-[var(--brand-primary)]"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryFilter;
