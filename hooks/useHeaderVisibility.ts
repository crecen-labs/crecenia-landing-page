"use client";

import { useEffect, useRef, useState } from "react";

export function useHeaderVisibility(isHome: boolean) {
  const [showHeader, setShowHeader] = useState(() => !isHome);
  const footerVisibleRef = useRef(false);

  useEffect(() => {
    let visibilityThreshold = 0;
    let observedSection: HTMLElement | null = null;
    let footerObserver: IntersectionObserver | null = null;

    const getPrimarySection = () => {
      const main = document.querySelector("main");
      const firstChild = main?.firstElementChild;
      return firstChild instanceof HTMLElement ? firstChild : null;
    };

    const getSectionHeight = (section: HTMLElement) => {
      const styles = window.getComputedStyle(section);
      const marginTop = Number.parseFloat(styles.marginTop) || 0;
      const marginBottom = Number.parseFloat(styles.marginBottom) || 0;
      return section.offsetHeight + marginTop + marginBottom;
    };

    const updateThreshold = () => {
      if (isHome) {
        const section = getPrimarySection();
        observedSection = section;

        const fallbackHeight = window.innerHeight;
        if (section) {
          const sectionHeight = getSectionHeight(section);
          visibilityThreshold =
            sectionHeight > 0 ? sectionHeight : fallbackHeight;
        } else {
          visibilityThreshold = fallbackHeight;
        }
        return;
      }

      visibilityThreshold = 0;
      observedSection = null;
    };

    const updateFooterVisibilityFallback = () => {
      const footer = document.querySelector("footer");
      if (!footer) {
        footerVisibleRef.current = false;
        return;
      }

      const rect = footer.getBoundingClientRect();
      const isVisible =
        rect.top <= window.innerHeight && rect.bottom >= 0;

      footerVisibleRef.current = isVisible;
    };

    const handleScroll = () => {
      if (!footerObserver) {
        updateFooterVisibilityFallback();
      }

      const shouldShow = isHome
        ? window.scrollY > visibilityThreshold
        : true;

      setShowHeader(shouldShow && !footerVisibleRef.current);
    };

    const handleResize = () => {
      updateThreshold();
      updateFooterVisibilityFallback();
      handleScroll();
    };

    const observeSection = () => {
      if (!isHome || typeof ResizeObserver === "undefined") {
        return null;
      }

      const section = observedSection ?? getPrimarySection();
      if (!section) {
        return null;
      }

      const observer = new ResizeObserver(() => {
        updateThreshold();
        handleScroll();
      });
      observer.observe(section);
      return observer;
    };

    const observeFooter = () => {
      if (typeof IntersectionObserver === "undefined") {
        return null;
      }

      const footer = document.querySelector("footer");
      if (!footer) {
        return null;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          footerVisibleRef.current = visible;
          handleScroll();
        },
        { threshold: [0, 0.05, 0.1] }
      );

      observer.observe(footer);
      return observer;
    };

    setShowHeader(isHome ? false : true);
    updateThreshold();
    updateFooterVisibilityFallback();
    handleScroll();

    const sectionObserver = observeSection();
    footerObserver = observeFooter();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      sectionObserver?.disconnect();
      footerObserver?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isHome]);

  return showHeader;
}
