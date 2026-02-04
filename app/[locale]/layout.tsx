import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ThemeProvider,
  UTMProvider,
  DeviceProvider,
  SmoothScrollProvider,
  PlayfulProvider,
} from "@/components/providers";
import { i18nConfig, isValidLocale, getDictionary, type Locale } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { ConsentBanner, ConsentSettingsButton, AnalyticsProvider } from "@/components/analytics";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const dictionary = await getDictionary(locale);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://utaglobalindocargo.com";

  return {
    title: {
      default: dictionary.metadata.title,
      template: dictionary.metadata.titleTemplate,
    },
    description: dictionary.metadata.description,
    keywords: dictionary.metadata.keywords.split(", "),
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        id: `${baseUrl}/id`,
        en: `${baseUrl}/en`,
      },
    },
    openGraph: {
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      type: "website",
      siteName: "Utama Globalindo Cargo",
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale as Locale);

  return (
    <ThemeProvider>
      <UTMProvider>
        <DeviceProvider>
          <PlayfulProvider>
            <SmoothScrollProvider>
              <AnalyticsProvider>
                <div className="relative flex min-h-screen flex-col">
                  <Header locale={locale as Locale} dictionary={dictionary} />
                  <PageTransition>
                    <main className="flex-1">{children}</main>
                  </PageTransition>
                  <Footer locale={locale as Locale} dictionary={dictionary} />
                </div>
                <ConsentBanner locale={locale} />
                <ConsentSettingsButton locale={locale} />
              </AnalyticsProvider>
            </SmoothScrollProvider>
          </PlayfulProvider>
        </DeviceProvider>
      </UTMProvider>
    </ThemeProvider>
  );
}
