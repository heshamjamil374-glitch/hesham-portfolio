"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Mail, MapPin } from "lucide-react";
import { ProfileVisual } from "./ProfileVisual";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { identity, links, stats } from "@/data/content";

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
      className="relative flex min-h-screen items-center overflow-hidden pt-36 pb-24 sm:pt-40 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-[8%] top-[18%] h-[46%] w-[36%] rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.14),transparent_70%)] blur-[100px]" />
        <div className="absolute right-[6%] top-[30%] h-[42%] w-[34%] rounded-full bg-[radial-gradient(circle,rgba(122,92,255,0.11),transparent_70%)] blur-[110px]" />
      </div>

      <div className="container-px mx-auto w-full max-w-[87.5rem]">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 flex justify-center lg:order-1 lg:justify-start"
          >
            <ProfileVisual />
          </motion.div>

          <div className="order-1 flex max-w-3xl flex-col items-start lg:order-2">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-7 inline-flex flex-col items-start gap-1 rounded-2xl glass px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9AA8BD] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:py-1.5"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={13} className="text-[#4F8CFF]" />
                {identity.location}
              </span>
              <span className="hidden text-white/25 sm:inline">·</span>
              <span>Available for client work</span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-display text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.85rem]"
            >
              {identity.alias}
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-display mt-5 text-balance text-[1.35rem] font-medium leading-[1.3] text-gradient sm:text-[1.7rem] lg:text-[1.95rem]"
            >
              AI systems that save businesses time.
            </motion.p>

            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 max-w-2xl text-pretty text-base leading-[1.75] text-[#C5D0E0] sm:text-lg"
            >
              I build growth systems — AI automation, agents, websites, graphics,
              and video — that recover leads, remove repetitive work, and help
              companies operate faster.
            </motion.p>

            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-5 flex flex-col gap-1 text-sm font-medium leading-relaxed text-[#9AA8BD] sm:text-base"
            >
              <p>{identity.role}</p>
              <p>
                Founder of <span className="text-white">Franchiseee.com</span>
              </p>
              <p>
                Host of <span className="text-white">Franchise Insights</span>
              </p>
            </motion.div>

            <motion.div
              custom={5}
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
                className="text-sm font-semibold text-[#9AA8BD] transition-colors hover:text-white"
              >
                View real products →
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          custom={6}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-glow glass rounded-2xl p-5 sm:p-6"
            >
              <p
                className={
                  stat.value.length > 8
                    ? "font-display text-balance text-base font-semibold leading-snug tracking-tight text-white sm:text-lg"
                    : "font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
                }
              >
                {stat.value}
              </p>
              <p className="mt-2.5 text-sm font-semibold text-white/90">{stat.label}</p>
              <p className="mt-1.5 text-pretty text-xs leading-relaxed text-[#9AA8BD]">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
