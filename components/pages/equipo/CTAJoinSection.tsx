"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

type CTAJoinSectionProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
};

export function CTAJoinSection({ title, subtitle, ctaLabel, ctaHref }: CTAJoinSectionProps) {
  return (
    <section className="bg-brand-light py-20">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10 lg:px-16 bg-brand-primary py-12 rounded-[32px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <h2 className="font-orbitron text-3xl font-semibold text-brand-white sm:text-4xl">{title}</h2>
          <p className="font-inter text-base leading-relaxed text-brand-light/90 md:text-lg">{subtitle}</p>
          <Button
            asChild
            size="lg"
            className="font-roboto-mono rounded-full bg-brand-white px-8 py-6 text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-accent hover:text-brand-white focus:outline-none focus:ring-4 focus:ring-brand-primary/50 active:translate-y-0 active:scale-95"
          >
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
