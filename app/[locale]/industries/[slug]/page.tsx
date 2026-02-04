import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { CTASection } from "@/components/marketing";
import { ServiceHero } from "@/components/scrollytelling";
import { getIndustryBySlug, getAllIndustrySlugs, industries } from "@/lib/data";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  const locales = ["id", "en"];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

// Long-tail SEO keywords per industry
const industrySeoData: Record<
  string,
  { keywords: { id: string; en: string }; longDesc: { id: string; en: string } }
> = {
  manufacturing: {
    keywords: {
      id: "logistik manufaktur Indonesia, supply chain pabrik, pengiriman bahan baku, distribusi produk industri",
      en: "Indonesia manufacturing logistics, factory supply chain, raw material shipping, industrial product distribution",
    },
    longDesc: {
      id: "Solusi logistik terintegrasi untuk industri manufaktur. Optimasi supply chain dari bahan baku hingga produk jadi.",
      en: "Integrated logistics solutions for manufacturing industry. Supply chain optimization from raw materials to finished products.",
    },
  },
  mining: {
    keywords: {
      id: "logistik pertambangan, pengiriman alat berat Morowali, freight mining equipment, ekspedisi Kalimantan",
      en: "mining logistics Indonesia, heavy equipment shipping Morowali, freight mining equipment, Kalimantan expedition",
    },
    longDesc: {
      id: "Spesialis logistik pertambangan dengan pengalaman pengiriman alat berat ke site terpencil di Indonesia.",
      en: "Mining logistics specialist with experience shipping heavy equipment to remote sites in Indonesia.",
    },
  },
  fmcg: {
    keywords: {
      id: "distribusi FMCG Indonesia, logistik consumer goods, cold chain makanan, supply chain retail",
      en: "Indonesia FMCG distribution, consumer goods logistics, food cold chain, retail supply chain",
    },
    longDesc: {
      id: "Layanan distribusi FMCG dengan coverage nasional. Dukungan cold chain untuk produk makanan dan minuman.",
      en: "FMCG distribution services with national coverage. Cold chain support for food and beverage products.",
    },
  },
  healthcare: {
    keywords: {
      id: "logistik farmasi Indonesia, pengiriman obat cold chain, medical logistics, distribusi alat kesehatan",
      en: "Indonesia pharmaceutical logistics, cold chain medicine shipping, medical logistics, healthcare equipment distribution",
    },
    longDesc: {
      id: "Logistik kesehatan berstandar GDP dengan fasilitas cold chain untuk vaksin dan obat-obatan sensitif.",
      en: "GDP-standard healthcare logistics with cold chain facilities for vaccines and sensitive medicines.",
    },
  },
  ecommerce: {
    keywords: {
      id: "fulfillment center Jakarta, logistik e-commerce, last mile delivery Indonesia, warehouse online shop",
      en: "Jakarta fulfillment center, e-commerce logistics, Indonesia last mile delivery, online shop warehouse",
    },
    longDesc: {
      id: "Solusi fulfillment e-commerce lengkap dari penyimpanan hingga last mile delivery ke seluruh Indonesia.",
      en: "Complete e-commerce fulfillment solutions from storage to last mile delivery across Indonesia.",
    },
  },
  construction: {
    keywords: {
      id: "logistik konstruksi, pengiriman material bangunan, project cargo Indonesia, ekspedisi alat berat",
      en: "construction logistics, building material shipping, Indonesia project cargo, heavy equipment expedition",
    },
    longDesc: {
      id: "Partner logistik terpercaya untuk proyek konstruksi besar. Pengiriman material dan alat berat tepat waktu.",
      en: "Trusted logistics partner for large construction projects. Timely delivery of materials and heavy equipment.",
    },
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  const dict = await getDictionary(locale as Locale);
  const industryData = dict.industries[industry.dictionaryKey];
  const seoData = industrySeoData[slug];
  const keywords = seoData?.keywords[locale as "id" | "en"] || "";
  const longDesc = seoData?.longDesc[locale as "id" | "en"] || industryData.description;

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.co.id";

  return {
    title: `${industryData.title} | UG Cargo - ${locale === "id" ? "Solusi Logistik Industri" : "Industry Logistics Solutions"}`,
    description: longDesc,
    keywords: keywords,
    alternates: {
      canonical: `${baseUrl}/${locale}/industries/${slug}`,
      languages: {
        id: `${baseUrl}/id/industries/${slug}`,
        en: `${baseUrl}/en/industries/${slug}`,
      },
    },
    openGraph: {
      title: industryData.title,
      description: longDesc,
      url: `${baseUrl}/${locale}/industries/${slug}`,
      siteName: "UG Cargo",
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: industryData.title,
      description: longDesc,
    },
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
  const benefits =
    locale === "id"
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
      {/* Kinetic Hero with animated icon decorations */}
      <ServiceHero
        iconName={industry.slug}
        badge={industryData.title}
        title={industryData.title}
        subtitle={industryData.description}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/quote`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
        variant="industry"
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
                {locale === "id" ? "Konsultasi Gratis" : "Free Consultation"}
              </h3>
              <p className="mb-6 text-[var(--text-muted)]">
                {locale === "id"
                  ? "Diskusikan kebutuhan logistik industri Anda dengan tim ahli kami tanpa biaya."
                  : "Discuss your industry logistics needs with our expert team at no cost."}
              </p>
              <div className="space-y-3">
                <Link href={`/${locale}/quote`} className="btn btn-primary btn-md w-full">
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
                  <h3 className="mb-2 font-display text-lg font-semibold">{otherData.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{otherData.shortDesc}</p>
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
          href: `/${locale}/quote`,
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
