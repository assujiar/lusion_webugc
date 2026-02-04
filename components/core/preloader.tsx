"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { useUIPlayfulStore } from "@/lib/stores/ui-playful-store";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * Preloader Component
 *
 * Cinematic preloader with GSAP animation inspired by Cartier/Aramco.
 * Logo transforms into logistics lines that spread across the screen.
 * Only shows once per session (controlled by Zustand store).
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const {
    showPreloader,
    preloaderProgress,
    hasSeenPreloader,
    setPreloaderProgress,
    completePreloader,
  } = useUIPlayfulStore();

  const { prefersReducedMotion } = useUIStore();

  const handleComplete = useCallback(() => {
    completePreloader();
    onComplete?.();
  }, [completePreloader, onComplete]);

  useEffect(() => {
    // Skip preloader if already seen or reduced motion preferred
    if (hasSeenPreloader || prefersReducedMotion) {
      handleComplete();
      return;
    }

    if (!containerRef.current || !logoRef.current || !linesRef.current) return;

    const container = containerRef.current;
    const logo = logoRef.current;
    const linesContainer = linesRef.current;

    // Create logistics lines
    const lineCount = 8;
    const lines: HTMLDivElement[] = [];

    for (let i = 0; i < lineCount; i++) {
      const line = document.createElement("div");
      line.className = "preloader-line";
      line.style.cssText = `
        top: ${20 + Math.random() * 60}%;
        left: 50%;
        width: 0;
        transform: translateX(-50%) rotate(${-30 + Math.random() * 60}deg);
      `;
      linesContainer.appendChild(line);
      lines.push(line);
    }

    // Create GSAP timeline
    const tl = gsap.timeline({
      onUpdate: () => {
        const progress = Math.round(tl.progress() * 100);
        setPreloaderProgress(progress);
      },
      onComplete: handleComplete,
    });

    timelineRef.current = tl;

    // Animation sequence
    tl
      // 1. Fade in logo
      .fromTo(
        logo,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }
      )
      // 2. Logo pulse
      .to(logo, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: 1,
      })
      // 3. Transform logo to lines - logo fades
      .to(logo, {
        opacity: 0,
        scale: 0.9,
        duration: 0.4,
        ease: "power3.in",
      })
      // 4. Lines expand from center
      .to(
        lines,
        {
          width: () => `${150 + Math.random() * 200}px`,
          duration: 0.6,
          stagger: {
            each: 0.05,
            from: "random",
          },
          ease: "power3.out",
        },
        "-=0.2"
      )
      // 5. Lines spread to edges
      .to(lines, {
        left: (i) => (i % 2 === 0 ? "-20%" : "120%"),
        width: "300px",
        opacity: 0,
        duration: 0.5,
        stagger: 0.03,
        ease: "power3.in",
      })
      // 6. Container exits
      .to(
        container,
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        },
        "-=0.2"
      );

    return () => {
      tl.kill();
      lines.forEach((line) => line.remove());
    };
  }, [hasSeenPreloader, prefersReducedMotion, setPreloaderProgress, handleComplete]);

  // Don't render if already seen
  if (hasSeenPreloader || prefersReducedMotion) {
    return null;
  }

  // Don't render if showPreloader is false
  if (!showPreloader) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn("preloader", !showPreloader && "preloader--exiting")}
      aria-hidden="true"
      role="presentation"
    >
      <div className="preloader-logo">
        {/* UGC Logo SVG */}
        <svg
          ref={logoRef}
          viewBox="0 0 120 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-32 h-auto"
        >
          {/* Package/Box Icon */}
          <g className="logo-icon">
            <path
              d="M20 20L30 15L40 20L40 35L30 40L20 35Z"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              className="text-[var(--brand-primary)]"
            />
            <path
              d="M30 15L30 30L40 35"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[var(--brand-primary)]"
            />
            <path
              d="M20 20L30 25L40 20"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[var(--brand-primary)]"
            />
            <path
              d="M30 25L30 40"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[var(--brand-primary)]"
            />
          </g>

          {/* UGC Text */}
          <g className="logo-text">
            <text
              x="50"
              y="32"
              className="font-display font-bold text-[18px]"
              fill="url(#preloader-gradient)"
            >
              UGC
            </text>
          </g>

          {/* Gradient definition */}
          <defs>
            <linearGradient id="preloader-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand-red-orange)" />
              <stop offset="100%" stopColor="var(--brand-vivid-tangerine)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Lines container for transformation effect */}
        <div ref={linesRef} className="preloader-lines" />

        {/* Progress bar */}
        <div className="preloader-progress">
          <div
            ref={progressRef}
            className="preloader-progress-bar"
            style={{ width: `${preloaderProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default Preloader;
