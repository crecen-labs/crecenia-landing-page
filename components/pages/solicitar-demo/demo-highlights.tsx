"use client";

import { motion } from "framer-motion";

import { demoHighlights } from "@/data/demo/demo-highlights";
import type { Highlight } from "@/types/demo/highlight";

export function DemoHighlights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mt-20"
    >
      <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
        Qué incluye tu demo gratuita
      </h3>
      <p className="mt-3 max-w-xl font-inter text-base text-brand-secondary">
        Resumimos la experiencia en puntos accionables para que puedas compartirla con tu equipo y
        decidir los siguientes pasos con claridad.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {demoHighlights.map((item) => (
          <HighlightCard key={item.title} {...item} />
        ))}
      </div>
    </motion.div>
  );
}

type HighlightCardProps = Highlight;

function HighlightCard({ icon: Icon, title, description }: HighlightCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-brand-primary/10 bg-brand-white p-6 shadow-sm shadow-brand-light transition-all"
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-secondary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex items-start gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary text-brand-white transition group-hover:bg-brand-light group-hover:text-brand-primary">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h4 className="font-inter text-lg font-semibold text-brand-primary">{title}</h4>
          <p className="mt-2 font-inter text-sm text-brand-muted">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
