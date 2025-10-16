import { Hotel, Hammer, ShoppingCart } from "lucide-react";

import type { NavItem, SubmenuItem } from "@/types/nav/nav";

export const useCaseSubmenu: SubmenuItem[] = [
  {
    id: "hosteleria-y-turismo",
    label: "Hostelería y Turismo",
    icon: Hotel,
    href: "/casos/hosteleria-y-turismo",
  },
  {
    id: "inmobiliaria-y-construccion",
    label: "Inmobiliaria y Construcción",
    icon: Hammer,
    href: "/casos/inmobiliaria-y-construccion",
  },
  {
    id: "comercio-local",
    label: "Comercio Local",
    icon: ShoppingCart,
    href: "/casos/comercio-local",
  },
];

export const navItems: NavItem[] = [
  { id: "servicios", label: "Servicios", type: "scroll" },
  { id: "sobre-nosotros", label: "Sobre Nosotros", type: "scroll" },
  { id: "casos-de-uso", label: "Casos de Uso", type: "dropdown", submenu: useCaseSubmenu },
  { id: "testimonios", label: "Testimonios", type: "scroll" },
  { id: "contacto", label: "Contacto", type: "scroll" },
];

