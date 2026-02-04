"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, Ship, Truck, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Route, TransportMode } from "@/lib/data/routes";
import { useUIStore } from "@/lib/stores/ui-store";

interface RouteWithTranslation extends Route {
  title: string;
  description: string;
}

interface RouteMiniMapProps {
  routes: RouteWithTranslation[];
  locale: string;
  selectedRegion: string;
  selectedMode: string;
  viewDetailsLabel: string;
}

// Transport mode icons
const modeIcons: Record<TransportMode, React.ComponentType<{ className?: string }>> = {
  air: Plane,
  sea: Ship,
  land: Truck,
  multimodal: Truck,
};

// Convert coordinates to map position (simple mercator projection)
function coordsToPosition(lat: number, lng: number, width: number, height: number) {
  // Normalize coordinates to 0-1 range
  // Map focuses on Indonesia and surrounding regions
  const minLat = -15;
  const maxLat = 60;
  const minLng = 90;
  const maxLng = 180;

  // Adjust for world map scope
  const x = ((lng - minLng) / (maxLng - minLng)) * width;
  const y = ((maxLat - lat) / (maxLat - minLat)) * height;

  return { x, y };
}

// City marker component
function CityMarker({
  x,
  y,
  city,
  isOrigin,
  isHighlighted,
  onClick,
}: {
  x: number;
  y: number;
  city: string;
  isOrigin: boolean;
  isHighlighted: boolean;
  onClick: () => void;
}) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <motion.g
      style={{ cursor: "pointer" }}
      onClick={onClick}
      initial={prefersReducedMotion ? {} : { scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3, type: "spring" }}
    >
      {/* Pulse animation for highlighted markers */}
      {isHighlighted && !prefersReducedMotion && (
        <motion.circle
          cx={x}
          cy={y}
          r={12}
          fill={isOrigin ? "var(--brand-primary)" : "var(--brand-accent)"}
          opacity={0.3}
          animate={{ r: [12, 20, 12], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      {/* Main marker */}
      <circle
        cx={x}
        cy={y}
        r={isHighlighted ? 8 : 5}
        fill={isOrigin ? "var(--brand-primary)" : "var(--brand-accent)"}
        stroke="white"
        strokeWidth={2}
      />

      {/* City label */}
      {isHighlighted && (
        <text
          x={x}
          y={y - 14}
          textAnchor="middle"
          fill="var(--text)"
          fontSize={11}
          fontWeight={600}
          className="pointer-events-none"
        >
          {city}
        </text>
      )}
    </motion.g>
  );
}

// Route line component
function RouteLine({
  x1,
  y1,
  x2,
  y2,
  isHighlighted,
  transportMode,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isHighlighted: boolean;
  transportMode: TransportMode;
}) {
  const { prefersReducedMotion } = useUIStore();

  // Calculate control point for curved line
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.2; // Curve upward

  const pathD = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;

  return (
    <g>
      {/* Background line */}
      <path
        d={pathD}
        fill="none"
        stroke={isHighlighted ? "var(--brand-primary)" : "var(--border-default)"}
        strokeWidth={isHighlighted ? 2 : 1}
        strokeDasharray={transportMode === "sea" ? "4,4" : undefined}
        opacity={isHighlighted ? 1 : 0.3}
      />

      {/* Animated particle along path */}
      {isHighlighted && !prefersReducedMotion && (
        <motion.circle
          r={4}
          fill="var(--brand-primary)"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ offsetPath: `path('${pathD}')` }}
        />
      )}
    </g>
  );
}

