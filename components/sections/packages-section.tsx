"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Paquete Initial",
    description:
      "Ideal para pequeñas empresas que inician su transformación digital con IA.",
    monthlyPrice: "€299",
    yearlyPrice: "€2.990",
    note: "Soporte básico y actualizaciones regulares.",
    benefits: [
      "Chatbots para web y redes sociales.",
      "Automatización de respuestas frecuentes.",
      "Campañas básicas de marketing automatizado.",
      "Panel de control con métricas esenciales.",
    ],
    ctaLabel: "Comenzar prueba gratis",
  },
  {
    name: "Paquete Standard",
    description:
      "Nuestro plan más elegido para escalar atención y marketing sin complicaciones.",
    monthlyPrice: "€549",
    yearlyPrice: "€5.490",
    note: "Resultados visibles desde el primer mes.",
    benefits: [
      "Chatbots multicanal con experiencias personalizadas.",
      "Automatización end-to-end de reservas y seguimiento.",
      "Campañas inteligentes basadas en hábitos reales.",
      "Soporte proactivo y optimizaciones mensuales.",
    ],
    ctaLabel: "Agendar demostración",
    popular: true,
  },
  {
    name: "Paquete Premium",
    description:
      "La solución integral para operaciones de alto volumen con IA dedicada.",
    monthlyPrice: "€849",
    yearlyPrice: "€8.490",
    note: "Consultor senior y soporte 24/7 incluidos.",
    benefits: [
      "Experiencias conversacionales diseñadas a medida.",
      "Automatizaciones avanzadas para procesos críticos.",
      "Panel ejecutivo con insights y proyecciones.",
      "Equipo dedicado para evolución continua.",
    ],
    ctaLabel: "Diseñar plan a medida",
  },
];

export function PackagesSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-primary to-brand-primary/80" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-brand-light mb-4"
          >
            Elige el paquete perfecto para ti
          </motion.h2>
          <div className="w-48 h-1 bg-white mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-inter text-lg md:text-xl text-brand-light max-w-2xl mx-auto"
          >
            Tarifas simples, sin sorpresas. Elige tu plan y comienza a
            transformar tu negocio hoy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 inline-flex items-center gap-2 bg-white border border-brand-primary/20 rounded-full px-3 py-2 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
                billingCycle === "monthly"
                  ? "bg-brand-primary text-white shadow"
                  : "text-gray-600 hover:text-brand-primary"
              }`}
            >
              Facturación mensual
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
                billingCycle === "yearly"
                  ? "bg-brand-primary text-white shadow"
                  : "text-gray-600 hover:text-brand-primary"
              }`}
            >
              Facturación anual
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => {
            const price =
              billingCycle === "monthly" ? pkg.monthlyPrice : pkg.yearlyPrice;
            const priceCaption =
              billingCycle === "monthly" ? "Por mes" : "Por año";
            const isPopular = Boolean(pkg.popular);

            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <Card
                  className={`relative h-full rounded-3xl overflow-hidden border transition-all duration-300 ${
                    isPopular
                      ? "border-transparent bg-brand-primary text-white shadow-xl scale-105 md:scale-110"
                      : "border-gray-200 bg-white text-gray-900 shadow-md"
                  }`}
                >
                  <div
                    className={`absolute inset-0 ${
                      isPopular ? "bg-brand-primary" : ""
                    } opacity-90`}
                  />

                  <div className="relative z-10 p-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <p
                          className={`text-sm mb-1 ${
                            isPopular ? "text-white/80" : "text-gray-500"
                          }`}
                        >
                          {priceCaption}
                        </p>
                        <h3
                          className={`font-orbitron text-3xl font-bold ${
                            isPopular ? "text-white" : "text-brand-primary"
                          }`}
                        >
                          {pkg.name}
                        </h3>
                      </div>
                      <div
                        className={`rounded-xl px-4 py-2 text-xl font-bold ${
                          isPopular
                            ? "bg-white/20 text-white"
                            : "bg-brand-primary/10 text-brand-primary"
                        }`}
                      >
                        {price}
                      </div>
                    </div>

                    <p
                      className={`font-inter text-base mb-6 ${
                        isPopular ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      {pkg.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-start gap-3">
                          <Check
                            className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                              isPopular ? "text-white" : "text-brand-primary"
                            }`}
                          />
                          <span
                            className={`text-sm ${
                              isPopular ? "text-white/90" : "text-gray-700"
                            }`}
                          >
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p
                      className={`text-sm mb-8 ${
                        isPopular ? "text-white/80" : "text-gray-500"
                      }`}
                    >
                      {pkg.note}
                    </p>

                    <Button
                      size="lg"
                      className={`mt-auto rounded-full font-roboto-mono text-base py-5 transition-all ${
                        isPopular
                          ? "bg-white text-brand-primary hover:bg-brand-light"
                          : "bg-brand-primary text-white hover:bg-brand-secondary"
                      }`}
                    >
                      {pkg.ctaLabel}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
