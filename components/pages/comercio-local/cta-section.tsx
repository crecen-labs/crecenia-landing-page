"use client";

import Link from "next/link";

import type { LocalCTAContent } from "@/data/use-cases/comercio-local";
import { ArrowRight } from "lucide-react";

type CTASectionProps = {
  content: LocalCTAContent;
};

export function CTASection({ content }: CTASectionProps) {
  return (
    <section className="bg-brand-light pb-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[32px] border border-brand-light bg-brand-white px-8 py-14 text-center shadow-md shadow-brand-light backdrop-blur">
        <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
          {content.title}
        </h2>
        <p className="font-inter max-w-2xl text-base text-brand-muted sm:text-lg">
          {content.description}
        </p>
        <Link
          href={content.ctaHref}
          className="font-roboto-mono inline-flex items-center gap-3 rounded-full bg-brand-primary px-10 py-4 text-base font-semibold text-brand-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/50 active:translate-y-0 active:scale-95"
        >
          {content.ctaLabel}
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
