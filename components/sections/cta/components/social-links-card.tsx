import type { ComponentType, SVGProps } from "react";
import { motion } from "framer-motion";

import {
  contactEmail,
  contactSchedule,
  socialLinks,
} from "@/data/cta-section";

export function SocialLinksCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-[2rem] border border-slate-100 bg-white/85 px-8 py-8 text-center shadow-[0_24px_60px_rgba(15,23,42,0.05)]"
    >
      <div className="flex items-center justify-center gap-6">
        {socialLinks.map((link) => (
          <SocialLink key={link.href} href={link.href} label={link.label} Icon={link.icon} />
        ))}
      </div>
      <div className="mt-6 space-y-1 font-inter text-sm text-brand-primary/60">
        <a
          href={`mailto:${contactEmail}`}
          className="block text-base text-brand-primary transition hover:text-[color:var(--brand-secondary)]"
        >
          {contactEmail}
        </a>
        <p className="text-xs uppercase tracking-[0.35em] text-brand-secondary">
          {contactSchedule}
        </p>
      </div>
    </motion.div>
  );
}

interface SocialLinkProps {
  href: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

function SocialLink({ href, label, Icon }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="rounded-full border border-slate-200 bg-white/80 p-3 text-slate-400 transition hover:border-[color:var(--brand-secondary)] hover:text-[color:var(--brand-secondary)]"
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
    </motion.a>
  );
}
