"use client";

import { Globe2, MapPin, Mic2, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { aboutIntro, aboutPillars, identity } from "@/data/content";

const pillarIcons = [TrendingUp, Mic2, Globe2, MapPin];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="About Me"
          title="A founder-engineer who builds systems that help businesses grow."
          description="Practical AI, software, and video — designed around leads, operations, and revenue."
        />

        <Reveal>
          <p className="mx-auto mb-14 max-w-3xl text-center text-base leading-[1.8] text-[#94A3B8] sm:text-lg">
            {aboutIntro}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {aboutPillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F8CFF]/30 hover:shadow-[0_24px_60px_-32px_rgba(79,140,255,0.45)] sm:p-8">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8CFF]/70 to-transparent opacity-70" />
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F8CFF]/25 to-[#7A5CFF]/15 text-[#8FB4FF]">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
                    {pillar.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <blockquote className="glass-strong relative mt-10 overflow-hidden rounded-[1.6rem] px-8 py-9 sm:px-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4F8CFF]/15 blur-3xl" />
            <p className="font-display relative max-w-3xl text-2xl font-medium leading-snug text-white sm:text-3xl">
              &ldquo;I build systems that recover leads, automate follow-up, and
              keep a business moving after the first conversation.&rdquo;
            </p>
            <p className="relative mt-5 text-sm font-semibold text-[#4F8CFF]">
              — {identity.name}
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
