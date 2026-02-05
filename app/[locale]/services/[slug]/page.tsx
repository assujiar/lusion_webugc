import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { CTASection } from "@/components/marketing";
import { ServiceHero } from "@/components/scrollytelling";
import { getServiceBySlug, getAllServiceSlugs, services } from "@/lib/data";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  const locales = ["id", "en"];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

// Long-tail SEO keywords per service
const serviceSeoData: Record<
  string,
  { keywords: { id: string; en: string }; longDesc: { id: string; en: string } }
> = {
  domestic: {
    keywords: {
      id: "jasa pengiriman domestik, ekspedisi kargo Indonesia, angkutan barang antar pulau, freight forwarder lokal, trucking FTL LTL, cargo udara domestik",
      en: "domestic freight Indonesia, inter-island cargo shipping, local freight forwarder, Indonesia logistics, FTL LTL trucking, domestic air cargo",
    },
    longDesc: {
      id: "Distribusi domestik ke seluruh Indonesia via Airfreight, Ocean Freight FCL/LCL, dan Land Transport FTL/LTL. Jangkauan 34 provinsi.",
      en: "Domestic distribution across Indonesia via Airfreight, Ocean Freight FCL/LCL, and Land Transport FTL/LTL. Coverage to 34 provinces.",
    },
  },
  international: {
    keywords: {
      id: "freight forwarder internasional, ekspor impor Indonesia, pengiriman luar negeri, jasa cargo internasional, sea freight, air freight",
      en: "international freight forwarder, Indonesia import export, overseas shipping, international cargo service, sea freight, air freight",
    },
    longDesc: {
      id: "Layanan ekspor impor komprehensif via Air dan Ocean Freight (FCL/LCL). Jaringan agen global ke 150+ negara.",
      en: "Comprehensive export import services via Air and Ocean Freight (FCL/LCL). Global agent network to 150+ countries.",
    },
  },
  "import-dtd": {
    keywords: {
      id: "import borongan, jasa PPJK, customs clearance Jakarta, pengurusan bea cukai, undername import, door to door import",
      en: "all-in import Indonesia, customs broker PPJK, customs clearance Jakarta, import clearance, undername service, door to door import",
    },
    longDesc: {
      id: "Layanan Import Door-to-Door dan Customs Clearance end-to-end. Termasuk Import Borongan (All-in) dengan harga satu paket.",
      en: "Import Door-to-Door and end-to-end Customs Clearance services. Including All-in Import with one-price solution.",
    },
  },
  charter: {
    keywords: {
      id: "charter pesawat kargo, sewa pesawat cargo Indonesia, blockspace cargo, urgent cargo handling, humanitarian logistics",
      en: "aircraft charter cargo, cargo plane rental Indonesia, blockspace cargo, urgent cargo handling, humanitarian logistics",
    },
    longDesc: {
      id: "Solusi aviasi premium: Blockspace untuk jaminan ruang kargo dan Aircraft Charter penuh untuk kebutuhan mendesak.",
      en: "Premium aviation solutions: Blockspace for guaranteed cargo space and full Aircraft Charter for urgent requirements.",
    },
  },
  warehouse: {
    keywords: {
      id: "jasa gudang Jakarta, warehouse logistik, fulfillment center Indonesia, 3PL Indonesia, inventory management",
      en: "Jakarta warehouse services, logistics warehouse, Indonesia fulfillment center, 3PL Indonesia, inventory management",
    },
    longDesc: {
      id: "Layanan 3PL terintegrasi: manajemen inventaris, picking & packing, hingga distribusi akhir ke pelanggan.",
      en: "Integrated 3PL services: inventory management, picking & packing, to final distribution to customers.",
    },
  },
  "project-cargo": {
    keywords: {
      id: "project cargo Indonesia, kirim alat berat, kargo oversized, heavy lift logistics, pengiriman mesin industri",
      en: "project cargo Indonesia, heavy equipment shipping, oversized cargo, heavy lift logistics, industrial machinery transport",
    },
    longDesc: {
      id: "Ahli menangani kargo oversized, alat berat pertambangan, dan komponen infrastruktur dengan survei rute dan pengawalan.",
      en: "Experts in handling oversized cargo, mining heavy equipment, and infrastructure components with route surveys and escorting.",
    },
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const dict = await getDictionary(locale as Locale);
  const serviceData = dict.services[service.dictionaryKey];
  const seoData = serviceSeoData[slug];
  const keywords = seoData?.keywords[locale as "id" | "en"] || "";
  const longDesc = seoData?.longDesc[locale as "id" | "en"] || serviceData.description;

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.co.id";

  return {
    title: `${serviceData.title} | UG Cargo - ${locale === "id" ? "Freight Forwarder Terpercaya" : "Trusted Freight Forwarder"}`,
    description: longDesc,
    keywords: keywords,
    alternates: {
      canonical: `${baseUrl}/${locale}/services/${slug}`,
      languages: {
        id: `${baseUrl}/id/services/${slug}`,
        en: `${baseUrl}/en/services/${slug}`,
      },
    },
    openGraph: {
      title: serviceData.title,
      description: longDesc,
      url: `${baseUrl}/${locale}/services/${slug}`,
      siteName: "UG Cargo",
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: serviceData.title,
      description: longDesc,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);
  const serviceData = t.services[service.dictionaryKey];
  const Icon = service.icon;

  // Get other services for "Also see" section
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Kinetic Hero with animated icon decorations */}
      <ServiceHero
        iconName={service.slug}
        badge={serviceData.title}
        title={serviceData.title}
        subtitle={serviceData.description}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/quote`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
        variant="service"
      />

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Features List */}
            <div>
              <h2 className="mb-6 font-display text-2xl font-extrabold sm:text-3xl">
                {locale === "id" ? "Fitur Layanan" : "Service Features"}
              </h2>
              <ul className="space-y-4">
                {serviceData.features?.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-[var(--text-secondary)]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Info Card */}
            <div className="surface-card p-8">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="mb-4 font-display text-xl font-bold">
                {locale === "id" ? "Hubungi Kami" : "Contact Us"}
              </h3>
              <p className="mb-6 text-[var(--text-muted)]">
                {locale === "id"
                  ? "Dapatkan penawaran khusus untuk layanan ini. Tim kami siap membantu Anda."
                  : "Get a special quote for this service. Our team is ready to assist you."}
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

      {/* Other Services */}
      <section className="section-alt relative py-20 lg:py-28">
        <div className="container-custom relative z-10">
          <h2 className="mb-8 font-display text-2xl font-extrabold sm:text-3xl">
            {locale === "id" ? "Layanan Lainnya" : "Other Services"}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((otherService) => {
              const otherData = t.services[otherService.dictionaryKey];
              const OtherIcon = otherService.icon;
              return (
                <Link
                  key={otherService.slug}
                  href={`/${locale}/services/${otherService.slug}`}
                  className="surface-card group p-6 transition-all duration-300"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] transition-all duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                    <OtherIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold">{otherData.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    {otherData.shortDesc || otherData.description}
                  </p>
                </Link>
              );
            })}
          </div>
          <div className="mt-8">
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-2 text-[var(--brand-primary)] font-medium hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.common.backTo} {t.common.services}
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title={t.cta.readyToShip}
        description={t.cta.getQuoteNow}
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
