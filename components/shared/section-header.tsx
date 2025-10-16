"use client";

import { motion, type MotionProps } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

import { fadeInUpInView } from "@/components/animations/presets";
import { cn } from "@/lib/utils";

type HeaderTone = "light" | "brand" | "muted";
type EyebrowTone = "primary" | "secondary" | "muted";
type HeaderAlign = "left" | "center";

const toneStyles: Record<
  HeaderTone,
  { title: string; description: string; separator: string }
> = {
  light: {
    title: "text-white",
    description: "text-white/80",
    separator: "bg-white",
  },
  brand: {
    title: "text-brand-primary",
    description: "text-brand-muted",
    separator: "bg-brand-primary",
  },
  muted: {
    title: "text-brand-light",
    description: "text-brand-light/80",
    separator: "bg-brand-light/70",
  },
};

const eyebrowToneStyles: Record<EyebrowTone, string> = {
  primary:
    "border-brand-primary text-brand-primary",
  secondary:
    "border-brand-secondary text-brand-secondary",
  muted: "border-brand-secondary text-brand-muted",
};

type SectionHeaderProps = {
  eyebrowText?: string;
  title: string;
  description?: ReactNode;
  tone?: HeaderTone;
  eyebrowTone?: EyebrowTone;
  align?: HeaderAlign;
  separator?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  eyebrowClassName?: string;
  separatorClassName?: string;
  wrapperClassName?: string;
  motionProps?: MotionProps;
  eyebrowMotionProps?: MotionProps;
  titleMotionProps?: MotionProps;
  descriptionMotionProps?: MotionProps;
  style?: CSSProperties;
  children?: ReactNode;
};

export function SectionHeader({
  eyebrowText,
  title,
  description,
  tone = "light",
  eyebrowTone = "secondary",
  align = "center",
  separator = true,
  className,
  wrapperClassName,
  titleClassName,
  descriptionClassName,
  eyebrowClassName,
  separatorClassName,
  motionProps,
  eyebrowMotionProps,
  titleMotionProps,
  descriptionMotionProps,
  style,
  children,
}: SectionHeaderProps) {
  const alignmentClass =
    align === "left" ? "text-left" : "text-center";
  const baseTitleClass =
    "font-orbitron text-4xl font-bold md:text-5xl";
  const baseDescriptionClass =
    "font-inter text-lg leading-relaxed md:text-xl mb-12";

  const toneClass = toneStyles[tone] ?? toneStyles.light;

  return (
    <motion.div
      {...fadeInUpInView({ distance: 30, duration: 0.8 })}
      {...motionProps}
      style={style}
      className={cn(alignmentClass, wrapperClassName)}
    >
      {eyebrowText ? (
        <motion.span
          {...fadeInUpInView({ distance: 16, duration: 0.6 })}
          {...eyebrowMotionProps}
          className={cn(
            "inline-flex items-center justify-center rounded-full border-2 bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em]",
            eyebrowToneStyles[eyebrowTone],
            eyebrowClassName,
          )}
        >
          {eyebrowText}
        </motion.span>
      ) : null}

      <motion.h2
        {...fadeInUpInView({ distance: 20, duration: 0.6 })}
        {...titleMotionProps}
        className={cn(
          baseTitleClass,
          toneClass.title,
          alignmentClass,
          eyebrowText ? "mt-5" : "",
          className,
          titleClassName,
        )}
      >
        {title}
      </motion.h2>

      {separator ? (
        <div
          className={cn(
            "mt-6 mb-6 h-1 w-24",
            toneClass.separator,
            align === "left" ? "ml-0" : "mx-auto",
            separatorClassName,
          )}
        />
      ) : null}

      {description ? (
        <motion.p
          {...fadeInUpInView({ distance: 18, duration: 0.6, delay: 0.1 })}
          {...descriptionMotionProps}
          className={cn(
            baseDescriptionClass,
            toneClass.description,
            align === "left" ? "text-left" : "mx-auto",
            descriptionClassName,
          )}
        >
          {description}
        </motion.p>
      ) : null}

      {children}
    </motion.div>
  );
}
