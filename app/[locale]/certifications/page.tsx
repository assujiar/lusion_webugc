import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Globe } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero, CTASection } from "@/components/marketing";

interface PageProps {
  params: Promise<{ locale: string }>;
}

const partnerLogos = [
  { key: "iata", logo: "/logos/global_alliances/Iata_official_logo.svg" },
  { key: "wca", logo: "/logos/global_alliances/WCA Family.svg" },
  { key: "wcaworld", logo: "/logos/global_alliances/logo_wcaworld.svg" },
  { key: "alfi", logo: "/logos/global_alliances/ALFI-Logo.svg" },
  { key: "infa", logo: "/logos/global_alliances/INFA-Logo.svg" },
  { key: "igln", logo: "/logos/global_alliances/IGLN-Logo.svg" },
  { key: "jctrans", logo: "/logos/global_alliances/JC Premium-logo.svg" },
  { key: "seajet", logo: "/logos/global_alliances/SEAJET LOGISTICS.svg" },
] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.partners.metadata.title,
    description: dict.partners.metadata.description,
  };
}

export default async function PartnersPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ icon: Globe, text: t.partners.hero.badge }}
        title={t.partners.hero.title}
        subtitle={t.partners.hero.subtitle}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/quote`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
      />

      {/* Partners Grid with Claymorphism + Glassmorphism */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partnerLogos.map(({ key, logo }) => {
              const partnerData = t.partners.items[key];
              return (
                <div
                  key={key}
                  className="group relative rounded-2xl overflow-hidden cursor-default bg-white/5 dark:bg-white/5 backdrop-blur-md shadow-[8px_8px_16px_rgba(0,0,0,0.1),-4px_-4px_12px_rgba(255,255,255,0.1)] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.3),-4px_-4px_12px_rgba(255,255,255,0.05)] border border-white/20 dark:border-white/10 hover:shadow-[12px_12px_24px_rgba(0,0,0,0.15),-6px_-6px_18px_rgba(255,255,255,0.15)] dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.4),-6px_-6px_18px_rgba(255,255,255,0.08)] hover:border-[var(--brand-primary)]/30 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Logo Section */}
                  <div className="aspect-[4/3] relative flex items-center justify-center p-6 bg-gradient-to-br from-white/10 to-transparent">
                    <div className="relative w-full h-16">
                      <Image
                        src={logo}
                        alt={partnerData.fullName}
                        fill
                        className="object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 20vw"
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 pt-0">
                    <h3 className="mb-1 font-display text-lg font-bold">{partnerData.name}</h3>
                    <p className="mb-2 text-xs text-[var(--brand-primary)] font-medium">
                      {partnerData.fullName}
                    </p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {partnerData.description}
                    </p>
                  </div>

                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>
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
              {t.partners.commitment.title}
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              {t.partners.commitment.description}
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
          href: `/${locale}/quote`,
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
