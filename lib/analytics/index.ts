/**
 * Analytics Module
 *
 * Exports all analytics-related functionality including:
 * - Event types and creators
 * - Consent management
 * - Analytics hooks
 */

// Event types and creators
export * from "./events";

// Consent management
export {
  useConsentStore,
  useCanTrackAnalytics,
  type ConsentCategory,
  type ConsentPreferences,
  type ConsentState,
} from "./consent-store";

// Analytics hooks
export {
  useAnalytics,
  useTrackPageView,
  useTrackScrollDepth,
  useTrackTimeOnPage,
  useTrackCTA,
  useTrackSearch,
  useErrorTracking,
} from "./use-analytics";
