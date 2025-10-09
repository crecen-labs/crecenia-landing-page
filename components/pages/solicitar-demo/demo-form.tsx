"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function DemoForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mt-20 rounded-[2.5rem] border border-brand-primary/10 bg-white/90 p-10 shadow-[0_32px_70px_rgba(61,43,255,0.12)] backdrop-blur"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
          Completa el formulario y agenda tu demo gratuita
        </h3>
        <p className="mt-4 font-inter text-base text-brand-primary/70">
          Te contactaremos para definir fecha, canal y objetivo. Respetamos la privacidad de tu
          información y solo la usaremos para esta demo.
        </p>
      </div>

      <form id="demo-form" className="mx-auto mt-10 grid max-w-3xl gap-6 text-left">
        <div className="grid gap-6 sm:grid-cols-2">
          <InputField label="Nombre" placeholder="Tu nombre completo" type="text" />
          <InputField label="Empresa" placeholder="Nombre de tu empresa" type="text" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <InputField label="Correo" placeholder="nombre@empresa.com" type="email" />
          <InputField
            label="Sector"
            placeholder="Ej. retail, servicios, tecnología"
            type="text"
          />
        </div>
        <TextareaField
          label="Mensaje"
          placeholder="Cuéntanos qué te gustaría automatizar o medir con IA."
        />

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-inter text-xs text-brand-primary/60">
            Nos comprometemos a responderte en menos de 24 horas hábiles.
          </p>
          <Button
            type="submit"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-primary px-8 py-4 font-inter text-sm font-semibold text-white shadow-[0_22px_44px_rgba(61,43,255,0.2)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative">Recibir mi demo gratuita</span>
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

interface InputFieldProps {
  label: string;
  placeholder: string;
  type: string;
}

function InputField({ label, placeholder, type }: InputFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
      />
    </label>
  );
}

interface TextareaFieldProps {
  label: string;
  placeholder: string;
  rows?: number;
}

function TextareaField({ label, placeholder, rows = 4 }: TextareaFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
        {label}
      </span>
      <textarea
        rows={rows}
        placeholder={placeholder}
        className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
      />
    </label>
  );
}
