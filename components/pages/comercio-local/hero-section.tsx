"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type MotionProps } from "framer-motion";
import { Sparkles } from "lucide-react";

import type { LocalHeroContent } from "@/data/use-cases/comercio-local";

type HeroSectionProps = {
  content: LocalHeroContent;
  motionPreset: MotionProps;
};

export function HeroSection({ content, motionPreset }: HeroSectionProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.85,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.35 };

  return (
    <section className="relative overflow-hidden mt-3">
      <div className="absolute inset-0 bg-brand-light" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.05fr,0.95fr] md:px-10 lg:px-16">
        <motion.div
          {...motionPreset}
          transition={{ ...transition, duration: 0.9 }}
          viewport={viewport}
          className="flex flex-col gap-6"
        >
          <span className="font-roboto-mono inline-flex items-center gap-2 rounded-full border border-brand-light bg-brand-white px-4 py-2 text-[0.7rem] uppercase tracking-[0.3em] text-brand-secondary shadow-md shadow-brand-light">
            {content.eyebrow}
          </span>

          <h1 className="font-orbitron text-3xl font-semibold leading-tight text-brand-primary sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>

          <p className="font-inter max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
            {content.description}
          </p>

          <motion.div
            {...motionPreset}
            transition={{ ...transition, delay: 0.15 }}
            className="flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href={content.ctaHref}
              className="font-roboto-mono inline-flex items-center gap-3 rounded-full bg-brand-primary px-8 py-4 text-sm font-semibold text-brand-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/45 active:translate-y-0 active:scale-95"
            >
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              {content.ctaLabel}
            </Link>
            <p className="font-inter text-sm text-brand-muted sm:max-w-xs">
              {content.helperText}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-[440px]">
            <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-brand-primary/20 via-brand-secondary/20 to-brand-accent/25 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-brand-secondary/30 bg-brand-primary text-brand-white shadow-2xl">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                width={880}
                height={960}
                className="h-full w-full object-cover opacity-90 mix-blend-luminosity"
                priority
              />

              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#2a1bcc]/85 via-[#2a1bcc]/35 to-transparent p-8">
                <p className="font-roboto-mono text-sm font-medium uppercase tracking-[0.3em] text-brand-light/80">
                  Comercio local �� Omnicanal �� Proximidad
                </p>
                <p className="font-orbitron mt-4 text-2xl font-semibold">
                  Experiencias cohesionadas en todos los canales
                </p>
                <p className="font-inter mt-3 text-sm text-brand-light">
                  Integraciones con TPV, ecommerce y campañas activas.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
