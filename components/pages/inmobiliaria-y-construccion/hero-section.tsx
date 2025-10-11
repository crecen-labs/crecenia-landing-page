"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type MotionProps } from "framer-motion";

import type { RealEstateHeroContent } from "@/data/use-cases/inmobiliaria-y-construccion";

type HeroSectionProps = {
  content: RealEstateHeroContent;
  motionPreset: MotionProps;
};

export function HeroSection({ content, motionPreset }: HeroSectionProps) {
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.4 };
  const transition: MotionProps["transition"] = {
    duration: 0.7,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-light via-white to-brand-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(107,122,255,0.18),_transparent_60%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-[1.05fr,0.95fr] md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={transition}
          className="order-2 flex justify-center md:order-1"
        >
          <div className="relative w-full max-w-[460px]">
            <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-r from-brand-primary/30 via-brand-secondary/25 to-brand-accent/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[36px] border border-brand-accent/40 bg-white/85 shadow-2xl transition-transform duration-700 hover:-translate-y-2">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                width={920}
                height={1120}
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-primary/85 via-brand-primary/20 to-transparent p-6">
                <p className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-light">
                  {content.image.annotation}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={transition}
          className="order-1 flex flex-col gap-6 text-center md:order-2 md:text-right"
        >
          <span className="font-roboto-mono inline-flex items-center gap-2 self-center rounded-full border border-brand-accent/40 bg-white/85 px-4 py-2 text-[0.7rem] uppercase tracking-[0.3em] text-brand-muted md:self-end">
            {content.eyebrow}
          </span>

          <h1 className="font-orbitron text-4xl font-semibold leading-tight text-brand-primary sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>

          <p className="font-inter text-base leading-relaxed text-brand-muted sm:text-lg md:ml-auto md:max-w-xl">
            {content.description}
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
            <Link
              href={content.cta.href}
              className="font-roboto-mono inline-flex items-center justify-center rounded-full bg-brand-primary px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/40"
            >
              {content.cta.label}
            </Link>
            <p className="font-inter text-sm text-brand-muted">
              {content.helperText}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
