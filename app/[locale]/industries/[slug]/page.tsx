import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero, CTASection } from "@/components/marketing";
import { getIndustryBySlug, getAllIndustrySlugs, industries } from "@/lib/data";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  const locales = ["id", "en"];
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  const dict = await getDictionary(locale as Locale);
  const industryData = dict.industries[industry.dictionaryKey];
  return {
    title: industryData.title,
    description: industryData.description,
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const industry = getIndustryBySlug(slug);
  if (!industry) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);
  const industryData = t.industries[industry.dictionaryKey];
  const Icon = industry.icon;

  // Get other industries for "Also see" section
  const otherIndustries = industries.filter((i) => i.slug !== slug).slice(0, 3);

  // Industry-specific benefits (placeholder data)
  const benefits = locale === "id"
    ? [
        "Tim khusus dengan pemahaman mendalam tentang industri Anda",
        "Solusi logistik yang disesuaikan dengan kebutuhan spesifik",
        "Kepatuhan terhadap regulasi dan standar industri",
        "Teknologi tracking dan reporting yang terintegrasi",
        "Dukungan pelanggan 24/7 untuk kebutuhan mendesak",
      ]
    : [
        "Dedicated team with deep understanding of your industry",
        "Logistics solutions customized to specific needs",
        "Compliance with industry regulations and standards",
        "Integrated tracking and reporting technology",
        "24/7 customer support for urgent needs",
      ];

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ icon: Icon, text: industryData.title }}
        title={industryData.title}
        subtitle={industryData.description}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/contact`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
        align="left"
      />

      {/* Benefits Section */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-display text-2xl font-extrabold sm:text-3xl">
                {locale === "id"
                  ? `Mengapa UGC untuk ${industryData.title}?`
                  : `Why UGC for ${industryData.title}?`}
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    <span className="text-[var(--text-secondary)]">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Card */}
            <div className="surface-card p-8">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="mb-4 font-display text-xl font-bold">
                {locale === "id"
                  ? "Konsultasi Gratis"
                  : "Free Consultation"}
              </h3>
              <p className="mb-6 text-[var(--text-muted)]">
                {locale === "id"
                  ? "Diskusikan kebutuhan logistik industri Anda dengan tim ahli kami tanpa biaya."
                  : "Discuss your industry logistics needs with our expert team at no cost."}
              </p>
              <div className="space-y-3">
                <Link
                  href={`/${locale}/contact`}
                  className="btn btn-primary btn-md w-full"
                >
                  {t.common.requestQuote}
                </Link>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-md w-full"
                >
                  {t.cta.contactViaWhatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Industries */}
      <section className="section-alt relative py-20 lg:py-28">
        <div className="container-custom relative z-10">
          <h2 className="mb-8 font-display text-2xl font-extrabold sm:text-3xl">
            {locale === "id" ? "Industri Lainnya" : "Other Industries"}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherIndustries.map((otherIndustry) => {
              const otherData = t.industries[otherIndustry.dictionaryKey];
              const OtherIcon = otherIndustry.icon;
              return (
                <Link
                  key={otherIndustry.slug}
                  href={`/${locale}/industries/${otherIndustry.slug}`}
                  className="surface-card group p-6 transition-all duration-300"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)] transition-all duration-300 group-hover:bg-[var(--brand-accent)] group-hover:text-white">
                    <OtherIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold">
                    {otherData.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    {otherData.shortDesc}
                  </p>
                </Link>
              );
            })}
          </div>
          <div className="mt-8">
            <Link
              href={`/${locale}/industries`}
              className="inline-flex items-center gap-2 text-[var(--brand-accent)] font-medium hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.common.backTo} {t.common.industries}
            </Link>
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
      />
    </>
  );
}
