"use client";

import Image from "next/image";

import type { LeisureCaseStudy } from "@/data/use-cases/ocio-y-entretenimiento";

type CaseCardProps = {
  study: LeisureCaseStudy;
};

export function CaseCard({ study }: CaseCardProps) {
  return (
    <article className="flex flex-col gap-6 rounded-3xl border border-brand-accent/30 bg-white/95 p-8 shadow-lg transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="relative overflow-hidden rounded-2xl border border-brand-accent/30 bg-white shadow-md">
        <Image
          src={study.image.src}
          alt={study.image.alt}
          width={420}
          height={280}
          className="h-48 w-full object-cover"
        />
      </div>
      <div className="space-y-3">
        <h3 className="font-orbitron text-xl font-semibold text-brand-primary sm:text-2xl">
          {study.title}
        </h3>
        <p className="font-inter text-sm leading-relaxed text-brand-muted sm:text-base">
          {study.description}
        </p>
      </div>
    </article>
  );
}
