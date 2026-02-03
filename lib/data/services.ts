import { Package, Globe, Warehouse, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  icon: LucideIcon;
  dictionaryKey: "domestic" | "international" | "warehouse" | "consultation";
}

export const services: Service[] = [
  {
    slug: "domestic",
    icon: Package,
    dictionaryKey: "domestic",
  },
  {
    slug: "international",
    icon: Globe,
    dictionaryKey: "international",
  },
  {
    slug: "warehouse",
    icon: Warehouse,
    dictionaryKey: "warehouse",
  },
  {
    slug: "consultation",
    icon: Phone,
    dictionaryKey: "consultation",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
