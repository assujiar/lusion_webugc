"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Article, ArticleCategory } from "@/lib/data/articles";
import { ArticleCard, CategoryFilter, ArticleSkeleton } from "@/components/resources";
import { useUIStore } from "@/lib/stores/ui-store";

interface ArticleWithTranslation extends Article {
  title: string;
  excerpt: string;
}

interface ResourcesGridProps {
  locale: string;
  articles: ArticleWithTranslation[];
  categoryLabels: {
    all: string;
    [key: string]: string;
  };
  readTimeTemplate: string;
}

// Number of articles to load initially and per batch
const INITIAL_LOAD = 6;
const LOAD_MORE_COUNT = 6;

export function ResourcesGrid({
  locale,
  articles,
  categoryLabels,
  readTimeTemplate,
}: ResourcesGridProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(INITIAL_LOAD);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();

  // Simulate initial load delay for skeleton effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Reset visible count when category changes
  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisibleCount(INITIAL_LOAD));
    return () => cancelAnimationFrame(frame);
  }, [activeCategory]);

  // Filter articles based on selected category
  const filteredArticles = useMemo(() => {
    if (!activeCategory) return articles;
    return articles.filter((article) => article.category === activeCategory);
  }, [articles, activeCategory]);

  // Separate featured and regular articles
  const featuredArticles = filteredArticles.filter((a) => a.featured);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

  // Get visible articles for lazy loading
  const visibleRegularArticles = useMemo(() => {
    return regularArticles.slice(0, visibleCount);
  }, [regularArticles, visibleCount]);

  const hasMoreArticles = visibleCount < regularArticles.length;

  // Intersection observer for infinite scroll
  const loadMore = useCallback(() => {
    if (hasMoreArticles) {
      setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, regularArticles.length));
    }
  }, [hasMoreArticles, regularArticles.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore]);

  // Format read time
  const formatReadTime = (minutes: number) => {
    return readTimeTemplate.replace("{minutes}", minutes.toString());
  };

  // Get category label
  const getCategoryLabel = (category: ArticleCategory) => {
    const categoryKeyMap: Record<ArticleCategory, string> = {
      "industry-insights": "industryInsights",
      guides: "guides",
      "company-news": "companyNews",
      sustainability: "sustainability",
      technology: "technology",
    };
    return categoryLabels[categoryKeyMap[category]] || category;
  };

  // Loading skeletons
  if (isLoading) {
    return (
      <div className="space-y-10">
        {/* Category Filter skeleton */}
        <div className="flex justify-center">
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-10 w-24 rounded-full bg-[var(--surface-muted)] animate-pulse"
              />
            ))}
          </div>
        </div>

        {/* Featured skeletons */}
        <div className="space-y-6">
          <div className="h-8 w-32 bg-[var(--surface-muted)] rounded animate-pulse" />
          <div className="grid gap-6 md:grid-cols-2">
            <ArticleSkeleton featured />
            <ArticleSkeleton featured />
          </div>
        </div>

        {/* Grid skeletons */}
        <div className="space-y-6">
          <div className="h-8 w-40 bg-[var(--surface-muted)] rounded animate-pulse" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ArticleSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Category Filter */}
      <div className="flex justify-center">
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          labels={categoryLabels}
        />
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && !activeCategory && (
        <div className="space-y-6">
          <h2 className="text-2xl font-display font-bold text-[var(--text)]">Featured</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredArticles.map((article, index) => (
              <motion.div
                key={article.slug}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <ArticleCard
                  article={article}
                  locale={locale}
                  title={article.title}
                  excerpt={article.excerpt}
                  categoryLabel={getCategoryLabel(article.category)}
                  readTimeLabel={formatReadTime(article.readTime)}
                  featured
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* All Articles Grid */}
      <div className="space-y-6">
        {!activeCategory && featuredArticles.length > 0 && (
          <h2 className="text-2xl font-display font-bold text-[var(--text)]">Latest Articles</h2>
        )}

        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory || "all"}
            initial={prefersReducedMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? {} : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {(activeCategory ? filteredArticles : visibleRegularArticles).map((article, index) => (
              <motion.div
                key={article.slug}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                layout
              >
                <ArticleCard
                  article={article}
                  locale={locale}
                  title={article.title}
                  excerpt={article.excerpt}
                  categoryLabel={getCategoryLabel(article.category)}
                  readTimeLabel={formatReadTime(article.readTime)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load more trigger for infinite scroll */}
        {hasMoreArticles && !activeCategory && (
          <div ref={loadMoreRef} className="py-8 flex justify-center">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
              {Array.from({ length: 3 }).map((_, i) => (
                <ArticleSkeleton key={`loading-${i}`} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center"
          >
            <p className="text-lg text-[var(--text-muted)]">No articles found in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default ResourcesGrid;
