import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resendFromEmail = process.env.RESEND_FROM_EMAIL;
const resendNotificationEmail =
  process.env.RESEND_NOTIFICATION_EMAIL ?? resendFromEmail;

export const isResendConfigured =
  Boolean(resendApiKey && resendFromEmail && resendNotificationEmail);

let cachedClient: Resend | null = null;

const BRAND_COLORS = {
  background: "#f5f6ff",
  card: "#ffffff",
  primary: "#3d2bff",
  secondary: "#6b7aff",
  accent: "#8b9aff",
  text: "#1c1f3d",
  muted: "#8b92b8",
};

function getResendClient(): Resend {
  if (!resendApiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  if (!cachedClient) {
    cachedClient = new Resend(resendApiKey);
  }

  return cachedClient;
}

function ensureEmailConfig() {
  if (!isResendConfigured) {
    throw new Error(
      "Resend is not fully configured. Please set RESEND_API_KEY, RESEND_FROM_EMAIL y RESEND_NOTIFICATION_EMAIL (opcional).",
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type EmailDetail = { label: string; value: string };

function renderEmailTemplate({
  title,
  intro,
  details,
  messageLabel,
  message,
}: {
  title: string;
  intro: string;
  details: EmailDetail[];
  messageLabel: string;
  message: string;
}) {
  const detailRows = details
    .map(
      (detail) => `
        <tr>
          <td style="padding:8px 0;color:${BRAND_COLORS.muted};font-size:12px;text-transform:uppercase;letter-spacing:0.14em;font-family:'Inter',Arial,sans-serif;">
            ${escapeHtml(detail.label)}
          </td>
          <td style="padding:8px 0;color:${BRAND_COLORS.text};font-size:15px;font-weight:600;font-family:'Inter',Arial,sans-serif;">
            ${escapeHtml(detail.value)}
          </td>
        </tr>
      `,
    )
    .join("");

  return `
  <!DOCTYPE html>
  <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${escapeHtml(title)}</title>
    </head>
    <body style="margin:0;padding:32px;background-color:${BRAND_COLORS.background};font-family:'Inter',Arial,sans-serif;color:${BRAND_COLORS.text};">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;border-spacing:0;">
        <tr>
          <td>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${BRAND_COLORS.card};border-radius:28px;padding:40px 44px;box-shadow:0 22px 48px rgba(61,43,255,0.12);border:1px solid rgba(61,43,255,0.08);">
              <tr>
                <td>
                  <div style="display:inline-block;padding:10px 18px;border-radius:999px;border:1px solid rgba(61,43,255,0.18);background:rgba(61,43,255,0.08);color:${BRAND_COLORS.primary};font-size:11px;font-weight:600;letter-spacing:0.24em;text-transform:uppercase;margin-bottom:20px;">
                    Crecen IA
                  </div>
                  <h1 style="margin:0;color:${BRAND_COLORS.primary};font-size:26px;font-weight:700;line-height:1.25;font-family:'Orbitron','Inter',Arial,sans-serif;">
                    ${escapeHtml(title)}
                  </h1>
                  <p style="margin:18px 0 28px;font-size:16px;line-height:1.6;color:${BRAND_COLORS.text};">
                    ${escapeHtml(intro)}
                  </p>
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-spacing:0;margin-bottom:28px;">
                    ${detailRows}
                  </table>
                  <div style="background:linear-gradient(135deg, rgba(61,43,255,0.12), rgba(139,154,255,0.28));border:1px solid rgba(61,43,255,0.2);border-radius:22px;padding:24px 26px;">
                    <p style="margin:0 0 12px;font-size:13px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND_COLORS.secondary};">
                      ${escapeHtml(messageLabel)}
                    </p>
                    <p style="margin:0;font-size:15px;line-height:1.65;color:${BRAND_COLORS.text};white-space:pre-line;">
                      ${escapeHtml(message)}
                    </p>
                  </div>
                  <p style="margin:30px 0 0;font-size:13px;color:${BRAND_COLORS.muted};line-height:1.6;">
                    Este correo se generó automáticamente desde la web de Crecen IA. Responde al usuario directamente usando el correo que proporcionó en el formulario.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

function renderPlainText({
  intro,
  details,
  messageLabel,
  message,
}: {
  intro: string;
  details: EmailDetail[];
  messageLabel: string;
  message: string;
}) {
  const detailLines = details.map((detail) => `${detail.label}: ${detail.value}`).join("\n");

  return [
    intro,
    "",
    detailLines,
    "",
    `${messageLabel}:`,
    message,
  ].join("\n");
}

export async function sendContactFormEmail(fields: {
  name: string;
  email: string;
  message: string;
}) {
  ensureEmailConfig();

  const resend = getResendClient();

  const details: EmailDetail[] = [
    { label: "Nombre", value: fields.name },
    { label: "Correo", value: fields.email },
  ];

  await resend.emails.send({
    from: resendFromEmail!,
    to: [resendNotificationEmail!],
    reply_to: fields.email,
    subject: `Nuevo mensaje de contacto de ${fields.name}`,
    html: renderEmailTemplate({
      title: "Nuevo mensaje desde la web de Crecen IA",
      intro:
        "Has recibido un mensaje desde el formulario de contacto. Revisa la información y responde al usuario lo antes posible para continuar la conversación.",
      details,
      messageLabel: "Mensaje del usuario",
      message: fields.message,
    }),
    text: renderPlainText({
      intro: "Nuevo mensaje desde el formulario de contacto de Crecen IA.",
      details,
      messageLabel: "Mensaje",
      message: fields.message,
    }),
  });
}

export async function sendDemoFormEmail(fields: {
  name: string;
  email: string;
  company: string;
  sector: string;
  message: string;
}) {
  ensureEmailConfig();

  const resend = getResendClient();

  const details: EmailDetail[] = [
    { label: "Nombre", value: fields.name },
    { label: "Empresa", value: fields.company },
    { label: "Correo", value: fields.email },
    { label: "Sector", value: fields.sector },
  ];

  await resend.emails.send({
    from: resendFromEmail!,
    to: [resendNotificationEmail!],
    reply_to: fields.email,
    subject: `Nueva solicitud de demo de ${fields.name} (${fields.company})`,
    html: renderEmailTemplate({
      title: "Nueva solicitud de demo personalizada",
      intro:
        "Un usuario ha solicitado una demo gratuita desde la landing de Crecen IA. Aquí tienes los detalles para coordinar la reunión y preparar la propuesta adecuada.",
      details,
      messageLabel: "Objetivo indicado",
      message: fields.message,
    }),
    text: renderPlainText({
      intro: "Nueva solicitud de demo desde la web de Crecen IA.",
      details,
      messageLabel: "Objetivo indicado",
      message: fields.message,
    }),
  });
}
