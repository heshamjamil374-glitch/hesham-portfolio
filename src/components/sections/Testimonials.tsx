"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/content";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  function go(dir: 1 | -1) {
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }

  const active = testimonials[index];

  return (
    <section id="testimonials" className="section-padding relative">
      <div className="container-px mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Client Feedback"
          title="Trusted by founders and teams who value results."
        />

        <div className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-[#4F8CFF]/15 blur-3xl" />
          <Quote className="mx-auto mb-6 text-[#4F8CFF]" size={32} />

          <div className="relative min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <p className="font-display mx-auto max-w-2xl text-lg font-medium leading-relaxed text-white sm:text-xl">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold text-white">
                  {active.name}
                </p>
                <p className="text-xs text-[#94A3B8]">{active.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/[0.1]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-6 bg-[#4F8CFF]" : "w-1.5 bg-white/20"
                  )}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/[0.1]"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
