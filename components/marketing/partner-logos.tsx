"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface PartnerLogosProps {
  title: string;
  description?: string;
  tagline?: string;
}

const partners = [
  {
    name: "IATA",
    logo: "/logos/global_alliances/Iata_official_logo.svg",
    fullName: "International Air Transport Association",
  },
  {
    name: "WCA Family",
    logo: "/logos/global_alliances/WCA Family.svg",
    fullName: "WCA Family of Logistic Networks",
  },
  {
    name: "WCA World",
    logo: "/logos/global_alliances/logo_wcaworld.svg",
    fullName: "WCAworld",
  },
  {
    name: "ALFI",
    logo: "/logos/global_alliances/ALFI-Logo.svg",
    fullName: "ALFI/ILFA",
  },
  {
    name: "INFA",
    logo: "/logos/global_alliances/INFA-Logo.svg",
    fullName: "INFA (GAFEKSI)",
  },
  {
    name: "IGLN",
    logo: "/logos/global_alliances/IGLN-Logo.svg",
    fullName: "IGLN Network",
  },
  {
    name: "JCTRANS",
    logo: "/logos/global_alliances/JC Premium-logo.svg",
    fullName: "JCTRANS (JC Premium)",
  },
  {
    name: "Seajet",
    logo: "/logos/global_alliances/SEAJET LOGISTICS.svg",
    fullName: "Seajet Logistics",
  },
];

export function PartnerLogos({ title, description, tagline }: PartnerLogosProps) {
  return (
    <section className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--text-primary) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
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
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">{title}</h2>
          {description && (
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">{description}</p>
          )}
        </motion.div>

        {/* Partner Logos Grid - Claymorphism + Glassmorphism Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              className={cn(
                "group relative aspect-square rounded-2xl overflow-hidden cursor-default",
                // Glassmorphism base
                "bg-white/5 dark:bg-white/5",
                "backdrop-blur-md",
                // Claymorphism shadows
                "shadow-[8px_8px_16px_rgba(0,0,0,0.1),-4px_-4px_12px_rgba(255,255,255,0.1)]",
                "dark:shadow-[8px_8px_16px_rgba(0,0,0,0.3),-4px_-4px_12px_rgba(255,255,255,0.05)]",
                // Border
                "border border-white/20 dark:border-white/10",
                // Hover effects
                "hover:shadow-[12px_12px_24px_rgba(0,0,0,0.15),-6px_-6px_18px_rgba(255,255,255,0.15)]",
                "dark:hover:shadow-[12px_12px_24px_rgba(0,0,0,0.4),-6px_-6px_18px_rgba(255,255,255,0.08)]",
                "hover:border-[var(--brand-primary)]/30",
                "transition-all duration-300"
              )}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              {/* Inner glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Logo Container */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 lg:p-6">
                <div className="relative w-full h-16 lg:h-20 mb-3">
                  <Image
                    src={partner.logo}
                    alt={partner.fullName}
                    fill
                    className="object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 640px) 40vw, (max-width: 1024px) 25vw, 20vw"
                  />
                </div>
                <span className="text-xs lg:text-sm font-medium text-[var(--text-muted)] text-center group-hover:text-[var(--text-secondary)] transition-colors line-clamp-2">
                  {partner.fullName}
                </span>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        {tagline && (
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-12 bg-[var(--brand-primary)]" />
              <p className="font-display font-semibold text-lg text-[var(--brand-primary)]">
                {tagline}
              </p>
              <div className="h-px w-12 bg-[var(--brand-primary)]" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default PartnerLogos;
