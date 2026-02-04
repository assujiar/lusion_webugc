'use client';

import { useEffect, type ReactNode } from 'react';
import { useUIStore } from '@/lib/stores/ui-store';

interface DeviceProviderProps {
  children: ReactNode;
}

/**
 * DeviceProvider: Detects device capabilities and updates the UI store
 * - Detects screen size for responsive enhancement decisions
 * - Detects WebGL support for 3D fallbacks
 * - Detects reduced motion preference
 */
export function DeviceProvider({ children }: DeviceProviderProps) {
  const { setDevice, setWebGLSupport, setPrefersReducedMotion } = useUIStore();

  useEffect(() => {
    // Initial device detection
    const updateDevice = () => {
      setDevice(window.innerWidth);
    };
    updateDevice();

    // Resize listener
    const handleResize = () => {
      updateDevice();
    };
    window.addEventListener('resize', handleResize);

    // WebGL detection
    const detectWebGL = (): boolean => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        return !!gl;
      } catch {
        return false;
      }
    };
    setWebGLSupport(detectWebGL());

    // Reduced motion detection
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [setDevice, setWebGLSupport, setPrefersReducedMotion]);

  return <>{children}</>;
}
