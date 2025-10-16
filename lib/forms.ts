export type FormStatus = "idle" | "success" | "error";

export type FormState = {
  status: FormStatus;
  message: string;
  errors: Record<string, string>;
  fields: Record<string, string>;
};

export const initialFormState: FormState = {
  status: "idle",
  message: "",
  errors: {},
  fields: {},
};

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitize(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export function buildErrorState(
  fields: Record<string, string>,
  errors: Record<string, string>,
): FormState {
  return {
    status: "error",
    message: "Corrige los campos marcados para continuar.",
    errors,
    fields,
  };
}

export function buildSuccessState(message: string): FormState {
  return {
    status: "success",
    message,
    errors: {},
    fields: {},
  };
}
