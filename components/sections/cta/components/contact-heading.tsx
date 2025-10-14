import { SectionHeader } from "@/components/shared/section-header";

export function ContactHeading() {
  return (
    <SectionHeader
      eyebrowText="Contáctanos"
      eyebrowTone="muted"
      title="¿Hablamos?"
      description="Cuéntanos tu proyecto o suscríbete para conocer nuestras novedades sobre automatización e inteligencia artificial."
      tone="brand"
      align="center"
      titleClassName="mt-6 mb-6 md:text-6xl"
      descriptionClassName="mx-auto mt-4 max-w-2xl text-brand-secondary leading-relaxed"
      separatorClassName="mx-auto mb-6 w-32"
      wrapperClassName="mx-auto max-w-4xl text-center"
    />
  );
}
