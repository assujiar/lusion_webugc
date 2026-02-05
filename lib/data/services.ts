import { Package, Globe, Warehouse, Plane, FileCheck, Container } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  icon: LucideIcon;
  dictionaryKey:
    | "domestic"
    | "international"
    | "importDTD"
    | "charter"
    | "warehouse"
    | "projectCargo";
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
    slug: "import-dtd",
    icon: FileCheck,
    dictionaryKey: "importDTD",
  },
  {
    slug: "charter",
    icon: Plane,
    dictionaryKey: "charter",
  },
  {
    slug: "warehouse",
    icon: Warehouse,
    dictionaryKey: "warehouse",
  },
  {
    slug: "project-cargo",
    icon: Container,
    dictionaryKey: "projectCargo",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
