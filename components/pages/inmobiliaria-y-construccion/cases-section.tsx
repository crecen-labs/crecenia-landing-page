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
    <section className="bg-brand-light py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-12 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
            {copy.eyebrow}
          </span>
          <h2 className="font-orbitron mt-4 text-3xl font-semibold text-brand-primary sm:text-4xl">
            {copy.title}
          </h2>
          <p className="font-inter mt-4 text-base text-brand-muted">
            {copy.description}
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-10">
          {caseStudies.map((caseStudy) => (
            <CaseCard
              key={caseStudy.title}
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
  caseStudy: RealEstateCaseStudy;
  viewport: MotionProps["viewport"];
  transition: MotionProps["transition"];
};

function CaseCard({ caseStudy, viewport, transition }: CaseCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={transition}
      className="flex flex-col gap-8 rounded-[32px] border-l-4 border-brand-primary bg-white/90 p-10 shadow-lg transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl md:flex-row md:items-center md:justify-between"
    >
      <div className="flex flex-1 flex-col gap-5 text-center md:text-right">
        <h3 className="font-orbitron text-2xl font-semibold text-brand-primary md:ml-auto md:max-w-lg">
          {caseStudy.title}
        </h3>
        <p className="font-inter text-base leading-relaxed text-brand-muted md:ml-auto md:max-w-xl">
          {caseStudy.description}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
          {caseStudy.metrics.map((metric) => (
            <div
              key={metric.description}
              className="rounded-2xl border border-brand-accent/40 bg-brand-light/60 px-6 py-4 text-left shadow-sm sm:min-w-[180px] sm:text-right"
            >
              <p className="font-orbitron text-3xl font-semibold text-brand-primary">
                {metric.label}
              </p>
              <p className="font-roboto-mono mt-1 text-[0.65rem] uppercase tracking-[0.28em] text-brand-muted/70">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="md:ml-10 md:w-64">
        <div className="relative overflow-hidden rounded-3xl border border-brand-accent/40 bg-white/70 shadow-md transition-transform duration-300 hover:-translate-y-1">
          <Image
            src={caseStudy.image.src}
            alt={caseStudy.image.alt}
            width={420}
            height={280}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </motion.article>
  );
}
