"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import type { Testimonial } from "@/data/testimonials/testimonials";
import { Card } from "@/components/ui/card";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.div
      key={`${testimonial.name}-${index}`}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="rounded-3xl border-none bg-white/95 p-10 shadow-xl backdrop-blur-lg md:p-16">
        <Quote className="mb-8 h-12 w-12 text-brand-primary/30" />
        <p className="font-inter text-pretty text-xl leading-relaxed text-brand-primary md:text-2xl">
          “{testimonial.quote}”
        </p>
        <div className="mt-10 flex items-center gap-4">
          <Image
            src={testimonial.image || "/placeholder.svg"}
            alt={testimonial.name}
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover shadow-md"
          />
          <div>
            <div className="font-orbitron text-lg font-bold text-brand-primary">
              {testimonial.name}
            </div>
            <div className="font-inter text-sm text-brand-primary/60">
              {testimonial.role} • {testimonial.company}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
