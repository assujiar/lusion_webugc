"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, PanInfo } from "framer-motion";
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
  bgGradient?: string;
}

interface CaseStudiesCarouselProps {
  title: string;
  subtitle?: string;
  caseStudies: CaseStudy[];
  viewAllText: string;
  viewAllHref: string;
}

// Individual case study card with 3D perspective
function CaseStudyCard({
  caseStudy,
  index,
  activeIndex,
  onSelect,
}: {
  caseStudy: CaseStudy;
  index: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const { isDesktop, prefersReducedMotion } = useUIStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Calculate position relative to active card
  const offset = index - activeIndex;
  const isActive = offset === 0;
  const isVisible = Math.abs(offset) <= 2;

  // 3D transform values based on position
  const getTransform = () => {
    if (!isDesktop || prefersReducedMotion) {
      return {
        x: 0,
        scale: 1,
        rotateY: 0,
        z: 0,
        opacity: isActive ? 1 : 0.5,
      };
    }

    const baseX = offset * 280;
    const scale = isActive ? 1 : 0.85 - Math.abs(offset) * 0.05;
    const rotateY = offset * -15;
    const z = isActive ? 0 : -100 * Math.abs(offset);
    const opacity = isActive ? 1 : 0.6 - Math.abs(offset) * 0.15;

    return {
      x: baseX,
      scale: Math.max(scale, 0.7),
      rotateY: Math.max(Math.min(rotateY, 30), -30),
      z,
      opacity: Math.max(opacity, 0.3),
    };
  };

  const transform = getTransform();

  if (!isVisible) return null;

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "absolute top-0 left-1/2 w-[320px] lg:w-[400px] cursor-pointer",
        isActive && "z-20",
        !isActive && "z-10"
      )}
      style={{ perspective: 1000 }}
      animate={{
        x: transform.x - 160, // Center offset
        scale: transform.scale,
        rotateY: transform.rotateY,
        z: transform.z,
        opacity: transform.opacity,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
      onClick={() => onSelect(index)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={cn(
          "relative overflow-hidden rounded-2xl",
          "bg-gradient-to-br from-[var(--surface-card)] to-[var(--surface-muted)]",
          "border border-[var(--border-default)]",
          isActive && "shadow-2xl",
          isActive && "ring-2 ring-[var(--brand-primary)]/30"
        )}
        style={{ transformStyle: "preserve-3d" }}
        whileHover={isActive && !prefersReducedMotion ? { y: -5 } : undefined}
      >
        {/* Background gradient overlay */}
        <div
          className={cn(
            "absolute inset-0 opacity-20",
            caseStudy.bgGradient ||
              "bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]"
          )}
        />

        {/* Blur backdrop */}
        <div className="absolute inset-0 backdrop-blur-[2px]" />

        {/* Content */}
        <div className="relative p-6 lg:p-8">
          {/* Quote icon */}
          <motion.div
            className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-primary)]/10"
            animate={isActive && isHovered ? { scale: 1.1, rotate: 5 } : {}}
          >
            <Quote className="h-5 w-5 text-[var(--brand-primary)]" />
          </motion.div>

          {/* Industry badge */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] rounded-full">
              {caseStudy.industry}
            </span>
          </div>

          {/* Quote */}
          <blockquote className="mb-6">
            <p className="text-base lg:text-lg text-[var(--text)] leading-relaxed line-clamp-4">
              &ldquo;{caseStudy.quote}&rdquo;
            </p>
          </blockquote>

          {/* Metric highlight */}
          {caseStudy.metric && (
            <motion.div
              className="mb-6 p-4 rounded-xl bg-[var(--brand-primary)]/5 border border-[var(--brand-primary)]/10"
              initial={{ opacity: 0, y: 10 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <div className="font-display text-2xl lg:text-3xl font-black text-[var(--brand-primary)]">
                {caseStudy.metric.value}
              </div>
              <div className="text-sm text-[var(--text-muted)]">{caseStudy.metric.label}</div>
            </motion.div>
          )}

          {/* Author info */}
          <div className="flex items-center gap-4">
            {/* Avatar placeholder */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center text-white font-bold">
              {caseStudy.author.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-[var(--text)]">{caseStudy.author}</div>
              <div className="text-sm text-[var(--text-muted)]">
                {caseStudy.role}, {caseStudy.company}
              </div>
            </div>
          </div>

          {/* Read more link - only on active card */}
          {isActive && (
            <motion.div
              className="mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href={caseStudy.href}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand-primary)] hover:underline"
              >
                Read full story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          )}
        </div>

        {/* Parallax background element */}
        <motion.div
          className="absolute -bottom-10 -right-10 w-40 h-40 bg-[var(--brand-primary)]/5 rounded-full blur-2xl"
          animate={{
            x: isHovered && isActive ? 10 : 0,
            y: isHovered && isActive ? 10 : 0,
          }}
        />
      </motion.div>
    </motion.div>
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
    <div className="flex items-center justify-center gap-2 mt-8">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={cn(
            "w-2 h-2 rounded-full transition-all duration-300",
            index === activeIndex
              ? "w-8 bg-[var(--brand-primary)]"
              : "bg-[var(--border-default)] hover:bg-[var(--brand-primary)]/50"
          )}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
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
    <>
      <motion.button
        onClick={onPrev}
        disabled={!canPrev}
        className={cn(
          "absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30",
          "w-12 h-12 rounded-full",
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
          "absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30",
          "w-12 h-12 rounded-full",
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
    </>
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
  const containerRef = useRef<HTMLDivElement>(null);

  const totalCards = caseStudies.length;

  // Navigation handlers
  const goToNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(prev + 1, totalCards - 1));
  }, [totalCards]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCards);
    }, 5000);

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

  // Touch/drag handling for mobile
  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold && activeIndex > 0) {
      goToPrev();
    } else if (info.offset.x < -threshold && activeIndex < totalCards - 1) {
      goToNext();
    }
  };

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[var(--brand-primary)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[var(--brand-accent)]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-12 lg:mb-16 max-w-2xl text-center"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle && <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>}
        </motion.div>

        {/* Carousel Container */}
        <div ref={containerRef} className="relative h-[500px] lg:h-[550px]">
          {/* Desktop: 3D Carousel */}
          {isDesktop ? (
            <div className="relative h-full" style={{ perspective: 1000 }}>
              {caseStudies.map((caseStudy, index) => (
                <CaseStudyCard
                  key={caseStudy.id}
                  caseStudy={caseStudy}
                  index={index}
                  activeIndex={activeIndex}
                  onSelect={setActiveIndex}
                />
              ))}

              {/* Navigation arrows */}
              <CarouselArrows
                onPrev={goToPrev}
                onNext={goToNext}
                canPrev={activeIndex > 0}
                canNext={activeIndex < totalCards - 1}
              />
            </div>
          ) : (
            /* Mobile: Snap scroll carousel */
            <motion.div
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-4 -mx-4 scrollbar-hide"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={handleDragEnd}
            >
              {caseStudies.map((caseStudy, index) => (
                <motion.div
                  key={caseStudy.id}
                  className="flex-shrink-0 w-[85vw] max-w-[320px] snap-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="surface-card p-6 h-full">
                    {/* Industry badge */}
                    <span className="inline-block mb-4 px-3 py-1 text-xs font-medium bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] rounded-full">
                      {caseStudy.industry}
                    </span>

                    {/* Quote */}
                    <blockquote className="mb-4">
                      <p className="text-base text-[var(--text)] leading-relaxed line-clamp-4">
                        &ldquo;{caseStudy.quote}&rdquo;
                      </p>
                    </blockquote>

                    {/* Metric */}
                    {caseStudy.metric && (
                      <div className="mb-4 p-3 rounded-lg bg-[var(--brand-primary)]/5">
                        <div className="font-display text-xl font-black text-[var(--brand-primary)]">
                          {caseStudy.metric.value}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">
                          {caseStudy.metric.label}
                        </div>
                      </div>
                    )}

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center text-white text-sm font-bold">
                        {caseStudy.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{caseStudy.author}</div>
                        <div className="text-xs text-[var(--text-muted)]">{caseStudy.company}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Carousel dots */}
          {isDesktop && (
            <CarouselDots total={totalCards} activeIndex={activeIndex} onSelect={setActiveIndex} />
          )}
        </div>

        {/* View All Link */}
        <motion.div
          className="mt-8 text-center"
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
