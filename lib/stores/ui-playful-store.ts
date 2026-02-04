"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/**
 * UI Playful Store - Extended state for playful/experimental features
 * Complements the main ui-store.ts with preloader, exploration mode,
 * and advanced 3D/motion capabilities
 */

interface UIPlayfulState {
  // Preloader state
  showPreloader: boolean;
  preloaderProgress: number;
  preloaderComplete: boolean;
  hasSeenPreloader: boolean; // Persisted - only show once per session

  // Exploration mode - experimental navigation
  isExplorationMode: boolean;
  explorationTransitioning: boolean;

  // 3D/WebGL capabilities
  supports3D: boolean;
  webglTier: 0 | 1 | 2 | 3; // 0 = no support, 1 = basic, 2 = good, 3 = excellent
  gpuInfo: string | null;

  // Motion preferences
  motionIntensity: "none" | "reduced" | "normal" | "enhanced";

  // Background effects state
  blobsEnabled: boolean;
  gridMorphEnabled: boolean;
  noiseEnabled: boolean;

  // Interaction state
  cursorPosition: { x: number; y: number };
  isPointerActive: boolean;
  lastInteractionTime: number;

  // Actions
  setShowPreloader: (show: boolean) => void;
  setPreloaderProgress: (progress: number) => void;
  completePreloader: () => void;
  markPreloaderSeen: () => void;
  resetPreloaderForSession: () => void;

  setExplorationMode: (enabled: boolean) => void;
  setExplorationTransitioning: (transitioning: boolean) => void;

  setSupports3D: (supported: boolean) => void;
  setWebGLTier: (tier: 0 | 1 | 2 | 3) => void;
  setGPUInfo: (info: string | null) => void;

  setMotionIntensity: (intensity: "none" | "reduced" | "normal" | "enhanced") => void;

  setBlobsEnabled: (enabled: boolean) => void;
  setGridMorphEnabled: (enabled: boolean) => void;
  setNoiseEnabled: (enabled: boolean) => void;

  setCursorPosition: (x: number, y: number) => void;
  setPointerActive: (active: boolean) => void;
  recordInteraction: () => void;
}

export const useUIPlayfulStore = create<UIPlayfulState>()(
  persist(
    (set, get) => ({
      // Initial state
      showPreloader: true,
      preloaderProgress: 0,
      preloaderComplete: false,
      hasSeenPreloader: false,

      isExplorationMode: false,
      explorationTransitioning: false,

      supports3D: true,
      webglTier: 2,
      gpuInfo: null,

      motionIntensity: "normal",

      blobsEnabled: true,
      gridMorphEnabled: true,
      noiseEnabled: true,

      cursorPosition: { x: 0, y: 0 },
      isPointerActive: false,
      lastInteractionTime: Date.now(),

      // Preloader actions
      setShowPreloader: (show) => set({ showPreloader: show }),
      setPreloaderProgress: (progress) =>
        set({ preloaderProgress: Math.min(100, Math.max(0, progress)) }),
      completePreloader: () =>
        set({
          preloaderComplete: true,
          preloaderProgress: 100,
          showPreloader: false,
          hasSeenPreloader: true,
        }),
      markPreloaderSeen: () => set({ hasSeenPreloader: true }),
      resetPreloaderForSession: () =>
        set({
          showPreloader: true,
          preloaderProgress: 0,
          preloaderComplete: false,
        }),

      // Exploration mode actions
      setExplorationMode: (enabled) => {
        const state = get();
        if (state.isExplorationMode !== enabled) {
          set({ explorationTransitioning: true });
          setTimeout(() => {
            set({ isExplorationMode: enabled, explorationTransitioning: false });
          }, 600); // Match transition duration
        }
      },
      setExplorationTransitioning: (transitioning) =>
        set({ explorationTransitioning: transitioning }),

      // 3D capabilities actions
      setSupports3D: (supported) => set({ supports3D: supported }),
      setWebGLTier: (tier) => set({ webglTier: tier }),
      setGPUInfo: (info) => set({ gpuInfo: info }),

      // Motion actions
      setMotionIntensity: (intensity) => set({ motionIntensity: intensity }),

      // Background effects actions
      setBlobsEnabled: (enabled) => set({ blobsEnabled: enabled }),
      setGridMorphEnabled: (enabled) => set({ gridMorphEnabled: enabled }),
      setNoiseEnabled: (enabled) => set({ noiseEnabled: enabled }),

      // Interaction actions
      setCursorPosition: (x, y) => set({ cursorPosition: { x, y } }),
      setPointerActive: (active) => set({ isPointerActive: active }),
      recordInteraction: () => set({ lastInteractionTime: Date.now() }),
    }),
    {
      name: "ugc-playful-ui",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        hasSeenPreloader: state.hasSeenPreloader,
        motionIntensity: state.motionIntensity,
      }),
    }
  )
);

/**
 * Hook to determine if playful/enhanced features should be enabled
 * Based on device capabilities, user preferences, and accessibility settings
 */
export function useShouldEnablePlayful() {
  const { supports3D, webglTier, motionIntensity, blobsEnabled, gridMorphEnabled } =
    useUIPlayfulStore();

  return {
    // Enable 3D features only if supported and user hasn't disabled motion
    enable3D: supports3D && webglTier >= 1 && motionIntensity !== "none",

    // Enable blobs if user wants them and motion is allowed
    enableBlobs: blobsEnabled && motionIntensity !== "none",

    // Enable grid morph if user wants it and has good WebGL support
    enableGridMorph: gridMorphEnabled && webglTier >= 2 && motionIntensity !== "none",

    // Enhanced mode for powerful devices
    enableEnhanced: webglTier >= 3 && motionIntensity === "enhanced",

    // Reduced mode for accessibility
    isReduced: motionIntensity === "reduced" || motionIntensity === "none",
  };
}

// Track if WebGL detection has already been performed to prevent repeated calls
let webglDetectionDone = false;

/**
 * Hook to detect and set WebGL capabilities
 * Call this in a useEffect on mount
 */
export function useDetectWebGLCapabilities() {
  const { setSupports3D, setWebGLTier, setGPUInfo, setMotionIntensity } = useUIPlayfulStore();

  const detect = () => {
    // Prevent repeated detection which causes WebGL context accumulation
    if (webglDetectionDone) {
      return;
    }
    webglDetectionDone = true;

    // Check for WebGL support
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as
      | WebGLRenderingContext
      | WebGL2RenderingContext
      | null;

    if (!gl) {
      setSupports3D(false);
      setWebGLTier(0);
      return;
    }

    setSupports3D(true);

    // Get GPU info
    try {
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) as string;
        setGPUInfo(renderer);

        // Determine tier based on GPU
        const lowerRenderer = renderer.toLowerCase();
        if (
          lowerRenderer.includes("nvidia") ||
          lowerRenderer.includes("amd") ||
          lowerRenderer.includes("radeon")
        ) {
          setWebGLTier(3); // Dedicated GPU
        } else if (lowerRenderer.includes("intel") && !lowerRenderer.includes("hd 4")) {
          setWebGLTier(2); // Good integrated GPU
        } else {
          setWebGLTier(1); // Basic
        }
      } else {
        setWebGLTier(1); // Assume basic if can't detect
      }
    } catch {
      setWebGLTier(1); // Assume basic on error
    }

    // Clean up WebGL context to prevent context leak
    const loseContextExt = gl.getExtension("WEBGL_lose_context");
    if (loseContextExt) {
      loseContextExt.loseContext();
    }

    // Check for reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMotionIntensity("reduced");
    }
  };

  return detect;
}
