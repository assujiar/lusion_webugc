import type { LucideIcon } from "lucide-react";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  title: string;
  subtitle?: string;
  steps: Step[];
}

export function ProcessSteps({ title, subtitle, steps }: ProcessStepsProps) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl">{title}</h2>
          {subtitle && <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>}
        </div>

        {/* Steps - Horizontal scroll on mobile, Grid on desktop */}
        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="absolute left-0 right-0 top-16 hidden h-0.5 bg-gradient-to-r from-transparent via-[var(--border-default)] to-transparent lg:block" />

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-3 lg:gap-12 lg:overflow-visible xl:grid-cols-5">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center flex-shrink-0 w-[70vw] snap-center sm:w-[45vw] lg:w-auto lg:flex-shrink"
              >
                {/* Step Number & Icon */}
                <div className="relative mx-auto mb-6">
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-white shadow-lg">
                    <step.icon className="h-7 w-7" />
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-accent)] text-xs font-bold text-white">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <h3 className="mb-2 font-display text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
