/**
 * Route Types for Interactive Route Explorer
 * Phase 7: Programmatic SEO
 */

export type ServiceType = "international" | "domestic" | "project" | "warehouse";
export type RouteStatus = "active" | "inactive" | "seasonal";

export interface Route {
  id: string;
  slug: string;

  // Route details
  service_type: ServiceType;
  origin_city: string;
  origin_country: string;
  origin_code?: string;
  destination_city: string;
  destination_country: string;
  destination_code?: string;

  // Coordinates for map
  origin_lat?: number;
  origin_lng?: number;
  destination_lat?: number;
  destination_lng?: number;

  // Route metadata
  distance_km?: number;
  avg_transit_days_min?: number;
  avg_transit_days_max?: number;
  avg_cost_min?: number;
  avg_cost_max?: number;
  currency: string;

  // Demand and rating
  demand_score: number;
  reliability_score: number;

  // Content
  title_en?: string;
  title_id?: string;
  description_en?: string;
  description_id?: string;
  notes_en?: string;
  notes_id?: string;

  // Media
  image_url?: string;

  // SEO
  meta_title_en?: string;
  meta_title_id?: string;
  meta_description_en?: string;
  meta_description_id?: string;
  keywords: string[];

  // Status
  status: RouteStatus;
  featured: boolean;

  // Timestamps
  created_at: string;
  updated_at: string;
}

export interface LocalizedRoute {
  id: string;
  slug: string;
  serviceType: ServiceType;
  origin: {
    city: string;
    country: string;
    code?: string;
    lat?: number;
    lng?: number;
  };
  destination: {
    city: string;
    country: string;
    code?: string;
    lat?: number;
    lng?: number;
  };
  distanceKm?: number;
  transitDays?: {
    min?: number;
    max?: number;
  };
  cost?: {
    min?: number;
    max?: number;
    currency: string;
  };
  demandScore: number;
  reliabilityScore: number;
  title?: string;
  description?: string;
  notes?: string;
  imageUrl?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords: string[];
  status: RouteStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Transform database route to localized route
 */
export function localizeRoute(route: Route, locale: string): LocalizedRoute {
  const isId = locale === "id";

  return {
    id: route.id,
    slug: route.slug,
    serviceType: route.service_type,
    origin: {
      city: route.origin_city,
      country: route.origin_country,
      code: route.origin_code,
      lat: route.origin_lat,
      lng: route.origin_lng,
    },
    destination: {
      city: route.destination_city,
      country: route.destination_country,
      code: route.destination_code,
      lat: route.destination_lat,
      lng: route.destination_lng,
    },
    distanceKm: route.distance_km,
    transitDays: {
      min: route.avg_transit_days_min,
      max: route.avg_transit_days_max,
    },
    cost: {
      min: route.avg_cost_min,
      max: route.avg_cost_max,
      currency: route.currency,
    },
    demandScore: route.demand_score,
    reliabilityScore: route.reliability_score,
    title: isId ? route.title_id : route.title_en,
    description: isId ? route.description_id : route.description_en,
    notes: isId ? route.notes_id : route.notes_en,
    imageUrl: route.image_url,
    metaTitle: isId ? route.meta_title_id : route.meta_title_en,
    metaDescription: isId ? route.meta_description_id : route.meta_description_en,
    keywords: route.keywords,
    status: route.status,
    featured: route.featured,
    createdAt: route.created_at,
    updatedAt: route.updated_at,
  };
}

/**
 * Generate route display name
 */
export function getRouteDisplayName(route: LocalizedRoute, locale: string): string {
  const isId = locale === "id";
  const from = route.origin.city;
  const to = route.destination.city;

  return isId ? `${from} ke ${to}` : `${from} to ${to}`;
}

/**
 * Format cost range
 */
export function formatCostRange(route: LocalizedRoute, locale: string): string {
  if (!route.cost?.min || !route.cost?.max) return "-";

  const formatter = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US", {
    style: "currency",
    currency: route.cost.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return `${formatter.format(route.cost.min)} - ${formatter.format(route.cost.max)}`;
}

/**
 * Format transit time
 */
export function formatTransitTime(route: LocalizedRoute, locale: string): string {
  if (!route.transitDays?.min || !route.transitDays?.max) return "-";

  const isId = locale === "id";
  const dayText = isId ? "hari" : "days";

  if (route.transitDays.min === route.transitDays.max) {
    return `${route.transitDays.min} ${dayText}`;
  }

  return `${route.transitDays.min}-${route.transitDays.max} ${dayText}`;
}

/**
 * Get service type label
 */
export function getServiceTypeLabel(type: ServiceType, locale: string): string {
  const labels: Record<ServiceType, { en: string; id: string }> = {
    international: { en: "International", id: "Internasional" },
    domestic: { en: "Domestic", id: "Domestik" },
    project: { en: "Project Cargo", id: "Kargo Proyek" },
    warehouse: { en: "Warehousing", id: "Pergudangan" },
  };

  return locale === "id" ? labels[type].id : labels[type].en;
}
