import { Instagram, Linkedin, Music2 } from "lucide-react";

export const contactInfo = {
  email: "crecenia.contact@gmail.com",
  phone: "+34 675 42 37 76",
  schedule: "Lunes a Jueves · 9:00 - 14:00",
};

export const socialLinks = [
  {
    href: "https://www.linkedin.com/company/crecenia",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.instagram.com/crecen.ia/",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "https://www.tiktok.com/@crecen.ia",
    label: "TikTok",
    icon: Music2,
  },
] as const;

const whatsappNumber = "34675423776";
const whatsappMessage =
  "Hola Crecen IA, quiero saber más sobre sus soluciones";

export const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

