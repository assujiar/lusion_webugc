import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { QuoteWizard } from "@/components/quote";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  return {
    title: locale === "id" ? "Minta Penawaran" : "Request Quote",
    description:
      locale === "id"
        ? "Dapatkan penawaran pengiriman dari UGC Cargo. Isi form dan tim kami akan menghubungi Anda dalam 1-2 jam kerja."
        : "Get a shipping quote from UGC Cargo. Fill out the form and our team will contact you within 1-2 business hours.",
  };
}

export default async function QuotePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const _dict = await getDictionary(locale as Locale);
  void _dict; // Ensure dictionary is loaded for future use

  // Quote dictionary
  const quoteDictionary = {
    quote: {
      title: locale === "id" ? "Minta Penawaran" : "Request a Quote",
      subtitle:
        locale === "id"
          ? "Isi form di bawah untuk mendapatkan penawaran yang sesuai dengan kebutuhan pengiriman Anda"
          : "Fill out the form below to get a quote tailored to your shipping needs",
      steps: {
        service: locale === "id" ? "Layanan" : "Service",
        route: locale === "id" ? "Rute" : "Route",
        cargo: locale === "id" ? "Kargo" : "Cargo",
        contact: locale === "id" ? "Kontak" : "Contact",
      },
      buttons: {
        next: locale === "id" ? "Lanjut" : "Next",
        back: locale === "id" ? "Kembali" : "Back",
        submit: locale === "id" ? "Kirim Permintaan" : "Submit Request",
        submitting: locale === "id" ? "Mengirim..." : "Submitting...",
      },
      success: {
        title: locale === "id" ? "Permintaan Terkirim!" : "Request Submitted!",
        message:
          locale === "id"
            ? "Terima kasih! Tim kami akan meninjau permintaan Anda dan menghubungi Anda dalam 1-2 jam kerja."
            : "Thank you! Our team will review your request and contact you within 1-2 business hours.",
        cta: locale === "id" ? "Kembali ke Beranda" : "Back to Home",
      },
      error: {
        title: locale === "id" ? "Terjadi Kesalahan" : "Error Occurred",
        message:
          locale === "id"
            ? "Mohon coba lagi atau hubungi kami langsung."
            : "Please try again or contact us directly.",
        retry: locale === "id" ? "Coba Lagi" : "Try Again",
      },
    },
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-custom relative z-10 py-16 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="mb-4 font-display text-3xl font-black sm:text-4xl lg:text-5xl">
              {quoteDictionary.quote.title}
            </h1>
            <p className="text-lg text-[var(--text-muted)]">
              {quoteDictionary.quote.subtitle}
            </p>
          </div>
        </div>
        <div className="blob-backdrop" aria-hidden="true" />
      </section>

      {/* Quote Wizard Section */}
      <section className="py-12 lg:py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <QuoteWizard locale={locale} dictionary={quoteDictionary} />
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-alt relative py-12 lg:py-16">
        <div className="container-custom relative z-10">
          <div className="grid gap-6 text-center sm:grid-cols-3">
            <div>
              <p className="font-display text-3xl font-black text-[var(--brand-primary)]">
                15+
              </p>
              <p className="text-sm text-[var(--text-muted)]">
                {locale === "id" ? "Tahun Pengalaman" : "Years Experience"}
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-black text-[var(--brand-primary)]">
                1-2{locale === "id" ? " Jam" : " Hours"}
              </p>
              <p className="text-sm text-[var(--text-muted)]">
                {locale === "id" ? "Waktu Respons" : "Response Time"}
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-black text-[var(--brand-primary)]">
                500+
              </p>
              <p className="text-sm text-[var(--text-muted)]">
                {locale === "id" ? "Klien Puas" : "Happy Clients"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
