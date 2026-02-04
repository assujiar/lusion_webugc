import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  quote: string;
  result: string;
  href: string;
}

interface CaseStudyTeaserProps {
  title: string;
  subtitle?: string;
  caseStudies: CaseStudy[];
  viewAllText: string;
  viewAllHref: string;
}

export function CaseStudyTeaser({
  title,
  subtitle,
  caseStudies,
  viewAllText,
  viewAllHref,
}: CaseStudyTeaserProps) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
          {subtitle && <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>}
        </div>

        {/* Case Studies - Horizontal scroll on mobile, Grid on desktop */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible xl:grid-cols-3">
          {caseStudies.map((study) => (
            <Link
              key={study.id}
              href={study.href}
              className="surface-card group p-6 transition-all duration-300 flex-shrink-0 w-[85vw] snap-center sm:w-[70vw] lg:w-auto lg:flex-shrink"
            >
              {/* Quote Icon */}
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                <Quote className="h-5 w-5" />
              </div>

              {/* Quote Text */}
              <p className="mb-4 text-[var(--text-secondary)] italic leading-relaxed">
                &ldquo;{study.quote}&rdquo;
              </p>

              {/* Company Info */}
              <div className="mb-4">
                <p className="font-semibold text-[var(--text)]">{study.company}</p>
                <p className="text-sm text-[var(--text-muted)]">{study.industry}</p>
              </div>

              {/* Result Highlight */}
              <div className="rounded-lg bg-[var(--brand-primary)]/5 p-3">
                <p className="text-sm font-medium text-[var(--brand-primary)]">{study.result}</p>
              </div>

              {/* Hover indicator */}
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] opacity-0 transition-all duration-200 group-hover:opacity-100">
                Read full story
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-12 text-center">
          <Link href={viewAllHref} className="btn btn-secondary btn-md inline-flex">
            {viewAllText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
