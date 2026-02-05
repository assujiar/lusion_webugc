"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Package, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import type { Locale, Dictionary } from "@/lib/i18n";
import { useUIStore } from "@/lib/stores/ui-store";
import { IndustrialGrid } from "@/components/core/industrial-grid";
import { BlobCluster } from "@/components/core/blob-cluster";
import { cn } from "@/lib/utils";
import { transitions, fadeInUp, staggerContainer } from "@/lib/motion";

interface FooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

// Social icons with staggered bobbing
const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

export function Footer({ locale, dictionary }: FooterProps) {
  const t = dictionary;
  const currentYear = new Date().getFullYear();
  const { prefersReducedMotion, isMobile } = useUIStore();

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
    <footer className="relative border-t border-[var(--border-default)] bg-[var(--bg-subtle)] overflow-hidden">
      {/* Background Effects */}
      {!isMobile && !prefersReducedMotion && (
        <>
          <IndustrialGrid
            className="absolute inset-0 opacity-30"
            variant="subtle"
            scrollAnimated={false}
          />
          <BlobCluster variant="footer" className="opacity-40" />
        </>
      )}

      {/* Main Footer */}
      <div className="container-custom py-12 lg:py-16 relative z-10">
        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* Brand Column */}
          <motion.div className="lg:col-span-1" variants={fadeInUp}>
            <Link
              href={`/${locale}`}
              className="flex items-center gap-2 font-display text-xl font-bold mb-4 group"
            >
              <motion.div
                whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: -5 } : undefined}
                transition={transitions.spring}
              >
                <Package className="h-7 w-7 text-[var(--brand-primary)]" />
              </motion.div>
              <span>
                <span className="text-gradient">UGC</span>
                <span className="text-[var(--text-secondary)] font-medium"> Logistics</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
              {t.footer.description}
            </p>

            {/* Social Links with Bobbing Animation */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "p-2 rounded-lg border border-[var(--border-default)]",
                    "text-[var(--text-muted)] hover:text-[var(--brand-primary)]",
                    "hover:border-[var(--brand-primary)] transition-all duration-200",
                    "hover-glow"
                  )}
                  aria-label={social.label}
                  whileHover={!prefersReducedMotion ? { scale: 1.1, y: -4 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : undefined}
                  animate={
                    !prefersReducedMotion && !isMobile
                      ? {
                          y: [0, -6, 0],
                        }
                      : undefined
                  }
                  transition={{
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: index * 0.3,
                      ease: "easeInOut",
                    },
                  }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp} custom={1}>
            <h3 className="font-display text-base font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <motion.li
                  key={link.href}
                  whileHover={!prefersReducedMotion ? { x: 4 } : undefined}
                  transition={transitions.smooth}
                >
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 inline-block fluid-underline"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeInUp} custom={2}>
            <h3 className="font-display text-base font-semibold mb-4">{t.common.services}</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <motion.li
                  key={link.href}
                  whileHover={!prefersReducedMotion ? { x: 4 } : undefined}
                  transition={transitions.smooth}
                >
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 inline-block fluid-underline"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp} custom={3}>
            <h3 className="font-display text-base font-semibold mb-4">{t.footer.contactUs}</h3>
            <ul className="space-y-4">
              <motion.li
                className="flex items-start gap-3"
                whileHover={!prefersReducedMotion ? { x: 4 } : undefined}
                transition={transitions.smooth}
              >
                <MapPin className="h-5 w-5 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                <span className="text-sm text-[var(--text-muted)]">
                  {t.contact.info.address.value}
                </span>
              </motion.li>
              <motion.li
                className="flex items-center gap-3"
                whileHover={!prefersReducedMotion ? { x: 4 } : undefined}
                transition={transitions.smooth}
              >
                <Phone className="h-5 w-5 text-[var(--brand-primary)] shrink-0" />
                <a
                  href={`tel:${t.contact.info.phone.value.replace(/\s/g, '')}`}
                  className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                >
                  {t.contact.info.phone.value}
                </a>
              </motion.li>
              <motion.li
                className="flex items-center gap-3"
                whileHover={!prefersReducedMotion ? { x: 4 } : undefined}
                transition={transitions.smooth}
              >
                <Mail className="h-5 w-5 text-[var(--brand-primary)] shrink-0" />
                <a
                  href={`mailto:${t.contact.info.email.value}`}
                  className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200"
                >
                  {t.contact.info.email.value}
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border-default)] relative z-10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              className="text-sm text-[var(--text-muted)]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {t.footer.copyright.replace("{year}", String(currentYear))}
            </motion.p>
            <motion.div
              className="flex gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                href={`/${locale}/privacy`}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 fluid-underline"
              >
                {t.footer.privacyPolicy}
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 fluid-underline"
              >
                {t.footer.termsOfService}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
