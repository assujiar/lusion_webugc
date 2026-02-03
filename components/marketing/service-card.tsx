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
      className="surface-card group p-6 transition-all duration-300"
    >
      {/* Icon */}
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] transition-all duration-300 group-hover:bg-[var(--brand-primary)] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>

      {/* Title */}
      <h3 className="mb-2 font-display text-lg font-semibold">{title}</h3>

      {/* Description */}
      <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {description}
      </p>

      {/* Learn More Link */}
      <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] transition-all duration-200 group-hover:gap-2">
        {learnMoreText}
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
