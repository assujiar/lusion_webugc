import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero, IndustryCard, CTASection } from "@/components/marketing";
import { industries } from "@/lib/data";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.industries.title,
    description: dict.industries.subtitle,
  };
}

export default async function IndustriesPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ text: t.common.industries }}
        title={t.industries.title}
        subtitle={t.industries.subtitle}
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

      {/* Industries Grid */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const industryData = t.industries[industry.dictionaryKey];
              return (
                <IndustryCard
                  key={industry.slug}
                  icon={industry.icon}
                  title={industryData.title}
                  description={industryData.shortDesc}
                  href={`/${locale}/industries/${industry.slug}`}
                  learnMoreText={t.common.learnMore}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us for Your Industry */}
      <section className="section-alt relative py-20 lg:py-28">
        <div className="container-custom relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl font-extrabold sm:text-4xl">
              {locale === "id"
                ? "Mengapa Bisnis Anda Butuh Partner Logistik Spesialis?"
                : "Why Does Your Business Need a Specialist Logistics Partner?"}
            </h2>
            <p className="mb-8 text-lg text-[var(--text-muted)]">
              {locale === "id"
                ? "Setiap industri memiliki kebutuhan logistik yang unik. Tim kami memahami regulasi, waktu kritis, dan standar kualitas yang dibutuhkan industri Anda."
                : "Every industry has unique logistics needs. Our team understands the regulations, critical timelines, and quality standards your industry requires."}
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="surface-card p-6">
                <div className="mb-3 font-display text-3xl font-black text-[var(--brand-primary)]">
                  15+
                </div>
                <p className="text-sm text-[var(--text-muted)]">
                  {locale === "id" ? "Tahun Pengalaman" : "Years Experience"}
                </p>
              </div>
              <div className="surface-card p-6">
                <div className="mb-3 font-display text-3xl font-black text-[var(--brand-primary)]">
                  6
                </div>
                <p className="text-sm text-[var(--text-muted)]">
                  {locale === "id" ? "Industri Spesialisasi" : "Industry Specializations"}
                </p>
              </div>
              <div className="surface-card p-6">
                <div className="mb-3 font-display text-3xl font-black text-[var(--brand-primary)]">
                  500+
                </div>
                <p className="text-sm text-[var(--text-muted)]">
                  {locale === "id" ? "Klien Industri" : "Industry Clients"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title={t.cta.consultation.title}
        description={t.cta.consultation.description}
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
