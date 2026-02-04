import { NextResponse } from "next/server";
import { routes } from "@/lib/data/routes";
import { articles } from "@/lib/data/articles";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://utaglobalindocargo.com";
const LOCALES = ["en", "id"];

// Static pages
const STATIC_PAGES = [
  "",
  "/about",
  "/services",
  "/routes",
  "/industries",
  "/resources",
  "/certifications",
  "/contact",
  "/quote",
  "/tracking",
];

interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
}

function generateSitemapXML(entries: SitemapEntry[]): string {
  const urls = entries
    .map(
      (entry) => `
    <url>
      <loc>${entry.url}</loc>
      <lastmod>${entry.lastModified}</lastmod>
      <changefreq>${entry.changeFreq}</changefreq>
      <priority>${entry.priority}</priority>
    </url>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}

export async function GET() {
  const entries: SitemapEntry[] = [];
  const now = new Date().toISOString();

  // Add static pages for each locale
  for (const locale of LOCALES) {
    for (const page of STATIC_PAGES) {
      const isHomepage = page === "";
      entries.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified: now,
        changeFreq: isHomepage ? "daily" : "weekly",
        priority: isHomepage ? 1.0 : 0.8,
      });
    }
  }

  // Add route detail pages
  for (const locale of LOCALES) {
    for (const route of routes) {
      entries.push({
        url: `${BASE_URL}/${locale}/routes/${route.slug}`,
        lastModified: now,
        changeFreq: "monthly",
        priority: 0.7,
      });
    }
  }

  // Add article pages
  for (const locale of LOCALES) {
    for (const article of articles) {
      entries.push({
        url: `${BASE_URL}/${locale}/resources/${article.slug}`,
        lastModified: article.publishedAt || now,
        changeFreq: "monthly",
        priority: 0.6,
      });
    }
  }

  // Add service detail pages
  for (const locale of LOCALES) {
    for (const service of services) {
      entries.push({
        url: `${BASE_URL}/${locale}/services/${service.slug}`,
        lastModified: now,
        changeFreq: "monthly",
        priority: 0.7,
      });
    }
  }

  // Add industry detail pages
  for (const locale of LOCALES) {
    for (const industry of industries) {
      entries.push({
        url: `${BASE_URL}/${locale}/industries/${industry.slug}`,
        lastModified: now,
        changeFreq: "monthly",
        priority: 0.6,
      });
    }
  }

  const xml = generateSitemapXML(entries);

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
