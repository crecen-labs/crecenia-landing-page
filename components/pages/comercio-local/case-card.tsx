"use client";

import Image from "next/image";

import type { LocalCaseStudy } from "@/data/use-cases/comercio-local";

type CaseCardProps = {
  study: LocalCaseStudy;
};

export function CaseCard({ study }: CaseCardProps) {
  return (
    <article className="grid gap-6 rounded-[32px] border border-brand-light bg-brand-white p-8 shadow-sm shadow-brand-light transition-transform duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-brand-primary md:grid-cols-[1.1fr,0.9fr]">
      <div className="flex flex-col gap-4">
        <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary">
          Caso {study.id}
        </span>
        <h3 className="font-orbitron text-2xl font-semibold text-brand-primary sm:text-3xl">
          {study.title}
        </h3>
        <p className="font-inter text-base leading-relaxed text-brand-muted">
          {study.description}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {study.metrics.map((metric) => (
            <div
              key={metric.description}
              className="rounded-2xl border border-brand-light bg-brand-light px-4 py-4 shadow-sm shadow-brand-light transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:shadow-brand-primary"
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

      <div className="relative overflow-hidden rounded-[28px] border border-brand-light bg-brand-primary/10 shadow-lg">
        <Image
          src={study.image.src}
          alt={study.image.alt}
          width={420}
          height={280}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/55 via-brand-primary/0 to-transparent" />
        <div className="absolute inset-0 flex items-end p-6">
          <p className="font-roboto-mono text-[0.65rem] uppercase tracking-[0.28em] text-brand-light/80">
            Comercio omnicanal
          </p>
        </div>
      </div>
    </article>
  );
}
