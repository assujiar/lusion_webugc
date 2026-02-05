"use client";

import { motion } from "framer-motion";
import { Globe, Users, FileCheck, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";

interface GlobalAlliancesProps {
  title: string;
  description: string;
  networks: string;
  impact: string;
  tagline: string;
}

const allianceLogos = [
  { name: "IATA", abbr: "IATA" },
  { name: "WCA", abbr: "WCA" },
  { name: "ALFI/ILFA", abbr: "ALFI" },
  { name: "INFA", abbr: "INFA" },
  { name: "IGLN", abbr: "IGLN" },
  { name: "JCTRANS", abbr: "JCT" },
];

export function GlobalAlliances({
  title,
  description,
  networks,
  impact,
  tagline,
}: GlobalAlliancesProps) {
  return (
    <section className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--text-primary) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Globe className="h-6 w-6 text-[var(--brand-primary)]" />
            <span className="text-sm font-semibold text-[var(--brand-primary)] uppercase tracking-wider">
              Global Network
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            {title}
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Description */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>
            <p className="text-[var(--text-muted)] leading-relaxed text-sm">
              {networks}
            </p>
            <div className="p-4 rounded-lg bg-[var(--bg-default)] border border-[var(--border-default)]">
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {impact}
              </p>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-3 pt-4">
              <div className="h-1 w-12 bg-[var(--brand-primary)] rounded-full" />
              <p className="font-display font-semibold text-lg text-[var(--brand-primary)]">
                {tagline}
              </p>
            </div>
          </motion.div>

          {/* Right: Alliance Logos Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="grid grid-cols-3 gap-4">
              {allianceLogos.map((logo, index) => (
                <motion.div
                  key={logo.name}
                  className={cn(
                    "aspect-square rounded-xl border border-[var(--border-default)]",
                    "bg-[var(--bg-default)] flex flex-col items-center justify-center gap-2",
                    "hover:border-[var(--brand-primary)] hover:shadow-lg transition-all duration-300",
                    "group cursor-default"
                  )}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  whileHover={{ y: -4 }}
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center group-hover:bg-[var(--brand-primary)]/20 transition-colors">
                    <span className="font-display font-bold text-[var(--brand-primary)] text-sm">
                      {logo.abbr}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)] font-medium">
                    {logo.name}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-[var(--brand-primary)]" />
                <p className="text-xs text-[var(--text-muted)]">Global Partners</p>
              </div>
              <div className="text-center">
                <FileCheck className="h-6 w-6 mx-auto mb-2 text-[var(--brand-primary)]" />
                <p className="text-xs text-[var(--text-muted)]">Certified Agent</p>
              </div>
              <div className="text-center">
                <Handshake className="h-6 w-6 mx-auto mb-2 text-[var(--brand-primary)]" />
                <p className="text-xs text-[var(--text-muted)]">Trusted Network</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default GlobalAlliances;
