"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, UserRound } from "lucide-react";

import type { TeamMember } from "../../../types/team/team-member";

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
      className="group w-full"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-brand-primary/10 bg-white shadow-sm shadow-brand-light/40 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-xl md:flex-row">
        <div className="relative flex w-full items-center gap-6 overflow-hidden px-8 py-10 md:w-2/5 md:flex-col md:items-start md:gap-4">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-light via-white to-white" />
          <div className="absolute -top-12 -right-10 h-32 w-32 rounded-full bg-brand-primary/15 blur-3xl transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute bottom-4 left-6 h-28 w-28 rounded-full bg-brand-secondary/20 blur-3xl transition-transform duration-500 group-hover:translate-y-1" />

          <div className="relative z-10 flex items-center gap-6 md:flex-col md:items-start md:gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-[22px] border border-brand-primary/20 bg-white text-brand-primary shadow-inner shadow-brand-primary/15">
              <UserRound className="h-9 w-9" />
            </div>

            <div className="flex flex-1 flex-col gap-3">
              <span className="font-roboto-mono text-[0.55rem] uppercase tracking-[0.28em] text-brand-secondary">
                {member.role}
              </span>
              <h3 className="font-orbitron text-xl font-semibold text-brand-primary">
                {member.name}
              </h3>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-8 px-8 pb-10 pt-6 text-brand-muted md:border-l md:border-brand-primary md:pl-10">
          <p className="font-inter text-base leading-relaxed text-brand-primary">
            {member.bio}
          </p>

          {member.socials.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              {member.socials.map((social) => {
                const Icon = socialIconMap[social.type];
                return (
                  <a
                    key={social.type}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} en ${social.type}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-primary/15 bg-brand-light text-brand-primary transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary hover:bg-white"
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
