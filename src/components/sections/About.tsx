"use client";

import {
  Target,
  GraduationCap,
  Rocket,
  MapPin,
  Calendar,
  Briefcase,
  Bot,
  Workflow,
  Code2,
  Zap,
  Palette,
  Video,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const facts = [
  { icon: MapPin, label: "Based in", value: "Islamabad, Pakistan" },
  { icon: Calendar, label: "Age", value: "16 years old" },
  { icon: Briefcase, label: "Role", value: "Founder, Franchiseee.com" },
  { icon: Target, label: "Focus", value: "AI Automation & Full Stack" },
];

const expertise = [
  { icon: Bot, title: "AI Automation", text: "Systems that run without babysitting." },
  { icon: Workflow, title: "AI Agents", text: "Intelligent, task-driven workflows." },
  { icon: Code2, title: "Full-Stack Dev", text: "Production-grade digital products." },
  { icon: Zap, title: "Digital Products", text: "Ideas shipped end-to-end." },
  { icon: Palette, title: "Digital Design", text: "Premium visual experiences and modern digital interfaces." },
  { icon: Video, title: "Video & Creative", text: "Professional video editing, motion and creative content." },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="About Me"
          title="Building at the intersection of AI and software engineering."
          description="A founder-engineer from Islamabad, Pakistan, turning complex business problems into automated, revenue-generating systems."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Story + mission cards */}
          <div className="flex flex-col gap-5">
            <Reveal direction="right">
              <p className="text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                I&apos;m Hesham Jamil, a 16-year-old AI Automation Engineer and
                Full Stack Developer based in Islamabad, Pakistan, and the
                founder of{" "}
                <span className="font-semibold text-white">Franchiseee.com</span>.
                I started coding out of curiosity and quickly became obsessed
                with one question: how much of a business can be automated
                without losing the human touch that makes it work.
              </p>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <p className="text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Today I build AI agents, automations, and premium software for
                founders and companies who want to move faster than their
                headcount allows — combining strategic thinking with
                production-grade engineering, not just prototypes. AI is my
                core expertise, but my skill set goes beyond automation. I
                also work across{" "}
                <span className="font-semibold text-white">full-stack development</span>,{" "}
                <span className="font-semibold text-white">video editing</span>,{" "}
                <span className="font-semibold text-white">graphic design</span>, and
                other digital products and modern technologies — giving me
                the ability to take an idea from concept to execution.
              </p>
            </Reveal>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Target,
                  title: "Mission",
                  text: "Save companies time and generate more revenue through AI systems.",
                },
                {
                  icon: Rocket,
                  title: "Founder Journey",
                  text: "Building Franchiseee.com end-to-end, from product to automation.",
                },
                {
                  icon: GraduationCap,
                  title: "Self-Taught",
                  text: "Learned full-stack engineering and AI systems through relentless building.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={0.1 + i * 0.05}>
                  <div className="border-glow glass h-full rounded-2xl p-5">
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F8CFF]/15 text-[#4F8CFF]">
                      <item.icon size={18} />
                    </span>
                    <h3 className="font-display mb-1.5 text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#94A3B8]">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Quick facts / founder card */}
          <Reveal direction="left">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-9">
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#4F8CFF]/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#7A5CFF]/15 blur-3xl" />

              <p className="font-display relative text-2xl font-medium leading-snug text-white sm:text-3xl">
                &ldquo;I don&apos;t just build software — I build systems that
                run businesses while their owners sleep.&rdquo;
              </p>
              <p className="relative mt-4 text-sm font-semibold text-[#4F8CFF]">
                — Hesham Jamil
              </p>

              <div className="relative mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="flex flex-col items-start gap-2.5 rounded-xl bg-white/[0.03] p-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#00C8FF]/15 text-[#00C8FF]">
                      <f.icon size={16} />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-wide text-[#94A3B8]">
                        {f.label}
                      </p>
                      <p className="text-sm font-semibold text-white">{f.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative mt-6 border-t border-white/10 pt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4F8CFF]">
                  What I Build
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {expertise.map((item) => (
                    <div
                      key={item.title}
                      className="group flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-all duration-300 hover:border-[#4F8CFF]/30 hover:shadow-[0_0_24px_-8px_rgba(79,140,255,0.35)]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#4F8CFF]/20 to-[#7A5CFF]/20 text-[#8FB4FF] transition-transform duration-300 group-hover:scale-110">
                        <item.icon size={15} />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">{item.title}</p>
                        <p className="mt-0.5 text-[10px] leading-snug text-[#94A3B8]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
