import type { Locale } from "./config";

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
  };
  nav: {
    domestic: string;
    international: string;
    warehouse: string;
    consultation: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: {
      primary: string;
      secondary: string;
    };
  };
  services: {
    title: string;
    subtitle: string;
    domestic: {
      title: string;
      description: string;
    };
    international: {
      title: string;
      description: string;
    };
    warehouse: {
      title: string;
      description: string;
    };
    consultation: {
      title: string;
      description: string;
    };
  };
  footer: {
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
  cta: {
    readyToShip: string;
    getQuoteNow: string;
    contactViaWhatsapp: string;
  };
}

// Dictionary cache
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  id: () => import("@/messages/id.json").then((module) => module.default),
  en: () => import("@/messages/en.json").then((module) => module.default),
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
  return function t(
    key: string,
    params?: Record<string, string | number>
  ): string {
    return translate(dictionary, key, params);
  };
}
