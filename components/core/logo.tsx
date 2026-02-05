"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type LogoVariant = "primary" | "secondary";
type LogoSize = "sm" | "md" | "lg" | "xl" | "auto";

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  showText?: boolean;
  textClassName?: string;
}

const sizeConfig: Record<LogoSize, { width: number; height: number }> = {
  sm: { width: 80, height: 32 },
  md: { width: 120, height: 48 },
  lg: { width: 160, height: 64 },
  xl: { width: 200, height: 80 },
  auto: { width: 0, height: 0 },
};

export function Logo({
  variant = "primary",
  size = "md",
  className,
  showText = false,
  textClassName,
}: LogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Use requestAnimationFrame to avoid eslint warning
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const isDark = resolvedTheme === "dark";
  const dimensions = sizeConfig[size];

  // Build logo path based on variant and theme
  // Note: "fordarktheme" logo is dark-colored (for light backgrounds), "forlighttheme" is light-colored (for dark backgrounds)
  const logoPath = `/logos/ugc/logougc${variant === "primary" ? "primer" : "sekunder"}for${isDark ? "light" : "dark"}theme.webp`;

  if (!mounted) {
    // Return placeholder during SSR to avoid hydration mismatch
    return (
      <div
        className={cn("flex items-center gap-2", className)}
        style={size !== "auto" ? { width: dimensions.width, height: dimensions.height } : undefined}
      >
        <div
          className="bg-[var(--surface-muted)] animate-pulse rounded"
          style={
            size !== "auto"
              ? { width: dimensions.width, height: dimensions.height }
              : { width: 120, height: 48 }
          }
        />
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Image
        src={logoPath}
        alt="UGC Logistics"
        width={size === "auto" ? 200 : dimensions.width}
        height={size === "auto" ? 80 : dimensions.height}
        className={cn("object-contain", size === "auto" && "w-auto h-auto")}
        priority
      />
      {showText && (
        <span className={cn("font-display font-bold", textClassName)}>
          <span className="text-gradient">UGC</span>
          <span className="text-[var(--text-secondary)] font-medium"> Logistics</span>
        </span>
      )}
    </div>
  );
}

// Icon-only logo for small spaces (uses secondary logo cropped or simplified)
export function LogoIcon({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Use requestAnimationFrame to avoid eslint warning
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const isDark = resolvedTheme === "dark";

  const iconSizes = {
    sm: { width: 28, height: 28 },
    md: { width: 36, height: 36 },
    lg: { width: 48, height: 48 },
  };

  const dimensions = iconSizes[size];
  // Note: "fordarktheme" logo is dark-colored (for light backgrounds), "forlighttheme" is light-colored (for dark backgrounds)
  const logoPath = `/logos/ugc/logougcsekunderfor${isDark ? "light" : "dark"}theme.webp`;

  if (!mounted) {
    return (
      <div
        className={cn("bg-[var(--surface-muted)] animate-pulse rounded", className)}
        style={dimensions}
      />
    );
  }

  return (
    <Image
      src={logoPath}
      alt="UGC"
      width={dimensions.width}
      height={dimensions.height}
      className={cn("object-contain", className)}
      priority
    />
  );
}

export default Logo;
