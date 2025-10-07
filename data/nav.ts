import { Zap, TrendingUp, Lightbulb, BookOpen, Target, Heart, UsersRound, Hotel, Hammer, Drama, ShoppingCart } from "lucide-react"
import type { NavItem, SubmenuItem } from "@/types/nav"

export const casosDeUsoSubmenu: SubmenuItem[] = [
  { id: "hosteleria-y-turismo", label: "Hostelería y Turismo", icon: Hotel, href: "/casos-de-uso/hosteleria-y-turismo" },
  { id: "inmobiliaria-y-construccion", label: "Inmobiliaria y Construccion", icon: Hammer, href: "/casos-de-uso/inmobiliaria-y-construccion" },
  { id: "comercio-local", label: "Comercio Local", icon: ShoppingCart, href: "/casos-de-uso/comercio-local" },
  { id: "ocio-y-entretenimiento", label: "Ocio y Entretenimiento", icon: Drama, href: "/casos-de-uso/ocio-y-entretenimiento" },
]

export const sobreNosotrosSubmenu: SubmenuItem[] = [
  { id: "historia", label: "Nuestra Historia", icon: BookOpen, href: "/sobre-nosotros/historia" },
  { id: "mision", label: "Misión y Visión", icon: Target, href: "/sobre-nosotros/mision-vision" },
  { id: "valores", label: "Valores", icon: Heart, href: "/sobre-nosotros/valores" },
  { id: "equipo", label: "Equipo", icon: UsersRound, href: "/sobre-nosotros/equipo" },
]

export const navItems: NavItem[] = [
  { id: "servicios", label: "Servicios", type: "scroll" },
  { id: "sobre-nosotros", label: "Sobre Nosotros", type: "dropdown", submenu: sobreNosotrosSubmenu },
  { id: "casos-de-uso", label: "Casos de Uso", type: "dropdown", submenu: casosDeUsoSubmenu},
  { id: "testimonios", label: "Testimonios", type: "scroll" },
]
