import type { LucideIcon } from "lucide-react"

export type SubmenuItem = {
  id: string
  label: string
  icon: LucideIcon
  href: string
}

export type NavItem =
  | { id: string; label: string; type: "scroll" }
  | { id: string; label: string; type: "dropdown"; submenu: SubmenuItem[] }

