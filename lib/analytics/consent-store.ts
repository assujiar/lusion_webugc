/**
 * Consent Management Store
 *
 * Manages user consent for analytics tracking using Zustand.
 * Persists consent preferences to localStorage.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ConsentCategory = "necessary" | "analytics" | "marketing" | "preferences";

export interface ConsentPreferences {
  necessary: boolean; // Always true, cannot be disabled
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

export interface ConsentState {
  // Consent status
  hasConsented: boolean;
  consentTimestamp: number | null;
  preferences: ConsentPreferences;

  // Actions
  setConsent: (preferences: Partial<ConsentPreferences>) => void;
  acceptAll: () => void;
  rejectAll: () => void;
  resetConsent: () => void;

  // Helpers
  canTrack: (category: ConsentCategory) => boolean;
}

// Default to accept all cookies for analytics, personalization, and UTM tracking
// This ensures tracking works immediately while still allowing users to opt out
const defaultPreferences: ConsentPreferences = {
  necessary: true,
  analytics: true,
  marketing: true,
  preferences: true,
};

export const useConsentStore = create<ConsentState>()(
  persist(
    (set, get) => ({
      // Default to consented with all cookies accepted
      hasConsented: true,
      consentTimestamp: Date.now(),
      preferences: defaultPreferences,

      setConsent: (newPreferences) => {
        set((state) => ({
          hasConsented: true,
          consentTimestamp: Date.now(),
          preferences: {
            ...state.preferences,
            ...newPreferences,
            necessary: true, // Always keep necessary true
          },
        }));
      },

      acceptAll: () => {
        set({
          hasConsented: true,
          consentTimestamp: Date.now(),
          preferences: {
            necessary: true,
            analytics: true,
            marketing: true,
            preferences: true,
          },
        });
      },

      rejectAll: () => {
        set({
          hasConsented: true,
          consentTimestamp: Date.now(),
          preferences: {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false,
          },
        });
      },

      resetConsent: () => {
        set({
          hasConsented: false,
          consentTimestamp: null,
          preferences: defaultPreferences,
        });
      },

      canTrack: (category) => {
        const state = get();
        return state.hasConsented && state.preferences[category];
      },
    }),
    {
      name: "ugc-consent",
      version: 1,
    }
  )
);

// Helper hook for checking if analytics is allowed
export function useCanTrackAnalytics() {
  const canTrack = useConsentStore((state) => state.canTrack);
  return canTrack("analytics");
}
