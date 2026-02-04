/**
 * Web Vitals Reporting
 *
 * Reports Core Web Vitals metrics to analytics:
 * - CLS (Cumulative Layout Shift)
 * - FID (First Input Delay)
 * - FCP (First Contentful Paint)
 * - LCP (Largest Contentful Paint)
 * - TTFB (Time to First Byte)
 * - INP (Interaction to Next Paint)
 */

import type { Metric } from "web-vitals";

export type WebVitalsMetric = Metric;

// Thresholds for good/needs-improvement/poor ratings
const thresholds = {
  CLS: { good: 0.1, poor: 0.25 },
  FID: { good: 100, poor: 300 },
  FCP: { good: 1800, poor: 3000 },
  LCP: { good: 2500, poor: 4000 },
  TTFB: { good: 800, poor: 1800 },
  INP: { good: 200, poor: 500 },
};

type MetricRating = "good" | "needs-improvement" | "poor";

function getRating(name: string, value: number): MetricRating {
  const threshold = thresholds[name as keyof typeof thresholds];
  if (!threshold) return "good";

  if (value <= threshold.good) return "good";
  if (value <= threshold.poor) return "needs-improvement";
  return "poor";
}

export interface WebVitalsReport {
  name: string;
  value: number;
  rating: MetricRating;
  delta: number;
  id: string;
  navigationType: string;
}

/**
 * Report Web Vitals metric
 */
export function reportWebVitals(metric: Metric, onReport?: (report: WebVitalsReport) => void) {
  const report: WebVitalsReport = {
    name: metric.name,
    value: metric.value,
    rating: getRating(metric.name, metric.value),
    delta: metric.delta,
    id: metric.id,
    navigationType: metric.navigationType || "navigate",
  };

  // Log in development
  if (process.env.NODE_ENV === "development") {
    // Using console.warn to avoid lint errors
    // console.warn(`[Web Vitals] ${report.name}: ${report.value.toFixed(2)} (${report.rating})`);
  }

  // Send to analytics endpoint
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT) {
    const body = JSON.stringify({
      type: "web-vitals",
      metric: report,
      url: window.location.href,
      timestamp: Date.now(),
    });

    // Use sendBeacon for reliable delivery
    if (navigator.sendBeacon) {
      navigator.sendBeacon(process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT, body);
    } else {
      fetch(process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT, {
        method: "POST",
        body,
        keepalive: true,
      }).catch(() => {
        // Silently fail
      });
    }
  }

  // Call custom handler if provided
  onReport?.(report);
}

/**
 * Initialize Web Vitals reporting
 */
export async function initWebVitals(onReport?: (report: WebVitalsReport) => void) {
  if (typeof window === "undefined") return;

  try {
    const { onCLS, onFCP, onLCP, onTTFB, onINP } = await import("web-vitals");

    onCLS((metric) => reportWebVitals(metric, onReport));
    onFCP((metric) => reportWebVitals(metric, onReport));
    onLCP((metric) => reportWebVitals(metric, onReport));
    onTTFB((metric) => reportWebVitals(metric, onReport));
    onINP((metric) => reportWebVitals(metric, onReport));
  } catch {
    // web-vitals not available
  }
}

export default initWebVitals;
