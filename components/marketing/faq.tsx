"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  title: string;
  subtitle?: string;
  items: FAQItem[];
}

export function FAQ({ title, subtitle, items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-subtle)]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 font-display text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-3xl space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="surface-card overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between p-5 text-left"
                aria-expanded={openIndex === index}
              >
                <span className="font-sans text-base font-medium pr-4">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-[var(--text-muted)] transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="border-t border-[var(--border-muted)] px-5 pb-5 pt-4">
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
