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

interface HeroWorldMapBgProps {
  className?: string;
  opacity?: number;
}

export function HeroWorldMapBg({ className, opacity = 0.1 }: HeroWorldMapBgProps) {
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
          className={cn("object-cover pointer-events-none select-none", "dark:opacity-[0.06]")}
          style={{ opacity }}
          priority={false}
          unoptimized
        />
      </div>

      {/* Pin Layer - Clickable SVG Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {/* Pulse Rings - respect prefers-reduced-motion */}
        {!prefersReducedMotion && (
          <>
            <circle
              cx={UGC_POSITION.x}
              cy={UGC_POSITION.y}
              r="8"
              fill="none"
              stroke="#8f0000"
              strokeWidth="1"
              opacity="0.4"
            >
              <animate attributeName="r" values="8;20;8" dur="2s" repeatCount="indefinite" />
              <animate
                attributeName="opacity"
                values="0.4;0;0.4"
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
              strokeWidth="0.5"
              opacity="0.25"
            >
              <animate
                attributeName="r"
                values="12;28;12"
                dur="2.5s"
                begin="0.3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.25;0;0.25"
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
            r="12"
            fill="none"
            stroke="#8f0000"
            strokeWidth="1"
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
