"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore, useCallback } from "react";

interface ThemeToggleProps {
  className?: string;
}

// Subscribe and getSnapshot for SSR-safe mounting detection
const emptySubscribe = () => () => {};
const getServerSnapshot = () => false;
const getClientSnapshot = () => true;

function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useIsMounted();

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        className={`btn btn-ghost btn-sm p-2 ${className}`}
        aria-label="Toggle theme"
        disabled
      >
        <div className="h-5 w-5" />
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className={`btn btn-ghost btn-sm p-2 ${className}`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-[var(--brand-vivid-amber)]" />
      ) : (
        <Moon className="h-5 w-5 text-[var(--text-secondary)]" />
      )}
    </button>
  );
}
