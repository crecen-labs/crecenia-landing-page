"use client";

import { motion, type MotionProps } from "framer-motion";

import type { LeisureFeature } from "@/data/use-cases/ocio-y-entretenimiento";

import { FeatureItem } from "./feature-item";

type FeatureListProps = {
  title: string;
  description: string;
  features: readonly LeisureFeature[];
  motionPreset: MotionProps;
};

export function FeatureList({
  title,
  description,
  features,
  motionPreset,
}: FeatureListProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.75,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.35 };

  return (
    <section className="mx-auto max-w-6xl space-y-12 px-6 py-24 md:px-12 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={transition}
        className="text-center"
      >
        <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
          Tu público, tu algoritmo
        </span>
        <h2 className="font-orbitron mt-4 text-3xl font-semibold text-brand-primary sm:text-4xl">
          {title}
        </h2>
        <p className="font-inter mt-4 text-base text-brand-muted">{description}</p>
      </motion.div>

      <div className="space-y-10">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -36 : 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ ...transition, delay: index * 0.05 }}
          >
            <FeatureItem feature={feature} reverse={index % 2 === 1} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
