import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { OrganizationJsonLd, LocalBusinessJsonLd } from "@/components/seo";
import { notFound } from "next/navigation";
import {
  ProofBar,
  CaseStudyTeaser,
  FAQ,
} from "@/components/marketing";
import {
  HeroCinematic,
  ProcessCinematic,
  MetricsCinematic,
  ServicesSectionCinematic,
  CTACinematic,
} from "@/components/cinematic";
import { services } from "@/lib/data";

// Icon name mapping for services
const serviceIconNames: Record<string, string> = {
  domestic: "Package",
  international: "Globe",
  warehouse: "Warehouse",
  consultation: "Phone",
};

// Icon names for process steps
const processIconNames = {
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

  // Metrics
  const metrics = [
    { value: "50K", suffix: "+", label: t.metrics.shipments },
    { value: "150", suffix: "+", label: t.metrics.countries },
    { value: "500", suffix: "+", label: t.metrics.clients },
    { value: "98", suffix: "%", label: t.metrics.onTime },
  ];

  // Process steps
  const processSteps = [
    { iconName: processIconNames.request, ...t.process.steps.request },
    { iconName: processIconNames.pickup, ...t.process.steps.pickup },
    { iconName: processIconNames.process, ...t.process.steps.process },
    { iconName: processIconNames.delivery, ...t.process.steps.delivery },
    { iconName: processIconNames.confirm, ...t.process.steps.confirm },
  ];

  // Case studies
  const caseStudies = [
    {
      id: "retail",
      ...t.caseStudies.items.retailClient,
      href: `/${locale}/case-studies/retail`,
    },
    {
      id: "manufacturing",
      ...t.caseStudies.items.manufacturingClient,
      href: `/${locale}/case-studies/manufacturing`,
    },
    {
      id: "healthcare",
      ...t.caseStudies.items.healthcareClient,
      href: `/${locale}/case-studies/healthcare`,
    },
  ];

  // FAQ items
  const faqItems = Object.values(t.faq.items).map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  // Prepare services for the cinematic section
  const cinematicServices = services.map((service) => {
    const serviceData = t.services[service.dictionaryKey];
    return {
      iconName: serviceIconNames[service.slug] || "Package",
      title: serviceData.title,
      description: serviceData.shortDesc || serviceData.description,
      href: `/${locale}/services/${service.slug}`,
    };
  });

  return (
    <>
      {/* JSON-LD Structured Data */}
      <OrganizationJsonLd locale={locale as Locale} />
      <LocalBusinessJsonLd locale={locale as Locale} />

      {/* Cinematic Hero Section */}
      <HeroCinematic
        badge={{ iconName: "Package", text: t.hero.badge }}
        title={t.hero.title.split(" ").slice(2).join(" ")}
        titleHighlight={t.hero.titleHighlight}
        subtitle={t.hero.subtitle}
        primaryCta={{
          text: t.hero.cta.primary,
          href: `/${locale}/contact`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
      />

      {/* Proof Bar */}
      <ProofBar title={t.proofBar.title} certifications={certifications} />

      {/* Cinematic Metrics Section */}
      <MetricsCinematic metrics={metrics} />

      {/* Cinematic Services Section */}
      <ServicesSectionCinematic
        title={t.services.title}
        subtitle={t.services.subtitle}
        services={cinematicServices}
        learnMoreText={t.common.learnMore}
      />

      {/* Cinematic Process Section */}
      <ProcessCinematic
        title={t.process.title}
        subtitle={t.process.subtitle}
        steps={processSteps}
      />

      {/* Case Study Teaser */}
      <div className="section-alt relative">
        <CaseStudyTeaser
          title={t.caseStudies.title}
          subtitle={t.caseStudies.subtitle}
          caseStudies={caseStudies}
          viewAllText={t.caseStudies.viewAll}
          viewAllHref={`/${locale}/case-studies`}
        />
      </div>

      {/* FAQ */}
      <FAQ
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        items={faqItems}
      />

      {/* Cinematic CTA Section */}
      <CTACinematic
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
      />
    </>
  );
}
