"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Mail, Sparkles } from "lucide-react";
import { ProfileVisual } from "./ProfileVisual";
import { Typewriter } from "@/components/ui/Typewriter";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { identity, links, stats, typewriterRoles } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.1 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-[8%] top-[18%] h-[46%] w-[36%] rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.14),transparent_70%)] blur-[100px]" />
        <div className="absolute right-[6%] top-[30%] h-[42%] w-[34%] rounded-full bg-[radial-gradient(circle,rgba(122,92,255,0.11),transparent_70%)] blur-[110px]" />
      </div>

      <div className="container-px mx-auto w-full max-w-[87.5rem]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 flex justify-center lg:order-1 lg:justify-start"
          >
            <ProfileVisual />
          </motion.div>

          <div className="order-1 flex flex-col items-start lg:order-2">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94A3B8]"
            >
              <Sparkles size={13} className="text-[#4F8CFF]" />
              Available for client work
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-display text-[2.6rem] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.35rem]"
            >
              {identity.name}
              <span className="mt-3 block text-gradient text-[1.55rem] font-semibold leading-tight sm:text-3xl lg:text-[2.15rem]">
                AI systems that save businesses time.
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 text-sm font-medium tracking-wide text-[#8FB4FF] sm:text-base"
            >
              Also known as {identity.alias}
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 flex min-h-8 items-center"
            >
              <Typewriter
                words={typewriterRoles}
                className="bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] bg-clip-text text-base font-semibold leading-tight tracking-wide text-transparent sm:text-lg"
              />
            </motion.div>

            <motion.p
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
            >
              I build practical AI automations with n8n, Make, and Zapier, plus AI
              agents, chatbots, and modern websites that recover leads, automate
              follow-up, and take repetitive operations off your team.
            </motion.p>

            <motion.p
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 text-sm font-medium text-[#94A3B8] sm:text-base"
            >
              Founder of{" "}
              <span className="text-white">Franchiseee.com</span>
              <span className="mx-2 text-[#4F8CFF]/50">·</span>
              Host of <span className="text-white">Franchise Insights</span>
              <span className="mx-2 text-[#4F8CFF]/50">·</span>
              {identity.location}
            </motion.p>

            <motion.div
              custom={6}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticButton href={links.calendly}>
                <CalendarDays size={16} />
                Book a 30-min call
                <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton href={links.email} variant="secondary">
                <Mail size={16} />
                Email me
              </MagneticButton>
              <a
                href="#projects"
                className="text-sm font-semibold text-[#94A3B8] transition-colors hover:text-white"
              >
                View real products →
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          custom={7}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-glow glass rounded-2xl p-4 sm:p-5"
            >
              <p
                className={
                  stat.value.length > 8
                    ? "font-display text-base font-bold leading-snug tracking-tight text-white sm:text-lg"
                    : "font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                }
              >
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white/90">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
