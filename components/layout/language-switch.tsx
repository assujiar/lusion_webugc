"use client";

import { usePathname, useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import type { Locale } from "@/lib/i18n";

interface LanguageSwitchProps {
  locale: Locale;
  className?: string;
}

export function LanguageSwitch({ locale, className }: LanguageSwitchProps) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: Locale) => {
    if (newLocale === locale) return;

    // Replace the locale segment in the path
    const segments = pathname.split("/");
    segments[1] = newLocale;
    const newPath = segments.join("/");

    router.push(newPath);
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <Globe className="h-4 w-4 text-[var(--text-muted)]" />
      <div className="flex rounded-full border border-[var(--border-default)] p-0.5">
        <button
          onClick={() => switchLocale("id")}
          className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
            locale === "id"
              ? "bg-[var(--brand-primary)] text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--text)]"
          }`}
          aria-label="Switch to Indonesian"
        >
          ID
        </button>
        <button
          onClick={() => switchLocale("en")}
          className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
            locale === "en"
              ? "bg-[var(--brand-primary)] text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--text)]"
          }`}
          aria-label="Switch to English"
        >
          EN
        </button>
      </div>
    </div>
  );
}
