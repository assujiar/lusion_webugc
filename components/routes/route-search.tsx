"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, MapPin, ArrowRight, Plane, Ship, Truck } from "lucide-react";
import type { Route, TransportMode } from "@/lib/data/routes";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface RouteWithTranslation extends Route {
  title: string;
  description: string;
}

interface RouteSearchProps {
  routes: RouteWithTranslation[];
  locale: string;
  placeholder: string;
  noResultsText: string;
  recentSearchesText?: string;
  popularRoutesText?: string;
}

// Transport mode icons
const modeIcons: Record<TransportMode, React.ComponentType<{ className?: string }>> = {
  air: Plane,
  sea: Ship,
  land: Truck,
  multimodal: Truck,
};

export function RouteSearch({
  routes,
  locale,
  placeholder,
  noResultsText,
  recentSearchesText: _recentSearchesText = "Recent Searches",
  popularRoutesText = "Popular Routes",
}: RouteSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useUIStore();

  // Filter routes based on query
  const filteredRoutes = useMemo(() => {
    if (!query.trim()) return [];
    const lowercaseQuery = query.toLowerCase();
    return routes
      .filter(
        (route) =>
          route.origin.city.toLowerCase().includes(lowercaseQuery) ||
          route.destination.city.toLowerCase().includes(lowercaseQuery) ||
          route.origin.country.toLowerCase().includes(lowercaseQuery) ||
          route.destination.country.toLowerCase().includes(lowercaseQuery)
      )
      .slice(0, 6);
  }, [routes, query]);

  // Popular routes (featured ones)
  const popularRoutes = useMemo(() => {
    return routes.filter((r) => r.featured || r.popular).slice(0, 4);
  }, [routes]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredRoutes.length - 1 ? prev + 1 : prev));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
      } else if (e.key === "Enter" && selectedIndex >= 0) {
        e.preventDefault();
        const selectedRoute = filteredRoutes[selectedIndex];
        if (selectedRoute) {
          window.location.href = `/${locale}/routes/${selectedRoute.slug}`;
        }
      } else if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    },
    [filteredRoutes, selectedIndex, locale]
  );

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset selected index when results change
  useEffect(() => {
    const frame = requestAnimationFrame(() => setSelectedIndex(-1));
    return () => cancelAnimationFrame(frame);
  }, [filteredRoutes]);

  const showDropdown = isOpen && (query.length > 0 || popularRoutes.length > 0);

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-muted)]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={cn(
            "w-full pl-12 pr-12 py-4 rounded-2xl",
            "bg-[var(--surface)] border-2 border-[var(--border-default)]",
            "text-[var(--text)] placeholder:text-[var(--text-muted)]",
            "focus:outline-none focus:border-[var(--brand-primary)]",
            "transition-all duration-200"
          )}
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[var(--surface-muted)] transition-colors"
          >
            <X className="h-4 w-4 text-[var(--text-muted)]" />
          </button>
        )}
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-[var(--surface)] border border-[var(--border-default)] rounded-2xl shadow-xl overflow-hidden z-50"
          >
            {/* Search Results */}
            {query.length > 0 && (
              <div className="p-2">
                {filteredRoutes.length > 0 ? (
                  <ul className="space-y-1">
                    {filteredRoutes.map((route, index) => (
                      <motion.li
                        key={route.id}
                        initial={prefersReducedMotion ? {} : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.15, delay: index * 0.03 }}
                      >
                        <Link
                          href={`/${locale}/routes/${route.slug}`}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-xl transition-colors",
                            selectedIndex === index
                              ? "bg-[var(--brand-primary)]/10"
                              : "hover:bg-[var(--surface-muted)]"
                          )}
                          onMouseEnter={() => setSelectedIndex(index)}
                        >
                          {/* Route visualization */}
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4 text-[var(--brand-primary)] flex-shrink-0" />
                              <span className="font-medium text-[var(--text)] truncate">
                                {route.origin.city}
                              </span>
                            </div>
                            <ArrowRight className="h-4 w-4 text-[var(--text-muted)] flex-shrink-0" />
                            <div className="flex items-center gap-1">
                              <span className="font-medium text-[var(--text)] truncate">
                                {route.destination.city}
                              </span>
                            </div>
                          </div>

                          {/* Transport modes */}
                          <div className="flex gap-1 flex-shrink-0">
                            {route.transportModes.slice(0, 2).map((mode) => {
                              const Icon = modeIcons[mode];
                              return (
                                <div
                                  key={mode}
                                  className="w-6 h-6 rounded-full bg-[var(--surface-muted)] flex items-center justify-center"
                                >
                                  <Icon className="h-3 w-3 text-[var(--text-muted)]" />
                                </div>
                              );
                            })}
                          </div>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center text-[var(--text-muted)]">
                    <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>{noResultsText}</p>
                  </div>
                )}
              </div>
            )}

            {/* Popular Routes (when no query) */}
            {!query && popularRoutes.length > 0 && (
              <div className="p-4">
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                  {popularRoutesText}
                </p>
                <ul className="space-y-1">
                  {popularRoutes.map((route, index) => (
                    <motion.li
                      key={route.id}
                      initial={prefersReducedMotion ? {} : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15, delay: index * 0.05 }}
                    >
                      <Link
                        href={`/${locale}/routes/${route.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--surface-muted)] transition-colors"
                      >
                        <div className="flex items-center gap-2 flex-1">
                          <span className="font-medium text-[var(--text)]">
                            {route.origin.city}
                          </span>
                          <ArrowRight className="h-3 w-3 text-[var(--text-muted)]" />
                          <span className="font-medium text-[var(--text)]">
                            {route.destination.city}
                          </span>
                        </div>
                        {route.featured && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-medium">
                            Featured
                          </span>
                        )}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default RouteSearch;
