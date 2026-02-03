import { Package, FileText, Truck, CheckCircle, ClipboardCheck } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { OrganizationJsonLd, LocalBusinessJsonLd } from "@/components/seo";
import { notFound } from "next/navigation";
import {
  Hero,
  ProofBar,
  MetricsStrip,
  ServiceCard,
  ProcessSteps,
  CaseStudyTeaser,
  FAQ,
  CTASection,
} from "@/components/marketing";
import { services } from "@/lib/data";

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
    { icon: FileText, ...t.process.steps.request },
    { icon: Truck, ...t.process.steps.pickup },
    { icon: Package, ...t.process.steps.process },
    { icon: CheckCircle, ...t.process.steps.delivery },
    { icon: ClipboardCheck, ...t.process.steps.confirm },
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

  return (
    <>
      {/* JSON-LD Structured Data */}
      <OrganizationJsonLd locale={locale as Locale} />
      <LocalBusinessJsonLd locale={locale as Locale} />

      {/* Hero Section */}
      <Hero
        badge={{ icon: Package, text: t.hero.badge }}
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

      {/* Metrics Strip */}
      <MetricsStrip metrics={metrics} />

      {/* Services Section */}
      <section className="section-alt relative py-20 lg:py-28">
        <div className="container-custom relative z-10">
          {/* Section Header */}
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="text-lg text-[var(--text-muted)]">
              {t.services.subtitle}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const serviceData = t.services[service.dictionaryKey];
              return (
                <ServiceCard
                  key={service.slug}
                  icon={service.icon}
                  title={serviceData.title}
                  description={serviceData.shortDesc || serviceData.description}
                  href={`/${locale}/services/${service.slug}`}
                  learnMoreText={t.common.learnMore}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <ProcessSteps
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

      {/* CTA Section */}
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
