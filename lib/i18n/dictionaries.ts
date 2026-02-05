import type { Locale } from "./config";

// Service data type
interface ServiceData {
  title: string;
  shortDesc: string;
  description: string;
  features: string[];
}

// Industry data type
interface IndustryData {
  title: string;
  shortDesc: string;
  description: string;
}

// FAQ item type
interface FAQItem {
  question: string;
  answer: string;
}

// Partner item type
interface PartnerItem {
  name: string;
  fullName: string;
  description: string;
}

// Dictionary type - matches the structure of our JSON files
export interface Dictionary {
  metadata: {
    title: string;
    titleTemplate: string;
    description: string;
    keywords: string;
  };
  common: {
    home: string;
    about: string;
    services: string;
    industries: string;
    certifications: string;
    tracking: string;
    contact: string;
    requestQuote: string;
    whatsapp: string;
    learnMore: string;
    getStarted: string;
    callUs: string;
    language: string;
    theme: string;
    lightMode: string;
    darkMode: string;
    close: string;
    menu: string;
    search: string;
    loading: string;
    error: string;
    retry: string;
    viewAll: string;
    readMore: string;
    backTo: string;
    resources: string;
  };
  nav: {
    domestic: string;
    international: string;
    warehouse: string;
    consultation: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    cta: {
      primary: string;
      secondary: string;
    };
    micro?: string;
  };
  proofBar: {
    title: string;
    certifications: {
      iso9001: string;
      iata: string;
      customs: string;
      insurance: string;
    };
  };
  metrics: {
    shipments: string;
    countries: string;
    clients: string;
    onTime: string;
  };
  trustIndicators?: {
    title: string;
    items: {
      pic: { title: string; description: string };
      status: { title: string; description: string };
      docs: { title: string; description: string };
      escalation: { title: string; description: string };
    };
  };
  services: {
    title: string;
    subtitle: string;
    domestic: ServiceData;
    international: ServiceData;
    importDTD: ServiceData;
    charter: ServiceData;
    warehouse: ServiceData;
    projectCargo: ServiceData;
    additionalServices?: ServiceData;
    consultation?: ServiceData;
  };
  globalAlliances: {
    title: string;
    description: string;
    networks: string;
    impact: string;
    tagline: string;
  };
  industries: {
    title: string;
    subtitle: string;
    ecommerce: IndustryData;
    manufacturing: IndustryData;
    fmcg: IndustryData;
    healthcare: IndustryData;
    automotive: IndustryData;
    construction: IndustryData;
  };
  process: {
    title: string;
    subtitle: string;
    steps: {
      request: { title: string; description: string };
      pickup: { title: string; description: string };
      process: { title: string; description: string };
      delivery: { title: string; description: string };
      confirm: { title: string; description: string };
    };
  };
  caseStudies: {
    title: string;
    subtitle: string;
    viewAll: string;
    items: {
      retailClient: {
        company: string;
        industry: string;
        quote: string;
        result: string;
      };
      manufacturingClient: {
        company: string;
        industry: string;
        quote: string;
        result: string;
      };
      healthcareClient: {
        company: string;
        industry: string;
        quote: string;
        result: string;
      };
    };
  };
  faq: {
    title: string;
    subtitle: string;
    items: {
      coverage: FAQItem;
      tracking: FAQItem;
      insurance: FAQItem;
      pricing: FAQItem;
      time: FAQItem;
      documents: FAQItem;
    };
  };
  cta: {
    readyToShip: string;
    getQuoteNow: string;
    contactViaWhatsapp: string;
    consultation: {
      title: string;
      description: string;
    };
  };
  about: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    story: {
      title: string;
      content: string;
      content2: string;
    };
    vision: {
      title: string;
      content: string;
    };
    mission: {
      title: string;
      items: string[];
    };
    values: {
      title: string;
      integrity: { title: string; description: string };
      excellence: { title: string; description: string };
      innovation: { title: string; description: string };
      partnership: { title: string; description: string };
    };
    compliance?: {
      title: string;
      description: string;
    };
  };
  partners: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    items: {
      iata: PartnerItem;
      wca: PartnerItem;
      wcaworld: PartnerItem;
      alfi: PartnerItem;
      infa: PartnerItem;
      igln: PartnerItem;
      jctrans: PartnerItem;
      seajet: PartnerItem;
    };
    commitment: {
      title: string;
      description: string;
    };
  };
  contact: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    form: {
      title: string;
      name: string;
      nameHelper?: string;
      email: string;
      emailHelper?: string;
      phone: string;
      phoneHelper?: string;
      company: string;
      companyHelper?: string;
      subject: string;
      message: string;
      messageHelper?: string;
      submit: string;
      subjects: {
        quote: string;
        support: string;
        partnership: string;
        careers: string;
        other: string;
      };
      success: string;
      successBody?: string;
      error: string;
      validation?: {
        required: string;
        emailInvalid: string;
        phoneInvalid: string;
      };
    };
    info: {
      title: string;
      address: { label: string; value: string };
      phone: { label: string; value: string };
      whatsapp: { label: string; value: string };
      email: { label: string; value: string };
      hours: { label: string; value: string };
    };
    branches: {
      title: string;
      items: Record<string, string>;
    };
  };
  resources: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    categories: {
      all: string;
      industryInsights: string;
      guides: string;
      companyNews: string;
      sustainability: string;
      technology: string;
    };
    featured: string;
    readTime: string;
    articles: {
      [key: string]: {
        title: string;
        excerpt: string;
      };
    };
  };
  routes: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    filters: {
      all: string;
      domestic: string;
      asia: string;
      europe: string;
      americas: string;
      middleEast: string;
      transportMode: string;
      air: string;
      sea: string;
      land: string;
    };
    labels: {
      transitTime: string;
      frequency: string;
      express: string;
      standard: string;
      economy: string;
      featured: string;
      popular: string;
      viewDetails: string;
      requestQuote: string;
      from: string;
      to: string;
      via: string;
    };
    detail: {
      overview: string;
      transitTimes: string;
      transportModes: string;
      serviceLevels: string;
      portInfo: string;
      originPort: string;
      destinationPort: string;
      originAirport: string;
      destinationAirport: string;
      relatedRoutes: string;
      backToRoutes: string;
    };
    items: {
      [key: string]: {
        title: string;
        description: string;
      };
    };
  };
  footer: {
    headline?: string;
    description: string;
    quickLinks: string;
    contactUs: string;
    followUs: string;
    address: string;
    phone: string;
    email: string;
    copyright: string;
    privacyPolicy: string;
    termsOfService: string;
  };
  tracking?: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      title: string;
      subtitle: string;
    };
    search: {
      placeholder: string;
      helperText: string;
      button: string;
    };
    states: {
      empty: { title: string; body: string };
      loading: { title: string; body: string };
      notFound: { title: string; body: string };
      error: { title: string; body: string };
    };
    validation: {
      required: string;
      invalidFormat: string;
    };
    timeline: {
      trackingNumber: string;
      estimatedDelivery: string;
      origin: string;
      destination: string;
      carrier: string;
      progress: string;
    };
    statuses: {
      orderReceived: string;
      orderReceivedDesc: string;
      pickedUp: string;
      pickedUpDesc: string;
      inTransit: string;
      inTransitDesc: string;
      atHub: string;
      atHubDesc: string;
      outForDelivery: string;
      outForDeliveryDesc: string;
      delivered: string;
      deliveredDesc: string;
    };
  };
  quote?: {
    metadata: {
      title: string;
      description: string;
    };
    hero: {
      title: string;
      subtitle: string;
    };
    steps: {
      shipment: string;
      timeline: string;
      contact: string;
    };
    fields: {
      origin: { label: string; placeholder: string; helper: string };
      destination: { label: string; placeholder: string; helper: string };
      mode: {
        label: string;
        options: { land: string; sea: string; air: string };
      };
      cargoType: {
        label: string;
        options: { general: string; fragile: string; liquid: string; other: string };
      };
      weight: { label: string; placeholder: string; unit: string };
      dimensions: { label: string; placeholder: string };
      quantity: { label: string; placeholder: string };
      notes: { label: string; placeholder: string };
    };
    buttons: {
      next: string;
      back: string;
      submit: string;
      submitting: string;
    };
    success: {
      title: string;
      message: string;
      cta: string;
    };
    error: {
      title: string;
      message: string;
      retry: string;
    };
  };
}

