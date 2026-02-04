/**
 * Analytics Hooks
 *
 * React hooks for tracking analytics events with consent management.
 * All tracking is gated behind user consent preferences.
 */

"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useConsentStore } from "./consent-store";
import {
  createEvent,
  type AnalyticsEvent,
  type CTAClickEvent,
  type SearchEvent,
  type ArticleShareEvent,
  type ErrorEvent as AnalyticsErrorEvent,
} from "./events";

// Session ID generator
function generateSessionId(): string {
  return `ugc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Get or create session ID
function getSessionId(): string {
  if (typeof window === "undefined") return "";

  let sessionId = sessionStorage.getItem("ugc_session_id");
  if (!sessionId) {
    sessionId = generateSessionId();
    sessionStorage.setItem("ugc_session_id", sessionId);
  }
  return sessionId;
}

// Analytics send function (can be customized to send to different providers)
async function sendEvent(event: AnalyticsEvent): Promise<void> {
  const eventWithSession = {
    ...event,
    sessionId: getSessionId(),
    timestamp: event.timestamp || Date.now(),
  };

  // Development logging (disabled by default to avoid console warnings)
  // Uncomment for debugging: console.warn("[Analytics]", eventWithSession);

  // In production, send to your analytics endpoint
  // Example: Google Analytics 4, Mixpanel, custom endpoint, etc.
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT) {
    try {
      await fetch(process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventWithSession),
        keepalive: true, // Ensures events are sent even on page unload
      });
    } catch (error) {
      // Silently fail in production
      if (process.env.NODE_ENV === "development") {
        console.error("[Analytics] Failed to send event:", error);
      }
    }
  }

  // Google Analytics 4 integration
  if (typeof window !== "undefined" && "gtag" in window) {
    const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
    if (gtag) {
      gtag("event", event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
      });
    }
  }
}

/**
 * Main analytics hook with consent-gated tracking
 */
export function useAnalytics() {
  const canTrack = useConsentStore((state) => state.canTrack);

  const track = useCallback(
    (event: AnalyticsEvent) => {
      if (canTrack("analytics")) {
        sendEvent(event);
      }
    },
    [canTrack]
  );

  // Convenience methods
  const trackPageView = useCallback(
    (path: string, title?: string, referrer?: string) => {
      track(createEvent.pageView(path, title, referrer));
    },
    [track]
  );

  const trackCTAClick = useCallback(
    (ctaId: string, ctaType: CTAClickEvent["ctaType"], location: string) => {
      track(createEvent.ctaClick(ctaId, ctaType, location));
    },
    [track]
  );

  const trackQuoteStart = useCallback(() => {
    track(createEvent.quoteStart());
  }, [track]);

  const trackQuoteComplete = useCallback(
    (value?: number) => {
      track(createEvent.quoteComplete(value));
    },
    [track]
  );

  const trackQuoteStep = useCallback(
    (stepName: string, stepNumber: number) => {
      track(createEvent.quoteStep(stepName, stepNumber));
    },
    [track]
  );

  const trackScroll = useCallback(
    (path: string, percentage: number) => {
      track(createEvent.scroll(path, percentage));
    },
    [track]
  );

  const trackArticleView = useCallback(
    (slug: string, category?: string) => {
      track(createEvent.articleView(slug, category));
    },
    [track]
  );

  const trackArticleShare = useCallback(
    (slug: string, method: ArticleShareEvent["shareMethod"]) => {
      track(createEvent.articleShare(slug, method));
    },
    [track]
  );

  const trackSearch = useCallback(
    (query: string, type: SearchEvent["searchType"], resultsCount?: number) => {
      track(createEvent.search(query, type, resultsCount));
    },
    [track]
  );

  const trackError = useCallback(
    (message: string, type: AnalyticsErrorEvent["errorType"], stack?: string) => {
      track(createEvent.error(message, type, stack));
    },
    [track]
  );

  return {
    track,
    trackPageView,
    trackCTAClick,
    trackQuoteStart,
    trackQuoteComplete,
    trackQuoteStep,
    trackScroll,
    trackArticleView,
    trackArticleShare,
    trackSearch,
    trackError,
  };
}

/**
 * Hook for automatic page view tracking
 */
export function useTrackPageView(title?: string) {
  const pathname = usePathname();
  const { trackPageView } = useAnalytics();
  const hasTracked = useRef(false);

  useEffect(() => {
    // Only track once per page load
    if (hasTracked.current) return;
    hasTracked.current = true;

    const referrer = typeof document !== "undefined" ? document.referrer : undefined;
    trackPageView(pathname, title, referrer);
  }, [pathname, title, trackPageView]);
}

/**
 * Hook for tracking scroll depth
 */
export function useTrackScrollDepth(thresholds: number[] = [25, 50, 75, 100]) {
  const pathname = usePathname();
  const { trackScroll } = useAnalytics();
  const trackedThresholds = useRef<Set<number>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      for (const threshold of thresholds) {
        if (scrollPercent >= threshold && !trackedThresholds.current.has(threshold)) {
          trackedThresholds.current.add(threshold);
          trackScroll(pathname, threshold);
        }
      }
    };

    // Debounce scroll handler
    let ticking = false;
    const debouncedHandler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", debouncedHandler, { passive: true });
    return () => window.removeEventListener("scroll", debouncedHandler);
  }, [pathname, thresholds, trackScroll]);
}

/**
 * Hook for tracking time on page
 */
export function useTrackTimeOnPage(intervalSeconds: number = 30) {
  const pathname = usePathname();
  const { track } = useAnalytics();
  const startTime = useRef<number>(0);

  useEffect(() => {
    // Initialize start time inside effect to avoid impure function during render
    startTime.current = Date.now();

    const interval = setInterval(() => {
      const timeSpent = Math.round((Date.now() - startTime.current) / 1000);
      track({
        category: "engagement",
        action: "time_on_page",
        label: pathname,
        value: timeSpent,
        timestamp: Date.now(),
      });
    }, intervalSeconds * 1000);

    return () => clearInterval(interval);
  }, [pathname, intervalSeconds, track]);
}

/**
 * Hook for tracking CTA clicks with automatic binding
 */
export function useTrackCTA(ctaId: string, ctaType: CTAClickEvent["ctaType"], location: string) {
  const { trackCTAClick } = useAnalytics();

  const handleClick = useCallback(() => {
    trackCTAClick(ctaId, ctaType, location);
  }, [ctaId, ctaType, location, trackCTAClick]);

  return { onClick: handleClick };
}

/**
 * Hook for tracking search queries with debounce
 */
export function useTrackSearch(searchType: SearchEvent["searchType"]) {
  const { trackSearch } = useAnalytics();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const track = useCallback(
    (query: string, resultsCount?: number) => {
      // Debounce search tracking
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        if (query.trim().length >= 2) {
          trackSearch(query, searchType, resultsCount);
        }
      }, 1000);
    },
    [searchType, trackSearch]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return track;
}

/**
 * Hook for tracking errors
 */
export function useErrorTracking() {
  const { trackError } = useAnalytics();

  useEffect(() => {
    const handleError = (event: globalThis.ErrorEvent) => {
      trackError(
        event.message || "Unknown error",
        "javascript",
        (event.error as Error | undefined)?.stack
      );
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason as Error | undefined;
      trackError(reason?.message || "Unhandled promise rejection", "javascript", reason?.stack);
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, [trackError]);
}
