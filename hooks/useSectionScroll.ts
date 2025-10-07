"use client"

import { useRouter } from "next/navigation"

export function useSectionScroll(isHome: boolean) {
  const router = useRouter()

  const scrollToSection = (sectionId: string) => {
    if (isHome) {
      const section = document.getElementById(sectionId)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
        return
      }
    }
    router.push(`/#${sectionId}`)
  }

  return scrollToSection
}

