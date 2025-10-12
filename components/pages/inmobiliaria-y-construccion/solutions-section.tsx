"use client";

import { motion, type MotionProps } from "framer-motion";

import type {
  RealEstateBenefitsCopy,
  RealEstateFeature,
} from "@/data/use-cases/inmobiliaria-y-construccion";

type SolutionsSectionProps = {
  copy: RealEstateBenefitsCopy;
  solutions: readonly RealEstateFeature[];
  motionPreset: MotionProps;
};

export function SolutionsSection({
  copy,
  solutions,
  motionPreset,
}: SolutionsSectionProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.75,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };

  return (
    <section className="relative overflow-hidden bg-brand-primary text-brand-light">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_60%)]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.05fr,1fr] md:px-12 lg:px-16">
        <motion.div
          {...motionPreset}
          transition={transition}
          className="flex flex-col gap-5"
        >
          <span className="font-roboto-mono text-[0.7rem] uppercase tracking-[0.32em] text-brand-light/70">
            {copy.eyebrow}
          </span>
          <h2 className="font-orbitron text-3xl font-semibold text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="font-inter text-base leading-relaxed text-brand-light/90">
            {copy.description}
          </p>
          <p className="font-inter text-sm leading-relaxed text-brand-light/70">
            {copy.detail}
          </p>
        </motion.div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {solutions.map((solution, index) => (
            <motion.li
              key={solution.title}
              {...motionPreset}
              transition={{
                ...transition,
                delay: (motionPreset.transition?.delay ?? 0) + index * 0.08,
              }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/90 p-6 text-brand-primary shadow-xl backdrop-blur"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-secondary group-hover:text-white">
                <solution.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-orbitron text-lg font-semibold">{solution.title}</h3>
                <p className="font-inter text-sm text-brand-muted">{solution.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

