import { useCallback } from "react";

type ScrollBehavior = ScrollIntoViewOptions["behavior"];

interface UseScrollToSectionOptions {
  behavior?: ScrollBehavior;
}

export function useScrollToSection({ behavior = "smooth" }: UseScrollToSectionOptions = {}) {
  return useCallback(
    (sectionId: string) => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior });
        return true;
      }
      return false;
    },
    [behavior],
  );
}
