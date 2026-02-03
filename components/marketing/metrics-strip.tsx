interface Metric {
  value: string;
  label: string;
  suffix?: string;
}

interface MetricsStripProps {
  metrics: Metric[];
}

export function MetricsStrip({ metrics }: MetricsStripProps) {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-custom">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="mb-2 font-display text-4xl font-black text-[var(--brand-primary)] lg:text-5xl">
                {metric.value}
                {metric.suffix && (
                  <span className="text-2xl lg:text-3xl">{metric.suffix}</span>
                )}
              </div>
              <p className="text-sm font-medium text-[var(--text-muted)] lg:text-base">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
