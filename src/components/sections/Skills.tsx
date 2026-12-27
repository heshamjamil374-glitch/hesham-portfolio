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
          title="Business growth systems, AI, websites, and video — in one practice."
          description="Clear capabilities for companies that need more than a website or a chatbot: operations, automation, product, and content that help the business grow."
        />

        <Reveal>
          <div className="group relative mb-6 overflow-hidden rounded-[1.6rem] border border-[#4F8CFF]/25 p-8 sm:p-10">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4F8CFF]/[0.1] via-transparent to-[#7A5CFF]/[0.09]" />
            <div className="animate-pulse-glow pointer-events-none absolute -left-20 top-1/3 -z-10 h-64 w-64 rounded-full bg-[#4F8CFF]/20 blur-3xl" />

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F8CFF]/30 to-[#7A5CFF]/20 text-[#4F8CFF]">
                  <Sparkles size={26} />
                </span>
                <span className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8FB4FF]">
                  {primarySpecialization.label}
                </span>
                <h3 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  {primarySpecialization.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {primarySpecialization.description}
                </p>
              </div>
              <div className="flex max-w-xl flex-wrap gap-2">
                {primarySpecialization.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#4F8CFF]/20 bg-[#4F8CFF]/[0.06] px-2.5 py-1 font-mono text-[11px] text-[#8FB4FF]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (index % 2) * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F8CFF]/30 hover:shadow-[0_24px_60px_-32px_rgba(79,140,255,0.45)] sm:p-8"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8CFF]/70 to-transparent opacity-70" />
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-2xl font-semibold tracking-tight text-white">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
                  {category.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#94A3B8]"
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
