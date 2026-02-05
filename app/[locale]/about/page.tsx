import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Target, Eye, Lightbulb, Users, Shield } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero, MetricsStrip, CTASection, PartnerLogos } from "@/components/marketing";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.about.metadata.title,
    description: dict.about.metadata.description,
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  const metrics = [
    { value: "25", suffix: "+", label: locale === "id" ? "Tahun Pengalaman" : "Years Experience" },
    { value: "8", suffix: "+", label: locale === "id" ? "Jaringan Global" : "Global Networks" },
    { value: "150", suffix: "+", label: locale === "id" ? "Negara Tujuan" : "Countries" },
    { value: "34", label: locale === "id" ? "Provinsi" : "Provinces" },
  ];

  const values = [
    { icon: Shield, ...t.about.values.integrity },
    { icon: Target, ...t.about.values.excellence },
    { icon: Lightbulb, ...t.about.values.innovation },
    { icon: Users, ...t.about.values.partnership },
  ];

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ text: t.about.hero.badge }}
        title={t.about.hero.title}
        subtitle={t.about.hero.subtitle}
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

      {/* Metrics */}
      <MetricsStrip metrics={metrics} />

      {/* Our Story */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-display text-3xl font-extrabold sm:text-4xl">
                {t.about.story.title}
              </h2>
              <p className="mb-4 text-[var(--text-secondary)] leading-relaxed">
                {t.about.story.content}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {t.about.story.content2}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Vision */}
              <div className="surface-card p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{t.about.vision.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{t.about.vision.content}</p>
              </div>
              {/* Mission */}
              <div className="surface-card p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{t.about.mission.title}</h3>
                <ul className="space-y-1 text-sm text-[var(--text-muted)]">
                  {t.about.mission.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--brand-accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-alt relative py-20 lg:py-28">
        <div className="container-custom relative z-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl">
              {t.about.values.title}
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, idx) => (
              <div key={idx} className="surface-card p-6 text-center">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <PartnerLogos
        title={t.globalAlliances.title}
        description={t.globalAlliances.description}
        tagline={t.globalAlliances.tagline}
      />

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
