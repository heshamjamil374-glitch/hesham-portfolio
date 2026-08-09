"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { projects, projectFilters, type Project } from "@/data/content";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    platform: "Facebook",
    label: "Work & Updates",
    url: "https://www.facebook.com/share/1MhTipDeY2/",
    icon: FacebookIcon,
  },
  {
    platform: "LinkedIn",
    label: "Professional Journey",
    url: "https://www.linkedin.com/in/hesham-jamil-franchisewala-a31630345?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: LinkedinIcon,
  },
  {
    platform: "Instagram",
    label: "Creative Work & Builds",
    url: "https://www.instagram.com/heshamjamilfranchisewala?igsh=d3Y0cGtoZGIxeGY2",
    icon: InstagramIcon,
  },
  {
    platform: "YouTube",
    label: "Videos & Projects",
    url: "https://youtube.com/@heshamjamil-d3t?si=xi921uwXgzquAQoy",
    icon: YoutubeIcon,
  },
];

function isLiveUrl(demo: string) {
  return demo.startsWith("http");
}

function LiveDemoLink({
  demo,
  className,
}: {
  demo: string;
  className?: string;
}) {
  if (!isLiveUrl(demo)) return null;
  return (
    <a
      href={demo}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      Live Demo
      <ArrowUpRight
        size={14}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-[#4F8CFF]/25"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4F8CFF]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between">
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/60">
          {String(index).padStart(2, "0")}
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#94A3B8]">
          {project.category}
        </span>
      </div>

      <h3 className="font-display relative mt-6 text-2xl font-semibold text-white sm:text-3xl">
        {project.title}
      </h3>
      <p className="relative mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
        {project.description}
      </p>

      <div className="relative mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#94A3B8]"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.demoNote && (
        <p className="relative mt-4 flex items-center gap-1.5 text-[11px] text-[#94A3B8]/70">
          <Info size={11} className="shrink-0 text-[#4F8CFF]/60" />
          {project.demoNote}
        </p>
      )}

      <LiveDemoLink
        demo={project.demo}
        className="group relative mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-[#4F8CFF]/40 hover:bg-[#4F8CFF]/10"
      />
    </motion.div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative border-b border-white/10 py-6 last:border-none"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/45 transition-colors duration-300 group-hover:text-[#4F8CFF]">
          {String(index).padStart(2, "0")}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#94A3B8]">
          {project.category}
        </span>
      </div>

      <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#94A3B8]">
            {project.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-[#94A3B8]"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.demoNote && (
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#94A3B8]/70">
              <Info size={11} className="shrink-0 text-[#4F8CFF]/60" />
              {project.demoNote}
            </p>
          )}
        </div>

        <LiveDemoLink
          demo={project.demo}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-white transition-colors duration-300 hover:text-[#4F8CFF]"
        />
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const isAll = filter === "All";

  const featured = isAll ? projects.slice(0, 2) : [];
  const rest = isAll
    ? projects.slice(2)
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects built to solve real business problems."
          description="A snapshot of the automations, agents, and platforms I've shipped for founders and teams."
        />

        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
                filter === f
                  ? "border-transparent bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] text-white shadow-[0_0_20px_rgba(79,140,255,0.35)]"
                  : "border-white/10 bg-white/[0.02] text-[#94A3B8] hover:border-white/20 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={filter} initial={false}>
            {featured.length > 0 && (
              <div className="mb-12">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] shadow-[0_0_8px_#4F8CFF]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F8CFF]">
                    Featured Projects
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {featured.map((project, i) => (
                    <FeaturedProject key={project.title} project={project} index={i + 1} />
                  ))}
                </div>
              </div>
            )}

            {rest.length > 0 && (
              <div className="grid grid-cols-1 gap-x-10 border-t border-white/10 sm:grid-cols-2">
                {rest.map((project, i) => (
                  <ProjectRow
                    key={project.title}
                    project={project}
                    index={featured.length + i + 1}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Social work showcase */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              See My Work Beyond The Portfolio
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Most of my work, experiments, builds, and digital projects are
              shared across my social platforms.
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#94A3B8]">
              Follow the journey, explore the work, and see what I&apos;m
              building in real time.
            </p>
          </motion.div>

          <div className="mt-10 border-t border-white/10">
            {socialLinks.map((social, i) => (
              <motion.a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center justify-between gap-4 border-b border-white/10 py-5 transition-colors duration-300 hover:border-[#4F8CFF]/30"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/45 transition-colors duration-300 group-hover:text-[#4F8CFF]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110">
                    <social.icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#4F8CFF]">
                      {social.platform}
                    </p>
                    <p className="text-xs text-[#94A3B8]">{social.label}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-[#94A3B8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-[#4F8CFF]"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
