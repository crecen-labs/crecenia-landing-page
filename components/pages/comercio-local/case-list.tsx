"use client";

import { motion, type MotionProps } from "framer-motion";

import type { LocalCaseStudy } from "@/data/use-cases/comercio-local";

import { CaseCard } from "./case-card";

type CaseListProps = {
  studies: readonly LocalCaseStudy[];
  motionPreset: MotionProps;
};

export function CaseList({ studies, motionPreset }: CaseListProps) {
  const transition: MotionProps["transition"] = {
    duration: 0.7,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.35 };

  return (
    <section className="bg-brand-light/70 py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={transition}
          className="text-center"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
            Historias reales
          </span>
          <h2 className="font-orbitron mt-4 text-3xl font-semibold text-brand-primary sm:text-4xl">
            Casos que demuestran el impacto
          </h2>
          <p className="font-inter mt-4 text-base text-brand-muted">
            Acompañamos a tiendas y marketplaces a escalar sin perder el trato cercano.
          </p>
        </motion.div>

        <div className="space-y-10">
          {studies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ ...transition, delay: index * 0.08 }}
            >
              <CaseCard study={study} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
