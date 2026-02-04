import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { articles, getArticleBySlug, articleCategories } from "@/lib/data/articles";
import { ArticleDetail } from "./article-detail";

// Generate JSON-LD structured data for article
function generateArticleJsonLd({
  title,
  excerpt,
  publishedAt,
  modifiedAt,
  image,
  slug,
  locale,
  authorName = "UG Cargo Team",
}: {
  title: string;
  excerpt: string;
  publishedAt: string;
  modifiedAt?: string;
  image?: string;
  slug: string;
  locale: string;
  authorName?: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.co.id";
  const articleUrl = `${baseUrl}/${locale}/resources/${slug}`;

  // Article schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: excerpt,
    image: image ? [image] : undefined,
    datePublished: publishedAt,
    dateModified: modifiedAt || publishedAt,
    author: {
      "@type": "Organization",
      name: authorName,
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "UG Cargo",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    inLanguage: locale === "id" ? "id-ID" : "en-US",
  };

  // Breadcrumb schema for navigation context
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "id" ? "Beranda" : "Home",
        item: `${baseUrl}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "id" ? "Sumber Daya" : "Resources",
        item: `${baseUrl}/${locale}/resources`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: articleUrl,
      },
    ],
  };

  // Return combined schema graph
  return {
    "@context": "https://schema.org",
    "@graph": [articleSchema, breadcrumbSchema],
  };
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const locales = ["en", "id"];
  return locales.flatMap((locale) =>
    articles.map((article) => ({
      locale,
      slug: article.slug,
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};

  const article = getArticleBySlug(slug);
  if (!article) return {};

  const dict = await getDictionary(locale as Locale);
  const articleData = dict.resources.articles[article.dictionaryKey];
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.co.id";

  return {
    title: `${articleData?.title || article.slug} | UG Cargo Resources`,
    description: articleData?.excerpt || "",
    alternates: {
      canonical: `${baseUrl}/${locale}/resources/${slug}`,
      languages: {
        id: `${baseUrl}/id/resources/${slug}`,
        en: `${baseUrl}/en/resources/${slug}`,
      },
    },
    openGraph: {
      title: articleData?.title,
      description: articleData?.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      url: `${baseUrl}/${locale}/resources/${slug}`,
      siteName: "UG Cargo",
      locale: locale === "id" ? "id_ID" : "en_US",
      images: article.image ? [{ url: article.image, alt: articleData?.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: articleData?.title,
      description: articleData?.excerpt,
      images: article.image ? [article.image] : [],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);
  const articleData = t.resources.articles[article.dictionaryKey];
  const categoryInfo = articleCategories.find((c) => c.id === article.category);

  // Get category label with proper type assertion
  const categoryLabelKey = (categoryInfo?.labelKey ||
    "guides") as keyof typeof t.resources.categories;

  // Get related articles (same category, excluding current)
  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.slug !== slug)
    .slice(0, 3)
    .map((a) => ({
      ...a,
      title: t.resources.articles[a.dictionaryKey]?.title || a.slug,
      excerpt: t.resources.articles[a.dictionaryKey]?.excerpt || "",
    }));

  // Generate sample content sections based on article type
  const contentSections = generateArticleContent(article, articleData, locale);

  // Generate JSON-LD structured data
  const jsonLd = generateArticleJsonLd({
    title: articleData?.title || article.slug,
    excerpt: articleData?.excerpt || "",
    publishedAt: article.publishedAt,
    image: article.image,
    slug: article.slug,
    locale,
  });

  return (
    <>
      {/* JSON-LD Structured Data */}
      <Script
        id="article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ArticleDetail
        article={article}
        title={articleData?.title || article.slug}
        excerpt={articleData?.excerpt || ""}
        categoryLabel={t.resources.categories[categoryLabelKey]}
        categoryIconName={categoryInfo?.iconName || "FileText"}
        readTimeLabel={t.resources.readTime.replace("{minutes}", article.readTime.toString())}
        publishedLabel={
          locale === "id"
            ? `Dipublikasikan ${formatDate(article.publishedAt, "id")}`
            : `Published ${formatDate(article.publishedAt, "en")}`
        }
        locale={locale}
        contentSections={contentSections}
        relatedArticles={relatedArticles}
        translations={{
          shareArticle: locale === "id" ? "Bagikan Artikel" : "Share Article",
          tableOfContents: locale === "id" ? "Daftar Isi" : "Table of Contents",
          relatedArticles: locale === "id" ? "Artikel Terkait" : "Related Articles",
          backToResources: locale === "id" ? "Kembali ke Resources" : "Back to Resources",
          readMore: locale === "id" ? "Baca Selengkapnya" : "Read More",
        }}
      />
    </>
  );
}

function formatDate(dateString: string, locale: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

interface ContentSection {
  id: string;
  title: string;
  content: string;
}

function generateArticleContent(
  article: ReturnType<typeof getArticleBySlug>,
  articleData: { title?: string; excerpt?: string } | undefined,
  locale: string
): ContentSection[] {
  if (!article) return [];

  // Generate placeholder content based on article category and type
  const sections: Record<string, ContentSection[]> = {
    "indonesia-logistics-trends-2025": [
      {
        id: "introduction",
        title: locale === "id" ? "Pendahuluan" : "Introduction",
        content:
          locale === "id"
            ? "Indonesia terus mengalami transformasi signifikan dalam sektor logistik. Dengan pertumbuhan e-commerce yang pesat dan inisiatif infrastruktur pemerintah, tahun 2025 menjanjikan perubahan besar dalam cara barang bergerak di seluruh nusantara."
            : "Indonesia continues to experience significant transformation in the logistics sector. With rapid e-commerce growth and government infrastructure initiatives, 2025 promises major changes in how goods move across the archipelago.",
      },
      {
        id: "ecommerce-growth",
        title: locale === "id" ? "Pertumbuhan E-commerce" : "E-commerce Growth",
        content:
          locale === "id"
            ? "Sektor e-commerce Indonesia diproyeksikan mencapai $100 miliar pada tahun 2025, mendorong permintaan akan layanan logistik yang lebih cepat dan efisien. Perusahaan logistik harus beradaptasi dengan ekspektasi pengiriman same-day dan next-day yang semakin tinggi."
            : "Indonesia's e-commerce sector is projected to reach $100 billion by 2025, driving demand for faster and more efficient logistics services. Logistics companies must adapt to increasingly high expectations for same-day and next-day delivery.",
      },
      {
        id: "digital-transformation",
        title: locale === "id" ? "Transformasi Digital" : "Digital Transformation",
        content:
          locale === "id"
            ? "Adopsi teknologi seperti AI, IoT, dan blockchain mengubah operasi logistik. Real-time tracking, predictive analytics, dan automated warehouse management menjadi standar industri baru."
            : "The adoption of technologies such as AI, IoT, and blockchain is transforming logistics operations. Real-time tracking, predictive analytics, and automated warehouse management are becoming new industry standards.",
      },
      {
        id: "green-logistics",
        title: locale === "id" ? "Logistik Ramah Lingkungan" : "Green Logistics",
        content:
          locale === "id"
            ? "Keberlanjutan menjadi prioritas utama. Armada kendaraan listrik, kemasan ramah lingkungan, dan optimasi rute untuk mengurangi emisi karbon adalah fokus utama perusahaan logistik modern."
            : "Sustainability is becoming a top priority. Electric vehicle fleets, eco-friendly packaging, and route optimization to reduce carbon emissions are the main focus of modern logistics companies.",
      },
      {
        id: "conclusion",
        title: locale === "id" ? "Kesimpulan" : "Conclusion",
        content:
          locale === "id"
            ? "Industri logistik Indonesia berada di ambang era baru. Perusahaan yang berhasil mengadopsi teknologi, memprioritaskan keberlanjutan, dan fokus pada pengalaman pelanggan akan memimpin pasar di tahun 2025 dan seterusnya."
            : "Indonesia's logistics industry is on the brink of a new era. Companies that successfully adopt technology, prioritize sustainability, and focus on customer experience will lead the market in 2025 and beyond.",
      },
    ],
    default: [
      {
        id: "overview",
        title: locale === "id" ? "Gambaran Umum" : "Overview",
        content: articleData?.excerpt || "",
      },
      {
        id: "key-points",
        title: locale === "id" ? "Poin Utama" : "Key Points",
        content:
          locale === "id"
            ? "Artikel ini membahas aspek-aspek penting yang perlu Anda ketahui tentang topik ini. Pemahaman yang mendalam akan membantu Anda membuat keputusan yang lebih baik untuk bisnis Anda."
            : "This article covers key aspects you need to know about this topic. A deep understanding will help you make better decisions for your business.",
      },
      {
        id: "best-practices",
        title: locale === "id" ? "Praktik Terbaik" : "Best Practices",
        content:
          locale === "id"
            ? "Berdasarkan pengalaman kami di industri logistik, berikut adalah praktik-praktik terbaik yang kami rekomendasikan untuk mengoptimalkan operasi Anda."
            : "Based on our experience in the logistics industry, here are the best practices we recommend to optimize your operations.",
      },
      {
        id: "conclusion",
        title: locale === "id" ? "Kesimpulan" : "Conclusion",
        content:
          locale === "id"
            ? "Dengan menerapkan strategi dan praktik yang dibahas dalam artikel ini, Anda dapat meningkatkan efisiensi dan efektivitas operasi logistik Anda."
            : "By implementing the strategies and practices discussed in this article, you can improve the efficiency and effectiveness of your logistics operations.",
      },
    ],
  };

  return sections[article.slug] || sections.default;
}
