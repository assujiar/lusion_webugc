import type { Locale } from "@/lib/i18n";

interface JsonLdProps {
  locale: Locale;
}

export function OrganizationJsonLd({ locale }: JsonLdProps) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.com";

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Utama Globalindo Cargo",
    alternateName: "UGC Cargo",
    url: `${baseUrl}/${locale}`,
    logo: `${baseUrl}/logos/ugc/logougcprimerforlighttheme.webp`,
    description:
      locale === "id"
        ? "Jasa pengiriman dan logistik terpercaya untuk kebutuhan bisnis dan personal Anda."
        : "Trusted shipping and logistics services for your business and personal needs.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya Industri No. 123",
      addressLocality: "Jakarta Utara",
      postalCode: "14450",
      addressCountry: "ID",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+62-812-3456-7890",
        contactType: "customer service",
        availableLanguage: ["Indonesian", "English"],
      },
    ],
    sameAs: [
      "https://facebook.com/ugcargo",
      "https://instagram.com/ugcargo",
      "https://linkedin.com/company/ugcargo",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}

export function LocalBusinessJsonLd({ locale }: JsonLdProps) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.com";

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/${locale}#localbusiness`,
    name: "Utama Globalindo Cargo",
    image: `${baseUrl}/logos/ugc/logougcprimerforlighttheme.webp`,
    url: `${baseUrl}/${locale}`,
    telephone: "+62-812-3456-7890",
    email: "info@ugcargo.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya Industri No. 123",
      addressLocality: "Jakarta Utara",
      addressRegion: "DKI Jakarta",
      postalCode: "14450",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.1214,
      longitude: 106.9084,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "150",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
    />
  );
}
