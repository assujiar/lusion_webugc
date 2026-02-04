"use client";

import { useRef, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { ZoomIn, ZoomOut, Move, X, Info } from "lucide-react";
import { useUIStore, useShouldEnhance } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface HotspotData {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  title: string;
  description: string;
  iconName?: string;
}

interface ExplorableDiagramProps {
  imageSrc: string;
  imageAlt: string;
  hotspots: HotspotData[];
  title?: string;
  fallbackImage?: string;
  className?: string;
}

// Hotspot marker component
function Hotspot({
  hotspot,
  isActive,
  onClick,
  onHover,
  prefersReducedMotion,
}: {
  hotspot: HotspotData;
  isActive: boolean;
  onClick: () => void;
  onHover: (active: boolean) => void;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.button
      className="absolute z-10 group"
      style={{
        left: `${hotspot.x}%`,
        top: `${hotspot.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      whileHover={!prefersReducedMotion ? { scale: 1.2 } : undefined}
      whileTap={!prefersReducedMotion ? { scale: 0.9 } : undefined}
    >
      {/* Pulse ring - only when not active */}
      {!isActive && !prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-full bg-[var(--brand-primary)]/30"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ width: 32, height: 32, transform: "translate(-50%, -50%)" }}
        />
      )}

      {/* Main marker */}
      <motion.div
        className={cn(
          "relative w-8 h-8 rounded-full flex items-center justify-center",
          "transition-all duration-200",
          isActive
            ? "bg-[var(--brand-primary)] text-white shadow-lg"
            : "bg-[var(--surface-card)] text-[var(--brand-primary)] border-2 border-[var(--brand-primary)]",
          "hover:bg-[var(--brand-primary)] hover:text-white"
        )}
        animate={
          isActive && !prefersReducedMotion ? { boxShadow: "0 0 20px rgba(255, 70, 0, 0.5)" } : {}
        }
      >
        <Info className="w-4 h-4" />
      </motion.div>

      {/* Label on hover */}
      <motion.span
        className="absolute left-full ml-2 whitespace-nowrap text-sm font-medium bg-[var(--surface-card)] px-2 py-1 rounded shadow-md"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        style={{ display: isActive ? "block" : "none" }}
      >
        {hotspot.title}
      </motion.span>
    </motion.button>
  );
}

// Detail panel component
function DetailPanel({
  hotspot,
  onClose,
  prefersReducedMotion,
}: {
  hotspot: HotspotData | null;
  onClose: () => void;
  prefersReducedMotion: boolean;
}) {
  if (!hotspot) return null;

  return (
    <motion.div
      className="absolute bottom-4 left-4 right-4 z-20 surface-card p-4 rounded-xl shadow-xl"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-display font-bold text-lg text-[var(--text)] mb-1">
            {hotspot.title}
          </h4>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">{hotspot.description}</p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--surface-muted)] flex items-center justify-center hover:bg-[var(--border-default)] transition-colors"
        >
          <X className="w-4 h-4 text-[var(--text-muted)]" />
        </button>
      </div>
    </motion.div>
  );
}

// Zoom controls
function ZoomControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onReset,
}: {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}) {
  return (
    <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
      <button
        onClick={onZoomIn}
        disabled={zoom >= 3}
        className="w-10 h-10 rounded-lg bg-[var(--surface-card)] border border-[var(--border-default)] flex items-center justify-center hover:bg-[var(--surface-muted)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Zoom in"
      >
        <ZoomIn className="w-5 h-5 text-[var(--text)]" />
      </button>
      <button
        onClick={onZoomOut}
        disabled={zoom <= 1}
        className="w-10 h-10 rounded-lg bg-[var(--surface-card)] border border-[var(--border-default)] flex items-center justify-center hover:bg-[var(--surface-muted)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Zoom out"
      >
        <ZoomOut className="w-5 h-5 text-[var(--text)]" />
      </button>
      {zoom !== 1 && (
        <button
          onClick={onReset}
          className="w-10 h-10 rounded-lg bg-[var(--surface-card)] border border-[var(--border-default)] flex items-center justify-center hover:bg-[var(--surface-muted)] transition-colors"
          aria-label="Reset view"
        >
          <Move className="w-5 h-5 text-[var(--text)]" />
        </button>
      )}
    </div>
  );
}

export function ExplorableDiagram({
  imageSrc,
  imageAlt,
  hotspots,
  title,
  fallbackImage,
  className,
}: ExplorableDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isMobile } = useUIStore();
  const shouldEnhance = useShouldEnhance();

  // State
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  // Pan position for drag
  const panX = useMotionValue(0);
  const panY = useMotionValue(0);

  // Transform for zoom
  const scale = useTransform(() => zoom);

  // Handlers
  const handleHotspotClick = useCallback((hotspot: HotspotData) => {
    setActiveHotspot((prev) => (prev?.id === hotspot.id ? null : hotspot));
  }, []);

  const handleHotspotHover = useCallback(
    (_hotspot: HotspotData, _active: boolean) => {
      if (!isMobile && !isDragging && !activeHotspot) {
        // Only show on hover for desktop, don't interfere with clicks
        // Future: Could show preview tooltip on hover
      }
    },
    [isMobile, isDragging, activeHotspot]
  );

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 0.5, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 0.5, 1));
  }, []);

  const handleReset = useCallback(() => {
    setZoom(1);
    panX.set(0);
    panY.set(0);
  }, [panX, panY]);

  // Drag constraints
  const constraints = useMemo(() => {
    if (zoom === 1) return { top: 0, bottom: 0, left: 0, right: 0 };
    const padding = 100 * (zoom - 1);
    return {
      top: -padding,
      bottom: padding,
      left: -padding,
      right: padding,
    };
  }, [zoom]);

  // Mobile fallback - show static image with overlay info
  if (isMobile || !shouldEnhance) {
    return (
      <div className={cn("relative rounded-xl overflow-hidden", className)}>
        {title && (
          <h3 className="font-display font-bold text-xl text-[var(--text)] mb-4">{title}</h3>
        )}
        <div className="relative aspect-video">
          <Image src={fallbackImage || imageSrc} alt={imageAlt} fill className="object-cover" />
          {/* Mobile info overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/90 to-transparent flex items-end p-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[var(--text)]">
                {hotspots.length} interactive points
              </p>
              <p className="text-xs text-[var(--text-muted)]">View on desktop to explore</p>
            </div>
          </div>
        </div>
        {/* List hotspots below for mobile */}
        <div className="mt-4 space-y-3">
          {hotspots.map((hotspot) => (
            <div key={hotspot.id} className="surface-card p-3 rounded-lg">
              <h4 className="font-semibold text-sm text-[var(--text)]">{hotspot.title}</h4>
              <p className="text-xs text-[var(--text-muted)] mt-1">{hotspot.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {title && <h3 className="font-display font-bold text-xl text-[var(--text)] mb-4">{title}</h3>}

      {/* Main diagram container */}
      <div
        ref={containerRef}
        className="relative rounded-xl overflow-hidden border border-[var(--border-default)] bg-[var(--surface-muted)]"
        style={{ aspectRatio: "16 / 9" }}
      >
        {/* Zoom controls */}
        <ZoomControls
          zoom={zoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onReset={handleReset}
        />

        {/* Zoomable & draggable image */}
        <motion.div
          ref={imageRef}
          className="relative w-full h-full cursor-grab active:cursor-grabbing"
          style={{
            scale,
            x: panX,
            y: panY,
          }}
          drag={zoom > 1}
          dragConstraints={constraints}
          dragElastic={0.1}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
        >
          {/* Image */}
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain pointer-events-none select-none"
            priority
          />

          {/* Hotspots */}
          {hotspots.map((hotspot) => (
            <Hotspot
              key={hotspot.id}
              hotspot={hotspot}
              isActive={activeHotspot?.id === hotspot.id}
              onClick={() => handleHotspotClick(hotspot)}
              onHover={(active) => handleHotspotHover(hotspot, active)}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>

        {/* Detail panel */}
        <AnimatePresence>
          {activeHotspot && (
            <DetailPanel
              hotspot={activeHotspot}
              onClose={() => setActiveHotspot(null)}
              prefersReducedMotion={prefersReducedMotion}
            />
          )}
        </AnimatePresence>

        {/* Instructions overlay (shows briefly) */}
        <motion.div
          className="absolute top-4 left-4 text-xs text-[var(--text-muted)] bg-[var(--surface-card)]/80 backdrop-blur-sm px-3 py-2 rounded-lg"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 3, duration: 1 }}
        >
          Click hotspots to explore • Scroll to zoom • Drag to pan
        </motion.div>
      </div>
    </div>
  );
}

export default ExplorableDiagram;
