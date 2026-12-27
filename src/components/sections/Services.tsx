"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/content";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="What I Build"
          title="Business systems that solve real company problems."
          description="Solutions, workflow automation, websites, graphics, animation, video editing, and competitor research in one connected practice."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ delay: (index % 2) * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "surface-card group flex h-full flex-col rounded-[1.7rem] p-6 sm:p-8",
                service.featured &&
                  "md:col-span-2 border-[#4F8CFF]/25 shadow-[0_24px_70px_-40px_rgba(79,140,255,0.55)] sm:p-10"
              )}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4F8CFF]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F8CFF]/25 to-[#7A5CFF]/15 text-[#8FB4FF] transition-transform duration-300 group-hover:scale-110">
                  <service.icon size={20} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className={cn(
                  "font-display relative mt-6 text-balance font-semibold tracking-tight text-white",
                  service.featured ? "text-3xl sm:text-[2.15rem]" : "text-2xl sm:text-[1.7rem]"
                )}
              >
                {service.title}
              </h3>
              <p className="relative mt-3 text-pretty text-sm font-medium leading-relaxed text-[#8FB4FF] sm:text-[15px]">
                {service.outcome}
              </p>
              <p
                className={cn(
                  "relative mt-3 flex-1 text-pretty leading-relaxed text-[#9AA8BD]",
                  service.featured ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
                )}
              >
                {service.description}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {service.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#9AA8BD]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="relative mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#8FB4FF]"
              >
                Discuss this for your business
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
