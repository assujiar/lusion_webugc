"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  quote: string;
  author: string;
  role: string;
  metric?: {
    value: string;
    label: string;
  };
  href: string;
}

interface CaseStudiesCarouselProps {
  title: string;
  subtitle?: string;
  caseStudies: CaseStudy[];
  viewAllText: string;
  viewAllHref: string;
}

// Individual case study card with 3D hover effects
function CaseStudyCard({ caseStudy, index }: { caseStudy: CaseStudy; index: number }) {
  const { prefersReducedMotion } = useUIStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (max 10 degrees)
    const rotateXVal = ((y - centerY) / centerY) * -8;
    const rotateYVal = ((x - centerX) / centerX) * 8;

    setRotateX(rotateXVal);
    setRotateY(rotateYVal);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="h-full perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        className="relative h-full surface-card overflow-hidden rounded-2xl border border-[var(--border-default)]"
        style={{
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: rotateX !== 0 || rotateY !== 0 ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/8 via-transparent to-[var(--brand-accent)]/5" />
          {/* Shine effect on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"
            style={{
              transform: `translateX(${rotateY * 10}px) translateY(${rotateX * -10}px)`,
            }}
          />
        </div>

        <div className="relative p-6 lg:p-8 h-full flex flex-col">
          {/* Quote icon with glow */}
          <div className="relative mb-4 inline-flex">
            <div className="absolute inset-0 bg-[var(--brand-primary)]/20 rounded-full blur-xl" />
            <div className="relative h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex text-white shadow-lg">
              <Quote className="h-6 w-6" />
            </div>
          </div>

          {/* Industry badge */}
          <div className="relative mb-4">
            <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[var(--brand-primary)]/10 to-[var(--brand-accent)]/10 text-[var(--brand-primary)] rounded-full border border-[var(--brand-primary)]/20">
              {caseStudy.industry}
            </span>
          </div>

          {/* Quote */}
          <blockquote className="relative mb-6 flex-1">
            <p className="text-base lg:text-lg text-[var(--text)] leading-relaxed font-medium line-clamp-4">
              &ldquo;{caseStudy.quote}&rdquo;
            </p>
          </blockquote>

          {/* Metric highlight with animation */}
          {caseStudy.metric && (
            <motion.div
              className="relative mb-6 p-5 rounded-xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, var(--brand-primary)/10 0%, var(--brand-accent)/5 100%)",
              }}
              whileHover={!prefersReducedMotion ? { scale: 1.02 } : undefined}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)]/5 to-[var(--brand-accent)]/10" />

              <div className="relative">
                <div className="font-display text-3xl lg:text-4xl font-black bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] bg-clip-text text-transparent">
                  {caseStudy.metric.value}
                </div>
                <div className="text-sm text-[var(--text-muted)] mt-1">
                  {caseStudy.metric.label}
                </div>
              </div>
            </motion.div>
          )}

          {/* Author info with avatar */}
          <div className="relative flex items-center gap-4 p-3 rounded-xl bg-[var(--surface-muted)]/50">
            {/* Avatar with gradient border */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-full blur-sm opacity-50" />
              <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {caseStudy.author.charAt(0)}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-[var(--text)] truncate">{caseStudy.author}</div>
              <div className="text-sm text-[var(--text-muted)] truncate">{caseStudy.role}</div>
              <div className="text-xs text-[var(--brand-primary)] truncate font-medium">
                {caseStudy.company}
              </div>
            </div>
          </div>

          {/* Read more link with hover effect */}
          <motion.div
            className="relative mt-6 pt-4 border-t border-[var(--border-default)]"
            whileHover={!prefersReducedMotion ? { x: 5 } : undefined}
          >
            <Link
              href={caseStudy.href}
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-primary)] group"
            >
              Read full story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden pointer-events-none">
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-[var(--brand-primary)]/20 to-transparent rotate-45" />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Navigation arrows
function CarouselArrows({
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <div className="flex items-center gap-2">
      <motion.button
        onClick={onPrev}
        disabled={!canPrev}
        className={cn(
          "w-10 h-10 rounded-full",
          "bg-[var(--surface-card)] border border-[var(--border-default)]",
          "flex items-center justify-center",
          "transition-all duration-300",
          canPrev
            ? "hover:bg-[var(--brand-primary)] hover:text-white hover:border-[var(--brand-primary)]"
            : "opacity-50 cursor-not-allowed"
        )}
        whileHover={canPrev && !prefersReducedMotion ? { scale: 1.1 } : undefined}
        whileTap={canPrev && !prefersReducedMotion ? { scale: 0.95 } : undefined}
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </motion.button>

      <motion.button
        onClick={onNext}
        disabled={!canNext}
        className={cn(
          "w-10 h-10 rounded-full",
          "bg-[var(--surface-card)] border border-[var(--border-default)]",
          "flex items-center justify-center",
          "transition-all duration-300",
          canNext
            ? "hover:bg-[var(--brand-primary)] hover:text-white hover:border-[var(--brand-primary)]"
            : "opacity-50 cursor-not-allowed"
        )}
        whileHover={canNext && !prefersReducedMotion ? { scale: 1.1 } : undefined}
        whileTap={canNext && !prefersReducedMotion ? { scale: 0.95 } : undefined}
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </motion.button>
    </div>
  );
}

