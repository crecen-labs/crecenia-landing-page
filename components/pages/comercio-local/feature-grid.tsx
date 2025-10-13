"use client";

import { motion, type MotionProps } from "framer-motion";

import type { LocalFeature } from "@/data/use-cases/comercio-local";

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
    duration: 0.8,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };

  return (
    <section className="relative bg-brand-primary text-brand-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(139,154,255,0.22),_transparent_60%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 md:flex-row md:px-10 lg:px-16">
        <motion.div
          {...motionPreset}
          transition={{ ...transition, duration: 0.85 }}
          className="flex-1 space-y-5"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-light/80">
            IA que impulsa tu negocio
          </span>
          <h2 className="font-orbitron text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          <p className="font-inter text-base text-brand-light/90">
            {description}
          </p>
        </motion.div>

        <ul className="grid flex-1 gap-4 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.li
                key={feature.title}
                {...motionPreset}
                transition={{ ...transition, delay: index * 0.08 }}
                whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
                className="group flex h-full flex-col gap-4 rounded-2xl bg-brand-light p-5 text-brand-primary shadow-lg backdrop-blur"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-brand-light shadow-md transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-brand-secondary group-hover:to-brand-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-orbitron text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="font-inter text-sm text-brand-muted">
                    {feature.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
