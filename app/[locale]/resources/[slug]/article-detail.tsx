"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Twitter,
  Linkedin,
  Link2,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import type { Article } from "@/lib/data/articles";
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

interface ContentSection {
  id: string;
  title: string;
  content: string;
}

interface RelatedArticle extends Article {
  title: string;
  excerpt: string;
}

interface ArticleDetailProps {
  article: Article;
  title: string;
  excerpt: string;
  categoryLabel: string;
  categoryIconName: string;
  readTimeLabel: string;
  publishedLabel: string;
  locale: string;
  contentSections: ContentSection[];
  relatedArticles: RelatedArticle[];
  translations: {
    shareArticle: string;
    tableOfContents: string;
    relatedArticles: string;
    backToResources: string;
    readMore: string;
  };
}

// Reading progress bar component
function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)] origin-left z-50"
      style={{ scaleX }}
    />
  );
}

// Kinetic typography headline - words stay together
function KineticHeadline({ text, className }: { text: string; className?: string }) {
  const { prefersReducedMotion } = useUIStore();
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const words = text.split(" ");

  return (
    <h1 ref={ref} className={cn("font-display font-black", className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-nowrap mr-[0.25em]"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 50, rotateX: -90 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

// Table of Contents component
function TableOfContents({
  sections,
  activeSection,
  title,
}: {
  sections: ContentSection[];
  activeSection: string;
  title: string;
}) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <motion.nav
      className="sticky top-24 p-6 bg-[var(--surface)] rounded-2xl border border-[var(--border-default)]"
      initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="font-display font-bold text-[var(--text)] mb-4">{title}</h3>
      <ul className="space-y-2">
        {sections.map((section, index) => (
          <motion.li
            key={section.id}
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
          >
            <a
              href={`#${section.id}`}
              className={cn(
                "flex items-center gap-2 text-sm py-1.5 px-3 rounded-lg transition-all duration-300",
                activeSection === section.id
                  ? "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-medium"
                  : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-muted)]"
              )}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  activeSection === section.id && "rotate-90"
                )}
              />
              {section.title}
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}

// Share bar component
function ShareBar({ title, url, shareLabel }: { title: string; url: string; shareLabel: string }) {
  const { prefersReducedMotion } = useUIStore();
  const [copied, setCopied] = useState(false);

  const shareOnTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      "_blank"
    );
  };

  const shareOnLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      "_blank"
    );
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="flex items-center gap-4"
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <span className="text-sm font-medium text-[var(--text-muted)]">{shareLabel}</span>
      <div className="flex items-center gap-2">
        <motion.button
          onClick={shareOnTwitter}
          className="p-2 rounded-full bg-[var(--surface-muted)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
          whileHover={!prefersReducedMotion ? { scale: 1.1 } : undefined}
          whileTap={!prefersReducedMotion ? { scale: 0.95 } : undefined}
          aria-label="Share on Twitter"
        >
          <Twitter className="h-4 w-4" />
        </motion.button>
        <motion.button
          onClick={shareOnLinkedIn}
          className="p-2 rounded-full bg-[var(--surface-muted)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
          whileHover={!prefersReducedMotion ? { scale: 1.1 } : undefined}
          whileTap={!prefersReducedMotion ? { scale: 0.95 } : undefined}
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="h-4 w-4" />
        </motion.button>
        <motion.button
          onClick={copyLink}
          className={cn(
            "p-2 rounded-full transition-colors",
            copied
              ? "bg-green-500 text-white"
              : "bg-[var(--surface-muted)] hover:bg-[var(--brand-primary)] hover:text-white"
          )}
          whileHover={!prefersReducedMotion ? { scale: 1.1 } : undefined}
          whileTap={!prefersReducedMotion ? { scale: 0.95 } : undefined}
          aria-label="Copy link"
        >
          <Link2 className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}

// Content section with animations
function ContentSection({ section, index }: { section: ContentSection; index: number }) {
  const { prefersReducedMotion } = useUIStore();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id={section.id}
      className="scroll-mt-24"
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <h2 className="font-display text-2xl font-bold text-[var(--text)] mb-4">{section.title}</h2>
      <div className="prose prose-lg max-w-none">
        <p className="text-[var(--text-secondary)] leading-relaxed">{section.content}</p>
      </div>
    </motion.section>
  );
}

