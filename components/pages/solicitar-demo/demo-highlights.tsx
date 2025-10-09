"use client";

import { motion } from "framer-motion";

import { demoHighlights } from "./constants";
import type { ComponentType, SVGProps } from "react";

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
      <p className="mt-3 max-w-2xl font-inter text-base text-brand-primary/70">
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

interface HighlightCardProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

function HighlightCard({ icon: Icon, title, description }: HighlightCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-brand-primary/10 bg-white/80 p-6 shadow-[0_20px_45px_rgba(61,43,255,0.08)] transition-all"
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-brand-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex items-start gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition group-hover:bg-brand-primary/15">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h4 className="font-inter text-lg font-semibold text-brand-primary">{title}</h4>
          <p className="mt-2 font-inter text-sm text-brand-primary/70">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
