"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, ArrowRight, History, X } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface TrackingSearchProps {
  onSearch: (trackingNumber: string) => void;
  placeholder: string;
  buttonText: string;
  recentSearches?: string[];
  recentSearchesLabel?: string;
  isLoading?: boolean;
  error?: string | null;
}

export function TrackingSearch({
  onSearch,
  placeholder,
  buttonText,
  recentSearches = [],
  recentSearchesLabel = "Recent Searches",
  isLoading = false,
  error = null,
}: TrackingSearchProps) {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { prefersReducedMotion } = useUIStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      onSearch(trackingNumber.trim().toUpperCase());
    }
  };

  const handleRecentClick = (number: string) => {
    setTrackingNumber(number);
    onSearch(number);
    setIsFocused(false);
  };

  const showDropdown = isFocused && recentSearches.length > 0 && !trackingNumber;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        {/* Search input container */}
        <motion.div
          className={cn(
            "relative flex items-center gap-2 p-2 rounded-2xl",
            "bg-[var(--surface)] border-2 transition-colors duration-200",
            isFocused
              ? "border-[var(--brand-primary)] shadow-lg shadow-[var(--brand-primary)]/10"
              : "border-[var(--border-default)]",
            error && "border-red-500"
          )}
          animate={error && !prefersReducedMotion ? { x: [0, -10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          {/* Package icon */}
          <div className="pl-3">
            <Package className="h-5 w-5 text-[var(--text-muted)]" />
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder={placeholder}
            className={cn(
              "flex-1 py-3 px-2 bg-transparent",
              "text-[var(--text)] placeholder:text-[var(--text-muted)]",
              "font-mono text-lg tracking-wider",
              "focus:outline-none"
            )}
            disabled={isLoading}
          />

          {/* Clear button */}
          {trackingNumber && (
            <button
              type="button"
              onClick={() => {
                setTrackingNumber("");
                inputRef.current?.focus();
              }}
              className="p-2 rounded-full hover:bg-[var(--surface-muted)] transition-colors"
            >
              <X className="h-4 w-4 text-[var(--text-muted)]" />
            </button>
          )}

          {/* Submit button */}
          <motion.button
            type="submit"
            disabled={!trackingNumber.trim() || isLoading}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl",
              "bg-[var(--brand-primary)] text-white font-semibold",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "transition-all duration-200"
            )}
            whileHover={!prefersReducedMotion && !isLoading ? { scale: 1.02 } : undefined}
            whileTap={!prefersReducedMotion && !isLoading ? { scale: 0.98 } : undefined}
          >
            {isLoading ? (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <span className="hidden sm:inline">Searching...</span>
              </>
            ) : (
              <>
                <Search className="h-5 w-5" />
                <span className="hidden sm:inline">{buttonText}</span>
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.p
              className="mt-2 text-sm text-red-500 text-center"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -10 }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Recent searches dropdown */}
        <AnimatePresence>
          {showDropdown && (
            <motion.div
              className="absolute top-full left-0 right-0 mt-2 bg-[var(--surface)] border border-[var(--border-default)] rounded-xl shadow-xl overflow-hidden z-50"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <div className="p-3">
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2 px-2">
                  {recentSearchesLabel}
                </p>
                <ul className="space-y-1">
                  {recentSearches.map((number, index) => (
                    <motion.li
                      key={number}
                      initial={prefersReducedMotion ? {} : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15, delay: index * 0.05 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleRecentClick(number)}
                        className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-[var(--surface-muted)] transition-colors text-left"
                      >
                        <History className="h-4 w-4 text-[var(--text-muted)]" />
                        <span className="font-mono text-sm text-[var(--text)]">{number}</span>
                        <ArrowRight className="h-4 w-4 text-[var(--text-muted)] ml-auto" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {/* Helper text */}
      <p className="text-center text-sm text-[var(--text-muted)] mt-4">
        Enter your UG Cargo tracking number (e.g., UGC-2026-123456)
      </p>
    </div>
  );
}

export default TrackingSearch;
