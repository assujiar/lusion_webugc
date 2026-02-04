"use client";

import Image from "next/image";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// UGC Location: Jakarta (-6.238769, 106.845263)
// Equirectangular projection: x = (lng + 180) / 360 * 1000, y = (90 - lat) / 180 * 500
const UGC_POSITION = {
  x: ((106.845263 + 180) / 360) * 1000, // ≈ 797
  y: ((90 - -6.238769) / 180) * 500, // ≈ 267
};

// Global destinations from Jakarta
const DESTINATIONS = [
  { name: "Singapore", x: 790, y: 284 },
  { name: "Shanghai", x: 840, y: 170 },
  { name: "Tokyo", x: 890, y: 160 },
  { name: "Dubai", x: 575, y: 210 },
  { name: "Rotterdam", x: 480, y: 130 },
  { name: "Los Angeles", x: 130, y: 170 },
  { name: "Sydney", x: 900, y: 400 },
];

// Generate curved path between two points
function getCurvedPath(fromX: number, fromY: number, toX: number, toY: number): string {
  const midX = (fromX + toX) / 2;
  const midY = Math.min(fromY, toY) - Math.abs(toX - fromX) * 0.15;
  return `M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`;
}

interface HeroWorldMapBgProps {
  className?: string;
  opacity?: number;
}

export function HeroWorldMapBg({ className, opacity = 0.15 }: HeroWorldMapBgProps) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <>
      {/* Map Layer - Decorative Background */}
      <div
        className={cn("absolute inset-0 pointer-events-none -z-10 overflow-hidden", className)}
        aria-hidden="true"
      >
        <Image
          src="/maps/map-world.svg"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className={cn("object-cover pointer-events-none select-none", "dark:opacity-[0.08]")}
          style={{ opacity }}
          priority={false}
          unoptimized
        />
      </div>

      {/* Routes & Pin Layer - SVG Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF4600" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Animated Route Lines from Jakarta */}
        {DESTINATIONS.map((dest, index) => {
          const path = getCurvedPath(UGC_POSITION.x, UGC_POSITION.y, dest.x, dest.y);
          const delay = index * 0.5;

          return (
            <g key={dest.name}>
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
              {!prefersReducedMotion && (
                <path
                  d={path}
                  fill="none"
                  stroke="url(#routeGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="300"
                  strokeDashoffset="300"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="300;0;0;300"
                    dur="4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.8;0.8;0"
                    dur="4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                </path>
              )}

              {/* Destination dot */}
              <circle cx={dest.x} cy={dest.y} r="3" fill="var(--brand-primary)" opacity="0.3" />
            </g>
          );
        })}

        {/* Pulse Rings around Jakarta - respect prefers-reduced-motion */}
        {!prefersReducedMotion && (
          <>
            <circle
              cx={UGC_POSITION.x}
              cy={UGC_POSITION.y}
              r="8"
              fill="none"
              stroke="#8f0000"
              strokeWidth="1.5"
              opacity="0.5"
            >
              <animate attributeName="r" values="8;25;8" dur="2s" repeatCount="indefinite" />
              <animate
                attributeName="opacity"
                values="0.5;0;0.5"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={UGC_POSITION.x}
              cy={UGC_POSITION.y}
              r="12"
              fill="none"
              stroke="#8f0000"
              strokeWidth="1"
              opacity="0.3"
            >
              <animate
                attributeName="r"
                values="12;35;12"
                dur="2.5s"
                begin="0.3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.3;0;0.3"
                dur="2.5s"
                begin="0.3s"
                repeatCount="indefinite"
              />
            </circle>
          </>
        )}

        {/* Static ring for reduced motion */}
        {prefersReducedMotion && (
          <circle
            cx={UGC_POSITION.x}
            cy={UGC_POSITION.y}
            r="15"
            fill="none"
            stroke="#8f0000"
            strokeWidth="1.5"
            opacity="0.3"
          />
        )}

        {/* UGC Pin - Clickable Link */}
        <a
          href="https://maps.app.goo.gl/WnShiKc4qQZT3zMr9"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="UGC Logistics location"
          className="pointer-events-auto"
        >
          <g
            transform={`translate(${UGC_POSITION.x - 12}, ${UGC_POSITION.y - 24})`}
            style={{ cursor: "pointer" }}
          >
            <title>PT Utama Globalindo Cargo - Jakarta</title>
            {/* Pin Icon - Inline SVG */}
            <path
              fill="#8f0000"
              d="M12 2c-3.86 0-7 3.14-7 7c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"
            />
          </g>
        </a>
      </svg>
    </>
  );
}

export default HeroWorldMapBg;