// Related article card
function RelatedArticleCard({
  article,
  locale,
  readMoreText,
  index,
}: {
  article: RelatedArticle;
  locale: string;
  readMoreText: string;
  index: number;
}) {
  const { prefersReducedMotion } = useUIStore();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/${locale}/resources/${article.slug}`}
        className="group block bg-[var(--surface)] rounded-xl border border-[var(--border-default)] hover:border-[var(--brand-primary)]/30 overflow-hidden transition-all duration-300 hover:shadow-lg"
      >
        {article.image && (
          <div className="relative h-40 overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="p-5">
          <h4 className="font-display font-bold text-[var(--text)] mb-2 line-clamp-2 group-hover:text-[var(--brand-primary)] transition-colors">
            {article.title}
          </h4>
          <p className="text-sm text-[var(--text-muted)] line-clamp-2 mb-4">{article.excerpt}</p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] group-hover:gap-2 transition-all">
            {readMoreText}
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function ArticleDetail({
  article,
  title,
  excerpt,
  categoryLabel,
  categoryIconName,
  readTimeLabel,
  publishedLabel,
  locale,
  contentSections,
  relatedArticles,
  translations,
}: ArticleDetailProps) {
  const { prefersReducedMotion } = useUIStore();
  const heroRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState(contentSections[0]?.id || "");

  // Computed URL for sharing (falls back to empty string during SSR)
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  // Parallax effect for hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Track active section with intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    contentSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [contentSections]);

  return (
    <>
      <ReadingProgress />

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative min-h-[60vh] flex items-end overflow-hidden"
        style={!prefersReducedMotion ? { y: heroY } : undefined}
      >
        {/* Background Image */}
        {article.image && (
          <div className="absolute inset-0">
            <Image src={article.image} alt={title} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/70 to-transparent" />
          </div>
        )}

        {/* Fallback gradient background */}
        {!article.image && (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/20 via-[var(--bg)] to-[var(--brand-accent)]/10" />
        )}

        {/* Content */}
        <motion.div
          className="container-custom relative z-10 py-16 lg:py-24"
          style={!prefersReducedMotion ? { opacity: heroOpacity } : undefined}
        >
          {/* Back link */}
          <motion.div
            className="mb-8"
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href={`/${locale}/resources`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {translations.backToResources}
            </Link>
          </motion.div>

          {/* Category badge */}
          <motion.div
            className="mb-4"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-semibold rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
              <DynamicIcon name={categoryIconName} className="h-4 w-4" />
              {categoryLabel}
            </span>
          </motion.div>

          {/* Title with kinetic typography */}
          <div className="max-w-4xl">
            <KineticHeadline
              text={title}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[var(--text)] mb-6"
            />
          </div>

          {/* Excerpt */}
          <motion.p
            className="max-w-2xl text-lg lg:text-xl text-[var(--text-secondary)] mb-8"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {excerpt}
          </motion.p>

          {/* Meta info */}
          <motion.div
            className="flex flex-wrap items-center gap-6"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <Calendar className="h-4 w-4" />
              {publishedLabel}
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <Clock className="h-4 w-4" />
              {readTimeLabel}
            </div>
            <ShareBar title={title} url={currentUrl} shareLabel={translations.shareArticle} />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar - Table of Contents (Desktop) */}
            <aside className="hidden lg:block lg:col-span-3">
              <TableOfContents
                sections={contentSections}
                activeSection={activeSection}
                title={translations.tableOfContents}
              />
            </aside>

            {/* Article Content */}
            <article className="lg:col-span-9 space-y-12">
              {contentSections.map((section, index) => (
                <ContentSection key={section.id} section={section} index={index} />
              ))}

              {/* Bottom share bar */}
              <div className="pt-8 border-t border-[var(--border-default)]">
                <ShareBar title={title} url={currentUrl} shareLabel={translations.shareArticle} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 lg:py-24 bg-[var(--surface-muted)]">
          <div className="container-custom">
            <motion.h2
              className="font-display text-2xl lg:text-3xl font-bold text-[var(--text)] mb-8"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {translations.relatedArticles}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle, index) => (
                <RelatedArticleCard
                  key={relatedArticle.slug}
                  article={relatedArticle}
                  locale={locale}
                  readMoreText={translations.readMore}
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

export default ArticleDetail;