export function RouteMiniMap({
  routes,
  locale,
  selectedRegion,
  selectedMode,
  viewDetailsLabel,
}: RouteMiniMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 });
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<RouteWithTranslation | null>(null);
  const { prefersReducedMotion, isDesktop } = useUIStore();

  // Update dimensions on resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: Math.min(rect.width * 0.6, 400) });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Filter routes based on current filters
  const filteredRoutes = useMemo(() => {
    return routes.filter((route) => {
      if (selectedRegion !== "all") {
        if (selectedRegion === "domestic") {
          if (route.origin.countryCode !== "ID" || route.destination.countryCode !== "ID") {
            return false;
          }
        }
        // Add other region filters as needed
      }

      if (selectedMode !== "all") {
        if (!route.transportModes.includes(selectedMode as TransportMode)) {
          return false;
        }
      }

      return true;
    });
  }, [routes, selectedRegion, selectedMode]);

  // Get unique cities with positions
  const cities = useMemo(() => {
    const cityMap = new Map<
      string,
      { lat: number; lng: number; city: string; isOrigin: boolean }
    >();

    filteredRoutes.forEach((route) => {
      const originKey = `${route.origin.city}-origin`;
      const destKey = `${route.destination.city}-dest`;

      if (!cityMap.has(originKey)) {
        cityMap.set(originKey, {
          lat: route.origin.coordinates.lat,
          lng: route.origin.coordinates.lng,
          city: route.origin.city,
          isOrigin: true,
        });
      }

      if (!cityMap.has(destKey)) {
        cityMap.set(destKey, {
          lat: route.destination.coordinates.lat,
          lng: route.destination.coordinates.lng,
          city: route.destination.city,
          isOrigin: false,
        });
      }
    });

    return Array.from(cityMap.values());
  }, [filteredRoutes]);

  // Handle route hover
  const handleRouteHover = useCallback((routeId: string | null) => {
    setHoveredRoute(routeId);
  }, []);

  // Handle route click
  const handleRouteClick = useCallback((route: RouteWithTranslation) => {
    setSelectedRoute(route);
  }, []);

  // Don't render on mobile
  if (!isDesktop) {
    return null;
  }

  return (
    <div className="mb-8">
      <div
        ref={containerRef}
        className="relative bg-[var(--surface)] rounded-2xl border border-[var(--border-default)] overflow-hidden"
      >
        {/* SVG Map */}
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
          className="w-full"
        >
          {/* Background gradient */}
          <defs>
            <linearGradient id="mapBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--surface)" />
              <stop offset="100%" stopColor="var(--surface-muted)" />
            </linearGradient>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="var(--border-default)"
                strokeWidth="0.5"
                opacity="0.3"
              />
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#mapBg)" />
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Route lines */}
          <g>
            {filteredRoutes.map((route) => {
              const origin = coordsToPosition(
                route.origin.coordinates.lat,
                route.origin.coordinates.lng,
                dimensions.width,
                dimensions.height
              );
              const dest = coordsToPosition(
                route.destination.coordinates.lat,
                route.destination.coordinates.lng,
                dimensions.width,
                dimensions.height
              );

              const isHighlighted = hoveredRoute === route.id || selectedRoute?.id === route.id;

              return (
                <g
                  key={route.id}
                  onMouseEnter={() => handleRouteHover(route.id)}
                  onMouseLeave={() => handleRouteHover(null)}
                  onClick={() => handleRouteClick(route)}
                  style={{ cursor: "pointer" }}
                >
                  <RouteLine
                    x1={origin.x}
                    y1={origin.y}
                    x2={dest.x}
                    y2={dest.y}
                    isHighlighted={isHighlighted}
                    transportMode={route.transportModes[0]}
                  />
                </g>
              );
            })}
          </g>

          {/* City markers */}
          <g>
            {cities.map((city, index) => {
              const pos = coordsToPosition(city.lat, city.lng, dimensions.width, dimensions.height);

              const isHighlighted = filteredRoutes.some(
                (r) =>
                  (r.id === hoveredRoute || r.id === selectedRoute?.id) &&
                  (r.origin.city === city.city || r.destination.city === city.city)
              );

              return (
                <CityMarker
                  key={`${city.city}-${index}`}
                  x={pos.x}
                  y={pos.y}
                  city={city.city}
                  isOrigin={city.isOrigin}
                  isHighlighted={isHighlighted}
                  onClick={() => {
                    const route = filteredRoutes.find(
                      (r) => r.origin.city === city.city || r.destination.city === city.city
                    );
                    if (route) handleRouteClick(route);
                  }}
                />
              );
            })}
          </g>
        </svg>

        {/* Route info popup */}
        <AnimatePresence>
          {selectedRoute && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-[var(--surface)] border border-[var(--border-default)] rounded-xl shadow-xl p-4"
            >
              <button
                onClick={() => setSelectedRoute(null)}
                className="absolute top-2 right-2 p-1 rounded-full hover:bg-[var(--surface-muted)] transition-colors"
              >
                <X className="h-4 w-4 text-[var(--text-muted)]" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="font-display font-bold text-[var(--text)]">
                  {selectedRoute.origin.city}
                </span>
                <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="font-display font-bold text-[var(--text)]">
                  {selectedRoute.destination.city}
                </span>
              </div>

              <p className="text-sm text-[var(--text-muted)] mb-3 line-clamp-2">
                {selectedRoute.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {selectedRoute.transportModes.map((mode) => {
                    const Icon = modeIcons[mode];
                    return (
                      <div
                        key={mode}
                        className="w-7 h-7 rounded-lg bg-[var(--surface-muted)] flex items-center justify-center"
                      >
                        <Icon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      </div>
                    );
                  })}
                </div>
                <Link
                  href={`/${locale}/routes/${selectedRoute.slug}`}
                  className="text-sm font-medium text-[var(--brand-primary)] hover:underline inline-flex items-center gap-1"
                >
                  {viewDetailsLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Legend */}
        <div className="absolute top-4 left-4 flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[var(--brand-primary)]" />
            <span className="text-[var(--text-muted)]">Origin</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[var(--text-muted)]">Destination</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RouteMiniMap;
