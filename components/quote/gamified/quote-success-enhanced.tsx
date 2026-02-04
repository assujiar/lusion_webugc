"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, MessageCircle, Trophy, Star, Sparkles } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import {
  useQuoteGamificationStore,
  useGamificationEnabled,
} from "@/lib/stores/quote-gamification-store";
import { cn } from "@/lib/utils";

interface QuoteSuccessEnhancedProps {
  locale: string;
  dictionary: {
    quote: {
      success: {
        title: string;
        message: string;
        cta: string;
      };
    };
  };
}

// Confetti particle component
function ConfettiParticle({ index, color }: { index: number; color: string }) {
  // Pre-defined deterministic positions for confetti
  const positions = [
    { x: 10, delay: 0.1 },
    { x: 25, delay: 0.2 },
    { x: 40, delay: 0.05 },
    { x: 55, delay: 0.15 },
    { x: 70, delay: 0.25 },
    { x: 85, delay: 0.1 },
    { x: 15, delay: 0.2 },
    { x: 30, delay: 0.05 },
    { x: 45, delay: 0.15 },
    { x: 60, delay: 0.25 },
    { x: 75, delay: 0.1 },
    { x: 90, delay: 0.2 },
    { x: 5, delay: 0.05 },
    { x: 20, delay: 0.15 },
    { x: 35, delay: 0.25 },
    { x: 50, delay: 0.1 },
    { x: 65, delay: 0.2 },
    { x: 80, delay: 0.05 },
    { x: 95, delay: 0.15 },
    { x: 12, delay: 0.25 },
  ];

  const pos = positions[index % positions.length];

  return (
    <motion.div
      className="absolute w-3 h-3 rounded-sm"
      style={{
        backgroundColor: color,
        left: `${pos.x}%`,
        top: "-20px",
      }}
      initial={{ y: 0, opacity: 1, rotate: 0 }}
      animate={{
        y: [0, 500, 600],
        opacity: [1, 1, 0],
        rotate: [0, 360, 720],
        x: [0, (index % 2 === 0 ? 1 : -1) * 50, (index % 2 === 0 ? -1 : 1) * 30],
      }}
      transition={{
        duration: 3,
        delay: pos.delay,
        ease: "easeOut",
      }}
    />
  );
}

// Confetti burst component
function ConfettiBurst() {
  const colors = [
    "#FF4600", // brand primary
    "#FF9F1C", // brand accent
    "#E35935", // brand sinopia
    "#10B981", // green
    "#3B82F6", // blue
    "#8B5CF6", // purple
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <ConfettiParticle key={i} index={i} color={colors[i % colors.length]} />
      ))}
    </div>
  );
}

// Badge component
function AchievementBadge({
  level,
  levelName,
  totalQuotes,
  locale,
}: {
  level: number;
  levelName: string;
  totalQuotes: number;
  locale: string;
}) {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
        delay: 0.5,
      }}
    >
      {/* Badge Container */}
      <div className="relative flex flex-col items-center p-6 bg-gradient-to-br from-[var(--brand-primary)]/10 to-[var(--brand-accent)]/10 rounded-2xl border border-[var(--brand-primary)]/20">
        {/* Badge Icon */}
        <motion.div
          className="relative mb-3"
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center shadow-lg">
            <Trophy className="h-8 w-8 text-white" />
          </div>

          {/* Level Number */}
          <motion.div
            className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-[var(--brand-primary)]"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="text-xs font-bold text-[var(--brand-primary)]">{level}</span>
          </motion.div>
        </motion.div>

        {/* Badge Title */}
        <motion.h4
          className="text-lg font-bold text-[var(--brand-primary)] text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {locale === "id" ? "Pro Logistics Explorer" : "Pro Logistics Explorer"}
        </motion.h4>

        {/* Level Name */}
        <motion.p
          className="text-sm text-[var(--text-muted)] text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Level {level} - {levelName}
        </motion.p>

        {/* Stars */}
        <motion.div
          className="flex gap-1 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
            >
              <Star
                className={cn(
                  "h-4 w-4",
                  i < level
                    ? "text-[var(--brand-accent)] fill-[var(--brand-accent)]"
                    : "text-[var(--border-default)]"
                )}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Quote count */}
        <motion.p
          className="text-xs text-[var(--text-muted)] mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          {totalQuotes} {locale === "id" ? "permintaan penawaran" : "quote requests"}
        </motion.p>
      </div>

      {/* Sparkle effects */}
      <motion.div
        className="absolute -top-2 -left-2"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Sparkles className="h-5 w-5 text-[var(--brand-accent)]" />
      </motion.div>
      <motion.div
        className="absolute -bottom-2 -right-2"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        <Sparkles className="h-5 w-5 text-[var(--brand-primary)]" />
      </motion.div>
    </motion.div>
  );
}

