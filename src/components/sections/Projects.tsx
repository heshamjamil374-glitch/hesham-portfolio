"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { projects, projectFilters, socialLinks, type Project } from "@/data/content";
import { cn } from "@/lib/utils";

const socialIcons = {
  LinkedIn: LinkedinIcon,
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

function StatusBadge({ status }: { status: Project["status"] }) {
  if (status === "in-progress") {
    return (
      <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
        In Progress · Not Live Yet
      </span>
    );
  }

  return (
    <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
      Live
    </span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = Boolean(project.featured);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7",
        featured
          ? "border-[#4F8CFF]/25 shadow-[0_24px_70px_-40px_rgba(79,140,255,0.55)] md:col-span-2 md:p-9"
          : "border-white/10 hover:border-[#4F8CFF]/30 hover:shadow-[0_24px_60px_-32px_rgba(79,140,255,0.45)]"
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8CFF]/70 to-transparent opacity-70" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4F8CFF]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4F8CFF]/70">
            {String(index).padStart(2, "0")}
          </span>
          {featured && (
            <span className="rounded-full border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8FB4FF]">
              Featured
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.status !== "in-progress" && (
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#94A3B8]">
              {project.category}
            </span>
          )}
          <StatusBadge status={project.status} />
        </div>
      </div>

      <h3
        className={cn(
          "font-display relative mt-5 font-semibold tracking-tight text-white",
          featured ? "text-3xl sm:text-4xl" : "text-2xl"
        )}
      >
        {project.title}
      </h3>
      <p
        className={cn(
          "relative mt-3 flex-1 leading-relaxed text-[#94A3B8]",
          featured ? "max-w-3xl text-base sm:text-lg" : "text-sm sm:text-[15px]"
        )}
      >
        {project.description}
      </p>

      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#94A3B8]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-3">
        {project.href && project.ctaLabel ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(79,140,255,0.28)] transition-all duration-300 hover:shadow-[0_0_32px_rgba(79,140,255,0.45)]"
          >
            {project.ctaLabel}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        ) : (
          <p className="rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-100/90">
            Working in progress. This site is not live yet.
          </p>
        )}

        {project.secondaryHref && project.secondaryCtaLabel && (
          <a
            href={project.secondaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#4F8CFF]/40 hover:bg-[#4F8CFF]/10"
          >
            <Play size={13} />
            {project.secondaryCtaLabel}
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Selected Work"
          title="Real products and systems, built to be used."
          description="Seven builds across AI automation, agent platforms, communication, education, and products still in active development."
        />

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {projectFilters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
                filter === item
                  ? "border-transparent bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] text-white shadow-[0_0_20px_rgba(79,140,255,0.35)]"
                  : "border-white/10 bg-white/[0.02] text-[#94A3B8] hover:border-white/20 hover:text-white"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {visible.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={projects.findIndex((item) => item.title === project.title) + 1}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-20 border-t border-white/10 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Follow the work as it ships
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Product updates, Franchise Insights interviews, and behind-the-scenes
              builds are shared across these channels.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {socialLinks.map((social, i) => {
              const Icon = socialIcons[social.platform as keyof typeof socialIcons];
              return (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 transition-colors duration-300 hover:border-[#4F8CFF]/30"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={16} />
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
