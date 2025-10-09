"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialNavigationProps {
  testimonialsCount: number;
  currentIndex: number;
  onSelect: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function TestimonialNavigation({
  testimonialsCount,
  currentIndex,
  onSelect,
  onNext,
  onPrev,
}: TestimonialNavigationProps) {
  return (
    <div className="mt-10 flex items-center justify-center gap-6">
      <Button
        onClick={onPrev}
        variant="outline"
        size="icon"
        className="rounded-full border-2 border-white bg-transparent text-white transition-all duration-300 hover:bg-white hover:text-brand-primary"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <div className="flex gap-2">
        {Array.from({ length: testimonialsCount }).map((_, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "w-8 bg-white" : "w-2 bg-white/30"
            }`}
            aria-label={`Ir al testimonio ${index + 1}`}
          />
        ))}
      </div>
      <Button
        onClick={onNext}
        variant="outline"
        size="icon"
        className="rounded-full border-2 border-white bg-transparent text-white transition-all duration-300 hover:bg-white hover:text-brand-primary"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
