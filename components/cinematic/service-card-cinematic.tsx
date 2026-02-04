"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";

// Dynamic icon component - defined outside render to satisfy static component rules
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const IconComponent = icons[name] || icons.Package;
  return <IconComponent className={className} />;
}

interface ServiceCardCinematicProps {
  iconName: string;
  title: string;
  description: string;
  href: string;
  learnMoreText: string;
  index?: number;
}

export function ServiceCardCinematic({
  iconName,
  title,
  description,
  href,
  learnMoreText,
  index = 0,
}: ServiceCardCinematicProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { isDesktop, prefersReducedMotion } = useUIStore();

  // Mouse tracking for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring values for the tilt
  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  // Handle mouse move for 3D effect
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isDesktop || prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Disable 3D on mobile or reduced motion
  const use3D = isDesktop && !prefersReducedMotion;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <Link
        ref={cardRef}
        href={href}
        className="surface-card group relative block overflow-hidden p-6 lg:p-8 transition-shadow duration-500"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div className="relative" style={use3D ? { rotateX, rotateY } : {}}>
          {/* Background gradient on hover */}
          <motion.div
            className="absolute -inset-6 lg:-inset-8 bg-gradient-to-br from-[var(--brand-primary)]/10 via-transparent to-[var(--brand-accent)]/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Glowing orb behind icon */}
          <motion.div
            className="absolute -top-4 -left-4 w-24 h-24 bg-[var(--brand-primary)]/20 rounded-full blur-2xl"
            animate={{
              scale: isHovered ? 1.5 : 1,
              opacity: isHovered ? 0.6 : 0.3,
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Icon container with depth */}
          <motion.div
            className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500"
            style={{
              background: isHovered ? "var(--brand-primary)" : "rgba(255, 70, 0, 0.1)",
              boxShadow: isHovered
                ? "0 8px 30px rgba(255, 70, 0, 0.3)"
                : "0 4px 20px rgba(255, 70, 0, 0.1)",
            }}
            animate={{
              y: isHovered ? -5 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <DynamicIcon
              name={iconName}
              className={`h-7 w-7 transition-colors duration-300 ${
                isHovered ? "text-white" : "text-[var(--brand-primary)]"
              }`}
            />
          </motion.div>

          {/* Title with subtle animation */}
          <motion.h3
            className="relative mb-3 font-display text-xl font-semibold lg:text-2xl"
            animate={{
              x: isHovered ? 5 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.h3>

          {/* Description */}
          <motion.p
            className="relative mb-5 text-sm leading-relaxed text-[var(--text-muted)] lg:text-base"
            animate={{
              x: isHovered ? 5 : 0,
            }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            {description}
          </motion.p>

          {/* Learn More Link with arrow animation */}
          <motion.span
            className="relative inline-flex items-center gap-2 text-sm font-medium text-[var(--brand-primary)] lg:text-base"
            animate={{
              x: isHovered ? 8 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {learnMoreText}
            <motion.span
              animate={{
                x: isHovered ? 5 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </motion.span>

          {/* Bottom gradient line */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* Corner decoration */}
        <motion.div
          className="absolute top-0 right-0 w-20 h-20 overflow-hidden"
          animate={{
            opacity: isHovered ? 1 : 0.3,
          }}
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[var(--brand-primary)]/10 to-transparent transform -rotate-45 -translate-y-20 translate-x-20" />
        </motion.div>
      </Link>
    </motion.div>
  );
}

// Services section wrapper with grid
interface ServicesSectionCinematicProps {
  title: string;
  subtitle?: string;
  services: Array<{
    iconName: string;
    title: string;
    description: string;
    href: string;
  }>;
  learnMoreText: string;
}

export function ServicesSectionCinematic({
  title,
  subtitle,
  services,
  learnMoreText,
}: ServicesSectionCinematicProps) {
  const { prefersReducedMotion } = useUIStore();

  return (
    <section className="section-alt relative py-20 lg:py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-[var(--brand-primary)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[var(--brand-accent)]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle && <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>}
        </motion.div>

        {/* Services - Horizontal scroll on mobile, Grid on tablet+ */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[80vw] snap-center sm:w-auto sm:flex-shrink"
            >
              <ServiceCardCinematic
                iconName={service.iconName}
                title={service.title}
                description={service.description}
                href={service.href}
                learnMoreText={learnMoreText}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
