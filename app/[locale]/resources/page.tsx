import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { articles } from "@/lib/data/articles";
import { Hero } from "@/components/marketing";
import { ResourcesGrid } from "./resources-grid";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.resources.metadata.title,
    description: dict.resources.metadata.description,
  };
}

export default async function ResourcesPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  // Prepare article data with translations
  const articlesWithTranslations = articles.map((article) => {
    const articleData = t.resources.articles[article.dictionaryKey];
    return {
      ...article,
      title: articleData?.title || article.slug,
      excerpt: articleData?.excerpt || "",
    };
  });

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ text: t.resources.hero.badge }}
        title={t.resources.hero.title}
        subtitle={t.resources.hero.subtitle}
        primaryCta={{
          text: t.common.requestQuote,
          href: `/${locale}/contact`,
        }}
        secondaryCta={{
          text: t.hero.cta.secondary,
          href: "https://wa.me/6281234567890",
          isWhatsApp: true,
        }}
      />

      {/* Resources Grid */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <ResourcesGrid
            locale={locale}
            articles={articlesWithTranslations}
            categoryLabels={t.resources.categories}
            readTimeTemplate={t.resources.readTime}
          />
        </div>
      </section>
    </>
  );
}
