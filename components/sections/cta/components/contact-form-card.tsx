import type { HTMLInputTypeAttribute } from "react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function ContactFormCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="group relative rounded-[2.5rem] border border-slate-100 bg-white/95 p-10 shadow-[0_35px_90px_rgba(15,23,42,0.08)] backdrop-blur"
    >
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brand-secondary)]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <form className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Nombre"
            placeholder="Tu nombre completo"
            type="text"
          />
          <FormField
            label="Correo electrónico"
            placeholder="nombre@empresa.com"
            type="email"
          />
        </div>
        <FormField
          label="Mensaje"
          placeholder="Comparte en qué etapa se encuentra tu proyecto o qué te gustaría automatizar."
          as="textarea"
          rows={5}
        />

        <Button
          type="submit"
          className="group/button relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[color:var(--brand-primary)] px-8 py-4 font-roboto-mono text-xs uppercase tracking-[0.35em] text-white shadow-[0_22px_50px_rgba(61,43,255,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_64px_rgba(61,43,255,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--brand-secondary)]"
        >
          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/button:opacity-100 bg-[radial-gradient(circle_at_center,rgba(125,85,255,0.15),transparent_60%)]" />
          <span>Enviar mensaje</span>
        </Button>
      </form>
    </motion.div>
  );
}

interface FormFieldProps {
  label: string;
  placeholder: string;
  type?: HTMLInputTypeAttribute;
  as?: "input" | "textarea";
  rows?: number;
}

function FormField({
  label,
  placeholder,
  type = "text",
  as = "input",
  rows = 3,
}: FormFieldProps) {
  const inputClassName =
    "rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_3px_rgba(125,85,255,0.12)] focus:outline-none";
  const textareaClassName =
    "rounded-3xl border border-slate-200 bg-white/70 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_3px_rgba(125,85,255,0.12)] focus:outline-none";

  return (
    <label className="flex flex-col gap-2 text-left">
      <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/50">
        {label}
      </span>
      {as === "textarea" ? (
        <textarea
          rows={rows}
          placeholder={placeholder}
          className={textareaClassName}
        />
      ) : (
        <input type={type} placeholder={placeholder} className={inputClassName} />
      )}
    </label>
  );
}
