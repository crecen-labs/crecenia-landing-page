"use client";

import type { LocalFeature } from "@/data/use-cases/comercio-local";

type FeatureCardProps = {
  feature: LocalFeature;
};

export function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <article className="group h-full rounded-3xl border border-brand-accent/30 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-brand-primary/60">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-orbitron mt-6 text-lg font-semibold text-brand-primary">{feature.title}</h3>
      <p className="font-inter mt-3 text-sm leading-relaxed text-brand-muted">{feature.description}</p>
    </article>
  );
}
