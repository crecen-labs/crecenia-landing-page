"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";

interface UseCaseCardProps {
  title: string;
  caption: string;
  link: string;
  image: string;
  priority?: boolean;
  parallaxY: MotionValue<number>;
  tagLabel?: string;
  tagClasses?: string;
  overlayClasses?: string;
  disabled?: boolean;
}

export function UseCaseCard({
  title,
  caption,
  link,
  image,
  priority = false,
  parallaxY,
  tagLabel,
  tagClasses,
  overlayClasses,
  disabled = false,
}: UseCaseCardProps) {
  const badgeLabel = tagLabel ?? title;
  const badgeClassName = [
    "font-roboto-mono text-xs uppercase tracking-[0.4em]",
    tagClasses ?? "text-white/70",
  ]
    .filter(Boolean)
    .join(" ");
  const ctaBaseClasses =
    "mt-auto inline-flex items-center gap-3 rounded-full px-4 py-2 font-roboto-mono text-sm uppercase tracking-[0.3em] transition-colors duration-300";
  const ctaEnabledClasses = "bg-white/15 text-white group-hover:bg-white/25";
  const ctaDisabledClasses = "bg-white/5 text-white/50 cursor-not-allowed pointer-events-none border border-white/10";
  const ctaClasses = `${ctaBaseClasses} ${disabled ? ctaDisabledClasses : ctaEnabledClasses}`;

  return (
    <motion.article
      style={{ y: parallaxY }}
      className="group relative isolate overflow-hidden rounded-3xl border border-[color:var(--brand-light)] bg-white/80 pb-28 pt-24 shadow-[0_24px_70px_rgba(15,23,42,0.08)] transition-transform duration-500 will-change-transform hover:-translate-y-3"
    >
      <Backdrop
        image={image}
        caption={caption}
        priority={priority}
        overlayClasses={overlayClasses}
      />

      <div className="relative z-10 flex h-full flex-col items-start gap-6 px-10">
        <span className={badgeClassName}>{badgeLabel}</span>
        <h3 className="font-orbitron text-2xl text-white md:text-3xl">{caption}</h3>
        {disabled ? (
          <span className={ctaClasses} aria-disabled="true">
            <span>Próximamente</span>
            <span aria-hidden className="text-lg tracking-normal text-white/40">&rarr;</span>
          </span>
        ) : (
          <Link href={link} className={ctaClasses}>
            <span>Conocer más</span>
            <span aria-hidden className="text-lg tracking-normal">&rarr;</span>
          </Link>
        )}
      </div>

      <HoverGlow />
    </motion.article>
  );
}

interface BackdropProps {
  image: string;
  caption: string;
  priority: boolean;
  overlayClasses?: string;
}

function Backdrop({ image, caption, priority, overlayClasses }: BackdropProps) {
  const overlay =
    overlayClasses ?? "bg-gradient-to-br from-black/60 via-black/30 to-transparent";

  return (
    <div className="absolute inset-0">
      <Image
        src={image}
        alt={caption}
        fill
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(min-width: 768px) 45vw, 90vw"
      />
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}

function HoverGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
      <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      <div className="absolute -bottom-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />
    </div>
  );
}
