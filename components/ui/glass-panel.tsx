"use client";

import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

export function GlassPanel({ className, children, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[2.5rem] border border-brand-light bg-brand-white shadow-md shadow-brand-light backdrop-blur",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
