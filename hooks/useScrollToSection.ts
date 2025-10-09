import { useCallback } from "react";

type ScrollBehavior = ScrollIntoViewOptions["behavior"];

interface UseScrollToSectionOptions {
  behavior?: ScrollBehavior;
}

export function useScrollToSection({ behavior = "smooth" }: UseScrollToSectionOptions = {}) {
  return useCallback(
    (sectionId: string) => {
      const section = document.getElementById(sectionId);
      section?.scrollIntoView({ behavior });
    },
    [behavior],
  );
}
