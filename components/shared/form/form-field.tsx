"use client";

import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  error?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
};

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    fieldClassName?: string;
  };

type TextareaProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    fieldClassName?: string;
  };

const baseLabelClass =
  "font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary";
const baseErrorClass = "font-inter text-xs text-red-500";
const baseInputClass =
  "rounded-2xl border border-brand-light bg-brand-white px-5 py-4 font-inter text-sm text-brand-primary transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none";
const baseTextareaClass =
  "rounded-3xl border border-brand-light bg-brand-white px-5 py-4 font-inter text-sm text-brand-primary transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none";

export const FormInputField = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      className,
      fieldClassName,
      wrapperClassName,
      labelClassName,
      errorClassName,
      id,
      name,
      ...props
    },
    ref,
  ) => {
    const fieldId = id ?? name ?? `${label.replace(/\s+/g, "-").toLowerCase()}-input`;

    return (
      <label
        htmlFor={fieldId}
        className={cn("flex flex-col gap-2 text-left", wrapperClassName)}
      >
        <span className={cn(baseLabelClass, labelClassName)}>{label}</span>
        <input
          ref={ref}
          id={fieldId}
          name={name}
          className={cn(
            baseInputClass,
            error ? "border-red-400 focus:border-red-500 focus:shadow-none" : "",
            fieldClassName,
            className,
          )}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          {...props}
        />
        {error ? (
          <span
            id={`${fieldId}-error`}
            className={cn(baseErrorClass, errorClassName)}
          >
            {error}
          </span>
        ) : null}
      </label>
    );
  },
);
FormInputField.displayName = "FormInputField";

export const FormTextareaField = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      className,
      fieldClassName,
      wrapperClassName,
      labelClassName,
      errorClassName,
      id,
      name,
      rows = 3,
      ...props
    },
    ref,
  ) => {
    const fieldId = id ?? name ?? `${label.replace(/\s+/g, "-").toLowerCase()}-textarea`;

    return (
      <label
        htmlFor={fieldId}
        className={cn("flex flex-col gap-2 text-left", wrapperClassName)}
      >
        <span className={cn(baseLabelClass, labelClassName)}>{label}</span>
        <textarea
          ref={ref}
          id={fieldId}
          name={name}
          rows={rows}
          className={cn(
            baseTextareaClass,
            error ? "border-red-400 focus:border-red-500 focus:shadow-none" : "",
            fieldClassName,
            className,
          )}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          {...props}
        />
        {error ? (
          <span
            id={`${fieldId}-error`}
            className={cn(baseErrorClass, errorClassName)}
          >
            {error}
          </span>
        ) : null}
      </label>
    );
  },
);
FormTextareaField.displayName = "FormTextareaField";
