import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { routes } from "@/lib/data/routes";
import { Hero } from "@/components/marketing";
import { HeroGlobeWrapper } from "@/components/hero/HeroGlobeWrapper";
import { RouteSearch } from "@/components/routes";
import { RoutesGrid } from "./routes-grid";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.routes.metadata.title,
    description: dict.routes.metadata.description,
  };
}

export default async function RoutesPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  // Prepare routes with translations
  const routesWithTranslations = routes.map((route) => {
    const routeData = t.routes.items[route.dictionaryKey as keyof typeof t.routes.items];
    return {
      ...route,
      title: routeData?.title || `${route.origin.city} to ${route.destination.city}`,
      description: routeData?.description || "",
    };
  });

  // Region filters
  const regionFilters = [
    { id: "all", label: t.routes.filters.all },
    { id: "domestic", label: t.routes.filters.domestic },
    { id: "asia", label: t.routes.filters.asia },
    { id: "europe", label: t.routes.filters.europe },
    { id: "americas", label: t.routes.filters.americas },
    { id: "middle-east", label: t.routes.filters.middleEast },
  ];

  // Transport mode filters
  const modeFilters = [
    { id: "all", label: t.routes.filters.all },
    { id: "air", label: t.routes.filters.air },
    { id: "sea", label: t.routes.filters.sea },
    { id: "land", label: t.routes.filters.land },
  ];

  return (
    <>
      {/* Hero with Globe Background */}
      <Hero
        badge={{ text: t.routes.hero.badge }}
        title={t.routes.hero.title}
        subtitle={t.routes.hero.subtitle}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/quote`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
        backgroundSlot={<HeroGlobeWrapper />}
      />

      {/* Search Section */}
      <section className="py-8 lg:py-12 border-b border-[var(--border-default)]">
        <div className="container-custom">
          <RouteSearch
            routes={routesWithTranslations}
            locale={locale}
            placeholder={
              locale === "id"
                ? "Cari rute berdasarkan kota atau negara..."
                : "Search routes by city or country..."
            }
            noResultsText={locale === "id" ? "Tidak ada rute ditemukan" : "No routes found"}
            popularRoutesText={t.routes.labels.popular}
          />
        </div>
      </section>

      {/* Routes Grid with Filters */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <RoutesGrid
            locale={locale}
            routes={routesWithTranslations}
            regionFilters={regionFilters}
            modeFilters={modeFilters}
            labels={{
              transitTime: t.routes.labels.transitTime,
              frequency: t.routes.labels.frequency,
              express: t.routes.labels.express,
              standard: t.routes.labels.standard,
              economy: t.routes.labels.economy,
              featured: t.routes.labels.featured,
              popular: t.routes.labels.popular,
              viewDetails: t.routes.labels.viewDetails,
              from: t.routes.labels.from,
              to: t.routes.labels.to,
              transportMode: t.routes.filters.transportMode,
              air: t.routes.filters.air,
              sea: t.routes.filters.sea,
              land: t.routes.filters.land,
            }}
          />
        </div>
      </section>
    </>
  );
}
