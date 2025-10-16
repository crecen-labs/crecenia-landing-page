import type { UseCases } from "@/types/use-cases/usecases";

export const useCases: UseCases = [
  {
    title: "Hostelería y Turismo",
    link: "/casos/hosteleria-y-turismo",
    caption: "Reservas automáticas 24/7.",
    image: "/images/use-cases/hosteleria.jpg",
  },
  {
    title: "Inmobiliarias y Construcción",
    link: "/casos/inmobiliaria-y-construccion",
    caption: "Leads filtrados y visitas organizadas con IA.",
    image: "/images/use-cases/inmobiliaria.jpg",
  },
  {
    title: "Comercio Local",
    link: "/casos/comercio-local",
    caption: "Campañas que entienden a tus clientes.",
    image: "/images/use-cases/comercio.jpg",
  },
  {
    title: "Ocio y Entretenimiento",
    link: "/casos/ocio-y-entretenimiento",
    caption: "Eventos llenos gracias a segmentación inteligente.",
    image: "/images/use-cases/ocio.jpg",
    tagLabel: "Coming Soon",
    tagClasses: "text-purple-200/80 drop-shadow-[0_0_12px_rgba(192,132,252,0.5)]",
    overlayClasses: "bg-brand-secondary opacity-80",
    disabled: true,
  },
];
