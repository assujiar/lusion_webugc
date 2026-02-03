import { Shield, Award, CheckCircle, BadgeCheck } from "lucide-react";

interface Certification {
  id: string;
  name: string;
  icon?: "shield" | "award" | "check" | "badge";
}

interface ProofBarProps {
  title?: string;
  certifications: Certification[];
}

const iconMap = {
  shield: Shield,
  award: Award,
  check: CheckCircle,
  badge: BadgeCheck,
};

export function ProofBar({ title, certifications }: ProofBarProps) {
  return (
    <section className="border-y border-[var(--border-muted)] bg-[var(--bg-subtle)] py-6">
      <div className="container-custom">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
          {title && (
            <p className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">
              {title}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            {certifications.map((cert) => {
              const Icon = cert.icon ? iconMap[cert.icon] : Shield;
              return (
                <div
                  key={cert.id}
                  className="flex items-center gap-2 text-[var(--text-secondary)]"
                >
                  <Icon className="h-5 w-5 text-[var(--brand-primary)]" />
                  <span className="text-sm font-medium">{cert.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
