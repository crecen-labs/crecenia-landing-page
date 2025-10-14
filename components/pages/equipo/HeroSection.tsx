"use client";

import { motion } from "framer-motion";

type HeroSectionProps = {
  title: string;
  subtitle: string;
  description: string;
};

export function HeroSection({ title, subtitle, description }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-brand-light/70 to-brand-white pt-20">
      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="font-orbitron text-4xl font-semibold text-brand-primary sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="font-inter text-lg text-brand-muted md:text-xl">{subtitle}</p>
          <p className="font-inter text-base leading-relaxed text-brand-muted/90 md:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
