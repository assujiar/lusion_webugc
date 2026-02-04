"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface KineticHeadlineProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  variant?: "reveal" | "scale" | "weight" | "gradient";
  staggerDelay?: number;
  highlightWords?: number[]; // Indices of words to highlight
}

// Word-by-word reveal with weight transition (Medium → Bold → Black)
function WeightTransitionText({
  text,
  className,
  as: Tag = "h2",
  staggerDelay = 0.08,
  highlightWords = [],
}: KineticHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <Tag className="font-display leading-tight">
        {words.map((word, index) => {
          const isHighlight = highlightWords.includes(index);

          return (
            <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
              <motion.span
                className={cn("inline-block", isHighlight && "text-gradient")}
                initial={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: "100%",
                        opacity: 0,
                        fontWeight: 500,
                      }
                }
                animate={
                  isInView
                    ? {
                        y: "0%",
                        opacity: 1,
                        fontWeight: isHighlight ? 900 : 700,
                      }
                    : {}
                }
                transition={{
                  y: {
                    duration: 0.6,
                    delay: index * staggerDelay,
                    ease: [0.25, 0.4, 0.25, 1],
                  },
                  opacity: {
                    duration: 0.4,
                    delay: index * staggerDelay,
                  },
                  fontWeight: {
                    duration: 0.8,
                    delay: index * staggerDelay + 0.3,
                    ease: [0.25, 0.4, 0.25, 1],
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </Tag>
    </div>
  );
}

// Character-by-character reveal
function CharacterRevealText({
  text,
  className,
  as: Tag = "h2",
  staggerDelay = 0.03,
}: KineticHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  const characters = text.split("");

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <Tag className="font-display font-black leading-tight">
        {characters.map((char, index) => (
          <motion.span
            key={index}
            className="inline-block"
            style={{
              display: char === " " ? "inline" : "inline-block",
            }}
            initial={
              prefersReducedMotion
                ? {}
                : {
                    y: "100%",
                    opacity: 0,
                    rotateX: -90,
                  }
            }
            animate={
              isInView
                ? {
                    y: "0%",
                    opacity: 1,
                    rotateX: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.5,
              delay: index * staggerDelay,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </Tag>
    </div>
  );
}

// Scale-based word reveal
function ScaleRevealText({
  text,
  className,
  as: Tag = "h2",
  staggerDelay = 0.1,
  highlightWords = [],
}: KineticHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <Tag className="font-display font-extrabold leading-tight">
        {words.map((word, index) => {
          const isHighlight = highlightWords.includes(index);

          return (
            <motion.span
              key={index}
              className={cn("inline-block mr-[0.25em]", isHighlight && "text-gradient")}
              initial={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 0,
                      opacity: 0,
                    }
              }
              animate={
                isInView
                  ? {
                      scale: 1,
                      opacity: 1,
                    }
                  : {}
              }
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: index * staggerDelay,
              }}
            >
              {word}
            </motion.span>
          );
        })}
      </Tag>
    </div>
  );
}

// Gradient sweep text
function GradientSweepText({ text, className, as: Tag = "h2" }: KineticHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  return (
    <div ref={containerRef} className={className}>
      <Tag className="font-display font-black leading-tight relative">
        {/* Base text (muted) */}
        <span className="text-[var(--text-muted)]">{text}</span>

        {/* Gradient overlay that reveals */}
        <motion.span
          className="absolute inset-0 text-gradient bg-clip-text"
          style={{
            WebkitBackgroundClip: "text",
          }}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: "-100%" }}
          animate={isInView ? { opacity: 1, x: "0%" } : {}}
          transition={{
            duration: 1,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        >
          {text}
        </motion.span>
      </Tag>
    </div>
  );
}

// Scroll-driven kinetic text
export function ScrollKineticText({ text, className }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={cn("py-20", className)}>
      <h2 className="font-display text-4xl lg:text-6xl font-black leading-tight text-center">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = (index + 1) / words.length;

          // eslint-disable-next-line react-hooks/rules-of-hooks
          const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const y = useTransform(scrollYProgress, [start, end], [20, 0]);

          if (prefersReducedMotion) {
            return (
              <span key={index} className="inline-block mr-[0.25em]">
                {word}
              </span>
            );
          }

          return (
            <motion.span key={index} className="inline-block mr-[0.25em]" style={{ opacity, y }}>
              {word}
            </motion.span>
          );
        })}
      </h2>
    </div>
  );
}

// Main export component with variant selection
export function KineticHeadline({ variant = "reveal", ...props }: KineticHeadlineProps) {
  switch (variant) {
    case "weight":
      return <WeightTransitionText {...props} />;
    case "scale":
      return <ScaleRevealText {...props} />;
    case "gradient":
      return <GradientSweepText {...props} />;
    case "reveal":
    default:
      return <CharacterRevealText {...props} />;
  }
}

// Kinetic quote component for testimonials
export function KineticQuote({
  quote,
  author,
  role,
  className,
}: {
  quote: string;
  author: string;
  role?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLQuoteElement>(null);
  const { prefersReducedMotion } = useUIStore();
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  const words = quote.split(" ");

  return (
    <blockquote ref={containerRef} className={cn("relative", className)}>
      {/* Quote marks */}
      <motion.span
        className="absolute -top-8 -left-4 text-8xl text-[var(--brand-primary)]/10 font-serif"
        initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        &ldquo;
      </motion.span>

      {/* Quote text with word reveal */}
      <p className="text-xl lg:text-2xl font-medium leading-relaxed text-[var(--text)]">
        {words.map((word, index) => (
          <motion.span
            key={index}
            className="inline-block mr-[0.25em]"
            initial={
              prefersReducedMotion
                ? {}
                : {
                    opacity: 0,
                    y: 10,
                  }
            }
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.4,
              delay: index * 0.05,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            {word}
          </motion.span>
        ))}
      </p>

      {/* Author */}
      <motion.footer
        className="mt-6"
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: words.length * 0.05 + 0.2 }}
      >
        <cite className="not-italic">
          <span className="font-semibold text-[var(--text)]">{author}</span>
          {role && <span className="text-[var(--text-muted)]"> — {role}</span>}
        </cite>
      </motion.footer>
    </blockquote>
  );
}

export default KineticHeadline;
