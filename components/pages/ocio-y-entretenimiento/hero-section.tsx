"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type MotionProps } from "framer-motion";

import type { LeisureHeroContent } from "@/data/use-cases/ocio-y-entretenimiento";

type HeroSectionProps = {
  content: LeisureHeroContent;
  motionPreset: MotionProps;
};

export function HeroSection({ content, motionPreset }: HeroSectionProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.75,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.4 };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-light via-white to-brand-light/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(61,43,255,0.18),_transparent_60%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={transition}
          className="flex-1 space-y-6 text-center md:text-left"
        >
          <span className="font-roboto-mono inline-flex items-center gap-2 rounded-full border border-brand-accent/40 bg-white/90 px-4 py-2 text-[0.7rem] uppercase tracking-[0.3em] text-brand-muted">
            {content.eyebrow}
          </span>
          <h1 className="font-orbitron text-4xl font-semibold text-brand-primary sm:text-5xl">
            {content.title}
          </h1>
          <p className="font-inter text-base leading-relaxed text-brand-muted sm:text-lg">
            {content.description}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center md:justify-start">
            <Link
              href={content.ctaHref}
              className="font-roboto-mono inline-flex items-center justify-center rounded-full bg-brand-primary px-8 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/40"
            >
              {content.ctaLabel}
            </Link>
            <p className="font-inter text-sm text-brand-muted">{content.helperText}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ ...transition, delay: 0.1 }}
          className="flex-1"
        >
          <div className="relative w-full max-w-[480px]">
            <div className="absolute inset-0 translate-x-6 translate-y-6 rounded-[36px] bg-gradient-to-tr from-brand-primary/25 via-brand-secondary/25 to-brand-accent/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[36px] border border-brand-accent/40 bg-white shadow-2xl transition-transform duration-300 hover:-translate-y-2">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                width={960}
                height={1024}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
