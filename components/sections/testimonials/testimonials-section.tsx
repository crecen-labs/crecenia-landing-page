"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import { testimonials } from "@/data/testimonials/testimonials";
import { TestimonialCard } from "@/components/sections/testimonials/components/testimonial-card";
import { TestimonialNavigation } from "@/components/sections/testimonials/components/testimonial-navigation";
import { TestimonialsHeader } from "@/components/sections/testimonials/components/testimonials-header";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonios" className="bg-brand-primary py-24">
      <div className="container mx-auto px-4">
        <TestimonialsHeader />

        <div className="relative mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <TestimonialCard
              key={currentIndex}
              testimonial={testimonials[currentIndex]}
              index={currentIndex}
            />
          </AnimatePresence>

          <TestimonialNavigation
            testimonialsCount={testimonials.length}
            currentIndex={currentIndex}
            onSelect={setCurrentIndex}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </div>
      </div>
    </section>
  );
}
