export type TransportMode = "air" | "sea" | "land" | "multimodal";

export type ServiceLevel = "express" | "standard" | "economy";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface RouteLocation {
  city: string;
  country: string;
  countryCode: string;
  coordinates: Coordinates;
  port?: string; // For sea routes
  airport?: string; // For air routes
}

export interface Route {
  id: string;
  slug: string;
  origin: RouteLocation;
  destination: RouteLocation;
  transportModes: TransportMode[];
  serviceLevels: ServiceLevel[];
  transitTime: {
    express: string; // e.g., "1-2 days"
    standard: string; // e.g., "3-5 days"
    economy?: string; // e.g., "7-14 days"
  };
  frequency: string; // e.g., "Daily", "3x Weekly"
  featured?: boolean;
  popular?: boolean;
  dictionaryKey: string;
}

export interface RouteRegion {
  id: string;
  name: string;
  countries: string[];
}

// Define regions for filtering
export const routeRegions: RouteRegion[] = [
  {
    id: "domestic",
    name: "Domestic Indonesia",
    countries: ["ID"],
  },
  {
    id: "asia",
    name: "Asia Pacific",
    countries: ["SG", "MY", "TH", "VN", "PH", "CN", "JP", "KR", "TW", "HK", "IN", "AU"],
  },
  {
    id: "europe",
    name: "Europe",
    countries: ["NL", "DE", "GB", "FR", "IT", "ES", "BE"],
  },
  {
    id: "americas",
    name: "Americas",
    countries: ["US", "CA", "MX", "BR"],
  },
  {
    id: "middle-east",
    name: "Middle East & Africa",
    countries: ["AE", "SA", "QA", "ZA", "EG"],
  },
];

