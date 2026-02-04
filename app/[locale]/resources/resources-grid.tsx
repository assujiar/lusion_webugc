"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Article, ArticleCategory } from "@/lib/data/articles";
import { ArticleCard, CategoryFilter } from "@/components/resources";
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

export function ResourcesGrid({
  locale,
  articles,
  categoryLabels,
  readTimeTemplate,
}: ResourcesGridProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | null>(null);
  const { prefersReducedMotion } = useUIStore();

  // Filter articles based on selected category
  const filteredArticles = useMemo(() => {
    if (!activeCategory) return articles;
    return articles.filter((article) => article.category === activeCategory);
  }, [articles, activeCategory]);

  // Separate featured and regular articles
  const featuredArticles = filteredArticles.filter((a) => a.featured);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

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
            {(activeCategory ? filteredArticles : regularArticles).map((article, index) => (
              <motion.div
                key={article.slug}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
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
