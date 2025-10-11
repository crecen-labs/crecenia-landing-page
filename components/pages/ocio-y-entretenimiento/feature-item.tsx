"use client";

import Image from "next/image";

import type { LeisureFeature } from "@/data/use-cases/ocio-y-entretenimiento";

type FeatureItemProps = {
  feature: LeisureFeature;
  reverse?: boolean;
};

export function FeatureItem({ feature, reverse = false }: FeatureItemProps) {
  const Icon = feature.icon;

  return (
    <article
      className={`flex flex-col items-center gap-8 rounded-3xl border border-brand-accent/30 bg-white/90 p-8 shadow-lg transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="flex-1 space-y-4 text-center md:text-left">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="font-orbitron text-xl font-semibold text-brand-primary sm:text-2xl">
          {feature.title}
        </h3>
        <p className="font-inter text-sm leading-relaxed text-brand-muted sm:text-base">
          {feature.description}
        </p>
      </div>

      {feature.image ? (
        <div className="md:w-56">
          <div className="relative overflow-hidden rounded-2xl border border-brand-accent/30 bg-white shadow-md">
            <Image
              src={feature.image.src}
              alt={feature.image.alt}
              width={360}
              height={240}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      ) : null}
    </article>
  );
}