// Comprehensive route catalog
export const routes: Route[] = [
  // === DOMESTIC ROUTES (Indonesia) ===
  {
    id: "jkt-sby",
    slug: "jakarta-surabaya",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Surabaya",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -7.2756, lng: 112.6426 },
      port: "Tanjung Perak",
      airport: "SUB",
    },
    transportModes: ["air", "land", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "Same Day",
      standard: "1-2 Days",
      economy: "3-5 Days",
    },
    frequency: "Daily",
    featured: true,
    popular: true,
    dictionaryKey: "jakartaSurabaya",
  },
  {
    id: "jkt-mdl",
    slug: "jakarta-medan",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Medan",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: 3.5952, lng: 98.6722 },
      port: "Belawan",
      airport: "KNO",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "1 Day",
      standard: "2-3 Days",
      economy: "5-7 Days",
    },
    frequency: "Daily",
    popular: true,
    dictionaryKey: "jakartaMedan",
  },
  {
    id: "jkt-mks",
    slug: "jakarta-makassar",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Makassar",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -5.1477, lng: 119.4327 },
      port: "Makassar New Port",
      airport: "UPG",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "1 Day",
      standard: "3-4 Days",
      economy: "7-10 Days",
    },
    frequency: "Daily",
    featured: true,
    dictionaryKey: "jakartaMakassar",
  },
  {
    id: "jkt-bpn",
    slug: "jakarta-balikpapan",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Balikpapan",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -1.2379, lng: 116.8529 },
      port: "Semayang",
      airport: "BPN",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "1 Day",
      standard: "3-4 Days",
      economy: "7-10 Days",
    },
    frequency: "Daily",
    dictionaryKey: "jakartaBalikpapan",
  },
  {
    id: "jkt-dps",
    slug: "jakarta-denpasar",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Denpasar",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -8.6705, lng: 115.2126 },
      port: "Benoa",
      airport: "DPS",
    },
    transportModes: ["air", "land", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "1 Day",
      standard: "2-3 Days",
      economy: "4-6 Days",
    },
    frequency: "Daily",
    popular: true,
    dictionaryKey: "jakartaDenpasar",
  },

  // === ASIA PACIFIC ROUTES ===
  {
    id: "jkt-sin",
    slug: "jakarta-singapore",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Singapore",
      country: "Singapore",
      countryCode: "SG",
      coordinates: { lat: 1.3521, lng: 103.8198 },
      port: "PSA Singapore",
      airport: "SIN",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "1-2 Days",
      standard: "3-5 Days",
    },
    frequency: "Daily",
    featured: true,
    popular: true,
    dictionaryKey: "jakartaSingapore",
  },
  {
    id: "jkt-kul",
    slug: "jakarta-kuala-lumpur",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Kuala Lumpur",
      country: "Malaysia",
      countryCode: "MY",
      coordinates: { lat: 3.139, lng: 101.6869 },
      port: "Port Klang",
      airport: "KUL",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "2-3 Days",
      standard: "5-7 Days",
    },
    frequency: "Daily",
    popular: true,
    dictionaryKey: "jakartaKualaLumpur",
  },
  {
    id: "jkt-bkk",
    slug: "jakarta-bangkok",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Bangkok",
      country: "Thailand",
      countryCode: "TH",
      coordinates: { lat: 13.7563, lng: 100.5018 },
      port: "Laem Chabang",
      airport: "BKK",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "2-3 Days",
      standard: "5-7 Days",
    },
    frequency: "3x Weekly",
    dictionaryKey: "jakartaBangkok",
  },
  {
    id: "jkt-hkg",
    slug: "jakarta-hong-kong",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Hong Kong",
      country: "Hong Kong",
      countryCode: "HK",
      coordinates: { lat: 22.3193, lng: 114.1694 },
      port: "Hong Kong Port",
      airport: "HKG",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "2-3 Days",
      standard: "7-10 Days",
    },
    frequency: "Daily",
    featured: true,
    dictionaryKey: "jakartaHongKong",
  },
  {
    id: "jkt-sha",
    slug: "jakarta-shanghai",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Shanghai",
      country: "China",
      countryCode: "CN",
      coordinates: { lat: 31.2304, lng: 121.4737 },
      port: "Shanghai Port",
      airport: "PVG",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "3-4 Days",
      standard: "10-14 Days",
      economy: "18-25 Days",
    },
    frequency: "Daily",
    featured: true,
    popular: true,
    dictionaryKey: "jakartaShanghai",
  },
  {
    id: "jkt-tyo",
    slug: "jakarta-tokyo",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Tokyo",
      country: "Japan",
      countryCode: "JP",
      coordinates: { lat: 35.6762, lng: 139.6503 },
      port: "Tokyo Port",
      airport: "NRT",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "3-4 Days",
      standard: "14-18 Days",
    },
    frequency: "3x Weekly",
    popular: true,
    dictionaryKey: "jakartaTokyo",
  },
  {
    id: "jkt-sel",
    slug: "jakarta-seoul",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Seoul",
      country: "South Korea",
      countryCode: "KR",
      coordinates: { lat: 37.5665, lng: 126.978 },
      port: "Busan",
      airport: "ICN",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "3-4 Days",
      standard: "12-16 Days",
    },
    frequency: "3x Weekly",
    dictionaryKey: "jakartaSeoul",
  },
  {
    id: "jkt-syd",
    slug: "jakarta-sydney",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Sydney",
      country: "Australia",
      countryCode: "AU",
      coordinates: { lat: -33.8688, lng: 151.2093 },
      port: "Port Botany",
      airport: "SYD",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "3-5 Days",
      standard: "14-21 Days",
    },
    frequency: "2x Weekly",
    dictionaryKey: "jakartaSydney",
  },

  // === EUROPE ROUTES ===
  {
    id: "jkt-rtm",
    slug: "jakarta-rotterdam",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Rotterdam",
      country: "Netherlands",
      countryCode: "NL",
      coordinates: { lat: 51.9244, lng: 4.4777 },
      port: "Port of Rotterdam",
      airport: "AMS",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "4-5 Days",
      standard: "21-28 Days",
      economy: "35-42 Days",
    },
    frequency: "Weekly",
    featured: true,
    dictionaryKey: "jakartaRotterdam",
  },
  {
    id: "jkt-ham",
    slug: "jakarta-hamburg",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Hamburg",
      country: "Germany",
      countryCode: "DE",
      coordinates: { lat: 53.5511, lng: 9.9937 },
      port: "Port of Hamburg",
      airport: "HAM",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "4-5 Days",
      standard: "24-30 Days",
    },
    frequency: "Weekly",
    popular: true,
    dictionaryKey: "jakartaHamburg",
  },
  {
    id: "jkt-lon",
    slug: "jakarta-london",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "London",
      country: "United Kingdom",
      countryCode: "GB",
      coordinates: { lat: 51.5074, lng: -0.1278 },
      port: "Felixstowe",
      airport: "LHR",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "4-5 Days",
      standard: "25-32 Days",
    },
    frequency: "Weekly",
    dictionaryKey: "jakartaLondon",
  },

  // === AMERICAS ROUTES ===
  {
    id: "jkt-lax",
    slug: "jakarta-los-angeles",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Los Angeles",
      country: "United States",
      countryCode: "US",
      coordinates: { lat: 34.0522, lng: -118.2437 },
      port: "Port of Los Angeles",
      airport: "LAX",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard", "economy"],
    transitTime: {
      express: "5-7 Days",
      standard: "21-28 Days",
      economy: "35-45 Days",
    },
    frequency: "Weekly",
    featured: true,
    popular: true,
    dictionaryKey: "jakartaLosAngeles",
  },
  {
    id: "jkt-nyc",
    slug: "jakarta-new-york",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "New York",
      country: "United States",
      countryCode: "US",
      coordinates: { lat: 40.7128, lng: -74.006 },
      port: "Port Newark",
      airport: "JFK",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "5-7 Days",
      standard: "28-35 Days",
    },
    frequency: "Weekly",
    dictionaryKey: "jakartaNewYork",
  },

  // === MIDDLE EAST ROUTES ===
  {
    id: "jkt-dxb",
    slug: "jakarta-dubai",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Dubai",
      country: "United Arab Emirates",
      countryCode: "AE",
      coordinates: { lat: 25.2048, lng: 55.2708 },
      port: "Jebel Ali",
      airport: "DXB",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "3-4 Days",
      standard: "14-18 Days",
    },
    frequency: "3x Weekly",
    featured: true,
    popular: true,
    dictionaryKey: "jakartaDubai",
  },
  {
    id: "jkt-jed",
    slug: "jakarta-jeddah",
    origin: {
      city: "Jakarta",
      country: "Indonesia",
      countryCode: "ID",
      coordinates: { lat: -6.238769, lng: 106.845263 },
      port: "Tanjung Priok",
      airport: "CGK",
    },
    destination: {
      city: "Jeddah",
      country: "Saudi Arabia",
      countryCode: "SA",
      coordinates: { lat: 21.5433, lng: 39.1728 },
      port: "Jeddah Islamic Port",
      airport: "JED",
    },
    transportModes: ["air", "sea"],
    serviceLevels: ["express", "standard"],
    transitTime: {
      express: "3-4 Days",
      standard: "16-21 Days",
    },
    frequency: "2x Weekly",
    dictionaryKey: "jakartaJeddah",
  },
];

