"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

import type { TeamMember } from "../../../data/types";

type TeamMemberCardProps = {
  member: TeamMember;
  index: number;
};

const socialIconMap = {
  linkedin: Linkedin,
  github: Github,
  x: Twitter,
} as const;

export function TeamMemberCard({ member, index }: TeamMemberCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.06 }}
      className="group relative overflow-hidden rounded-[28px] border border-brand-primary/15 bg-brand-primary shadow-sm shadow-brand-light transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-primary hover:shadow-md hover:shadow-brand-light"
    >
      <div className="relative h-[360px] w-full overflow-hidden">
        <Image
          src={member.image || "/placeholder.svg"}
          alt={member.name}
          fill
          sizes="(min-width: 1024px) 320px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06071b]/80 via-[#0b0f2d]/35 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end gap-4 p-6 text-brand-white">
          <div className="space-y-2">
            <h3 className="font-orbitron text-xl font-semibold">{member.name}</h3>
            <p className="font-roboto-mono text-[0.65rem] uppercase tracking-[0.32em] text-brand-accent/90">
              {member.role}
            </p>
            <p className="font-inter text-sm leading-relaxed text-brand-light/80">{member.bio}</p>
          </div>

          {member.socials.length > 0 && (
            <div className="flex items-center gap-3">
              {member.socials.map((social) => {
                const Icon = socialIconMap[social.type];
                return (
                  <a
                    key={social.type}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} en ${social.type}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-brand-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-white hover:bg-brand-primary"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
