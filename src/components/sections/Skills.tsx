"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { skillCategories, primarySpecialization } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Capabilities"
          title="Business, automation, product, media, and research."
          description="Capabilities for companies that need operations, software, creative production, and sharper market insight."
        />

        <Reveal>
          <div className="glass-strong relative mb-6 overflow-hidden rounded-[1.85rem] p-8 sm:p-10">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#5B86FF]/[0.12] via-transparent to-[#7C6DFF]/[0.1]" />
            <div className="animate-pulse-glow pointer-events-none absolute -left-20 top-1/3 -z-10 h-64 w-64 rounded-full bg-[#5B86FF]/20 blur-3xl" />

            <div className="flex flex-col gap-6">
              <div className="max-w-5xl">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B86FF]/30 to-[#7C6DFF]/20 text-[#5B86FF]">
                  <Sparkles size={26} />
                </span>
                <span className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A9C4FF]">
                  {primarySpecialization.label}
                </span>
                <h3 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {primarySpecialization.title}
                </h3>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-[#A7B5C9] sm:text-base">
                  {primarySpecialization.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {primarySpecialization.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#5B86FF]/20 bg-[#5B86FF]/[0.08] px-3 py-1.5 text-[11px] font-medium text-[#A9C4FF]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (index % 3) * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="surface-card group flex h-full flex-col rounded-[1.6rem] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-[#5B86FF] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#5B86FF]/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-balance text-2xl font-semibold tracking-tight text-white">
                  {category.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-[#A7B5C9] sm:text-[15px]">
                  {category.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#A7B5C9]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
