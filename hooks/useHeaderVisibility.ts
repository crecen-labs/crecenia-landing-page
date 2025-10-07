"use client"

import { useEffect, useState } from "react"

export function useHeaderVisibility(isHome: boolean) {
  const [showHeader, setShowHeader] = useState(false)

  useEffect(() => {
    if (!isHome) {
      setShowHeader(true)
      return
    }

    const handleScroll = () => {
      const heroHeight = window.innerHeight
      const scrollY = window.scrollY

      const footer = document.querySelector("footer")
      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        const isFooterVisible = footerRect.top < window.innerHeight
        setShowHeader(scrollY > heroHeight && !isFooterVisible)
      } else {
        setShowHeader(scrollY > heroHeight)
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHome])

  return showHeader
}

