"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, MessageCircle, FileText, Compass } from "lucide-react";
import type { Locale, Dictionary } from "@/lib/i18n";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitch } from "./language-switch";
import { useUIStore } from "@/lib/stores/ui-store";
import { useUIPlayfulStore } from "@/lib/stores/ui-playful-store";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/core/logo";
import { transitions } from "@/lib/motion";

interface HeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

// Exploration mode positions for nav items
const explorationPositions = [
  { x: "15%", y: "25%" },
  { x: "75%", y: "20%" },
  { x: "25%", y: "60%" },
  { x: "65%", y: "55%" },
  { x: "45%", y: "40%" },
];

export function Header({ locale, dictionary }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [navHoverIndex, setNavHoverIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const t = dictionary;

  const { prefersReducedMotion } = useUIStore();
  const { isExplorationMode, setExplorationMode } = useUIPlayfulStore();

  // Scroll-based animations
  const { scrollY } = useScroll();

  // Transform values for scroll-based effects
  const headerOpacity = useTransform(scrollY, [0, 100], [0.85, 0.95]);
  const headerBlur = useTransform(scrollY, [0, 100], [12, 20]);
  const glowLineWidth = useTransform(scrollY, [0, 300], ["0%", "100%"]);

  // Track scroll state and direction for auto-hide
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);

    // Auto-hide logic: hide on scroll down, show on scroll up
    const scrollDelta = latest - lastScrollY.current;
    const scrollThreshold = 10; // Minimum scroll to trigger hide/show

    if (latest < 100) {
      // Always show header near top of page
      setIsHeaderVisible(true);
    } else if (scrollDelta > scrollThreshold) {
      // Scrolling down - hide header
      setIsHeaderVisible(false);
    } else if (scrollDelta < -scrollThreshold) {
      // Scrolling up - show header
      setIsHeaderVisible(true);
    }

    lastScrollY.current = latest;
  });

  const navItems = [
    { href: `/${locale}`, label: t.common.home },
    { href: `/${locale}/services`, label: t.common.services },
    { href: `/${locale}/tracking`, label: t.common.tracking },
    { href: `/${locale}/about`, label: t.common.about },
    { href: `/${locale}/contact`, label: t.common.contact },
  ];

  // Toggle exploration mode
  const handleExplorationToggle = useCallback(() => {
    if (!prefersReducedMotion) {
      setExplorationMode(!isExplorationMode);
    }
  }, [isExplorationMode, setExplorationMode, prefersReducedMotion]);

  // Close exploration mode on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isExplorationMode) {
        setExplorationMode(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isExplorationMode, setExplorationMode]);

  // Disable body scroll when exploration mode is active
  useEffect(() => {
    if (isExplorationMode) {
      document.body.classList.add("exploration-mode");
    } else {
      document.body.classList.remove("exploration-mode");
    }
  }, [isExplorationMode]);

  // Close mobile menu on scroll
  useEffect(() => {
    if (mobileMenuOpen) {
      const handleScroll = () => {
        setMobileMenuOpen(false);
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Exploration Mode Backdrop */}
      <AnimatePresence>
        {isExplorationMode && (
          <motion.div
            className="exploration-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setExplorationMode(false)}
          />
        )}
      </AnimatePresence>

      {/* Fixed Logo - Always visible */}
      <motion.div
        className="fixed top-0 left-0 z-50 h-16 flex items-center px-4 sm:px-6"
        initial={false}
        animate={{
          y: 0,
        }}
      >
        <Link href={`/${locale}`} className="flex items-center shrink-0">
          <motion.div
            whileHover={!prefersReducedMotion ? { scale: 1.05 } : undefined}
            whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
            transition={transitions.spring}
          >
            <Logo variant="primary" size="md" className="h-10 sm:h-12" />
          </motion.div>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.header
        ref={headerRef}
        className={cn("navbar", isScrolled && "shadow-md")}
        initial={false}
        animate={{
          y: isHeaderVisible ? 0 : -100,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        style={
          !prefersReducedMotion
            ? {
                // @ts-expect-error - framer motion style types
                "--header-opacity": headerOpacity,
                "--header-blur": headerBlur,
              }
            : undefined
        }
      >
        {/* Glowing line indicator on scroll */}
        {!prefersReducedMotion && (
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[var(--brand-red-orange)] to-[var(--brand-vivid-tangerine)]"
            style={{ width: glowLineWidth }}
          />
        )}

        <div className="w-full px-4 sm:px-6">
          <div className="grid grid-cols-[auto_1fr_auto] h-16 items-center gap-4">
            {/* Logo Placeholder - to maintain grid layout (actual logo is fixed positioned above) */}
            <div className="shrink-0 opacity-0 pointer-events-none">
              <Logo variant="primary" size="md" className="h-10 sm:h-12" />
            </div>

            {/* Desktop Navigation - Center */}
            <nav className="hidden lg:flex items-center justify-center gap-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  onHoverStart={() => setNavHoverIndex(index)}
                  onHoverEnd={() => setNavHoverIndex(null)}
                  // Exploration mode positioning
                  animate={
                    isExplorationMode
                      ? {
                          position: "fixed" as const,
                          left: explorationPositions[index]?.x || "50%",
                          top: explorationPositions[index]?.y || "50%",
                          x: "-50%",
                          y: "-50%",
                          scale: 1.2,
                          zIndex: 50,
                        }
                      : {
                          position: "relative" as const,
                          left: "auto",
                          top: "auto",
                          x: 0,
                          y: 0,
                          scale: 1,
                          zIndex: "auto",
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => isExplorationMode && setExplorationMode(false)}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                      "hover:bg-[var(--surface-muted)]",
                      isExplorationMode ? "text-white text-lg" : "link-subtle"
                    )}
                  >
                    {item.label}

                    {/* Fluid underline */}
                    {!prefersReducedMotion && (
                      <motion.span
                        className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[var(--brand-red-orange)] to-[var(--brand-vivid-tangerine)] rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: navHoverIndex === index ? 1 : 0 }}
                        transition={transitions.smooth}
                        style={{ originX: 0 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Right Side Actions - Right edge */}
            <div className="flex items-center gap-2 shrink-0">
              {/* CTA Buttons - Desktop (First in order) */}
              <div className="hidden md:flex items-center gap-2">
                <motion.a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  whileHover={!prefersReducedMotion ? { scale: 1.02, y: -2 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span className="hidden lg:inline">{t.common.whatsapp}</span>
                </motion.a>
                <motion.div
                  whileHover={!prefersReducedMotion ? { scale: 1.02, y: -2 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
                >
                  <Link href={`/${locale}/quote`} className="btn btn-primary btn-sm">
                    <FileText className="h-4 w-4" />
                    <span className="hidden lg:inline">{t.common.requestQuote}</span>
                  </Link>
                </motion.div>
              </div>

              {/* Exploration Mode Toggle - Desktop Only */}
              {!prefersReducedMotion && (
                <motion.button
                  onClick={handleExplorationToggle}
                  className={cn(
                    "hidden lg:flex btn btn-ghost btn-sm p-2",
                    isExplorationMode && "bg-[var(--brand-primary)] text-white"
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Toggle Exploration Mode"
                  aria-label="Toggle Exploration Mode"
                >
                  <Compass
                    className={cn(
                      "h-5 w-5 transition-transform duration-300",
                      isExplorationMode && "rotate-45"
                    )}
                  />
                </motion.button>
              )}

              {/* Language Switch - Desktop */}
              <div className="hidden md:block">
                <LanguageSwitch locale={locale} />
              </div>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="btn btn-ghost btn-sm p-2 lg:hidden text-slate-700 dark:text-slate-200"
                aria-label={mobileMenuOpen ? t.common.close : t.common.menu}
                whileTap={!prefersReducedMotion ? { scale: 0.9 } : undefined}
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-6 w-6 text-slate-700 dark:text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-6 w-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="lg:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <div className="container-custom py-4">
                <nav className="flex flex-col gap-1">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="px-4 py-3 text-base font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 block"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="my-3 h-px bg-slate-200 dark:bg-slate-700" />

                {/* Mobile Language Switch */}
                <div className="flex items-center justify-between px-4 py-2">
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {t.common.language}
                  </span>
                  <LanguageSwitch locale={locale} />
                </div>

                <div className="my-3 h-px bg-slate-200 dark:bg-slate-700" />

                {/* Mobile CTA Buttons */}
                <div className="flex flex-col gap-2 px-4 pt-2">
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-md w-full justify-center"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {t.common.whatsapp}
                  </a>
                  <Link
                    href={`/${locale}/quote`}
                    className="btn btn-primary btn-md w-full justify-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FileText className="h-5 w-5" />
                    {t.common.requestQuote}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu Backdrop - Outside header to properly blur page content */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
