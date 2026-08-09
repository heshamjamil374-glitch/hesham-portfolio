"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { timeline } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="My Journey"
          title="From curiosity to a founder building AI-first systems."
          description="Every year has compounded into deeper expertise — from writing my first lines of code to running automation systems for real businesses."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[#4F8CFF] via-[#7A5CFF]/50 to-transparent sm:left-1/2" />

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.year}
                  className="relative flex flex-col gap-4 pl-10 sm:flex-row sm:pl-0"
                >
                  <div
                    className={
                      isLeft
                        ? "sm:w-1/2 sm:pr-10 sm:text-right"
                        : "sm:order-2 sm:w-1/2 sm:pl-10"
                    }
                  >
                    <Reveal direction={isLeft ? "right" : "left"} delay={i * 0.05}>
                      <div className="border-glow glass inline-block w-full rounded-2xl p-5 text-left">
                        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4F8CFF]">
                          {item.year}
                        </span>
                        <h3 className="font-display mt-1 text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  </div>

                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
                    className="absolute left-[9px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#040816] bg-gradient-to-r from-[#4F8CFF] to-[#00C8FF] shadow-[0_0_10px_rgba(79,140,255,0.7)] sm:left-1/2 sm:-translate-x-1/2"
                  />

                  {!isLeft && <div className="hidden sm:order-1 sm:block sm:w-1/2" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
