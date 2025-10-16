"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { motion } from "framer-motion";

import { submitDemoForm } from "@/lib/actions/formHandlers";
import { initialFormState } from "@/lib/forms";
import { FormInputField, FormTextareaField } from "@/components/shared/form/form-field";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";

export function DemoForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(submitDemoForm, initialFormState);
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
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mt-20"
    >
      <GlassPanel className="p-10">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
            Completa el formulario y agenda tu demo gratuita
          </h3>
          <p className="mt-4 font-inter text-base text-brand-muted md:text-lg">
            Te contactaremos para definir fecha, canal y objetivo. Respetamos la privacidad de tu
            información y solo la usaremos para esta demo.
          </p>
        </div>

        <form
          id="demo-form"
          ref={formRef}
          action={formAction}
          className="mx-auto mt-10 grid max-w-3xl gap-6 text-left"
          noValidate
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <FormInputField
              name="name"
              label="Nombre"
              placeholder="Tu nombre completo"
              type="text"
              error={errors.name}
              defaultValue={fields.name ?? ""}
              required
              autoComplete="name"
              fieldClassName="border-brand-muted"
            />
            <FormInputField
              name="company"
              label="Empresa"
              placeholder="Nombre de tu empresa"
              type="text"
              error={errors.company}
              defaultValue={fields.company ?? ""}
              required
              autoComplete="organization"
              fieldClassName="border-brand-muted"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormInputField
              name="email"
              label="Correo"
              placeholder="nombre@empresa.com"
              type="email"
              error={errors.email}
              defaultValue={fields.email ?? ""}
              required
              autoComplete="email"
              fieldClassName="border-brand-muted"
            />
            <FormInputField
              name="sector"
              label="Sector"
              placeholder="Ej. retail, servicios, tecnología"
              type="text"
              error={errors.sector}
              defaultValue={fields.sector ?? ""}
              required
              autoComplete="organization-title"
              fieldClassName="border-brand-muted"
            />
          </div>
          <FormTextareaField
            name="message"
            label="Mensaje"
            placeholder="Cuéntanos qué te gustaría automatizar o medir con IA."
            error={errors.message}
            defaultValue={fields.message ?? ""}
            required
            fieldClassName="border-brand-primary"
          />

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-inter text-xs text-brand-muted">
              Nos comprometemos a responderte en menos de 24 horas hábiles.
            </p>
            <SubmitButton />
          </div>
          {message && (
            <p
              className={`font-inter text-sm ${
                status === "success" ? "text-brand-secondary" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </GlassPanel>
    </motion.div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-primary px-8 py-4 font-inter text-sm font-semibold text-white shadow-[0_22px_44px_rgba(61,43,255,0.2)] transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative">{pending ? "Enviando..." : "Recibir mi demo gratuita"}</span>
    </Button>
  );
}
