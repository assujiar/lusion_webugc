"use client";

import { useEffect } from "react";
import { captureUTM } from "@/lib/utm";

/**
 * UTM Provider Component
 * Captures UTM parameters from URL on initial page load
 * and persists them to localStorage for 30 days
 */
export function UTMProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Capture UTM params on mount
    captureUTM();
  }, []);

  return <>{children}</>;
}
