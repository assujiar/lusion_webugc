"use client";

import dynamic from "next/dynamic";

// Dynamic import for HeroGlobeBg to avoid SSR issues with Three.js
const HeroGlobeBg = dynamic(() => import("./HeroGlobeBg").then((mod) => mod.HeroGlobeBg), {
  ssr: false,
});

/**
 * Client component wrapper for HeroGlobeBg.
 * Use this as the backgroundSlot prop for the Hero component.
 */
export function HeroGlobeWrapper() {
  return <HeroGlobeBg />;
}

export default HeroGlobeWrapper;
