"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type SocialIconLinkProps = {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel">;

export function SocialIconLink({
  href,
  label,
  children,
  className,
  target,
  rel,
}: SocialIconLinkProps) {
  const isExternal = /^https?:\/\//.test(href);
  const baseClass =
    "group flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-110";

  if (isExternal) {
    return (
      <a
        href={href}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        className={cn(baseClass, className)}
        aria-label={label}
      >
        <span className="sr-only">{label}</span>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(baseClass, className)} aria-label={label}>
      <span className="sr-only">{label}</span>
      {children}
    </Link>
  );
}
