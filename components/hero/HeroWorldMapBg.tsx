"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";

// UGC Location: Jakarta (-6.238769, 106.845263)
// Equirectangular projection: x = (lng + 180) / 360 * 1000, y = (90 - lat) / 180 * 500
const UGC_POSITION = {
  x: ((106.845263 + 180) / 360) * 1000, // ≈ 797
  y: ((90 - -6.238769) / 180) * 500, // ≈ 267
};

// Destination cities for animated lines (viewBox coordinates)
const DESTINATIONS = [
  { name: "Los Angeles", x: 65, y: 170 }, // North America
  { name: "New York", x: 230, y: 155 }, // North America
  { name: "Sao Paulo", x: 270, y: 380 }, // South America
  { name: "Rotterdam", x: 490, y: 120 }, // Europe
  { name: "Dubai", x: 580, y: 220 }, // Middle East
  { name: "Mumbai", x: 640, y: 240 }, // Asia
  { name: "Shanghai", x: 810, y: 170 }, // Asia
  { name: "Tokyo", x: 880, y: 150 }, // Asia
  { name: "Sydney", x: 870, y: 410 }, // Australia
  { name: "Cape Town", x: 510, y: 410 }, // Africa
];

// Group destinations for staggered animation (max 2-3 lines at a time)
const ROUTE_GROUPS = [
  [0, 4], // LA, Dubai
  [2, 6], // Sao Paulo, Shanghai
  [1, 8], // New York, Sydney
  [3, 7], // Rotterdam, Tokyo
  [5, 9], // Mumbai, Cape Town
];

export function HeroWorldMapBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeGroup, setActiveGroup] = useState(0);
  const { prefersReducedMotion } = useUIStore();

  // Cycle through route groups
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveGroup((prev) => (prev + 1) % ROUTE_GROUPS.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  // Active destinations for current group
  const activeDestinations = ROUTE_GROUPS[activeGroup]?.map((idx) => DESTINATIONS[idx]) || [];

  return (
    <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Decorative World Map Background */}
      <Image
        src="/maps/world-map.svg"
        alt=""
        fill
        aria-hidden="true"
        className="object-cover opacity-[0.08] mix-blend-soft-light pointer-events-none select-none"
        style={{ filter: "blur(0.5px)" }}
        priority={false}
        unoptimized
      />

      {/* SVG Overlay for Lines and Pin */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Animated Route Lines */}
        {!prefersReducedMotion &&
          activeDestinations.map((dest, idx) => {
            const midX = (UGC_POSITION.x + dest.x) / 2;
            const midY = Math.min(UGC_POSITION.y, dest.y) - 40;
            const path = `M ${UGC_POSITION.x} ${UGC_POSITION.y} Q ${midX} ${midY} ${dest.x} ${dest.y}`;

            return (
              <g key={`route-${activeGroup}-${idx}`}>
                {/* Background dashed line */}
                <path
                  d={path}
                  fill="none"
                  stroke="var(--brand-primary)"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                  opacity="0.15"
                />

                {/* Animated solid line */}
                <motion.path
                  d={path}
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{
                    pathLength: { duration: 1.5, delay: idx * 0.3, ease: "easeOut" },
                    opacity: { duration: 0.3, delay: idx * 0.3 },
                  }}
                />

                {/* Destination dot */}
                <motion.circle
                  cx={dest.x}
                  cy={dest.y}
                  r="3"
                  fill="var(--brand-accent)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.5 }}
                  transition={{ delay: idx * 0.3 + 1.2, duration: 0.3 }}
                />
              </g>
            );
          })}

        {/* Pulse Rings around UGC Pin */}
        {!prefersReducedMotion && (
          <>
            <circle
              cx={UGC_POSITION.x}
              cy={UGC_POSITION.y}
              r="8"
              fill="none"
              stroke="var(--brand-primary)"
              strokeWidth="1"
              opacity="0.4"
              className="pulse-ring"
            >
              <animate attributeName="r" values="8;25;8" dur="2.5s" repeatCount="indefinite" />
              <animate
                attributeName="opacity"
                values="0.4;0;0.4"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={UGC_POSITION.x}
              cy={UGC_POSITION.y}
              r="12"
              fill="none"
              stroke="var(--brand-accent)"
              strokeWidth="0.5"
              opacity="0.3"
              className="pulse-ring"
            >
              <animate
                attributeName="r"
                values="12;35;12"
                dur="3s"
                begin="0.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.3;0;0.3"
                dur="3s"
                begin="0.5s"
                repeatCount="indefinite"
              />
            </circle>
          </>
        )}

        {/* UGC Pin - Clickable */}
        <a
          href="https://maps.app.goo.gl/RVqb4zbScCHz7cTq6"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="UGC Logistics location - Open in Google Maps"
        >
          <title>PT Utama Globalindo Cargo - Jakarta</title>
          <g
            transform={`translate(${UGC_POSITION.x - 12}, ${UGC_POSITION.y - 24}) scale(1)`}
            className="cursor-pointer transition-transform hover:scale-110"
            style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}
          >
            {/* Pin Icon - Inline SVG */}
            <path
              fill="#FF4600"
              d="M12 2c-3.86 0-7 3.14-7 7c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"
            />
          </g>
        </a>
      </svg>

      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[var(--brand-primary)]/5 pointer-events-none" />
    </div>
  );
}

export default HeroWorldMapBg;
