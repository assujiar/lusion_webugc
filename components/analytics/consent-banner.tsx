"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, Shield, ChevronDown, ChevronUp, Check } from "lucide-react";
import { useConsentStore, type ConsentCategory } from "@/lib/analytics/consent-store";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface ConsentBannerProps {
  locale?: string;
}

// Translations
const translations = {
  en: {
    title: "We value your privacy",
    description:
      'We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.',
    acceptAll: "Accept All",
    rejectAll: "Reject All",
    customize: "Customize",
    savePreferences: "Save Preferences",
    categories: {
      necessary: {
        title: "Necessary",
        description: "Required for the website to function properly. Cannot be disabled.",
      },
      analytics: {
        title: "Analytics",
        description: "Help us understand how visitors interact with our website.",
      },
      marketing: {
        title: "Marketing",
        description: "Used to show relevant advertisements and measure their effectiveness.",
      },
      preferences: {
        title: "Preferences",
        description: "Remember your settings and personalize your experience.",
      },
    },
  },
  id: {
    title: "Kami menghargai privasi Anda",
    description:
      'Kami menggunakan cookies untuk meningkatkan pengalaman browsing Anda, menyajikan konten yang dipersonalisasi, dan menganalisis trafik. Dengan mengklik "Terima Semua", Anda menyetujui penggunaan cookies kami.',
    acceptAll: "Terima Semua",
    rejectAll: "Tolak Semua",
    customize: "Sesuaikan",
    savePreferences: "Simpan Preferensi",
    categories: {
      necessary: {
        title: "Diperlukan",
        description: "Diperlukan agar website berfungsi dengan baik. Tidak dapat dinonaktifkan.",
      },
      analytics: {
        title: "Analitik",
        description: "Membantu kami memahami bagaimana pengunjung berinteraksi dengan website.",
      },
      marketing: {
        title: "Pemasaran",
        description: "Digunakan untuk menampilkan iklan yang relevan dan mengukur efektivitasnya.",
      },
      preferences: {
        title: "Preferensi",
        description: "Mengingat pengaturan Anda dan mempersonalisasi pengalaman.",
      },
    },
  },
};

// Toggle switch component
function Toggle({
  checked,
  onChange,
  disabled = false,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200",
        checked ? "bg-[var(--brand-primary)]" : "bg-slate-300 dark:bg-slate-600",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <motion.span
        layout
        className={cn(
          "inline-block h-4 w-4 rounded-full bg-white shadow-sm",
          disabled && "bg-gray-200"
        )}
        animate={{ x: checked ? 24 : 4 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

export function ConsentBanner({ locale = "en" }: ConsentBannerProps) {
  const { hasConsented, preferences, setConsent, acceptAll, rejectAll } = useConsentStore();
  const { prefersReducedMotion } = useUIStore();
  const [showDetails, setShowDetails] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [localPreferences, setLocalPreferences] = useState(preferences);

  const t = translations[locale as keyof typeof translations] || translations.en;

  // Prevent hydration mismatch
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
      setLocalPreferences(preferences);
    });
    return () => cancelAnimationFrame(frame);
  }, [preferences]);

  // Prevent body scroll when banner is shown
  useEffect(() => {
    if (mounted && !hasConsented) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mounted, hasConsented]);

  // Don't show if already consented or not mounted
  if (!mounted || hasConsented) {
    return null;
  }

  const handleCategoryChange = (category: ConsentCategory, value: boolean) => {
    if (category === "necessary") return; // Cannot disable necessary
    setLocalPreferences((prev) => ({ ...prev, [category]: value }));
  };

  const handleSavePreferences = () => {
    setConsent(localPreferences);
  };

  const categories: ConsentCategory[] = ["necessary", "analytics", "marketing", "preferences"];

  return (
    <AnimatePresence>
      {/* Backdrop blur overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-md z-[99]"
      />
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 100 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 max-h-[85vh] overflow-y-auto"
      >
        <div className="mx-auto max-w-4xl">
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]" />

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <motion.div
                  className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center"
                  animate={prefersReducedMotion ? {} : { rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Cookie className="h-6 w-6 text-[var(--brand-primary)]" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-1">
                    {t.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{t.description}</p>
                </div>
              </div>

              {/* Expandable details */}
              <AnimatePresence>
                {showDetails && (
                  <motion.div
                    initial={prefersReducedMotion ? {} : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4 space-y-3">
                      {categories.map((category) => {
                        const categoryT = t.categories[category];
                        const isNecessary = category === "necessary";
                        const isChecked = isNecessary ? true : localPreferences[category];

                        return (
                          <div
                            key={category}
                            className="flex items-center justify-between gap-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-800"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center">
                                {isNecessary ? (
                                  <Shield className="h-4 w-4 text-[var(--brand-primary)]" />
                                ) : (
                                  <Check
                                    className={cn(
                                      "h-4 w-4 transition-colors",
                                      isChecked
                                        ? "text-[var(--brand-primary)]"
                                        : "text-[var(--text-muted)]"
                                    )}
                                  />
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-slate-900 dark:text-white">
                                  {categoryT.title}
                                  {isNecessary && (
                                    <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                                      Required
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  {categoryT.description}
                                </p>
                              </div>
                            </div>
                            <Toggle
                              checked={isChecked}
                              onChange={(value) => handleCategoryChange(category, value)}
                              disabled={isNecessary}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-6">
                {/* Customize toggle */}
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {showDetails ? (
                    <>
                      <ChevronUp className="h-4 w-4" />
                      <span>Hide details</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      <span>{t.customize}</span>
                    </>
                  )}
                </button>

                <div className="flex-1" />

                {/* Action buttons */}
                <div className="flex gap-3">
                  {showDetails ? (
                    <>
                      <button
                        onClick={rejectAll}
                        className="px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-600 rounded-lg transition-colors"
                      >
                        {t.rejectAll}
                      </button>
                      <motion.button
                        onClick={handleSavePreferences}
                        whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                        whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                        className="px-6 py-2.5 text-sm font-bold text-white bg-[var(--brand-primary)] rounded-lg hover:bg-[var(--brand-primary-hover)] transition-colors"
                      >
                        {t.savePreferences}
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={rejectAll}
                        className="px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-600 rounded-lg transition-colors"
                      >
                        {t.rejectAll}
                      </button>
                      <motion.button
                        onClick={acceptAll}
                        whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                        whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                        className="px-6 py-2.5 text-sm font-bold text-white bg-[var(--brand-primary)] rounded-lg hover:bg-[var(--brand-primary-hover)] transition-colors"
                      >
                        {t.acceptAll}
                      </motion.button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// Minimal floating cookie button for re-opening consent settings
export function ConsentSettingsButton({ locale = "en" }: { locale?: string }) {
  const { hasConsented, resetConsent } = useConsentStore();
  const { prefersReducedMotion } = useUIStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Only show after user has consented
  if (!mounted || !hasConsented) {
    return null;
  }

  return (
    <motion.button
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      onClick={resetConsent}
      className="fixed bottom-4 left-4 z-50 w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--border-default)] shadow-lg flex items-center justify-center hover:bg-[var(--surface-muted)] transition-colors group"
      title={locale === "id" ? "Pengaturan Cookie" : "Cookie Settings"}
    >
      <Cookie className="h-5 w-5 text-[var(--text-muted)] group-hover:text-[var(--brand-primary)] transition-colors" />
    </motion.button>
  );
}

export default ConsentBanner;
