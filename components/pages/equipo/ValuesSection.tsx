"use client";

import { motion } from "framer-motion";
import { Cog, Globe2, Handshake, Lightbulb } from "lucide-react";

import type { TeamValue } from "../../../types/team/team-value";

const iconMap = {
  handshake: Handshake,
  cog: Cog,
  lightbulb: Lightbulb,
  globe: Globe2,
} as const;

type ValuesSectionProps = {
  values: TeamValue[];
};

export function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-light py-24">
      <div className="relative mx-auto flex max-w-5xl flex-col gap-12 px-6 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
            Nuestra forma de trabajar
          </h2>
          <p className="font-inter mt-4 text-base leading-relaxed text-brand-muted">
            Guiamos cada proyecto combinando metodologia, datos y empatia para crear soluciones sostenibles y centradas
            en las personas.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {values.map((value, index) => {
            const Icon = iconMap[value.icon];
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
                className="flex flex-col gap-4 rounded-[24px] border border-brand-light bg-brand-white p-8 text-left shadow-sm shadow-brand-light transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-md hover:shadow-brand-primary"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-brand-light">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-orbitron text-xl font-semibold text-brand-primary">{value.title}</h3>
                <p className="font-inter text-sm leading-relaxed text-brand-muted">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
