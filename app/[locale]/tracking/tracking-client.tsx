"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Package, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import { TrackingSearch, TrackingTimeline, type TrackingData } from "@/components/tracking";
import { useUIStore } from "@/lib/stores/ui-store";

interface TrackingPageClientProps {
  locale: string;
  translations: {
    hero: {
      title: string;
      subtitle: string;
    };
    search: {
      placeholder: string;
      buttonText: string;
      recentSearches: string;
      notFound: string;
    };
    timeline: {
      trackingNumber: string;
      estimatedDelivery: string;
      origin: string;
      destination: string;
      carrier: string;
      progress: string;
    };
    statuses: {
      orderReceived: string;
      orderReceivedDesc: string;
      pickedUp: string;
      pickedUpDesc: string;
      inTransit: string;
      inTransitDesc: string;
      atHub: string;
      atHubDesc: string;
      outForDelivery: string;
      outForDeliveryDesc: string;
      delivered: string;
      deliveredDesc: string;
    };
    cta: {
      requestQuote: string;
      contactUs: string;
    };
  };
}

// Sample tracking data generator
function generateSampleTrackingData(
  trackingNumber: string,
  translations: TrackingPageClientProps["translations"]["statuses"]
): TrackingData {
  // Simulate different stages based on tracking number
  const lastDigit = parseInt(trackingNumber.slice(-1)) || 0;
  const stage = lastDigit % 6;

  const allCheckpoints = [
    {
      id: "1",
      title: translations.orderReceived,
      description: translations.orderReceivedDesc,
      icon: "package" as const,
      timestamp: "Feb 1, 2026 - 09:30",
      location: "Jakarta, Indonesia",
      weather: "sunny" as const,
    },
    {
      id: "2",
      title: translations.pickedUp,
      description: translations.pickedUpDesc,
      icon: "truck" as const,
      timestamp: "Feb 1, 2026 - 14:45",
      location: "Tanjung Priok, Jakarta",
      weather: "cloudy" as const,
    },
    {
      id: "3",
      title: translations.inTransit,
      description: translations.inTransitDesc,
      icon: "ship" as const,
      timestamp: "Feb 2, 2026 - 06:00",
      location: "Java Sea",
      weather: "cloudy" as const,
    },
    {
      id: "4",
      title: translations.atHub,
      description: translations.atHubDesc,
      icon: "warehouse" as const,
      timestamp: "Feb 3, 2026 - 10:15",
      location: "Surabaya Hub, Indonesia",
      weather: "rainy" as const,
    },
    {
      id: "5",
      title: translations.outForDelivery,
      description: translations.outForDeliveryDesc,
      icon: "truck" as const,
      timestamp: "Feb 3, 2026 - 13:00",
      location: "Surabaya, Indonesia",
      weather: "sunny" as const,
    },
    {
      id: "6",
      title: translations.delivered,
      description: translations.deliveredDesc,
      icon: "delivered" as const,
      timestamp: "Feb 3, 2026 - 16:30",
      location: "Destination Address",
      weather: "sunny" as const,
    },
  ];

  // Set statuses based on current stage
  const checkpoints = allCheckpoints.map((checkpoint, index) => ({
    ...checkpoint,
    status:
      index < stage
        ? ("completed" as const)
        : index === stage
          ? ("current" as const)
          : ("upcoming" as const),
    // Remove timestamp for upcoming checkpoints
    timestamp: index <= stage ? checkpoint.timestamp : undefined,
  }));

  return {
    trackingNumber,
    estimatedDelivery: "Feb 3, 2026",
    origin: "Jakarta, Indonesia",
    destination: "Surabaya, Indonesia",
    carrier: "UG Cargo Express",
    checkpoints,
  };
}

export function TrackingPageClient({ locale, translations }: TrackingPageClientProps) {
  const [trackingNumber, setTrackingNumber] = useState<string | null>(null);
  const [trackingData, setTrackingData] = useState<TrackingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const { prefersReducedMotion } = useUIStore();

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("ugc-tracking-recent");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const frame = requestAnimationFrame(() => setRecentSearches(parsed));
        return () => cancelAnimationFrame(frame);
      } catch {
        // Ignore parse errors
      }
    }
  }, []);

  // Save to recent searches
  const saveToRecent = (number: string) => {
    const updated = [number, ...recentSearches.filter((n) => n !== number)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("ugc-tracking-recent", JSON.stringify(updated));
  };

  const handleSearch = async (number: string) => {
    setIsLoading(true);
    setError(null);
    setTrackingNumber(number);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate error for invalid tracking numbers
    if (!number.startsWith("UGC") && !number.match(/^\d{10,}$/)) {
      setError(translations.search.notFound);
      setTrackingData(null);
      setIsLoading(false);
      return;
    }

    // Generate sample data
    const data = generateSampleTrackingData(number, translations.statuses);
    setTrackingData(data);
    saveToRecent(number);
    setIsLoading(false);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/5 via-[var(--bg)] to-[var(--brand-accent)]/5" />

        {/* Animated background elements */}
        {!prefersReducedMotion && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Floating package icons */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-[var(--brand-primary)]/10"
                style={{
                  left: `${10 + i * 20}%`,
                  top: `${20 + (i % 3) * 30}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 10, 0],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              >
                <Package className="w-12 h-12 lg:w-16 lg:h-16" />
              </motion.div>
            ))}
          </div>
        )}

        <div className="container-custom relative z-10">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-12"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Icon */}
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] mb-6"
              initial={prefersReducedMotion ? {} : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <MapPin className="w-8 h-8" />
            </motion.div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text)] mb-4">
              {translations.hero.title}
            </h1>
            <p className="text-lg text-[var(--text-secondary)]">{translations.hero.subtitle}</p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <TrackingSearch
              onSearch={handleSearch}
              placeholder={translations.search.placeholder}
              buttonText={translations.search.buttonText}
              recentSearches={recentSearches}
              recentSearchesLabel={translations.search.recentSearches}
              isLoading={isLoading}
              error={error}
            />
          </motion.div>
        </div>
      </section>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {trackingData && !isLoading && (
          <motion.section
            key={trackingNumber}
            className="py-16 lg:py-24"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? {} : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container-custom">
              <TrackingTimeline data={trackingData} translations={translations.timeline} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-[var(--surface-muted)]">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-[var(--text)] mb-4">
              {locale === "id" ? "Butuh Bantuan?" : "Need Help?"}
            </h2>
            <p className="text-[var(--text-muted)] mb-8">
              {locale === "id"
                ? "Hubungi tim customer service kami jika Anda memiliki pertanyaan tentang pengiriman Anda"
                : "Contact our customer service team if you have any questions about your shipment"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/quote`}
                className="btn btn-primary btn-lg inline-flex items-center gap-2"
              >
                {translations.cta.requestQuote}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg inline-flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                {translations.cta.contactUs}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default TrackingPageClient;
