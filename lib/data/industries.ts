import { ShoppingCart, Factory, Package, Heart, Car, HardHat } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Industry {
  slug: string;
  icon: LucideIcon;
  dictionaryKey: "ecommerce" | "manufacturing" | "fmcg" | "healthcare" | "automotive" | "construction";
}

export const industries: Industry[] = [
  {
    slug: "ecommerce",
    icon: ShoppingCart,
    dictionaryKey: "ecommerce",
  },
  {
    slug: "manufacturing",
    icon: Factory,
    dictionaryKey: "manufacturing",
  },
  {
    slug: "fmcg",
    icon: Package,
    dictionaryKey: "fmcg",
  },
  {
    slug: "healthcare",
    icon: Heart,
    dictionaryKey: "healthcare",
  },
  {
    slug: "automotive",
    icon: Car,
    dictionaryKey: "automotive",
  },
  {
    slug: "construction",
    icon: HardHat,
    dictionaryKey: "construction",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug);
}
