"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { RealEstateFinalCtaContent } from "@/data/use-cases/inmobiliaria-y-construccion";

type FinalCTAProps = {
  content: RealEstateFinalCtaContent;
};

export function FinalCTA({ content }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-brand-primary py-20">
      <div className="absolute inset-0 opacity-50">
        <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.28),_transparent_60%)]" />
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <h2 className="font-orbitron text-3xl font-semibold text-white sm:text-4xl">
          {content.title}
        </h2>
        <p className="font-inter max-w-2xl text-base text-brand-light">
          {content.description}
        </p>
        <Link
          href={content.cta.href}
          className="font-roboto-mono inline-flex items-center gap-3 rounded-full bg-white px-8 py-3 text-sm font-semibold text-brand-primary transition-colors duration-300 hover:bg-brand-accent hover:text-white focus:outline-none focus:ring-4 focus:ring-white/30"
        >
          {content.cta.label}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
