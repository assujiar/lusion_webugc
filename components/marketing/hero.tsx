import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface HeroProps {
  badge?: {
    icon?: LucideIcon;
    text: string;
  };
  title: string;
  titleHighlight?: string;
  subtitle: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
    isWhatsApp?: boolean;
  };
  align?: "center" | "left";
  /** Render slot for custom background (e.g., HeroGlobeBg) */
  backgroundSlot?: React.ReactNode;
}

export function Hero({
  badge,
  title,
  titleHighlight,
  subtitle,
  primaryCta,
  secondaryCta,
  align = "center",
  backgroundSlot,
}: HeroProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const containerAlign = align === "center" ? "items-center justify-center" : "items-start";

  return (
    <section className="relative overflow-hidden hero-section">
      {/* Background slot for custom backgrounds like globe */}
      {backgroundSlot}

      <div className="container-custom relative z-10 py-20 lg:py-32">
        <div className={`max-w-4xl ${alignClass}`}>
          {/* Badge */}
          {badge && (
            <div className="mb-6 inline-flex">
              <span className="chip chip-accent">
                {badge.icon && <badge.icon className="h-4 w-4" />}
                {badge.text}
              </span>
            </div>
          )}

          {/* Headline */}
          <h1 className="mb-6 font-display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            {titleHighlight ? (
              <>
                <span className="text-gradient">{titleHighlight}</span>
                <br />
                <span className="text-[var(--text)]">{title}</span>
              </>
            ) : (
              <span className="text-[var(--text)]">{title}</span>
            )}
          </h1>

          {/* Subtitle */}
          <p className="mb-10 max-w-2xl text-lg text-[var(--text-secondary)] sm:text-xl">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col gap-4 sm:flex-row ${containerAlign}`}>
            <Link href={primaryCta.href} className="btn btn-primary btn-lg w-full sm:w-auto">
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

      {/* Blob Backdrop - theme-aware gradient blobs (hidden when background slot is provided) */}
      {!backgroundSlot && <div className="blob-backdrop" aria-hidden="true" />}
    </section>
  );
}
