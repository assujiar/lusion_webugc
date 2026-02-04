"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import type { Article } from "@/lib/data/articles";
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

interface ArticleCardProps {
  article: Article;
  locale: string;
  title: string;
  excerpt: string;
  categoryLabel: string;
  readTimeLabel: string;
  featured?: boolean;
}

export function ArticleCard({
  article,
  locale,
  title,
  excerpt,
  categoryLabel,
  readTimeLabel,
  featured = false,
}: ArticleCardProps) {
  const { prefersReducedMotion } = useUIStore();
  const categoryInfo = articleCategories.find((c) => c.id === article.category);
  const categoryIconName = categoryInfo?.iconName || "Circle";

  const cardContent = (
    <>
      {/* Image Section */}
      <div
        className={cn(
          "relative overflow-hidden bg-[var(--surface-muted)]",
          featured ? "h-56 md:h-64" : "h-44"
        )}
      >
        {article.image ? (
          <Image
            src={article.image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <DynamicIcon
              name={categoryIconName}
              className="h-16 w-16 text-[var(--text-muted)] opacity-30"
            />
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-[var(--surface)]/90 backdrop-blur-sm text-[var(--text)]">
            <DynamicIcon name={categoryIconName} className="h-3.5 w-3.5" />
            {categoryLabel}
          </span>
        </div>

        {/* Featured Badge */}
        {article.featured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-1 text-xs font-bold rounded-full bg-[var(--brand-primary)] text-white">
              Featured
            </span>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--surface)] to-transparent" />
      </div>

      {/* Content Section */}
      <div className={cn("p-5", featured && "p-6")}>
        <h3
          className={cn(
            "font-display font-bold text-[var(--text)] mb-2 line-clamp-2 group-hover:text-[var(--brand-primary)] transition-colors",
            featured ? "text-xl md:text-2xl" : "text-lg"
          )}
        >
          {title}
        </h3>

        <p
          className={cn(
            "text-[var(--text-muted)] mb-4 line-clamp-2",
            featured ? "text-base" : "text-sm"
          )}
        >
          {excerpt}
        </p>

        {/* Meta Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" />
            <span>{readTimeLabel}</span>
          </div>

          <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] group-hover:gap-2 transition-all">
            Read
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </>
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={prefersReducedMotion ? {} : { y: -4 }}
      className={cn(
        "group relative bg-[var(--surface)] rounded-2xl overflow-hidden",
        "border border-[var(--border-default)] hover:border-[var(--brand-primary)]/30",
        "shadow-sm hover:shadow-lg transition-all duration-300",
        featured && "md:col-span-2"
      )}
    >
      <Link href={`/${locale}/resources/${article.slug}`} className="block h-full">
        {cardContent}
      </Link>
    </motion.article>
  );
}

export default ArticleCard;
