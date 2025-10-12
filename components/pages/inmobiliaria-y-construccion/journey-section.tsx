"use client";

import { motion, type MotionProps } from "framer-motion";

import type { RealEstateJourneyCopy } from "@/data/use-cases/inmobiliaria-y-construccion";

type JourneySectionProps = {
  copy: RealEstateJourneyCopy;
  motionPreset: MotionProps;
};

export function JourneySection({ copy, motionPreset }: JourneySectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-12 lg:px-16">
      <motion.div
        {...motionPreset}
        transition={{ ...motionPreset.transition, duration: 0.8 }}
        className="grid gap-10 rounded-[32px] border border-brand-secondary/20 bg-white/95 p-10 shadow-xl backdrop-blur md:grid-cols-[1.05fr,0.95fr]"
      >
        <div className="space-y-6">
          <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
            {copy.title}
          </h2>
          <p className="font-inter text-base leading-relaxed text-brand-muted">
            {copy.description}
          </p>

          <ul className="space-y-4 text-sm text-brand-muted">
            {copy.stages.map((stage) => (
              <li key={stage.title} className="font-inter flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-brand-primary" />
                <div>
                  <p className="font-orbitron text-base font-semibold text-brand-primary">
                    {stage.title}
                  </p>
                  <p className="font-inter text-sm text-brand-muted/85">{stage.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="flex flex-col gap-4 rounded-3xl border border-brand-secondary/30 bg-brand-light/70 p-8 shadow-inner"
        >
          <h3 className="font-orbitron text-xl font-semibold text-brand-primary">
            Lo que conseguimos
          </h3>
          <ul className="space-y-4">
            {copy.outcomes.map((outcome) => (
              <li key={outcome.description} className="rounded-2xl bg-white/90 p-5 shadow-md">
                <p className="font-orbitron text-3xl font-semibold text-brand-primary">
                  {outcome.label}
                </p>
                <p className="font-roboto-mono mt-2 text-[0.7rem] uppercase tracking-[0.3em] text-brand-muted">
                  {outcome.description}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

