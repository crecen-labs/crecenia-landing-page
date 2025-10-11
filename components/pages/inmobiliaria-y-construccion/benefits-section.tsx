"use client";

import { motion, type MotionProps } from "framer-motion";

import type {
  RealEstateBenefitsCopy,
  RealEstateFeature,
} from "@/data/use-cases/inmobiliaria-y-construccion";

type BenefitsSectionProps = {
  copy: RealEstateBenefitsCopy;
  features: readonly RealEstateFeature[];
  motionPreset: MotionProps;
};

export function BenefitsSection({
  copy,
  features,
  motionPreset,
}: BenefitsSectionProps) {
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.3 };
  const transition: MotionProps["transition"] = {
    duration: 0.7,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-12 lg:px-16">
      <div className="grid gap-12 lg:grid-cols-[0.95fr,1.2fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={transition}
          className="flex flex-col gap-6"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
            {copy.eyebrow}
          </span>
          <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
            {copy.title}
          </h2>
          <p className="font-inter text-base leading-relaxed text-brand-muted">
            {copy.description}
          </p>
          <p className="font-inter text-sm text-brand-muted/80">{copy.detail}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ ...transition, delay: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: RealEstateFeature }) {
  const Icon = feature.icon;

  return (
    <article className="group h-full rounded-3xl border border-brand-accent/30 bg-white/80 p-8 shadow-md backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-brand-primary/60">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="font-orbitron mt-6 text-xl font-semibold text-brand-primary">
        {feature.title}
      </h3>
      <p className="font-inter mt-4 text-sm leading-relaxed text-brand-muted">
        {feature.description}
      </p>
    </article>
  );
}
