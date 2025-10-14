"use client";

import { motion } from "framer-motion";

import type { TeamMember } from "../../../data/types";
import { TeamMemberCard } from "./TeamMemberCard";

type TeamGridProps = {
  members: TeamMember[];
};

export function TeamGrid({ members }: TeamGridProps) {
  return (
    <section className="bg-brand-primary py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.32em] text-brand-muted">
            Talento multidisciplinar
          </span>
          <h2 className="font-orbitron mt-4 text-3xl font-semibold text-brand-light sm:text-4xl">
            Personas que combinan estrategia, diseno y tecnologia
          </h2>
          <p className="font-inter mt-4 text-base leading-relaxed text-brand-light">
            Una mezcla de perfiles tecnicos, creativos y de negocio que comparten un mismo objetivo: llevar la
            automatizacion y la inteligencia aplicada a cada proyecto con rigor y cercania.
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => (
            <TeamMemberCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
