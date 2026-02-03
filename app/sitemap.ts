import type { MetadataRoute } from "next";
import { i18nConfig } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.com";

  // Define all pages
  const pages = [
    "",
    "/services",
    "/tracking",
    "/about",
    "/contact",
    "/quote",
    "/services/domestic",
    "/services/international",
    "/services/warehouse",
    "/services/consultation",
  ];

  // Generate sitemap entries for all locales
  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of i18nConfig.locales) {
    for (const page of pages) {
      sitemap.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            i18nConfig.locales.map((l) => [l, `${baseUrl}/${l}${page}`])
          ),
        },
      });
    }
  }

  return sitemap;
}
