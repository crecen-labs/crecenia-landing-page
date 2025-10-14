"use server";

import {
  buildErrorState,
  buildSuccessState,
  EMAIL_REGEX,
  FormState,
  sanitize,
} from "@/lib/forms";
import {
  isResendConfigured,
  sendContactFormEmail,
  sendDemoFormEmail,
} from "@/lib/email";

async function sendToWebhook(url: string, payload: Record<string, unknown>) {
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function submitContactForm(_: FormState, formData: FormData): Promise<FormState> {
  const fields = {
    name: sanitize(formData.get("name")),
    email: sanitize(formData.get("email")),
    message: sanitize(formData.get("message")),
  };

  const errors: Record<string, string> = {};

  if (fields.name.length < 2) {
    errors.name = "Indícanos tu nombre.";
  }
  if (!EMAIL_REGEX.test(fields.email)) {
    errors.email = "Introduce un correo válido.";
  }
  if (fields.message.length < 10) {
    errors.message = "Cuéntanos un poco más para poder ayudarte.";
  }

  if (Object.keys(errors).length > 0) {
    return buildErrorState(fields, errors);
  }

  if (isResendConfigured) {
    try {
      await sendContactFormEmail(fields);
    } catch (error) {
      console.error("Error enviando correo de contacto con Resend:", error);
      return {
        status: "error",
        message: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.",
        errors: {},
        fields,
      };
    }
  } else {
    console.info("Contacto recibido (Resend no está configurado):", fields);
  }

  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await sendToWebhook(webhookUrl, {
        type: "contact",
        submittedAt: new Date().toISOString(),
        ...fields,
      });
    } catch (error) {
      console.error("Error enviando el formulario de contacto al webhook:", error);
    }
  }

  return buildSuccessState("¡Gracias! Te responderemos en menos de 24 horas.");
}

export async function submitDemoForm(_: FormState, formData: FormData): Promise<FormState> {
  const fields = {
    name: sanitize(formData.get("name")),
    company: sanitize(formData.get("company")),
    email: sanitize(formData.get("email")),
    sector: sanitize(formData.get("sector")),
    message: sanitize(formData.get("message")),
  };

  const errors: Record<string, string> = {};

  if (fields.name.length < 2) {
    errors.name = "Indícanos tu nombre.";
  }
  if (fields.company.length < 2) {
    errors.company = "Incluye el nombre de tu empresa.";
  }
  if (!EMAIL_REGEX.test(fields.email)) {
    errors.email = "Introduce un correo válido.";
  }
  if (fields.sector.length < 2) {
    errors.sector = "Cuéntanos en qué sector operas.";
  }
  if (fields.message.length < 15) {
    errors.message = "Comparte un poco más sobre lo que buscas automatizar.";
  }

  if (Object.keys(errors).length > 0) {
    return buildErrorState(fields, errors);
  }

  if (isResendConfigured) {
    try {
      await sendDemoFormEmail(fields);
    } catch (error) {
      console.error("Error enviando correo de demo con Resend:", error);
      return {
        status: "error",
        message: "No pudimos registrar tu demo. Prueba nuevamente en unos minutos.",
        errors: {},
        fields,
      };
    }
  } else {
    console.info("Solicitud de demo recibida (Resend no está configurado):", fields);
  }

  const webhookUrl = process.env.DEMO_FORM_WEBHOOK_URL ?? process.env.CONTACT_FORM_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await sendToWebhook(webhookUrl, {
        type: "demo",
        submittedAt: new Date().toISOString(),
        ...fields,
      });
    } catch (error) {
      console.error("Error enviando el formulario de demo al webhook:", error);
    }
  }

  return buildSuccessState("¡Listo! Te contactaremos para coordinar la demo.");
}
