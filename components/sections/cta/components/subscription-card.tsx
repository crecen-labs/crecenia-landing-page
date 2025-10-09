import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function SubscriptionCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="rounded-[2rem] border border-slate-100 bg-white/90 px-8 py-8 shadow-[0_26px_70px_rgba(15,23,42,0.06)]"
    >
      <p className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary">
        Suscríbete a nuestras novedades
      </p>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row">
        <input
          type="email"
          placeholder="tu@correo.com"
          className="w-full rounded-full border border-slate-200 bg-white/70 px-5 py-3 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_2px_rgba(125,85,255,0.15)] focus:outline-none"
        />
        <Button
          type="button"
          className="group/subscription relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-roboto-mono text-xs uppercase tracking-[0.3em] text-[color:var(--brand-primary)] shadow-[0_16px_32px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--brand-secondary)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--brand-secondary)]"
        >
          <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover/subscription:opacity-100 bg-[radial-gradient(circle_at_center,rgba(125,85,255,0.28),transparent_65%)]" />
          <span>Suscribirme</span>
        </Button>
      </div>
    </motion.div>
  );
}