// Navigation dots
function CarouselDots({
  total,
  activeIndex,
  onSelect,
}: {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={cn(
            "w-2 h-2 rounded-full transition-all duration-300",
            index === activeIndex
              ? "w-6 bg-[var(--brand-primary)]"
              : "bg-[var(--border-default)] hover:bg-[var(--brand-primary)]/50"
          )}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
}

export function CaseStudiesCarousel({
  title,
  subtitle,
  caseStudies,
  viewAllText,
  viewAllHref,
}: CaseStudiesCarouselProps) {
  const { prefersReducedMotion, isDesktop } = useUIStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const totalCards = caseStudies.length;

  // Navigation handlers
  const goToNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(prev + 1, totalCards - 1));
  }, [totalCards]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Scroll to active card
  useEffect(() => {
    const container = isDesktop ? scrollContainerRef.current : mobileScrollRef.current;
    if (!container) return;

    const cards = container.children;
    if (cards[activeIndex]) {
      const card = cards[activeIndex] as HTMLElement;
      const scrollLeft = card.offsetLeft - (container.offsetWidth - card.offsetWidth) / 2;

      container.scrollTo({
        left: Math.max(0, scrollLeft),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeIndex, isDesktop, prefersReducedMotion]);

  // Track scroll position to update activeIndex (mobile)
  useEffect(() => {
    const container = mobileScrollRef.current;
    if (!container || isDesktop) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.scrollWidth / totalCards;
      const newIndex = Math.round(scrollLeft / cardWidth);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < totalCards) {
        setActiveIndex(newIndex);
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [isDesktop, totalCards, activeIndex]);

  // Auto-advance carousel
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCards);
    }, 6000);

    return () => clearInterval(interval);
  }, [totalCards, prefersReducedMotion]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  return (
    <section className="relative py-16 md:py-20 lg:py-28 overflow-hidden">
      {/* Background decoration - contained within section */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-[var(--brand-primary)]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[var(--brand-accent)]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header with navigation */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 lg:mb-12">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-3 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {subtitle && <p className="text-lg text-[var(--text-muted)] max-w-xl">{subtitle}</p>}
          </motion.div>

          {/* Desktop navigation */}
          {isDesktop && (
            <div className="flex items-center gap-4">
              <CarouselDots
                total={totalCards}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
              />
              <CarouselArrows
                onPrev={goToPrev}
                onNext={goToNext}
                canPrev={activeIndex > 0}
                canNext={activeIndex < totalCards - 1}
              />
            </div>
          )}
        </div>

        {/* Cards Grid/Carousel */}
        {isDesktop ? (
          // Desktop: Grid layout that scrolls
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {caseStudies.map((caseStudy, index) => (
              <div key={caseStudy.id} className="flex-shrink-0 w-[380px] snap-start">
                <CaseStudyCard caseStudy={caseStudy} index={index} />
              </div>
            ))}
          </div>
        ) : (
          // Mobile: Swipeable cards with native scroll
          <div
            ref={mobileScrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide touch-pan-x"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {caseStudies.map((caseStudy, index) => (
              <div key={caseStudy.id} className="flex-shrink-0 w-[85vw] max-w-[320px] snap-center">
                <CaseStudyCard caseStudy={caseStudy} index={index} />
              </div>
            ))}
          </div>
        )}

        {/* Mobile navigation dots */}
        {!isDesktop && (
          <div className="mt-6 flex justify-center">
            <CarouselDots total={totalCards} activeIndex={activeIndex} onSelect={setActiveIndex} />
          </div>
        )}

        {/* View All Link */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 text-[var(--brand-primary)] font-medium hover:underline"
          >
            {viewAllText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default CaseStudiesCarousel;
