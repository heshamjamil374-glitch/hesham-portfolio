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
      <div className="container-px fab-safe mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Social & Proof"
          title="See the work and interviews behind this portfolio."
          description="Open any channel for Franchise Insights episodes, AI demos, published updates, and the systems behind the work."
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
                className="surface-card group flex h-full flex-col rounded-[1.6rem] p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-[#5B86FF] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#A7B5C9] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#5B86FF]"
                  />
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-white">
                  {item.platform}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B5C9]">{item.label}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
