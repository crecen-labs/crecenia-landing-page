import type { Testimonial } from "@/types/testimonials/testimonial";

export const testimonials: readonly Testimonial[] = [
  {
    name: "María González",
    role: "Directora de Marketing",
    company: "TechCorp",
    quote:
      "CrecenIA transformó completamente nuestra atención al cliente. Ahora respondemos 24/7 sin aumentar costos.",
    image: "/images/testimonials/professional-woman-diverse.png",
  },
  {
    name: "Carlos Ruiz",
    role: "CEO",
    company: "InnovaRetail",
    quote:
      "La automatización de procesos nos permitió reducir tareas manuales en un 70%. Increíble ROI.",
    image: "/images/testimonials/professional-man.jpg",
  },
  {
    name: "Ana Martínez",
    role: "Gerente de Operaciones",
    company: "HotelPlus",
    quote:
      "El chatbot de reservas ha mejorado nuestra conversión y la experiencia de nuestros huéspedes.",
    image: "/images/testimonials/professional-woman-smiling.png",
  },
] as const;
