"use client";

import { motion, type MotionProps } from "framer-motion";

import type { LocalFeature } from "@/data/use-cases/comercio-local";

import { FeatureCard } from "./feature-card";

type FeatureGridProps = {
  title: string;
  description: string;
  features: readonly LocalFeature[];
  motionPreset: MotionProps;
};

export function FeatureGrid({
  title,
  description,
  features,
  motionPreset,
}: FeatureGridProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.7,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.35 };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-12 lg:px-16">
      <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={transition}
          className="max-w-xl space-y-4 text-center md:text-left"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
            IA que impulsa tu negocio
          </span>
          <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
            {title}
          </h2>
          <p className="font-inter text-base leading-relaxed text-brand-muted">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ ...transition, delay: 0.1 }}
          className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
