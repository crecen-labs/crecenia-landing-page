"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { motion } from "framer-motion";

import { submitContactForm } from "@/lib/actions/formHandlers";
import { FormInputField, FormTextareaField } from "@/components/shared/form/form-field";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { initialFormState } from "@/lib/forms";

export function ContactFormCard() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(submitContactForm, initialFormState);
  const { status, message, errors = {}, fields = {} } = state ?? initialFormState;

  useEffect(() => {
    if (status === "success") {
      formRef.current?.reset();
    }
  }, [status]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative"
    >
      <GlassPanel className="group relative p-10">
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-secondary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <form ref={formRef} action={formAction} className="grid gap-6" noValidate>
          <div className="grid gap-4 md:grid-cols-2">
            <FormInputField
              label="Nombre"
              name="name"
              placeholder="Tu nombre completo"
              type="text"
              error={errors.name}
              defaultValue={fields.name ?? ""}
              required
              autoComplete="name"
            />
            <FormInputField
              label="Correo electrónico"
              name="email"
              placeholder="nombre@empresa.com"
              type="email"
              error={errors.email}
              defaultValue={fields.email ?? ""}
              required
              autoComplete="email"
            />
          </div>
          <FormTextareaField
            label="Mensaje"
            name="message"
            placeholder="Comparte en qué etapa se encuentra tu proyecto o qué te gustaría automatizar."
            error={errors.message}
            defaultValue={fields.message ?? ""}
            rows={5}
            required
            autoComplete="off"
          />

          <div className="flex flex-col gap-3">
            <SubmitButton />
            {message && (
              <p
                className={`font-inter text-sm ${
                  status === "success" ? "text-brand-secondary" : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </form>
      </GlassPanel>
    </motion.div>
  );
}

function SubmitButton() {
  const { pending: isSubmitting } = useFormStatus();
  const disabled = isSubmitting;

  return (
    <Button
      type="submit"
      disabled={disabled}
      className="group/button relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-brand-primary px-8 py-4 font-roboto-mono text-xs uppercase tracking-[0.35em] text-white shadow-md shadow-brand-muted transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_64px_rgba(61,43,255,0.32)] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/button:opacity-100 bg-[radial-gradient(circle_at_center,rgba(125,85,255,0.15),transparent_60%)]" />
      <span>{isSubmitting ? "Enviando..." : "Enviar mensaje"}</span>
    </Button>
  );
}
