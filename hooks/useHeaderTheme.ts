"use client"

import { useEffect, useState } from "react"

export type HeaderTheme = "light" | "dark"

export function useHeaderTheme(offsetY: number = 72): HeaderTheme {
  const [theme, setTheme] = useState<HeaderTheme>("light")

  useEffect(() => {
    const update = () => {
      try {
        const x = Math.floor(window.innerWidth / 2)
        const y = offsetY
        let el = document.elementFromPoint(x, y) as HTMLElement | null
        let found: HeaderTheme | null = null
        while (el && el !== document.body) {
          const attr = el.getAttribute("data-header-theme") as HeaderTheme | null
          if (attr === "light" || attr === "dark") {
            found = attr
            break
          }
          el = el.parentElement
        }
        setTheme(found ?? "light")
      } catch {
        setTheme("light")
      }
    }

    update()
    window.addEventListener("scroll", update)
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [offsetY])

  return theme
}

