import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface IndustryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  learnMoreText: string;
}

export function IndustryCard({
  icon: Icon,
  title,
  description,
  href,
  learnMoreText,
}: IndustryCardProps) {
  return (
    <Link href={href} className="surface-card group p-6 transition-all duration-300">
      {/* Icon with industry accent */}
      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)] transition-all duration-300 group-hover:bg-[var(--brand-accent)] group-hover:text-white">
        <Icon className="h-7 w-7" />
      </div>

      {/* Title */}
      <h3 className="mb-2 font-display text-xl font-bold">{title}</h3>

      {/* Description */}
      <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {description}
      </p>

      {/* Learn More */}
      <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-accent)] transition-all duration-200 group-hover:gap-2">
        {learnMoreText}
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
