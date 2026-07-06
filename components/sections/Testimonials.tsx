"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrent(
      (prev) =>
        (prev + newDirection + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const testimonial = TESTIMONIALS[current];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <section id="reviews" className="section-padding relative bg-secondary/50">
      <div className="gold-orb pointer-events-none absolute right-0 top-0 hidden h-80 w-80 rounded-full opacity-40 blur-3xl sm:block" />

      <div className="section-container relative">
        <SectionHeading
          label="Customer Reviews"
          title="What People Say"
          description="Don't just take our word for it. Hear from our happy customers in Somolu and beyond."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-xl glass-card p-5 sm:rounded-2xl sm:p-8 md:p-12">
            <Quote className="mb-4 h-8 w-8 text-accent/40 sm:mb-6 sm:h-10 sm:w-10" />

            <div className="relative min-h-[200px] sm:min-h-[180px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <StarRating rating={testimonial.rating} size="md" />
                  <blockquote className="mt-4 font-heading text-lg leading-relaxed text-white sm:mt-6 sm:text-xl md:text-2xl">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/20 font-heading text-base font-bold text-accent sm:h-12 sm:w-12 sm:text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted">{testimonial.date}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={() => paginate(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-accent/50 hover:text-accent active:bg-white/5"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => paginate(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-accent/50 hover:text-accent active:bg-white/5"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 text-center sm:mt-8">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm text-accent">
              <StarRating rating={5} size="sm" />
              <span className="font-semibold">5.0</span>
              <span className="text-muted">on Google</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
