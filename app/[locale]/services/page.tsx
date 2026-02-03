import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero, ServiceCard, ProcessSteps, FAQ, CTASection } from "@/components/marketing";
import { services } from "@/lib/data";
import { FileText, Truck, Package, CheckCircle, ClipboardCheck } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.services.title,
    description: dict.services.subtitle,
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  const processSteps = [
    { icon: FileText, ...t.process.steps.request },
    { icon: Truck, ...t.process.steps.pickup },
    { icon: Package, ...t.process.steps.process },
    { icon: CheckCircle, ...t.process.steps.delivery },
    { icon: ClipboardCheck, ...t.process.steps.confirm },
  ];

  const faqItems = Object.values(t.faq.items).map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ text: t.common.services }}
        title={t.services.title}
        subtitle={t.services.subtitle}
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

      {/* Services Grid */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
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
      <div className="bg-[var(--bg-subtle)]">
        <ProcessSteps
          title={t.process.title}
          subtitle={t.process.subtitle}
          steps={processSteps}
        />
      </div>

      {/* FAQ */}
      <FAQ
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        items={faqItems}
      />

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
