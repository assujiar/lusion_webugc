"use client";

import { useEffect, useSyncExternalStore, type ReactNode, useCallback } from "react";
import { useUIPlayfulStore, useDetectWebGLCapabilities } from "@/lib/stores/ui-playful-store";
import { useUIStore } from "@/lib/stores/ui-store";
import { Preloader } from "@/components/core/preloader";

interface PlayfulProviderProps {
  children: ReactNode;
}

// Client-side detection using useSyncExternalStore
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * PlayfulProvider
 *
 * Initializes playful features:
 * - Detects WebGL capabilities
 * - Manages preloader state
 * - Coordinates with Lenis smooth scroll
 */
export function PlayfulProvider({ children }: PlayfulProviderProps) {
  // Use useSyncExternalStore for SSR-safe client detection
  const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
  const detectWebGL = useDetectWebGLCapabilities();
  const { hasSeenPreloader, showPreloader } = useUIPlayfulStore();
  const { prefersReducedMotion } = useUIStore();

  // Detect WebGL capabilities on mount (client-side only)
  useEffect(() => {
    if (isClient) {
      detectWebGL();
    }
  }, [isClient, detectWebGL]);

  // Handle preloader completion
  const handlePreloaderComplete = useCallback(() => {
    // Trigger any post-preloader effects here
    // The Lenis scroll provider will automatically start when preloader is done
  }, []);

  // Don't render preloader on server
  if (!isClient) {
    return <>{children}</>;
  }

  // Skip preloader if already seen or reduced motion
  const shouldShowPreloader = showPreloader && !hasSeenPreloader && !prefersReducedMotion;

  return (
    <>
      {/* Preloader */}
      {shouldShowPreloader && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Main content */}
      {children}
    </>
  );
}

export default PlayfulProvider;
