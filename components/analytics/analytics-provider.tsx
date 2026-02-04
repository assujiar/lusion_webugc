"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAnalytics, useErrorTracking, useTrackScrollDepth } from "@/lib/analytics";

interface AnalyticsProviderProps {
  children: React.ReactNode;
  enableScrollTracking?: boolean;
  enableErrorTracking?: boolean;
}

// Separate component for scroll tracking to avoid conditional hook calls
function ScrollTracker() {
  useTrackScrollDepth([25, 50, 75, 100]);
  return null;
}

// Separate component for error tracking to avoid conditional hook calls
function ErrorTracker() {
  useErrorTracking();
  return null;
}

// Internal component that uses useSearchParams (needs Suspense boundary)
function AnalyticsTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { trackPageView } = useAnalytics();

  // Track page views on route change
  useEffect(() => {
    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "");
    const title = typeof document !== "undefined" ? document.title : "";
    const referrer = typeof document !== "undefined" ? document.referrer : "";

    trackPageView(url, title, referrer);
  }, [pathname, searchParams, trackPageView]);

  return null;
}

/**
 * Analytics Provider Component
 *
 * Wraps the app to provide automatic analytics tracking for:
 * - Page views (automatic on route change)
 * - Scroll depth (configurable thresholds)
 * - JavaScript errors (automatic)
 */
export function AnalyticsProvider({
  children,
  enableScrollTracking = true,
  enableErrorTracking = true,
}: AnalyticsProviderProps) {
  return (
    <>
      {children}
      <Suspense fallback={null}>
        <AnalyticsTrackerInner />
      </Suspense>
      {enableScrollTracking && <ScrollTracker />}
      {enableErrorTracking && <ErrorTracker />}
    </>
  );
}

export default AnalyticsProvider;
