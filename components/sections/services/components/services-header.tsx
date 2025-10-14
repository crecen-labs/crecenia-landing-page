import { SectionHeader } from "@/components/shared/section-header";

export function ServicesHeader() {
  return (
    <div className="container mx-auto px-4 pb-12 pt-24">
      <SectionHeader
        eyebrowText="Servicios"
        eyebrowTone="secondary"
        title="Impulsa tu negocio con IA"
        description="Descubre cómo nuestros servicios de inteligencia artificial pueden transformar tu empresa, optimizar procesos y mejorar la experiencia de tus clientes."
        tone="light"
        align="center"
        titleClassName="md:text-6xl"
        descriptionClassName="mx-auto max-w-2xl text-white/80"
      />
    </div>
  );
}
