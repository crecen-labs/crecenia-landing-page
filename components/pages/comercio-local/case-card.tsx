"use client";

import Image from "next/image";

import type { LocalCaseStudy } from "@/data/use-cases/comercio-local";

type CaseCardProps = {
  study: LocalCaseStudy;
};

export function CaseCard({ study }: CaseCardProps) {
  return (
    <article className="flex flex-col gap-6 rounded-3xl border border-brand-accent/30 bg-white/95 p-8 shadow-lg transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl md:flex-row md:items-center md:justify-between">
      <div className="flex-1 space-y-4 text-center md:text-left">
        <h3 className="font-orbitron text-xl font-semibold text-brand-primary sm:text-2xl">
          {study.title}
        </h3>
        <p className="font-inter text-sm leading-relaxed text-brand-muted sm:text-base">
          {study.description}
        </p>
      </div>

      <div className="md:ml-8 md:w-48">
        <div className="relative overflow-hidden rounded-2xl border border-brand-accent/30 bg-white shadow-md">
          <Image
            src={study.image.src}
            alt={study.image.alt}
            width={320}
            height={220}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </article>
  );
}
