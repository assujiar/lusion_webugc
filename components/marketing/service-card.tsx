import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  learnMoreText: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  learnMoreText,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="surface-card group relative overflow-hidden p-6 transition-all duration-300"
    >
      {/* Watermark Icon - Large overlay */}
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-[66%] w-[66%] opacity-[0.07] transition-all duration-500 group-hover:opacity-[0.12] group-hover:scale-110">
        <Icon className="h-full w-full text-[var(--brand-primary)]" />
      </div>

      {/* Content - relative to appear above watermark */}
      <div className="relative z-10">
        {/* Small Icon */}
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] transition-all duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>

        {/* Title */}
        <h3 className="mb-2 font-display text-lg font-semibold">{title}</h3>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">{description}</p>

        {/* Learn More Link */}
        <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] transition-all duration-200 group-hover:gap-2">
          {learnMoreText}
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
