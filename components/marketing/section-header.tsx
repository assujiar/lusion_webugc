interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-12 max-w-2xl ${alignClass}`}>
      <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>
      )}
    </div>
  );
}
