import { EMAIL_REGEX } from "@/lib/forms";

import { webhookEnv } from "@/config/integrations";

type ValidationRule<TFields extends readonly string[]> = {
  field: TFields[number];
  validate: (value: string, fields: Record<TFields[number], string>) => boolean;
  error: string;
};

export type FormDefinition<TFields extends readonly string[]> = {
  fieldKeys: TFields;
  validations: ValidationRule<TFields>[];
  successMessage: string;
  emailErrorLog: string;
  emailFailureMessage: string;
  resendDisabledLog: string;
  webhookEnvKeys: readonly string[];
  webhookType: string;
  webhookErrorLog: string;
};

const contactFieldKeys = ["name", "email", "message"] as const;

export const contactFormDefinition: FormDefinition<typeof contactFieldKeys> = {
  fieldKeys: contactFieldKeys,
  validations: [
    {
      field: "name",
      validate: (value) => value.length >= 2,
      error: "Indícanos tu nombre.",
    },
    {
      field: "email",
      validate: (value) => EMAIL_REGEX.test(value),
      error: "Introduce un correo válido.",
    },
    {
      field: "message",
      validate: (value) => value.length >= 10,
      error: "Cuéntanos un poco más para poder ayudarte.",
    },
  ],
  successMessage: "¡Gracias! Te responderemos en menos de 24 horas.",
  emailErrorLog: "Error enviando correo de contacto con Resend:",
  emailFailureMessage:
    "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.",
  resendDisabledLog: "Contacto recibido (Resend no está configurado):",
  webhookEnvKeys: [webhookEnv.contact],
  webhookType: "contact",
  webhookErrorLog: "Error enviando el formulario de contacto al webhook:",
};

const demoFieldKeys = ["name", "company", "email", "sector", "message"] as const;

export const demoFormDefinition: FormDefinition<typeof demoFieldKeys> = {
  fieldKeys: demoFieldKeys,
  validations: [
    {
      field: "name",
      validate: (value) => value.length >= 2,
      error: "Indícanos tu nombre.",
    },
    {
      field: "company",
      validate: (value) => value.length >= 2,
      error: "Incluye el nombre de tu empresa.",
    },
    {
      field: "email",
      validate: (value) => EMAIL_REGEX.test(value),
      error: "Introduce un correo válido.",
    },
    {
      field: "sector",
      validate: (value) => value.length >= 2,
      error: "Cuéntanos en qué sector operas.",
    },
    {
      field: "message",
      validate: (value) => value.length >= 15,
      error: "Comparte un poco más sobre lo que buscas automatizar.",
    },
  ],
  successMessage: "¡Listo! Te contactaremos para coordinar la demo.",
  emailErrorLog: "Error enviando correo de demo con Resend:",
  emailFailureMessage:
    "No pudimos registrar tu demo. Prueba nuevamente en unos minutos.",
  resendDisabledLog: "Solicitud de demo recibida (Resend no está configurado):",
  webhookEnvKeys: [webhookEnv.demo, webhookEnv.contact],
  webhookType: "demo",
  webhookErrorLog: "Error enviando el formulario de demo al webhook:",
};
