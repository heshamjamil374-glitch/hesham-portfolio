"use client";

import { Compass, Handshake, MapPin, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { aboutFacts, aboutPillars, aboutStory, identity } from "@/data/content";

const pillarIcons = [Sparkles, Compass, Handshake, MapPin];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="About Me"
          title="Who I am and how I help businesses grow."
          description="A founder-engineer from Islamabad, Pakistan, building practical systems for clearer operations and growth."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <article className="surface-card h-full rounded-[1.75rem] p-7 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9C4FF]">
                The story
              </p>
              <h3 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-[2.15rem]">
                {identity.alias}
              </h3>
              <div className="mt-3 flex flex-col gap-1 text-sm font-medium text-[#A9C4FF] sm:text-base">
                <p>AI Automation Engineer</p>
                <p>Full-Stack Developer</p>
                <p>Founder of {identity.founderOf}</p>
                <p>Host of {identity.hostOf}</p>
              </div>
              <div className="mt-7 space-y-5">
                {aboutStory.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-pretty text-base leading-[1.85] text-[#D3DDEC] sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="glass-strong relative h-full overflow-hidden rounded-[1.75rem] p-7 sm:p-8">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#5B86FF]/18 blur-3xl" />
              <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-[#7C6DFF]/14 blur-3xl" />
              <p className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9C4FF]">
                Quick facts
              </p>
              <h3 className="font-display relative mt-3 text-balance text-2xl font-semibold text-white">
                The essentials, at a glance.
              </h3>
              <dl className="relative mt-7 space-y-4">
                {aboutFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-white/8 pb-4 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A7B5C9]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold leading-relaxed text-white sm:text-[15px]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {aboutPillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <article className="surface-card flex h-full flex-col rounded-[1.6rem] p-7 sm:p-8">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B86FF]/25 to-[#7C6DFF]/15 text-[#A9C4FF]">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#5B86FF]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-balance text-2xl font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-[#A7B5C9] sm:text-[15px]">
                    {pillar.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <blockquote className="glass-strong relative mt-8 overflow-hidden rounded-[1.75rem] px-8 py-10 sm:px-12">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#5B86FF]/15 blur-3xl" />
            <p className="font-display relative max-w-4xl text-balance text-[1.7rem] font-medium leading-snug tracking-tight text-white sm:text-[2.15rem]">
              &ldquo;I build systems that recover leads, automate follow-up, and
              keep a business moving after the first conversation.&rdquo;
            </p>
            <p className="relative mt-5 text-sm font-semibold text-[#A9C4FF]">
              — {identity.name} · {identity.location}
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
