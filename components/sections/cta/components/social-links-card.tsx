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
      className="rounded-[2rem] border border-brand-muted bg-brand-white px-8 py-8 text-center shadow-md shadow-brand-muted backdrop-blur"
    >
      <div className="flex items-center justify-center gap-6">
        {socialLinks.map((link) => (
          <SocialLink key={link.href} href={link.href} label={link.label} Icon={link.icon} />
        ))}
      </div>
      <div className="mt-6 space-y-3 font-inter text-sm text-brand-primary">
        <a
          href={`mailto:${contactEmail}`}
          className="block text-base text-brand-primary transition hover:text-brand-secondary"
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
      className="rounded-full border border-brand-muted bg-brand-white p-3 text-brand-primary transition hover:border-brand-secondary hover:text-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary"
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
    </motion.a>
  );
}
