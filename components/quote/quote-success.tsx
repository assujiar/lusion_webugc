"use client";

import Link from "next/link";
import { CheckCircle, ArrowRight, MessageCircle } from "lucide-react";

interface QuoteSuccessProps {
  locale: string;
  dictionary: {
    quote: {
      success: {
        title: string;
        message: string;
        cta: string;
      };
    };
  };
}

export function QuoteSuccess({ locale, dictionary }: QuoteSuccessProps) {
  const t = dictionary.quote.success;

  return (
    <div className="surface-card mx-auto max-w-lg p-8 text-center">
      {/* Success Icon */}
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
        <CheckCircle className="h-10 w-10 text-green-500" />
      </div>

      {/* Title */}
      <h2 className="mb-4 font-display text-2xl font-bold">{t.title}</h2>

      {/* Message */}
      <p className="mb-8 text-[var(--text-muted)]">{t.message}</p>

      {/* CTAs */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href={`/${locale}`} className="btn btn-primary btn-md">
          {t.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-md"
        >
          <MessageCircle className="h-4 w-4" />
          {locale === "id" ? "Chat WhatsApp" : "Chat on WhatsApp"}
        </a>
      </div>

      {/* Additional Info */}
      <p className="mt-8 text-xs text-[var(--text-muted)]">
        {locale === "id"
          ? "Tim kami biasanya merespons dalam 1-2 jam kerja."
          : "Our team typically responds within 1-2 business hours."}
      </p>
    </div>
  );
}
