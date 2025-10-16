"use server";

import {
  buildErrorState,
  buildSuccessState,
  FormState,
  sanitize,
} from "@/lib/forms";
import {
  isResendConfigured,
  sendContactFormEmail,
  sendDemoFormEmail,
} from "@/lib/email";

import {
  contactFormDefinition,
  demoFormDefinition,
  type FormDefinition,
} from "@/config/forms";

async function sendToWebhook(url: string, payload: Record<string, unknown>) {
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

type ValidationRule<TFields extends readonly string[]> = FormDefinition<TFields>["validations"][number];

function collectFields<TFields extends readonly string[]>(
  formData: FormData,
  keys: TFields,
): Record<TFields[number], string> {
  return keys.reduce((accumulator, key) => {
    accumulator[key] = sanitize(formData.get(key));
    return accumulator;
  }, {} as Record<TFields[number], string>);
}

function validateFields<TFields extends readonly string[]>(
  fields: Record<TFields[number], string>,
  rules: ValidationRule<TFields>[],
) {
  const errors: Record<string, string> = {};

  for (const rule of rules) {
    if (!rule.validate(fields[rule.field], fields)) {
      errors[rule.field] = rule.error;
    }
  }

  return errors;
}

function resolveWebhookUrl(envKeys: readonly string[]) {
  for (const key of envKeys) {
    const value = process.env[key];
    if (value) {
      return value;
    }
  }

  return undefined;
}

type SubmitHandlerDefinition<TFields extends readonly string[]> = FormDefinition<TFields> & {
  sendEmail: (fields: Record<TFields[number], string>) => Promise<void>;
};

const createSubmitHandler =
  <TFields extends readonly string[]>(definition: SubmitHandlerDefinition<TFields>) =>
  async (_: FormState, formData: FormData): Promise<FormState> => {
    const fields = collectFields(formData, definition.fieldKeys);
    const errors = validateFields(fields, definition.validations);

    if (Object.keys(errors).length > 0) {
      return buildErrorState(fields, errors);
    }

    if (isResendConfigured) {
      try {
        await definition.sendEmail(fields);
      } catch (error) {
        console.error(definition.emailErrorLog, error);
        return {
          status: "error",
          message: definition.emailFailureMessage,
          errors: {},
          fields,
        };
      }
    } else {
      console.info(definition.resendDisabledLog, fields);
    }

    const webhookUrl = resolveWebhookUrl(definition.webhookEnvKeys);
    if (webhookUrl) {
      try {
        await sendToWebhook(webhookUrl, {
          type: definition.webhookType,
          submittedAt: new Date().toISOString(),
          ...fields,
        });
      } catch (error) {
        console.error(definition.webhookErrorLog, error);
      }
    }

    return buildSuccessState(definition.successMessage);
  };

const contactSubmitDefinition: SubmitHandlerDefinition<typeof contactFormDefinition.fieldKeys> = {
  ...contactFormDefinition,
  sendEmail: sendContactFormEmail,
};

const demoSubmitDefinition: SubmitHandlerDefinition<typeof demoFormDefinition.fieldKeys> = {
  ...demoFormDefinition,
  sendEmail: sendDemoFormEmail,
};

export const submitContactForm = createSubmitHandler(contactSubmitDefinition);
export const submitDemoForm = createSubmitHandler(demoSubmitDefinition);
