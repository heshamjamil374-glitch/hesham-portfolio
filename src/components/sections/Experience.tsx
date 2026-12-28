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
          title="From first code to products and global conversations."
          description="From curiosity and automation to Rehan School, Franchiseee.com, and Franchise Insights."
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="absolute left-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-[#A9C4FF] via-[#7C6DFF]/55 to-transparent sm:left-1/2" />
          <div className="absolute left-[13px] top-3 hidden h-24 w-2 rounded-full bg-[#5B86FF]/20 blur-md sm:left-1/2 sm:block sm:-translate-x-1/2" />

          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.year}
                  className="relative flex flex-col gap-4 pl-12 sm:flex-row sm:pl-0"
                >
                  <div
                    className={
                      isLeft
                        ? "sm:w-1/2 sm:pr-12 sm:text-right"
                        : "sm:order-2 sm:w-1/2 sm:pl-12"
                    }
                  >
                    <Reveal direction={isLeft ? "right" : "left"} delay={i * 0.05}>
                      <article className="surface-card inline-block w-full rounded-[1.5rem] p-6 text-left sm:p-7">
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full border border-[#5B86FF]/25 bg-[#5B86FF]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A9C4FF]">
                            {item.year}
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.18em] text-[#5B86FF]/60">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="font-display mt-4 text-balance text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-pretty text-sm leading-relaxed text-[#A7B5C9] sm:text-[15px]">
                          {item.description}
                        </p>
                      </article>
                    </Reveal>
                  </div>

                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
                    className="absolute left-[11px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#040914] bg-gradient-to-r from-[#5B86FF] to-[#2AD8D0] shadow-[0_0_14px_rgba(91,134,255,0.8)] sm:left-1/2 sm:-translate-x-1/2"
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