export function QuoteSuccessEnhanced({ locale, dictionary }: QuoteSuccessEnhancedProps) {
  const t = dictionary.quote.success;
  const { prefersReducedMotion } = useUIStore();
  const { confetti, badges } = useGamificationEnabled();
  const { currentLevel, levelName, totalQuotesSubmitted, incrementQuotesSubmitted } =
    useQuoteGamificationStore();

  // Use ref to track if we've already incremented (avoids setState in effect)
  const hasIncrementedRef = useRef(false);

  // Determine if confetti should show (memoized to avoid re-renders)
  const shouldShowConfetti = useMemo(() => {
    return confetti && !prefersReducedMotion;
  }, [confetti, prefersReducedMotion]);

  const [confettiVisible, setConfettiVisible] = useState(shouldShowConfetti);

  // Increment quote count on mount (only once, using ref to avoid setState)
  useEffect(() => {
    if (!hasIncrementedRef.current) {
      hasIncrementedRef.current = true;
      incrementQuotesSubmitted();
    }
  }, [incrementQuotesSubmitted]);

  // Hide confetti after animation
  useEffect(() => {
    if (confettiVisible) {
      const timer = setTimeout(() => setConfettiVisible(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [confettiVisible]);

  return (
    <div className="relative surface-card mx-auto max-w-lg p-8 overflow-hidden">
      {/* Confetti Effect */}
      <AnimatePresence>{confettiVisible && <ConfettiBurst />}</AnimatePresence>

      {/* Success Icon */}
      <motion.div
        className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15,
        }}
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? {}
              : {
                  scale: [1, 1.1, 1],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <CheckCircle className="h-10 w-10 text-green-500" />
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.h2
        className="mb-2 font-display text-2xl font-bold text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {t.title}
      </motion.h2>

      {/* Congratulations Message */}
      <motion.p
        className="mb-4 text-center text-[var(--brand-primary)] font-medium"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {locale === "id"
          ? "Selamat! Anda 80% selesai—tim kami akan menyiapkan penawaran khusus untuk Anda."
          : "Congrats! You're 80% done—our team will prepare your custom quote."}
      </motion.p>

      {/* Message */}
      <motion.p
        className="mb-6 text-[var(--text-muted)] text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {t.message}
      </motion.p>

      {/* Achievement Badge */}
      {badges && (
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <AchievementBadge
            level={currentLevel}
            levelName={levelName}
            totalQuotes={totalQuotesSubmitted}
            locale={locale}
          />
        </motion.div>
      )}

      {/* CTAs */}
      <motion.div
        className="flex flex-col gap-3 sm:flex-row sm:justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: badges ? 1.8 : 0.6 }}
      >
        <Link href={`/${locale}`} className="btn btn-primary btn-md">
          {t.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-md"
        >
          <MessageCircle className="h-4 w-4" />
          {locale === "id" ? "Chat WhatsApp" : "Chat on WhatsApp"}
        </a>
      </motion.div>

      {/* Additional Info */}
      <motion.p
        className="mt-8 text-xs text-[var(--text-muted)] text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: badges ? 2 : 0.8 }}
      >
        {locale === "id"
          ? "Tim kami biasanya merespons dalam 1-2 jam kerja."
          : "Our team typically responds within 1-2 business hours."}
      </motion.p>

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--brand-primary)]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-40 h-40 bg-[var(--brand-accent)]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
      </div>
    </div>
  );
}

export default QuoteSuccessEnhanced;
