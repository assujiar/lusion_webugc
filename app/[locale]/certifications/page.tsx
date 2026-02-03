import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Award, Shield, BadgeCheck, Plane, FileCheck } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero, CTASection } from "@/components/marketing";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.certifications.metadata.title,
    description: dict.certifications.metadata.description,
  };
}

export default async function CertificationsPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  const certifications = [
    { key: "iso9001", icon: Shield },
    { key: "iso14001", icon: BadgeCheck },
    { key: "iata", icon: Plane },
    { key: "aeo", icon: FileCheck },
    { key: "gdp", icon: Award },
  ] as const;

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ icon: Award, text: t.certifications.hero.badge }}
        title={t.certifications.hero.title}
        subtitle={t.certifications.hero.subtitle}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/contact`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
      />

      {/* Certifications Grid */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map(({ key, icon: Icon }) => {
              const certData = t.certifications.items[key];
              return (
                <div key={key} className="surface-card p-6 lg:p-8">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-1 font-display text-xl font-bold">
                    {certData.name}
                  </h3>
                  <p className="mb-3 text-sm text-[var(--brand-primary)] font-medium">
                    {certData.issuer}
                  </p>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {certData.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="section-alt relative py-20 lg:py-28">
        <div className="container-custom relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl font-extrabold sm:text-4xl">
              {t.certifications.commitment.title}
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              {t.certifications.commitment.description}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title={t.cta.readyToShip}
        description={t.cta.getQuoteNow}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/contact`,
        }}
        secondaryCta={{
          text: t.cta.contactViaWhatsapp,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
        variant="glass"
      />
    </>
  );
}
