import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
    isWhatsApp?: boolean;
  };
  variant?: "default" | "glass";
}

export function CTASection({
  title,
  description,
  primaryCta,
  secondaryCta,
  variant = "default",
}: CTASectionProps) {
  const bgClass = variant === "glass" ? "" : "bg-[var(--bg-subtle)]";
  const cardClass = variant === "glass" ? "surface-glass" : "surface-card";

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="container-custom">
        <div className={`${cardClass} mx-auto max-w-4xl overflow-hidden`}>
          <div className="relative p-8 sm:p-12 lg:p-16">
            {/* Background decoration */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[var(--brand-primary)]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-[var(--brand-accent)]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 text-center">
              <h2 className="mb-4 font-display text-2xl font-extrabold sm:text-3xl lg:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-[var(--text-muted)]">
                {description}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href={primaryCta.href}
                  className="btn btn-primary btn-lg w-full sm:w-auto"
                >
                  {primaryCta.text}
                  <ArrowRight className="h-5 w-5" />
                </Link>
                {secondaryCta &&
                  (secondaryCta.isWhatsApp ? (
                    <a
                      href={secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-lg w-full sm:w-auto"
                    >
                      <MessageCircle className="h-5 w-5" />
                      {secondaryCta.text}
                    </a>
                  ) : (
                    <Link
                      href={secondaryCta.href}
                      className="btn btn-secondary btn-lg w-full sm:w-auto"
                    >
                      {secondaryCta.text}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
