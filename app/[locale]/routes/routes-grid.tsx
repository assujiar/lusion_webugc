"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Plane,
  Ship,
  Truck,
  ArrowRight,
  Clock,
  Calendar,
  Star,
  Filter,
  X,
  Map,
} from "lucide-react";
import type { Route, TransportMode } from "@/lib/data/routes";
import { routeRegions } from "@/lib/data/routes";
import { useUIStore } from "@/lib/stores/ui-store";
import { RouteMiniMap, RouteSkeleton, FilterSkeleton } from "@/components/routes";
import { cn } from "@/lib/utils";

interface RouteWithTranslation extends Route {
  title: string;
  description: string;
}

interface RoutesGridProps {
  locale: string;
  routes: RouteWithTranslation[];
  regionFilters: { id: string; label: string }[];
  modeFilters: { id: string; label: string }[];
  labels: {
    transitTime: string;
    frequency: string;
    express: string;
    standard: string;
    economy: string;
    featured: string;
    popular: string;
    viewDetails: string;
    from: string;
    to: string;
    transportMode: string;
    air: string;
    sea: string;
    land: string;
  };
}

const ITEMS_PER_PAGE = 9;

// Transport mode icons
const modeIcons: Record<TransportMode, React.ComponentType<{ className?: string }>> = {
  air: Plane,
  sea: Ship,
  land: Truck,
  multimodal: Truck,
};

// Route card component
function RouteCard({
  route,
  locale,
  labels,
  index,
}: {
  route: RouteWithTranslation;
  locale: string;
  labels: RoutesGridProps["labels"];
  index: number;
}) {
  const { prefersReducedMotion } = useUIStore();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        href={`/${locale}/routes/${route.slug}`}
        className="group block h-full bg-[var(--surface)] rounded-2xl border border-[var(--border-default)] hover:border-[var(--brand-primary)]/30 overflow-hidden transition-all duration-300 hover:shadow-lg"
      >
        {/* Header with origin-destination */}
        <div className="relative p-6 bg-gradient-to-br from-[var(--brand-primary)]/5 to-transparent">
          {/* Badges */}
          <div className="absolute top-4 right-4 flex gap-2">
            {route.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-bold rounded-full bg-[var(--brand-accent)] text-white">
                <Star className="h-3 w-3" />
                {labels.featured}
              </span>
            )}
            {route.popular && !route.featured && (
              <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                {labels.popular}
              </span>
            )}
          </div>

          {/* Route visualization */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-xs text-[var(--text-muted)] mb-1">{labels.from}</p>
              <p className="font-display font-bold text-[var(--text)]">{route.origin.city}</p>
              <p className="text-sm text-[var(--text-muted)]">{route.origin.country}</p>
            </div>

            {/* Arrow with transport modes */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex gap-1">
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
              <div className="w-16 h-px bg-[var(--border-default)] relative">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-[var(--brand-primary)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </div>
            </div>

            <div className="flex-1 text-right">
              <p className="text-xs text-[var(--text-muted)] mb-1">{labels.to}</p>
              <p className="font-display font-bold text-[var(--text)]">{route.destination.city}</p>
              <p className="text-sm text-[var(--text-muted)]">{route.destination.country}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pt-4">
          <p className="text-sm text-[var(--text-muted)] mb-4 line-clamp-2">{route.description}</p>

          {/* Transit times */}
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-[var(--surface-muted)]">
              <Clock className="h-3 w-3 text-[var(--brand-primary)]" />
              <span className="font-medium">{labels.express}:</span>
              <span className="text-[var(--text-muted)]">{route.transitTime.express}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full bg-[var(--surface-muted)]">
              <Calendar className="h-3 w-3 text-[var(--text-muted)]" />
              <span className="text-[var(--text-muted)]">{route.frequency}</span>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {route.transportModes.map((mode) => {
                const Icon = modeIcons[mode];
                return (
                  <div
                    key={mode}
                    className="w-8 h-8 rounded-lg bg-[var(--surface-muted)] flex items-center justify-center"
                    title={labels[mode as keyof typeof labels] || mode}
                  >
                    <Icon className="h-4 w-4 text-[var(--text-muted)]" />
                  </div>
                );
              })}
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] group-hover:gap-2 transition-all">
              {labels.viewDetails}
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Filter button component
function FilterButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
        active
          ? "bg-[var(--brand-primary)] text-white"
          : "bg-[var(--surface-muted)] text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
      )}
    >
      {children}
    </button>
  );
}

