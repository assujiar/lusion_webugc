import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Phone, Mail, Clock, MessageCircle, Building } from "lucide-react";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { Hero } from "@/components/marketing";
import { ContactForm } from "@/components/contact";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.contact.metadata.title,
    description: dict.contact.metadata.description,
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  const contactInfo = [
    {
      icon: MapPin,
      label: t.contact.info.address.label,
      value: t.contact.info.address.value,
    },
    {
      icon: Phone,
      label: t.contact.info.phone.label,
      value: t.contact.info.phone.value,
      href: `tel:${t.contact.info.phone.value.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: t.contact.info.whatsapp.label,
      value: t.contact.info.whatsapp.value,
      href: `https://wa.me/${t.contact.info.whatsapp.value.replace(/[^0-9]/g, "")}`,
    },
    {
      icon: Mail,
      label: t.contact.info.email.label,
      value: t.contact.info.email.value,
      href: `mailto:${t.contact.info.email.value}`,
    },
    {
      icon: Clock,
      label: t.contact.info.hours.label,
      value: t.contact.info.hours.value,
    },
  ];

  const branches = Object.entries(t.contact.branches.items);

  return (
    <>
      {/* Hero */}
      <Hero
        badge={{ icon: Phone, text: t.contact.hero.badge }}
        title={t.contact.hero.title}
        subtitle={t.contact.hero.subtitle}
        primaryCta={{
          text: t.common.requestQuote,
          href: "#contact-form",
        }}
        secondaryCta={{
          text: t.cta.contactViaWhatsapp,
          href: `https://wa.me/${t.contact.info.whatsapp.value.replace(/[^0-9]/g, "")}`,
          isWhatsApp: true,
        }}
      />

      {/* Contact Section */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div id="contact-form">
              <h2 className="mb-6 font-display text-2xl font-extrabold sm:text-3xl">
                {t.contact.form.title}
              </h2>
              <ContactForm locale={locale} translations={t.contact.form} />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="mb-6 font-display text-2xl font-extrabold sm:text-3xl">
                {t.contact.info.title}
              </h2>
              <div className="space-y-4">
                {contactInfo.map((item, idx) => (
                  <div key={idx} className="surface-card p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--text-muted)]">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-[var(--text)] hover:text-[var(--brand-primary)] transition-colors whitespace-pre-line"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-[var(--text)] whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Branches */}
              <div className="mt-8">
                <h3 className="mb-4 font-display text-lg font-semibold flex items-center gap-2">
                  <Building className="h-5 w-5 text-[var(--brand-primary)]" />
                  {t.contact.branches.title}
                </h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  {branches.map(([key, name]) => (
                    <div key={key} className="rounded-lg bg-[var(--bg-muted)] px-4 py-2 text-sm">
                      {name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
