import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function SubscriptionCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="rounded-[2rem] border border-brand-light bg-brand-white px-8 py-8 shadow-md shadow-brand-light backdrop-blur"
    >
      <p className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary">
        Suscríbete a nuestras novedades
      </p>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row">
        <input
          type="email"
          placeholder="Ingresa tu correo electrónico"
          className="w-full rounded-full border border-brand-light bg-brand-white px-5 py-3 font-inter text-sm text-brand-primary transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(125,85,255,0.15)] focus:outline-none"
        />
        <button
          className="group/subscription relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary border border-brand-light shadow-md shadow-brand-light transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-secondary self-center sm:self-auto"
        >
          <span>Suscribirme</span>
        </button>
      </div>
    </motion.div>
  );
}
