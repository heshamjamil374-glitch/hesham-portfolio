"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Workflow, Bot, Mic, Code2, Palette, Video, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  {
    icon: Workflow,
    title: "AI Automation",
    description:
      "Intelligent workflows that eliminate repetitive work, connect your tools and keep operations moving.",
    items: ["AI Workflows", "Business Automation", "CRM Automation", "API Integrations"],
    primary: true,
  },
  {
    icon: Bot,
    title: "AI Agents",
    description:
      "Autonomous systems that reason, interact with tools and execute multi-step business tasks.",
    items: ["AI Agents", "Agent Workflows", "Tool Calling", "Task Automation"],
  },
  {
    icon: Mic,
    title: "AI Chatbots & Voice",
    description:
      "Conversational experiences that qualify leads, answer questions and support customers around the clock.",
    items: ["AI Chatbots", "WhatsApp Automation", "Voice Agents", "Lead Qualification"],
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Production-ready digital products built from interface to backend and deployment.",
    items: ["Next.js", "React", "TypeScript", "Backend Systems", "APIs"],
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description:
      "Clean visual systems, social creatives, layouts and digital assets built around a strong brand.",
    items: ["Brand Design", "Social Media Design", "UI Visuals", "Marketing Creatives"],
  },
  {
    icon: Video,
    title: "Video Editing",
    description:
      "Polished video content designed for social media, marketing, storytelling and digital brands.",
    items: ["Short-Form Video", "Promotional Videos", "Social Content", "Cinematic Editing"],
  },
  {
    icon: Layers,
    title: "Digital Product Design",
    description:
      "Turning ideas into complete digital experiences that are clear, useful and ready to ship.",
    items: ["UI/UX", "Product Design", "Digital Experiences", "Interface Systems"],
  },
];

export function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="What I Build"
          title="Practical systems that save time and keep leads moving."
          description="AI automation, agents, chatbots, and full-stack products — plus the design and content layer that makes the work client-ready."
          align="left"
        />

        {/* Editorial service list */}
        <div className="border-t border-white/10">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={
                service.primary
                  ? "group relative border-b border-white/10 py-8 sm:py-10"
                  : "group relative border-b border-white/10 py-7 sm:py-8"
              }
            >
              {service.primary && (
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#4F8CFF]/[0.06] via-[#7A5CFF]/[0.04] to-transparent" />
              )}
              <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_0%_50%,rgba(79,140,255,0.07),transparent_55%)]" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                <span className="font-mono shrink-0 text-4xl font-bold text-white/10 transition-colors duration-500 group-hover:text-[#4F8CFF]/30 sm:w-16 sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span
                  className={
                    service.primary
                      ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F8CFF]/30 to-[#7A5CFF]/20 text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110"
                      : "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110"
                  }
                >
                  <service.icon size={18} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {service.title}
                    </h3>
                    {service.primary && (
                      <span className="rounded-full border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8FB4FF]">
                        Primary Capability
                      </span>
                    )}
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {service.items.map((item, idx) => (
                      <span
                        key={item}
                        className={
                          idx === 0
                            ? "text-xs text-[#94A3B8]/80 sm:text-sm"
                            : "border-l border-white/10 pl-6 text-xs text-[#94A3B8]/80 sm:text-sm"
                        }
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  className="hidden shrink-0 text-[#94A3B8] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-[#4F8CFF] group-hover:opacity-100 sm:block"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-2xl text-base font-medium leading-relaxed text-white/85 sm:text-lg"
        >
          From intelligent systems to visual production — I build the
          technology and creative layer around the idea.
        </motion.p>
      </div>
    </section>
  );
}
