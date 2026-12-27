"use client";

import { motion } from "framer-motion";
import { Bot, Sparkles, Code2, Workflow, Palette, Video } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { skillCategories, primarySpecialization } from "@/data/content";

const icons = [Sparkles, Code2, Workflow, Palette, Video];

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Capabilities"
          title="A practical stack for automation, products, and delivery."
          description="AI engineering, n8n, Make, Zapier, full-stack development, and digital production — connected into one working skill set."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          {/* Dominant AI Specialist feature */}
          <Reveal>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#4F8CFF]/25 p-8 sm:p-9">
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4F8CFF]/[0.1] via-transparent to-[#7A5CFF]/[0.09]" />
              <div className="animate-pulse-glow pointer-events-none absolute -left-20 top-1/3 -z-10 h-64 w-64 rounded-full bg-[#4F8CFF]/20 blur-3xl" />
              <div
                className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-52 w-52 rounded-full bg-[#7A5CFF]/15 blur-3xl"
                style={{ animation: "pulse-glow 7s ease-in-out infinite", animationDelay: "1.5s" }}
              />

              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F8CFF]/30 to-[#7A5CFF]/20 text-[#4F8CFF]">
                <Bot size={26} />
              </span>

              <span className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8FB4FF]">
                {primarySpecialization.label}
              </span>
              <h3 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
                {primarySpecialization.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {primarySpecialization.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-6">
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
          </Reveal>

          {/* Expertise matrix */}
          <div className="grid h-full grid-cols-1 content-start gap-4 sm:grid-cols-2">
            {skillCategories.map((category, i) => {
              const Icon = icons[i];
              const isLast = i === skillCategories.length - 1 && skillCategories.length % 2 === 1;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: (i % 2) * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={
                    isLast
                      ? "group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-[#4F8CFF]/25 sm:col-span-2"
                      : "group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-[#4F8CFF]/25"
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={15} />
                    </span>
                    <h4 className="font-display text-sm font-semibold text-white sm:text-base">
                      {category.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8]">
                    {category.description}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4F8CFF]/30 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