// Helper functions
export function getAllRoutes(): Route[] {
  return routes;
}

export function getRouteBySlug(slug: string): Route | undefined {
  return routes.find((route) => route.slug === slug);
}

export function getFeaturedRoutes(): Route[] {
  return routes.filter((route) => route.featured);
}

export function getPopularRoutes(): Route[] {
  return routes.filter((route) => route.popular);
}

export function getRoutesByRegion(regionId: string): Route[] {
  const region = routeRegions.find((r) => r.id === regionId);
  if (!region) return [];

  if (regionId === "domestic") {
    return routes.filter(
      (route) => route.origin.countryCode === "ID" && route.destination.countryCode === "ID"
    );
  }

  return routes.filter((route) => region.countries.includes(route.destination.countryCode));
}

export function getRoutesByTransportMode(mode: TransportMode): Route[] {
  return routes.filter((route) => route.transportModes.includes(mode));
}

export function searchRoutes(query: string): Route[] {
  const lowercaseQuery = query.toLowerCase();
  return routes.filter(
    (route) =>
      route.origin.city.toLowerCase().includes(lowercaseQuery) ||
      route.destination.city.toLowerCase().includes(lowercaseQuery) ||
      route.origin.country.toLowerCase().includes(lowercaseQuery) ||
      route.destination.country.toLowerCase().includes(lowercaseQuery)
  );
}

export function getRouteSlugs(): string[] {
  return routes.map((route) => route.slug);
}
