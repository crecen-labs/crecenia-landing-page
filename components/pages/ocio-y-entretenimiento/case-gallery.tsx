"use client";

import { motion, type MotionProps } from "framer-motion";

import type { LeisureCaseStudy } from "@/data/use-cases/ocio-y-entretenimiento";

import { CaseCard } from "./case-card";

type CaseGalleryProps = {
  studies: readonly LeisureCaseStudy[];
  motionPreset: MotionProps;
};

export function CaseGallery({ studies, motionPreset }: CaseGalleryProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.7,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.3 };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-12 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={transition}
        className="text-center"
      >
        <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
          Casos reales
        </span>
        <h2 className="font-orbitron mt-4 text-3xl font-semibold text-brand-primary sm:text-4xl">
          Resultados medibles en ocio y entretenimiento
        </h2>
        <p className="font-inter mt-4 text-base text-brand-muted">
          Desde festivales y conciertos hasta estrenos digitales, automatizamos la experiencia completa del fan.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ ...transition, delay: 0.1 }}
        className="mt-16 grid gap-6 md:grid-cols-3"
      >
        {studies.map((study) => (
          <CaseCard key={study.title} study={study} />
        ))}
      </motion.div>
    </section>
  );
}
