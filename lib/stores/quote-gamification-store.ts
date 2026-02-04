"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/**
 * Quote Gamification Store
 * Controls feature flags and user progress for gamified quote wizard
 */

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: string;
}

interface QuoteGamificationState {
  // Feature flags
  gamificationEnabled: boolean;
  confettiEnabled: boolean;
  badgesEnabled: boolean;
  slidersEnabled: boolean;
  visualFeedbackEnabled: boolean;

  // User progress
  totalQuotesSubmitted: number;
  badges: Badge[];
  currentLevel: number;
  levelName: string;

  // Actions
  setGamificationEnabled: (enabled: boolean) => void;
  setConfettiEnabled: (enabled: boolean) => void;
  setBadgesEnabled: (enabled: boolean) => void;
  setSlidersEnabled: (enabled: boolean) => void;
  setVisualFeedbackEnabled: (enabled: boolean) => void;
  incrementQuotesSubmitted: () => void;
  addBadge: (badge: Badge) => void;
  calculateLevel: () => void;
}

const levelThresholds = [
  { level: 1, name: "Explorer", minQuotes: 0 },
  { level: 2, name: "Trader", minQuotes: 3 },
  { level: 3, name: "Merchant", minQuotes: 10 },
  { level: 4, name: "Tycoon", minQuotes: 25 },
  { level: 5, name: "Legend", minQuotes: 50 },
];

export const useQuoteGamificationStore = create<QuoteGamificationState>()(
  persist(
    (set, get) => ({
      // Feature flags - all enabled by default
      gamificationEnabled: true,
      confettiEnabled: true,
      badgesEnabled: true,
      slidersEnabled: true,
      visualFeedbackEnabled: true,

      // User progress
      totalQuotesSubmitted: 0,
      badges: [],
      currentLevel: 1,
      levelName: "Explorer",

      // Actions
      setGamificationEnabled: (enabled) => set({ gamificationEnabled: enabled }),
      setConfettiEnabled: (enabled) => set({ confettiEnabled: enabled }),
      setBadgesEnabled: (enabled) => set({ badgesEnabled: enabled }),
      setSlidersEnabled: (enabled) => set({ slidersEnabled: enabled }),
      setVisualFeedbackEnabled: (enabled) => set({ visualFeedbackEnabled: enabled }),

      incrementQuotesSubmitted: () => {
        const newCount = get().totalQuotesSubmitted + 1;
        set({ totalQuotesSubmitted: newCount });
        get().calculateLevel();
      },

      addBadge: (badge) => {
        const badges = get().badges;
        if (!badges.find((b) => b.id === badge.id)) {
          set({
            badges: [...badges, { ...badge, earnedAt: new Date().toISOString() }],
          });
        }
      },

      calculateLevel: () => {
        const quotes = get().totalQuotesSubmitted;
        const level = levelThresholds.reduce((acc, threshold) => {
          if (quotes >= threshold.minQuotes) {
            return threshold;
          }
          return acc;
        }, levelThresholds[0]);

        set({
          currentLevel: level.level,
          levelName: level.name,
        });
      },
    }),
    {
      name: "ugc-quote-gamification",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        totalQuotesSubmitted: state.totalQuotesSubmitted,
        badges: state.badges,
        currentLevel: state.currentLevel,
        levelName: state.levelName,
      }),
    }
  )
);

// Helper hooks
export function useGamificationEnabled() {
  const {
    gamificationEnabled,
    confettiEnabled,
    badgesEnabled,
    slidersEnabled,
    visualFeedbackEnabled,
  } = useQuoteGamificationStore();

  return {
    gamification: gamificationEnabled,
    confetti: gamificationEnabled && confettiEnabled,
    badges: gamificationEnabled && badgesEnabled,
    sliders: gamificationEnabled && slidersEnabled,
    visualFeedback: gamificationEnabled && visualFeedbackEnabled,
  };
}

export default useQuoteGamificationStore;
