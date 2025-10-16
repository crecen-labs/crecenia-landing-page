"use client";

import { services } from "@/data/services/services";

import { ServiceCard } from "@/components/sections/services/components/service-card";
import { ServicesHeader } from "@/components/sections/services/components/services-header";

export function ServicesSection() {
  return (
    <section id="servicios" className="relative bg-brand-primary">
      <ServicesHeader />

      <div className="relative">
        {services.map((service) => (
          <ServiceCard key={service.number} service={service} />
        ))}
      </div>
    </section>
  );
}
