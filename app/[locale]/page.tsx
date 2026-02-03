import Link from "next/link";
import { Package, Globe, Truck, Phone, ArrowRight, MessageCircle } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { OrganizationJsonLd, LocalBusinessJsonLd } from "@/components/seo";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale as Locale);
  const t = dictionary;

  const services = [
    {
      icon: Package,
      title: t.services.domestic.title,
      description: t.services.domestic.description,
      href: `/${locale}/services/domestic`,
    },
    {
      icon: Globe,
      title: t.services.international.title,
      description: t.services.international.description,
      href: `/${locale}/services/international`,
    },
    {
      icon: Truck,
      title: t.services.warehouse.title,
      description: t.services.warehouse.description,
      href: `/${locale}/services/warehouse`,
    },
    {
      icon: Phone,
      title: t.services.consultation.title,
      description: t.services.consultation.description,
      href: `/${locale}/services/consultation`,
    },
  ];

  return (
    <>
      {/* JSON-LD Structured Data */}
      <OrganizationJsonLd locale={locale as Locale} />
      <LocalBusinessJsonLd locale={locale as Locale} />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-custom relative z-10 py-20 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex">
              <span className="chip chip-accent">
                <Package className="h-4 w-4" />
                {locale === "id" ? "Logistik Terpercaya" : "Trusted Logistics"}
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 font-display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{t.hero.title.split(" ").slice(0, 2).join(" ")}</span>
              <br />
              <span className="text-[var(--text)]">
                {t.hero.title.split(" ").slice(2).join(" ")}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mb-10 max-w-2xl text-lg text-[var(--text-secondary)] sm:text-xl">
              {t.hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={`/${locale}/quote`}
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                {t.hero.cta.primary}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href={`/${locale}/tracking`}
                className="btn btn-secondary btn-lg w-full sm:w-auto"
              >
                {t.hero.cta.secondary}
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative gradient orb (dark theme only) */}
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 opacity-30">
          <div className="theme-dark:block hidden h-full w-full rounded-full bg-gradient-to-b from-[var(--brand-primary)]/20 to-transparent blur-3xl" />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          {/* Section Header */}
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="text-lg text-[var(--text-muted)]">
              {t.services.subtitle}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="surface-card group p-6 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] transition-all duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                  <service.icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="mb-2 font-display text-lg font-semibold">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-sm text-[var(--text-muted)] leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] group-hover:gap-2 transition-all duration-200">
                  {t.common.learnMore}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--bg-subtle)] py-20">
        <div className="container-custom">
          <div className="surface-glass mx-auto max-w-4xl overflow-hidden">
            <div className="relative p-8 sm:p-12 lg:p-16">
              {/* Background decoration */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[var(--brand-primary)]/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-[var(--brand-accent)]/10 blur-3xl" />

              <div className="relative z-10 text-center">
                <h2 className="mb-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">
                  {t.cta.readyToShip}
                </h2>
                <p className="mx-auto mb-8 max-w-xl text-[var(--text-muted)]">
                  {t.cta.getQuoteNow}
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    href={`/${locale}/quote`}
                    className="btn btn-primary btn-lg w-full sm:w-auto"
                  >
                    {t.common.requestQuote}
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-lg w-full sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {t.cta.contactViaWhatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
