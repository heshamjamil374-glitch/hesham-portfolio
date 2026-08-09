"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, FolderKanban, Workflow, Users, Star } from "lucide-react";
import { ProfileVisual } from "./ProfileVisual";
import { Typewriter } from "@/components/ui/Typewriter";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { stats, typewriterRoles } from "@/data/content";

const statIcons = [FolderKanban, Workflow, Users, Star];

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.12 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-36 pb-24"
    >
      {/* Extremely subtle Hero-scoped studio lighting — blue behind portrait, violet toward the opposite side */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-[8%] top-[18%] h-[46%] w-[36%] rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.14),transparent_70%)] blur-[100px]" />
        <div className="absolute right-[6%] top-[30%] h-[42%] w-[34%] rounded-full bg-[radial-gradient(circle,rgba(122,92,255,0.11),transparent_70%)] blur-[110px]" />
      </div>

      <div className="container-px mx-auto grid w-full max-w-[87.5rem] grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left: Profile visual + stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 flex flex-col items-center gap-8 lg:order-1 lg:items-start lg:self-start lg:-mt-2"
        >
          <ProfileVisual />

          <motion.div
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto grid w-full max-w-[460px] grid-cols-2 gap-3 sm:grid-cols-4 lg:mx-0 lg:max-w-[520px] lg:gap-3"
          >
            {stats.map((s, i) => {
              const Icon = statIcons[i];
              return (
                <div
                  key={s.label}
                  className="border-glow glass group relative flex flex-col gap-2 rounded-2xl p-4 text-left transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F8CFF]/15 text-[#4F8CFF] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={13} />
                  </span>
                  <div>
                    <AnimatedCounter
                      value={s.value}
                      suffix={s.suffix}
                      className="font-display block text-xl font-bold text-white sm:text-2xl"
                    />
                    <p className="mt-1 text-[10px] leading-tight text-[#94A3B8]">
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <div className="order-1 flex flex-col items-start lg:order-2">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#94A3B8]"
          >
            <Sparkles size={13} className="text-[#4F8CFF]" />
            AI Automation Engineer
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display text-6xl font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.5rem]"
          >
            Hi, I&apos;m
            <br />
            <span className="text-gradient">Hesham Jamil</span>
          </motion.h1>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 flex h-9 items-center"
          >
            <Typewriter
              words={typewriterRoles}
              className="bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] bg-clip-text text-base font-semibold leading-tight tracking-wide text-transparent sm:text-lg lg:text-[22px]"
            />
          </motion.div>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 text-base font-medium tracking-wide text-[#94A3B8] sm:text-lg"
          >
            Founder <span className="mx-2.5 text-[#4F8CFF]/50">/</span> AI Specialist{" "}
            <span className="mx-2.5 text-[#4F8CFF]/50">/</span> Full Stack Developer
          </motion.p>

          <motion.p
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            I design and build AI automations, intelligent agents, and premium
            digital products that quietly take over the repetitive work — so
            businesses move faster, spend less, and grow revenue without
            growing headcount.
          </motion.p>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#contact">
              Let&apos;s Work Together
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#projects" variant="secondary">
              View Projects
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
