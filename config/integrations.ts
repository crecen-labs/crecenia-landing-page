export const resendEnv = {
  apiKey: "RESEND_API_KEY",
  fromEmail: "RESEND_FROM_EMAIL",
  notificationEmail: "RESEND_NOTIFICATION_EMAIL",
} as const;

export const webhookEnv = {
  contact: "CONTACT_FORM_WEBHOOK_URL",
  demo: "DEMO_FORM_WEBHOOK_URL",
} as const;

export const formWebhookEnvOrder: Record<keyof typeof webhookEnv, string[]> = {
  contact: [webhookEnv.contact],
  demo: [webhookEnv.demo, webhookEnv.contact],
};

