"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { connectLinks } from "@/data/content";

const icons = {
  LinkedIn: LinkedinIcon,
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Calendly: CalendarDays,
};

export function Connect() {
  return (
    <section id="connect" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Social & Proof"
          title="See the real work, interviews, and presence behind the portfolio."
          description="Open any channel to inspect Franchise Insights episodes, AI demos, published updates, and the day-to-day work behind the systems."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {connectLinks.map((item, index) => {
            const Icon = icons[item.platform as keyof typeof icons];
            return (
              <motion.a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F8CFF]/30 hover:shadow-[0_24px_60px_-32px_rgba(79,140,255,0.45)]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8CFF]/70 to-transparent opacity-70" />
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#94A3B8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4F8CFF]"
                  />
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-white">
                  {item.platform}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.label}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
