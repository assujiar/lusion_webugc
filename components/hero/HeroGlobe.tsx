"use client";

import { useEffect, useRef } from "react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

interface HeroGlobeProps {
  className?: string;
}

export function HeroGlobe({ className }: HeroGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { prefersReducedMotion } = useUIStore();
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const setSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    setSize();
    window.addEventListener("resize", setSize);

    // Globe parameters
    const centerX = canvas.getBoundingClientRect().width * 0.65;
    const centerY = canvas.getBoundingClientRect().height * 0.5;
    const radius =
      Math.min(canvas.getBoundingClientRect().width, canvas.getBoundingClientRect().height) * 0.35;

    // Particles for shipping routes
    interface Particle {
      angle: number;
      radius: number;
      speed: number;
      size: number;
      opacity: number;
      orbitTilt: number;
      orbitPhase: number;
    }

    const particles: Particle[] = [];
    const particleCount = prefersReducedMotion ? 0 : 60;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: radius * (0.8 + Math.random() * 0.5),
        speed: 0.002 + Math.random() * 0.003,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.5,
        orbitTilt: Math.random() * 0.5 - 0.25,
        orbitPhase: Math.random() * Math.PI * 2,
      });
    }

    // Grid lines for globe wireframe
    const latitudeLines = 8;
    const longitudeLines = 12;

    let rotation = 0;

    const draw = () => {
      const width = canvas.getBoundingClientRect().width;
      const height = canvas.getBoundingClientRect().height;

      ctx.clearRect(0, 0, width, height);

      // Draw glow effect behind globe
      const glowGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.5,
        centerX,
        centerY,
        radius * 1.8
      );
      glowGradient.addColorStop(0, "rgba(255, 70, 0, 0.08)");
      glowGradient.addColorStop(0.5, "rgba(255, 140, 0, 0.03)");
      glowGradient.addColorStop(1, "rgba(255, 70, 0, 0)");
      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw outer rings (orbital paths)
      for (let i = 0; i < 3; i++) {
        const ringRadius = radius * (1.2 + i * 0.25);
        const ringOpacity = 0.1 - i * 0.025;

        ctx.beginPath();
        ctx.ellipse(centerX, centerY, ringRadius, ringRadius * 0.3, 0.2 + i * 0.1, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 70, 0, ${ringOpacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw globe wireframe - latitude lines
      for (let i = 1; i < latitudeLines; i++) {
        const lat = (i / latitudeLines) * Math.PI - Math.PI / 2;
        const y = centerY + Math.sin(lat) * radius;
        const latRadius = Math.cos(lat) * radius;

        if (latRadius > 0) {
          ctx.beginPath();
          ctx.ellipse(centerX, y, latRadius, latRadius * 0.15, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 70, 0, ${0.08 + Math.cos(lat) * 0.05})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Draw globe wireframe - longitude lines
      for (let i = 0; i < longitudeLines; i++) {
        const lng = (i / longitudeLines) * Math.PI + rotation;

        ctx.beginPath();
        for (let j = 0; j <= 50; j++) {
          const lat = (j / 50) * Math.PI - Math.PI / 2;
          const x = centerX + Math.cos(lat) * Math.sin(lng) * radius;
          const y = centerY + Math.sin(lat) * radius;
          const z = Math.cos(lat) * Math.cos(lng);

          if (z > -0.2) {
            if (j === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
        }
        ctx.strokeStyle = `rgba(255, 70, 0, 0.1)`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw globe sphere outline with gradient
      const sphereGradient = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        0,
        centerX,
        centerY,
        radius
      );
      sphereGradient.addColorStop(0, "rgba(255, 100, 50, 0.15)");
      sphereGradient.addColorStop(0.7, "rgba(255, 70, 0, 0.08)");
      sphereGradient.addColorStop(1, "rgba(255, 70, 0, 0.02)");

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGradient;
      ctx.fill();

      // Globe edge highlight
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 70, 0, 0.2)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw animated particles (shipping routes)
      particles.forEach((particle) => {
        const x =
          centerX + Math.cos(particle.angle) * particle.radius * Math.cos(particle.orbitTilt);
        const y =
          centerY +
          Math.sin(particle.angle) * particle.radius * 0.4 +
          Math.cos(particle.angle) * particle.radius * Math.sin(particle.orbitTilt) * 0.3;

        // Only draw if "in front" of globe
        const depth = Math.sin(particle.angle + particle.orbitPhase);
        if (depth > -0.3) {
          const adjustedOpacity = particle.opacity * (0.5 + depth * 0.5);

          // Particle glow
          const particleGlow = ctx.createRadialGradient(x, y, 0, x, y, particle.size * 3);
          particleGlow.addColorStop(0, `rgba(255, 140, 0, ${adjustedOpacity})`);
          particleGlow.addColorStop(1, "rgba(255, 70, 0, 0)");
          ctx.fillStyle = particleGlow;
          ctx.fillRect(
            x - particle.size * 3,
            y - particle.size * 3,
            particle.size * 6,
            particle.size * 6
          );

          // Particle core
          ctx.beginPath();
          ctx.arc(x, y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 200, 150, ${adjustedOpacity})`;
          ctx.fill();
        }

        particle.angle += particle.speed;
      });

      // Jakarta marker (UGC HQ)
      const jakartaLng = (106.845 / 180) * Math.PI + rotation;
      const jakartaLat = (-6.2 / 90) * (Math.PI / 2);
      const jakartaZ = Math.cos(jakartaLat) * Math.cos(jakartaLng);

      if (jakartaZ > 0) {
        const jakartaX = centerX + Math.cos(jakartaLat) * Math.sin(jakartaLng) * radius;
        const jakartaY = centerY + Math.sin(jakartaLat) * radius;

        // Pulse effect
        if (!prefersReducedMotion) {
          const pulseRadius = 8 + Math.sin(Date.now() * 0.005) * 4;
          ctx.beginPath();
          ctx.arc(jakartaX, jakartaY, pulseRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 70, 0, ${0.3 - pulseRadius * 0.02})`;
          ctx.fill();
        }

        // Marker dot
        ctx.beginPath();
        ctx.arc(jakartaX, jakartaY, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#FF4600";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Update rotation
      if (!prefersReducedMotion) {
        rotation += 0.003;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", setSize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full" style={{ opacity: 0.9 }} />

      {/* Additional CSS-based decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[var(--brand-primary)]/5" />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--bg)_70%)] opacity-60" />
    </div>
  );
}

export default HeroGlobe;
