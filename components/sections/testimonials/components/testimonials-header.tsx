"use client";

import { SectionHeader } from "@/components/shared/section-header";

export function TestimonialsHeader() {
  return (
    <SectionHeader
      eyebrowText="Testimonios"
      eyebrowTone="muted"
      title="Lo que dicen nuestros clientes"
      description="Descubre cómo CrecenIA ha transformado negocios con soluciones de IA personalizadas que impulsan la eficiencia y mejoran la experiencia del cliente."
      tone="light"
      align="center"
      titleClassName="mt-5 md:text-6xl"
      descriptionClassName="mx-auto max-w-2xl text-white/80"
      separatorClassName="mx-auto mb-6 h-1 w-24"
    />
  );
}
