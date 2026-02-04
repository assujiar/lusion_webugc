'use client';

import { create } from 'zustand';

interface UIState {
  // Device detection
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;

  // Feature flags for progressive enhancement
  supportsWebGL: boolean;
  prefersReducedMotion: boolean;

  // Scroll state
  scrollY: number;
  scrollDirection: 'up' | 'down' | 'idle';
  scrollProgress: number;

  // Hero section state
  heroLoaded: boolean;
  heroVisible: boolean;

  // Navigation state
  isMenuOpen: boolean;

  // 3D scene state
  sceneReady: boolean;

  // Actions
  setDevice: (width: number) => void;
  setWebGLSupport: (supported: boolean) => void;
  setPrefersReducedMotion: (prefers: boolean) => void;
  setScrollState: (y: number, direction: 'up' | 'down' | 'idle', progress: number) => void;
  setHeroLoaded: (loaded: boolean) => void;
  setHeroVisible: (visible: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setSceneReady: (ready: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Initial device state (will be updated on mount)
  isMobile: false,
  isTablet: false,
  isDesktop: true,

  supportsWebGL: true,
  prefersReducedMotion: false,

  scrollY: 0,
  scrollDirection: 'idle',
  scrollProgress: 0,

  heroLoaded: false,
  heroVisible: true,

  isMenuOpen: false,

  sceneReady: false,

  setDevice: (width) =>
    set({
      isMobile: width < 768,
      isTablet: width >= 768 && width < 1024,
      isDesktop: width >= 1024,
    }),

  setWebGLSupport: (supported) => set({ supportsWebGL: supported }),

  setPrefersReducedMotion: (prefers) => set({ prefersReducedMotion: prefers }),

  setScrollState: (y, direction, progress) =>
    set({
      scrollY: y,
      scrollDirection: direction,
      scrollProgress: progress,
    }),

  setHeroLoaded: (loaded) => set({ heroLoaded: loaded }),

  setHeroVisible: (visible) => set({ heroVisible: visible }),

  setMenuOpen: (open) => set({ isMenuOpen: open }),

  setSceneReady: (ready) => set({ sceneReady: ready }),
}));

// Utility hook for checking if we should use enhanced features
export function useShouldEnhance() {
  const { isDesktop, supportsWebGL, prefersReducedMotion } = useUIStore();
  return isDesktop && supportsWebGL && !prefersReducedMotion;
}
