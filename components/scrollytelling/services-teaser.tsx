"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as LucideIcons from "lucide-react";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, useInView } from "framer-motion";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Dynamic icon component - defined outside render to satisfy static component rules
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const IconComponent = icons[name] || icons.Package;
  return <IconComponent className={className} />;
}

interface ServiceCardProps {
  iconName: string;
  title: string;
  description: string;
  href: string;
  learnMoreText: string;
  index?: number;
  features?: string[]; // Features shown on flip side
  stat?: {
    value: string;
    label: string;
  };
  image?: string; // Background image
}

// 3D Flip Card with tilt effect
function ServiceFlipCard({
  iconName,
  title,
  description,
  href,
  learnMoreText,
  index = 0,
  features = [],
  stat,
  image,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { isDesktop, prefersReducedMotion } = useUIStore();

  // Mouse tracking for 3D tilt effect (max 7 degrees)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring config for smooth tilt
  const springConfig = { stiffness: 150, damping: 20 };
  const MAX_ROTATION = 7; // Max rotation in degrees to avoid nausea

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [MAX_ROTATION, -MAX_ROTATION]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-MAX_ROTATION, MAX_ROTATION]),
    springConfig
  );

  // Handle mouse move for 3D tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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

  const handleFlip = () => {
    if (!prefersReducedMotion) {
      setIsFlipped(!isFlipped);
    }
  };

  const use3D = isDesktop && !prefersReducedMotion;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative aspect-[5/7]"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        className="relative w-full h-full cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={handleFlip}
        style={{
          transformStyle: "preserve-3d",
          rotateX: use3D && !isFlipped ? rotateX : 0,
          rotateY: use3D && !isFlipped ? rotateY : 0,
        }}
        animate={{
          rotateY: isFlipped ? 180 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 60,
          damping: 15,
          mass: 1,
        }}
      >
        {/* Front Face */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden rounded-2xl overflow-hidden",
            "shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3),0_8px_16px_-8px_rgba(0,0,0,0.15)]",
            "dark:shadow-[0_0_20px_rgba(255,70,0,0.25),0_0_40px_rgba(255,70,0,0.1)]"
          )}
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Background Image */}
          {image && (
            <div className="absolute inset-0">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          )}

          {/* Gradient Overlay - 100% opacity at bottom to 0% at top */}
          <div className="absolute inset-0 bg-gradient-to-t from-white from-0% via-white/70 via-40% to-transparent to-100% dark:from-slate-900 dark:from-0% dark:via-slate-900/70 dark:via-40% dark:to-transparent dark:to-100%" />

          {/* Additional hover overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-[var(--brand-primary)]/20 via-transparent to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered && !isFlipped ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Content container */}
          <div className="absolute inset-0 p-4 lg:p-6 flex flex-col justify-end">
            {/* Icon container - fixed position */}
            <motion.div
              className="relative mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-500 flex-shrink-0"
              style={{
                backgroundColor: "white",
                boxShadow: "0 4px 12px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)",
              }}
              animate={{
                y: isHovered && !isFlipped ? -4 : 0,
                scale: isHovered && !isFlipped ? 1.1 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <DynamicIcon name={iconName} className="h-5 w-5 text-[var(--brand-primary)]" />
            </motion.div>

            {/* Title - fixed height with line clamp */}
            <motion.h3
              className="relative mb-1.5 font-display text-lg font-bold lg:text-xl text-slate-900 dark:text-white line-clamp-2 min-h-[2.75rem] lg:min-h-[3rem]"
              animate={{ x: isHovered && !isFlipped ? 4 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {title}
            </motion.h3>

            {/* Description - fixed height with line clamp */}
            <motion.p
              className="relative mb-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 min-h-[2rem]"
              animate={{ x: isHovered && !isFlipped ? 4 : 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              {description}
            </motion.p>

            {/* Flip hint and Learn more - always at bottom */}
            <motion.div
              className="flex items-center justify-between flex-shrink-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                Tap to reveal
              </span>

              <Link
                href={href}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand-primary)] hover:underline"
              >
                {learnMoreText}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* Bottom gradient line on hover */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: isHovered && !isFlipped ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Back Face */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden",
            "rounded-2xl overflow-hidden p-4 lg:p-6",
            "bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-sinopia)]",
            "shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3),0_8px_16px_-8px_rgba(0,0,0,0.15)]",
            "dark:shadow-[0_0_20px_rgba(255,70,0,0.25),0_0_40px_rgba(255,70,0,0.1)]"
          )}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Back content */}
          <div className="relative h-full flex flex-col text-white">
            {/* Stat highlight */}
            {stat && (
              <div className="mb-6 text-center">
                <div className="font-display text-4xl font-black mb-1">{stat.value}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </div>
            )}

            {/* Features list */}
            {features.length > 0 && (
              <div className="flex-1">
                <h4 className="font-display text-lg font-semibold mb-4">Key Features</h4>
                <ul className="space-y-2">
                  {features.slice(0, 4).map((feature, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-2 text-sm text-white/90"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isFlipped ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <Link
              href={href}
              onClick={(e) => e.stopPropagation()}
              className="mt-4 inline-flex items-center justify-center gap-2 w-full py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-sm font-medium transition-colors"
            >
              {learnMoreText}
              <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Tap to flip back hint */}
            <div className="mt-3 text-center text-xs text-white/60">Tap to flip back</div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-xl" />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Services section wrapper
interface ServicesTeaserProps {
  title: string;
  subtitle?: string;
  services: Array<{
    iconName: string;
    title: string;
    description: string;
    href: string;
    features?: string[];
    stat?: {
      value: string;
      label: string;
    };
    image?: string;
  }>;
  learnMoreText: string;
}

export function ServicesTeaser({ title, subtitle, services, learnMoreText }: ServicesTeaserProps) {
  const { prefersReducedMotion } = useUIStore();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="section-alt relative py-20 lg:py-28 overflow-hidden">
      {/* Background decoration - contained */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--brand-primary)]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[var(--brand-accent)]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/4" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle && <p className="text-lg text-[var(--text-muted)]">{subtitle}</p>}

          {/* Interactive hint */}
          <motion.p
            className="mt-4 text-sm text-[var(--brand-primary)] flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <Sparkles className="h-4 w-4" />
            Tap cards to reveal more
          </motion.p>
        </motion.div>

        {/* Services - Horizontal scroll on mobile, 3x2 Grid on tablet+ */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible lg:grid-cols-3 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[80vw] snap-center sm:w-auto sm:flex-shrink"
            >
              <ServiceFlipCard
                iconName={service.iconName}
                title={service.title}
                description={service.description}
                href={service.href}
                learnMoreText={learnMoreText}
                features={service.features}
                stat={service.stat}
                image={service.image}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesTeaser;
