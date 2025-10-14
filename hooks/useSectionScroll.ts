"use client"

import { useRouter } from "next/navigation"

import { useScrollToSection } from "./useScrollToSection"

export function useSectionScroll(isHome: boolean) {
  const router = useRouter()
  const scrollWithinPage = useScrollToSection()

  return (sectionId: string) => {
    if (isHome) {
      const scrolled = scrollWithinPage(sectionId)
      if (scrolled) {
        return
      }
    }

    router.push(`/#${sectionId}`)
  }
}
