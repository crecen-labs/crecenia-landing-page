import { SectionHeader } from "@/components/shared/section-header";

export function PackagesHeader() {
  return (
    <div className="mb-16 text-center">
      <SectionHeader
        eyebrowText="Paquetes"
        eyebrowTone="secondary"
        title="Elige el paquete perfecto para ti"
        description="Tarifas simples, sin sorpresas. Elige tu plan y comienza a transformar tu negocio hoy."
        tone="light"
        align="center"
        titleClassName="mt-5 text-brand-light md:text-5xl"
        descriptionClassName="mx-auto max-w-2xl text-brand-light md:text-xl"
        separatorClassName="mx-auto mb-6 mt-4 h-1 w-48"
      />
    </div>
  );
}
