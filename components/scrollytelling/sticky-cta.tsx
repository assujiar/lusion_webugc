"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface StickyCTAProps {
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
    isWhatsApp?: boolean;
  };
  showAfterScroll?: number; // Pixels to scroll before showing
  hideOnFooter?: boolean; // Hide when footer is visible
}

export function StickyCTA({
  primaryCta,
  secondaryCta,
  showAfterScroll = 800,
  hideOnFooter = true,
}: StickyCTAProps) {
  const { prefersReducedMotion, heroVisible, isMobile } = useUIStore();
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const prevHeroVisibleRef = useRef(heroVisible);

  // Track scroll position to show/hide CTA
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show CTA after scrolling past threshold and when hero is not visible
      if (currentScrollY > showAfterScroll && !heroVisible) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Check if footer is visible
      if (hideOnFooter) {
        const footer = document.querySelector("footer");
        if (footer) {
          const footerRect = footer.getBoundingClientRect();
          const isFooterInView = footerRect.top < window.innerHeight;
          setIsFooterVisible(isFooterInView);
        }
      }

      // Reset dismissed state when scrolling back to hero
      if (heroVisible && !prevHeroVisibleRef.current) {
        setIsDismissed(false);
      }
      prevHeroVisibleRef.current = heroVisible;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [showAfterScroll, heroVisible, hideOnFooter]);

  const shouldShow = isVisible && !isDismissed && !isFooterVisible;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          className={cn(
            "fixed z-40 transition-all",
            isMobile ? "bottom-0 left-0 right-0" : "bottom-6 right-6"
          )}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        >
          {/* Mobile: Full-width bottom bar */}
          {isMobile ? (
            <div className="bg-[var(--surface-card)]/95 backdrop-blur-lg border-t border-[var(--border-default)] px-4 py-3 safe-area-bottom">
              <div className="flex items-center gap-3">
                {/* Dismiss button */}
                <button
                  onClick={() => setIsDismissed(true)}
                  className="p-2 rounded-lg hover:bg-[var(--surface-muted)] transition-colors"
                  aria-label="Dismiss"
                >
                  <X className="h-4 w-4 text-[var(--text-muted)]" />
                </button>

                {/* CTAs */}
                <div className="flex-1 flex items-center gap-2">
                  {secondaryCta &&
                    (secondaryCta.isWhatsApp ? (
                      <a
                        href={secondaryCta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm flex-1 justify-center"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span className="hidden xs:inline">{secondaryCta.text}</span>
                      </a>
                    ) : (
                      <Link
                        href={secondaryCta.href}
                        className="btn btn-secondary btn-sm flex-1 justify-center"
                      >
                        {secondaryCta.text}
                      </Link>
                    ))}

                  <Link
                    href={primaryCta.href}
                    className="btn btn-primary btn-sm flex-1 justify-center"
                  >
                    {primaryCta.text}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* Desktop: Floating card */
            <motion.div
              className={cn(
                "surface-card overflow-hidden",
                "shadow-2xl border border-[var(--border-default)]",
                "rounded-2xl"
              )}
              whileHover={!prefersReducedMotion ? { scale: 1.02, y: -2 } : undefined}
            >
              {/* Gradient accent line */}
              <div className="h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]" />

              <div className="p-4">
                {/* Dismiss button */}
                <button
                  onClick={() => setIsDismissed(true)}
                  className="absolute top-2 right-2 p-1 rounded-full hover:bg-[var(--surface-muted)] transition-colors"
                  aria-label="Dismiss"
                >
                  <X className="h-3 w-3 text-[var(--text-muted)]" />
                </button>

                {/* Mini headline */}
                <p className="text-sm font-medium text-[var(--text)] mb-3 pr-6">Ready to ship?</p>

                {/* CTAs */}
                <div className="flex flex-col gap-2">
                  <motion.div
                    whileHover={!prefersReducedMotion ? { scale: 1.02 } : undefined}
                    whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
                  >
                    <Link
                      href={primaryCta.href}
                      className="btn btn-primary btn-sm w-full justify-center"
                    >
                      {primaryCta.text}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.div>

                  {secondaryCta && (
                    <motion.div
                      whileHover={!prefersReducedMotion ? { scale: 1.02 } : undefined}
                      whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
                    >
                      {secondaryCta.isWhatsApp ? (
                        <a
                          href={secondaryCta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm w-full justify-center"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {secondaryCta.text}
                        </a>
                      ) : (
                        <Link
                          href={secondaryCta.href}
                          className="btn btn-secondary btn-sm w-full justify-center"
                        >
                          {secondaryCta.text}
                        </Link>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* Trust indicator */}
                <div className="mt-3 pt-3 border-t border-[var(--border-default)]">
                  <p className="text-xs text-[var(--text-muted)] text-center">
                    ⚡ Quick response within 2 hours
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default StickyCTA;
