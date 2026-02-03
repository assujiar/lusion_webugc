"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, FileText, Package } from "lucide-react";
import type { Locale, Dictionary } from "@/lib/i18n";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitch } from "./language-switch";

interface HeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function Header({ locale, dictionary }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = dictionary;

  const navItems = [
    { href: `/${locale}`, label: t.common.home },
    { href: `/${locale}/services`, label: t.common.services },
    { href: `/${locale}/tracking`, label: t.common.tracking },
    { href: `/${locale}/about`, label: t.common.about },
    { href: `/${locale}/contact`, label: t.common.contact },
  ];

  return (
    <header className="navbar">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 font-display text-xl font-bold"
          >
            <Package className="h-7 w-7 text-[var(--brand-primary)]" />
            <span className="hidden sm:inline">
              <span className="text-gradient">UGC</span>
              <span className="text-[var(--text-secondary)] font-medium">
                {" "}
                Cargo
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-subtle px-4 py-2 text-sm font-medium rounded-lg hover:bg-[var(--surface-muted)] transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Language Switch - Desktop */}
            <div className="hidden md:block">
              <LanguageSwitch locale={locale} />
            </div>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* CTA Buttons - Desktop */}
            <div className="hidden md:flex items-center gap-2">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden lg:inline">{t.common.whatsapp}</span>
              </a>
              <Link href={`/${locale}/quote`} className="btn btn-primary btn-sm">
                <FileText className="h-4 w-4" />
                <span className="hidden lg:inline">{t.common.requestQuote}</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="btn btn-ghost btn-sm p-2 lg:hidden"
              aria-label={mobileMenuOpen ? t.common.close : t.common.menu}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--border-default)]">
          <div className="container-custom py-4">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="link-subtle px-4 py-3 text-base font-medium rounded-lg hover:bg-[var(--surface-muted)] transition-all duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="divider-gradient" />

            {/* Mobile Language Switch */}
            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-sm text-[var(--text-muted)]">
                {t.common.language}
              </span>
              <LanguageSwitch locale={locale} />
            </div>

            <div className="divider-gradient" />

            {/* Mobile CTA Buttons */}
            <div className="flex flex-col gap-2 px-4 pt-2">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-md w-full justify-center"
              >
                <MessageCircle className="h-5 w-5" />
                {t.common.whatsapp}
              </a>
              <Link
                href={`/${locale}/quote`}
                className="btn btn-primary btn-md w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FileText className="h-5 w-5" />
                {t.common.requestQuote}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