// Dictionary cache
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  id: () => import("@/messages/id.json").then((module) => module.default as Dictionary),
  en: () => import("@/messages/en.json").then((module) => module.default as Dictionary),
};

/**
 * Get dictionary for a specific locale (server-side)
 */
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}

/**
 * Type-safe key path helper for nested dictionary access
 */
export type DictionaryKey = NestedKeyOf<Dictionary>;

type NestedKeyOf<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? NestedKeyOf<T[K], `${Prefix}${Prefix extends "" ? "" : "."}${K}`>
        : `${Prefix}${Prefix extends "" ? "" : "."}${K}`;
    }[keyof T & string]
  : never;

/**
 * Get a value from the dictionary using a dot-notation key path
 * Server-safe translator function
 */
export function translate(
  dictionary: Dictionary,
  key: string,
  params?: Record<string, string | number>
): string {
  const keys = key.split(".");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let value: any = dictionary;

  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = value[k];
    } else {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
  }

  if (typeof value !== "string") {
    console.warn(`Translation value is not a string: ${key}`);
    return key;
  }

  // Replace parameters like {year} with actual values
  if (params) {
    return value.replace(
      /\{(\w+)\}/g,
      (_, paramKey) => String(params[paramKey]) ?? `{${paramKey}}`
    );
  }

  return value;
}

/**
 * Create a translator function bound to a dictionary
 */
export function createTranslator(dictionary: Dictionary) {
  return function t(key: string, params?: Record<string, string | number>): string {
    return translate(dictionary, key, params);
  };
}