export function RoutesGrid({
  locale,
  routes,
  regionFilters,
  modeFilters,
  labels,
}: RoutesGridProps) {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedMode, setSelectedMode] = useState("all");
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);
  const [showFilters, setShowFilters] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const isLoadMoreInView = useInView(loadMoreRef, { margin: "200px" });
  const { isDesktop } = useUIStore();

  // Simulate initial load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  // Handler to change region filter and reset pagination
  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setDisplayCount(ITEMS_PER_PAGE);
  };

  // Handler to change mode filter and reset pagination
  const handleModeChange = (mode: string) => {
    setSelectedMode(mode);
    setDisplayCount(ITEMS_PER_PAGE);
  };

  // Filter routes
  const filteredRoutes = routes.filter((route) => {
    // Region filter
    if (selectedRegion !== "all") {
      const region = routeRegions.find((r) => r.id === selectedRegion);
      if (region) {
        if (selectedRegion === "domestic") {
          if (route.origin.countryCode !== "ID" || route.destination.countryCode !== "ID") {
            return false;
          }
        } else {
          if (!region.countries.includes(route.destination.countryCode)) {
            return false;
          }
        }
      }
    }

    // Transport mode filter
    if (selectedMode !== "all") {
      if (!route.transportModes.includes(selectedMode as TransportMode)) {
        return false;
      }
    }

    return true;
  });

  // Displayed routes (for infinite scroll)
  const displayedRoutes = filteredRoutes.slice(0, displayCount);
  const hasMore = displayCount < filteredRoutes.length;

  // Load more when scrolling to bottom
  useEffect(() => {
    if (isLoadMoreInView && hasMore) {
      const timer = setTimeout(() => {
        setDisplayCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredRoutes.length));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isLoadMoreInView, hasMore, filteredRoutes.length]);

  const activeFiltersCount = (selectedRegion !== "all" ? 1 : 0) + (selectedMode !== "all" ? 1 : 0);

  // Loading skeleton
  if (isLoading) {
    return (
      <div>
        <FilterSkeleton />
        <div className="my-6">
          <div className="h-4 w-32 bg-[var(--surface-muted)] rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <RouteSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Filter Section */}
      <div className="mb-8">
        {/* Mobile filter toggle */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border-default)]"
          >
            <Filter className="h-4 w-4" />
            <span className="font-medium">{labels.transportMode}</span>
            {activeFiltersCount > 0 && (
              <span className="ml-auto px-2 py-0.5 text-xs font-bold rounded-full bg-[var(--brand-primary)] text-white">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Map toggle (desktop only) */}
          {isDesktop && (
            <button
              onClick={() => setShowMap(!showMap)}
              className={cn(
                "ml-auto flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors",
                showMap
                  ? "bg-[var(--brand-primary)]/10 border-[var(--brand-primary)]/30 text-[var(--brand-primary)]"
                  : "bg-[var(--surface)] border-[var(--border-default)] text-[var(--text-muted)]"
              )}
            >
              <Map className="h-4 w-4" />
              <span className="text-sm font-medium">Map View</span>
            </button>
          )}
        </div>

        {/* Filter panels */}
        <div className={cn("space-y-4", !showFilters && "hidden lg:block")}>
          {/* Region filters */}
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)] mb-3">Region</p>
            <div className="flex flex-wrap gap-2">
              {regionFilters.map((filter) => (
                <FilterButton
                  key={filter.id}
                  active={selectedRegion === filter.id}
                  onClick={() => handleRegionChange(filter.id)}
                >
                  {filter.label}
                </FilterButton>
              ))}
            </div>
          </div>

          {/* Transport mode filters */}
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)] mb-3">
              {labels.transportMode}
            </p>
            <div className="flex flex-wrap gap-2">
              {modeFilters.map((filter) => (
                <FilterButton
                  key={filter.id}
                  active={selectedMode === filter.id}
                  onClick={() => handleModeChange(filter.id)}
                >
                  {filter.id !== "all" && (
                    <>
                      {filter.id === "air" && <Plane className="h-4 w-4 mr-1.5 inline-block" />}
                      {filter.id === "sea" && <Ship className="h-4 w-4 mr-1.5 inline-block" />}
                      {filter.id === "land" && <Truck className="h-4 w-4 mr-1.5 inline-block" />}
                    </>
                  )}
                  {filter.label}
                </FilterButton>
              ))}
            </div>
          </div>

          {/* Active filters reset */}
          {activeFiltersCount > 0 && (
            <button
              onClick={() => {
                handleRegionChange("all");
                handleModeChange("all");
              }}
              className="inline-flex items-center gap-1.5 text-sm text-[var(--brand-primary)] hover:underline"
            >
              <X className="h-4 w-4" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Interactive Mini Map */}
      {showMap && isDesktop && (
        <RouteMiniMap
          routes={routes}
          locale={locale}
          selectedRegion={selectedRegion}
          selectedMode={selectedMode}
          viewDetailsLabel={labels.viewDetails}
        />
      )}

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-[var(--text-muted)]">
          Showing {displayedRoutes.length} of {filteredRoutes.length} routes
        </p>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {displayedRoutes.map((route, index) => (
            <RouteCard
              key={route.id}
              route={route}
              locale={locale}
              labels={labels}
              index={index % ITEMS_PER_PAGE}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Load more trigger / spinner */}
      {hasMore && (
        <div ref={loadMoreRef} className="flex justify-center py-12">
          <motion.div
            className="flex items-center gap-3 text-[var(--text-muted)]"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-5 h-5 border-2 border-[var(--brand-primary)] border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Loading more routes...</span>
          </motion.div>
        </div>
      )}

      {/* No results */}
      {filteredRoutes.length === 0 && (
        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-lg text-[var(--text-muted)]">No routes found matching your filters.</p>
          <button
            onClick={() => {
              handleRegionChange("all");
              handleModeChange("all");
            }}
            className="mt-4 text-[var(--brand-primary)] hover:underline"
          >
            Clear filters
          </button>
        </motion.div>
      )}
    </div>
  );
}

export default RoutesGrid;
