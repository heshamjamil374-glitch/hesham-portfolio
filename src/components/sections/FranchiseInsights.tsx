"use client";

import { ArrowRight, CalendarDays, Globe2, Mic2, Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { FacebookIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { franchiseInsights, links } from "@/data/content";

export function FranchiseInsights() {
  return (
    <section id="insights" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow={franchiseInsights.eyebrow}
          title={franchiseInsights.title}
          description={franchiseInsights.description}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="glass-strong relative overflow-hidden rounded-[1.85rem] p-8 sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#7C6DFF]/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#5B86FF]/15 blur-3xl" />

              <div className="relative flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B86FF]/30 to-[#7C6DFF]/20 text-[#A9C4FF]">
                  <Mic2 size={22} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9C4FF]">
                    Interview series
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                    Franchise Insights
                  </h3>
                </div>
              </div>

              <p className="relative mt-6 max-w-3xl text-pretty text-base leading-[1.8] text-[#D3DDEC] sm:text-lg">
                I interview franchise founders, executives, consultants, and
                business leaders from around the world. Watch the conversations
                on YouTube, then follow the same series on LinkedIn and Facebook.
              </p>

              <div className="relative mt-6 flex flex-wrap gap-2">
                {franchiseInsights.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/85"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              <div className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <MagneticButton href={links.youtube} className="w-full">
                  <Play size={16} />
                  Watch on YouTube
                </MagneticButton>
                <MagneticButton href={links.linkedin} variant="secondary" className="w-full">
                  <LinkedinIcon size={16} />
                  LinkedIn
                </MagneticButton>
                <MagneticButton href={links.facebook} variant="secondary" className="w-full">
                  <FacebookIcon size={16} />
                  Facebook
                </MagneticButton>
                <MagneticButton href={links.calendly} variant="secondary" className="w-full">
                  <CalendarDays size={16} />
                  Book a call
                  <ArrowRight size={16} />
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4">
            {franchiseInsights.highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="surface-card h-full rounded-[1.5rem] p-6">
                  <div className="mb-3 flex items-center gap-2 text-[#5B86FF]">
                    <Globe2 size={16} />
                    <span className="font-mono text-xs tracking-[0.18em]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-balance text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-[#A7B5C9]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
