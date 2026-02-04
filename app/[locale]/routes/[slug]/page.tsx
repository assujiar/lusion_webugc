import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { routes, getRouteBySlug, routeRegions } from "@/lib/data/routes";
import { RouteDetail } from "./route-detail";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const locales = ["en", "id"];
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      locale,
      slug: route.slug,
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};

  const route = getRouteBySlug(slug);
  if (!route) return {};

  const dict = await getDictionary(locale as Locale);
  const routeData = dict.routes.items[route.dictionaryKey as keyof typeof dict.routes.items];

  return {
    title: `${routeData?.title || `${route.origin.city} to ${route.destination.city}`} - UGC Cargo`,
    description: routeData?.description || "",
  };
}

export default async function RoutePage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const route = getRouteBySlug(slug);
  if (!route) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);
  const routeData = t.routes.items[route.dictionaryKey as keyof typeof t.routes.items];

  // Get related routes (same region, excluding current)
  const relatedRoutes = routes
    .filter((r) => {
      // Same destination country or same region
      if (r.slug === slug) return false;
      if (r.destination.countryCode === route.destination.countryCode) return true;
      // Check if in same region
      for (const region of routeRegions) {
        if (
          region.countries.includes(route.destination.countryCode) &&
          region.countries.includes(r.destination.countryCode)
        ) {
          return true;
        }
      }
      return false;
    })
    .slice(0, 3)
    .map((r) => ({
      ...r,
      title:
        t.routes.items[r.dictionaryKey as keyof typeof t.routes.items]?.title ||
        `${r.origin.city} to ${r.destination.city}`,
      description:
        t.routes.items[r.dictionaryKey as keyof typeof t.routes.items]?.description || "",
    }));

  return (
    <RouteDetail
      route={route}
      title={routeData?.title || `${route.origin.city} to ${route.destination.city}`}
      description={routeData?.description || ""}
      locale={locale}
      relatedRoutes={relatedRoutes}
      translations={{
        overview: t.routes.detail.overview,
        transitTimes: t.routes.detail.transitTimes,
        transportModes: t.routes.detail.transportModes,
        serviceLevels: t.routes.detail.serviceLevels,
        portInfo: t.routes.detail.portInfo,
        originPort: t.routes.detail.originPort,
        destinationPort: t.routes.detail.destinationPort,
        originAirport: t.routes.detail.originAirport,
        destinationAirport: t.routes.detail.destinationAirport,
        relatedRoutes: t.routes.detail.relatedRoutes,
        backToRoutes: t.routes.detail.backToRoutes,
        express: t.routes.labels.express,
        standard: t.routes.labels.standard,
        economy: t.routes.labels.economy,
        frequency: t.routes.labels.frequency,
        from: t.routes.labels.from,
        to: t.routes.labels.to,
        viewDetails: t.routes.labels.viewDetails,
        requestQuote: t.routes.labels.requestQuote,
        air: t.routes.filters.air,
        sea: t.routes.filters.sea,
        land: t.routes.filters.land,
      }}
    />
  );
}
