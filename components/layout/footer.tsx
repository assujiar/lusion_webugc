import Link from "next/link";
import {
  Package,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import type { Locale, Dictionary } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function Footer({ locale, dictionary }: FooterProps) {
  const t = dictionary;
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: `/${locale}`, label: t.common.home },
    { href: `/${locale}/services`, label: t.common.services },
    { href: `/${locale}/tracking`, label: t.common.tracking },
    { href: `/${locale}/about`, label: t.common.about },
    { href: `/${locale}/contact`, label: t.common.contact },
  ];

  const serviceLinks = [
    { href: `/${locale}/services/domestic`, label: t.nav.domestic },
    { href: `/${locale}/services/international`, label: t.nav.international },
    { href: `/${locale}/services/warehouse`, label: t.nav.warehouse },
    { href: `/${locale}/services/consultation`, label: t.nav.consultation },
  ];

  return (
    <footer className="border-t border-[var(--border-default)] bg-[var(--bg-subtle)]">
      {/* Main Footer */}
      <div className="container-custom py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href={`/${locale}`}
              className="flex items-center gap-2 font-display text-xl font-bold mb-4"
            >
              <Package className="h-7 w-7 text-[var(--brand-primary)]" />
              <span>
                <span className="text-gradient">UGC</span>
                <span className="text-[var(--text-secondary)] font-medium">
                  {" "}
                  Cargo
                </span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
              {t.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">
              {t.common.services}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4">
              {t.footer.contactUs}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                <span className="text-sm text-[var(--text-muted)]">
                  Jl. Raya Industri No. 123
                  <br />
                  Jakarta Utara, 14450
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[var(--brand-primary)] shrink-0" />
                <a
                  href="tel:+6281234567890"
                  className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                >
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[var(--brand-primary)] shrink-0" />
                <a
                  href="mailto:info@ugcargo.com"
                  className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                >
                  info@ugcargo.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border-default)]">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-muted)]">
              {t.footer.copyright.replace("{year}", String(currentYear))}
            </p>
            <div className="flex gap-6">
              <Link
                href={`/${locale}/privacy`}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
              >
                {t.footer.privacyPolicy}
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
              >
                {t.footer.termsOfService}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
