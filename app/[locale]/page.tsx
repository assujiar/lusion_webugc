import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { OrganizationJsonLd, LocalBusinessJsonLd } from "@/components/seo";
import { notFound } from "next/navigation";
import { ProofBar, FAQ, GlobalAlliances } from "@/components/marketing";
import { CTACinematic } from "@/components/cinematic";
import {
  HeroCinematicV2,
  JourneyTimeline,
  GamifiedMetrics,
  ServicesTeaser,
  CaseStudiesCarousel,
  StickyCTA,
} from "@/components/scrollytelling";
import { services } from "@/lib/data";

// Icon name mapping for services
const serviceIconNames: Record<string, string> = {
  domestic: "Package",
  international: "Globe",
  "import-dtd": "FileCheck",
  charter: "Plane",
  warehouse: "Warehouse",
  "project-cargo": "Container",
};

// Image mapping for services
const serviceImages: Record<string, string> = {
  domestic: "/images/services/domestics.webp",
  international: "/images/services/internationalfreight.webp",
  "import-dtd": "/images/services/importdtd.webp",
  charter: "/images/services/blocspace.webp",
  warehouse: "/images/services/warehousing.webp",
  "project-cargo": "/images/services/projectcargo.webp",
};

// Icon names for journey steps
const journeyIconNames = {
  request: "FileText",
  pickup: "Truck",
  process: "Package",
  delivery: "CheckCircle",
  confirm: "ClipboardCheck",
};

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  // Certifications for ProofBar
  const certifications = [
    { id: "iso9001", name: t.proofBar.certifications.iso9001, icon: "shield" as const },
    { id: "iata", name: t.proofBar.certifications.iata, icon: "award" as const },
    { id: "customs", name: t.proofBar.certifications.customs, icon: "badge" as const },
    { id: "insurance", name: t.proofBar.certifications.insurance, icon: "check" as const },
  ];

  // Metrics with enhanced data for gamification
  const metrics = [
    {
      value: "50K",
      suffix: "+",
      label: t.metrics.shipments,
      icon: "shipments" as const,
      trend: 12,
      chartData: [30, 45, 60, 55, 70, 65, 80, 75, 90, 85],
    },
    {
      value: "150",
      suffix: "+",
      label: t.metrics.countries,
      icon: "countries" as const,
      trend: 8,
      chartData: [40, 50, 55, 60, 70, 80, 90, 100, 120, 150],
    },
    {
      value: "500",
      suffix: "+",
      label: t.metrics.clients,
      icon: "clients" as const,
      trend: 15,
      chartData: [100, 150, 200, 250, 300, 350, 400, 420, 480, 500],
    },
    {
      value: "98",
      suffix: "%",
      label: t.metrics.onTime,
      icon: "onTime" as const,
      trend: 2,
      chartData: [92, 94, 95, 96, 97, 97, 98, 98, 98, 98],
    },
  ];

  // Journey steps for scrollytelling timeline
  const journeySteps = [
    {
      iconName: journeyIconNames.request,
      title: t.process.steps.request.title,
      description: t.process.steps.request.description,
      label: "Origin",
    },
    {
      iconName: journeyIconNames.pickup,
      title: t.process.steps.pickup.title,
      description: t.process.steps.pickup.description,
    },
    {
      iconName: journeyIconNames.process,
      title: t.process.steps.process.title,
      description: t.process.steps.process.description,
    },
    {
      iconName: journeyIconNames.delivery,
      title: t.process.steps.delivery.title,
      description: t.process.steps.delivery.description,
    },
    {
      iconName: journeyIconNames.confirm,
      title: t.process.steps.confirm.title,
      description: t.process.steps.confirm.description,
      label: "Destination",
    },
  ];

  // Case studies with enhanced data
  const caseStudies = [
    {
      id: "retail",
      company: t.caseStudies.items.retailClient.company,
      industry: t.caseStudies.items.retailClient.industry,
      quote: t.caseStudies.items.retailClient.quote,
      author: locale === "id" ? "Direktur Operasional" : "Operations Director",
      role: t.caseStudies.items.retailClient.company,
      metric: {
        value: "30%",
        label: t.caseStudies.items.retailClient.result,
      },
      href: `/${locale}/case-studies/retail`,
    },
    {
      id: "manufacturing",
      company: t.caseStudies.items.manufacturingClient.company,
      industry: t.caseStudies.items.manufacturingClient.industry,
      quote: t.caseStudies.items.manufacturingClient.quote,
      author: locale === "id" ? "Manajer Rantai Pasok" : "Supply Chain Manager",
      role: t.caseStudies.items.manufacturingClient.company,
      metric: {
        value: "0",
        label: t.caseStudies.items.manufacturingClient.result,
      },
      href: `/${locale}/case-studies/manufacturing`,
    },
    {
      id: "healthcare",
      company: t.caseStudies.items.healthcareClient.company,
      industry: t.caseStudies.items.healthcareClient.industry,
      quote: t.caseStudies.items.healthcareClient.quote,
      author: locale === "id" ? "Kepala Logistik" : "Logistics Head",
      role: t.caseStudies.items.healthcareClient.company,
      metric: {
        value: "100%",
        label: t.caseStudies.items.healthcareClient.result,
      },
      href: `/${locale}/case-studies/healthcare`,
    },
  ];

  // FAQ items
  const faqItems = Object.values(t.faq.items).map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  // Services with enhanced data for flip cards
  const serviceStats: Record<string, { value: string; label: string }> = {
    domestic: { value: "34", label: "Provinces" },
    international: { value: "150+", label: "Countries" },
    "import-dtd": { value: "99%", label: "Clearance rate" },
    charter: { value: "24/7", label: "Availability" },
    warehouse: { value: "10K+", label: "sqm capacity" },
    "project-cargo": { value: "500+", label: "Tons handled" },
  };

  const cinematicServices = services.map((service) => {
    const serviceData = t.services[service.dictionaryKey];
    const stat = serviceStats[service.slug] || { value: "100%", label: "Success rate" };
    return {
      iconName: serviceIconNames[service.slug] || "Package",
      title: serviceData.title,
      description: serviceData.shortDesc || serviceData.description,
      href: `/${locale}/services/${service.slug}`,
      features: serviceData.features || [],
      stat,
      image: serviceImages[service.slug],
    };
  });

  // Dynamic taglines for hero
  const taglines = [
    locale === "id" ? "Dari Origin ke Destination" : "From Origin to Destination",
    locale === "id" ? "Logistik Tanpa Batas" : "Seamless Logistics",
    locale === "id" ? "Jangkauan Global" : "Global Reach",
    locale === "id" ? "Presisi & Kecepatan" : "Precision & Speed",
  ];

  return (
    <>
      {/* JSON-LD Structured Data */}
      <OrganizationJsonLd locale={locale as Locale} />
      <LocalBusinessJsonLd locale={locale as Locale} />

      {/* Hero Cinematic V2 - Enhanced with scrollytelling */}
      <HeroCinematicV2
        badge={{ iconName: "Package", text: t.hero.badge }}
        title={t.hero.title.split(" ").slice(2).join(" ")}
        titleHighlight={t.hero.titleHighlight}
        subtitle={t.hero.subtitle}
        primaryCta={{
          text: t.hero.cta.primary,
          href: `/${locale}/quote`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
        taglines={taglines}
      />

      {/* Proof Bar */}
      <ProofBar title={t.proofBar.title} certifications={certifications} />

      {/* Global Alliances Section */}
      <GlobalAlliances
        title={t.globalAlliances.title}
        description={t.globalAlliances.description}
        networks={t.globalAlliances.networks}
        impact={t.globalAlliances.impact}
        tagline={t.globalAlliances.tagline}
      />

      {/* Gamified Metrics - Dashboard mini style */}
      <GamifiedMetrics
        metrics={metrics}
        title={locale === "id" ? "Dampak Nyata" : "Real Impact"}
        subtitle={
          locale === "id"
            ? "Angka yang berbicara tentang keandalan kami"
            : "Numbers that speak to our reliability"
        }
      />

      {/* Services Teaser - 3D flip cards */}
      <ServicesTeaser
        title={t.services.title}
        subtitle={t.services.subtitle}
        services={cinematicServices}
        learnMoreText={t.common.learnMore}
      />

      {/* Journey Timeline - Scrollytelling */}
      <JourneyTimeline
        title={t.process.title}
        subtitle={t.process.subtitle}
        steps={journeySteps}
        originLabel={locale === "id" ? "Asal" : "Origin"}
        destinationLabel={locale === "id" ? "Tujuan" : "Destination"}
      />

      {/* Case Studies Carousel */}
      <div className="section-alt">
        <CaseStudiesCarousel
          title={t.caseStudies.title}
          subtitle={t.caseStudies.subtitle}
          caseStudies={caseStudies}
          viewAllText={t.caseStudies.viewAll}
          viewAllHref={`/${locale}/case-studies`}
        />
      </div>

      {/* FAQ */}
      <FAQ title={t.faq.title} subtitle={t.faq.subtitle} items={faqItems} />

      {/* Cinematic CTA Section */}
      <CTACinematic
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

      {/* Sticky CTA - Appears after scrolling */}
      <StickyCTA
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/quote`,
        }}
        secondaryCta={{
          text: t.common.whatsapp,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
      />
    </>
  );
}
