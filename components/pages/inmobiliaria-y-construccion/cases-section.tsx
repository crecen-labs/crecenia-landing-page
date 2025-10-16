"use client";

import Image from "next/image";
import { motion, type MotionProps } from "framer-motion";

import type {
  RealEstateCaseCopy,
  RealEstateCaseStudy,
} from "@/data/use-cases/inmobiliaria-y-construccion";

type CaseSectionProps = {
  copy: RealEstateCaseCopy;
  caseStudies: readonly RealEstateCaseStudy[];
  motionPreset: MotionProps;
};

export function CaseSection({
  copy,
  caseStudies,
  motionPreset,
}: CaseSectionProps) {
  const viewport = motionPreset.viewport ?? { once: true, amount: 0.4 };
  const transition: MotionProps["transition"] = {
    duration: 0.7,
    ease: "easeOut",
    ...(motionPreset.transition ?? {}),
  };

  return (
    <section className="relative overflow-hidden bg-brand-light py-16">
      <div className="relative mx-auto max-w-6xl px-6 md:px-12 lg:px-16">
        <motion.div
          {...motionPreset}
          transition={transition}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-orbitron mt-4 text-3xl font-semibold text-brand-primary sm:text-4xl">
            {copy.title}
          </h2>
          <p className="font-inter mt-4 text-base leading-relaxed text-brand-muted">
            {copy.description}
          </p>
        </motion.div>

        <div className="mt-16 flex flex-col gap-12">
          {caseStudies.map((caseStudy, index) => (
            <CaseCard
              key={caseStudy.title}
              index={index}
              caseStudy={caseStudy}
              viewport={viewport}
              transition={transition}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type CaseCardProps = {
  index: number;
  caseStudy: RealEstateCaseStudy;
  viewport: MotionProps["viewport"];
  transition: MotionProps["transition"];
};

function CaseCard({ caseStudy, viewport, transition, index }: CaseCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ ...transition, delay: index * 0.08 }}
      className="grid gap-8 rounded-[32px] border border-brand-secondary/30 bg-brand-light p-10 shadow-sm shadow-brand-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:shadow-brand-primary md:grid-cols-[1.1fr,0.9fr]"
    >
      <div className="flex flex-col gap-5">
        <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-accent">
          Caso {index + 1}
        </span>
        <h3 className="font-orbitron text-2xl font-semibold text-brand-primary sm:text-3xl">
          {caseStudy.title}
        </h3>
        <p className="font-inter text-base leading-relaxed text-brand-muted">
          {caseStudy.description}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudy.metrics.map((metric) => (
            <div
              key={metric.description}
              className="rounded-2xl border border-brand-white bg-brand-white px-6 py-4 shadow-sm shadow-brand-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:shadow-brand-primary"
            >
              <p className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
                {metric.label}
              </p>
              <p className="font-roboto-mono mt-2 text-[0.6rem] uppercase tracking-[0.28em] text-brand-muted">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-brand-secondary/40 bg-brand-primary/10 shadow-lg transition-transform duration-300 hover:-translate-y-1">
        <Image
          src={caseStudy.image.src}
          alt={caseStudy.image.alt}
          width={520}
          height={360}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 via-brand-primary/0 to-transparent" />
      </div>
    </motion.article>
  );
}
