"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Crown, Code2 } from "lucide-react";

export function ProfileVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-8 lg:mx-0 lg:max-w-[520px] lg:items-start lg:py-0 lg:pb-6">
      {/* Ambient blue + violet studio lighting — sits behind the circle only */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="animate-pulse-glow h-[82%] w-[82%] rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.26),transparent_68%)] blur-[70px]" />
      </div>
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div
          className="h-[62%] w-[62%] translate-x-6 translate-y-6 rounded-full bg-[radial-gradient(circle,rgba(122,92,255,0.2),transparent_68%)] blur-[80px]"
          style={{ animation: "pulse-glow 7s ease-in-out infinite", animationDelay: "1.5s" }}
        />
      </div>

      {/* Ground shadow beneath the circle */}
      <div
        className="absolute bottom-[2%] left-1/2 -z-10 h-8 w-[50%] -translate-x-1/2 rounded-full bg-black/50 blur-2xl"
        aria-hidden
      />

      {/* Circular portrait frame */}
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1200 }}
        className="relative z-10 aspect-square w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[500px]"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-[#0a0f1f]/88 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5),0_0_50px_-6px_rgba(79,140,255,0.18),0_0_90px_-20px_rgba(122,92,255,0.14)]"
        >
          <Image
            src="/images/hesham.png"
            alt="Hesham Jamil"
            fill
            priority
            sizes="(max-width: 768px) 80vw, 500px"
            className="object-cover"
            style={{ objectPosition: "50% 18%", filter: "contrast(1.05) saturate(1.06) brightness(1.02)" }}
          />

          {/* Faint edge vignette for depth — never reaches the face */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_60px_18px_rgba(0,0,0,0.3)]"
            aria-hidden
          />
        </motion.div>

        {/* Founder info card — glass, wide horizontal 3-column, overlapping the bottom of the circle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong absolute -bottom-4 left-1/2 z-20 flex w-[92%] -translate-x-1/2 items-stretch rounded-2xl border border-white/10 px-2 py-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6),0_0_36px_-10px_rgba(79,140,255,0.16),0_0_28px_-8px_rgba(122,92,255,0.14)] sm:w-[88%] sm:px-3 sm:py-4"
        >
          <div className="flex flex-1 flex-col items-center gap-1.5 text-center">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2A1F4D]/70 text-[#A78BFA]">
              <Crown size={14} strokeWidth={2.25} />
            </span>
            <p className="truncate text-[11px] font-semibold text-white sm:text-xs">Founder</p>
            <p className="truncate text-[9px] text-[#94A3B8] sm:text-[10px]">Franchiseee.com</p>
          </div>

          <div className="mx-1 w-px shrink-0 bg-white/10 sm:mx-2" />

          <div className="flex flex-1 flex-col items-center gap-1.5 text-center">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2A1F4D]/70">
              <svg viewBox="0 0 24 16" className="h-4 w-6" aria-label="Pakistan flag" role="img">
                <rect width="24" height="16" fill="#01411C" />
                <rect width="6" height="16" fill="#FFFFFF" />
                <circle cx="16.2" cy="8" r="4.4" fill="#FFFFFF" />
                <circle cx="17.6" cy="8" r="3.6" fill="#01411C" />
                <path
                  fill="#FFFFFF"
                  d="M20.2 4.6l.55 1.7h1.79l-1.45 1.05.55 1.7-1.44-1.05-1.45 1.05.56-1.7-1.45-1.05h1.79z"
                />
              </svg>
            </span>
            <p className="truncate text-[11px] font-semibold text-white sm:text-xs">Pakistan</p>
            <p className="truncate text-[9px] text-[#94A3B8] sm:text-[10px]">Islamabad</p>
          </div>

          <div className="mx-1 w-px shrink-0 bg-white/10 sm:mx-2" />

          <div className="flex flex-1 flex-col items-center gap-1.5 text-center">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2A1F4D]/70 text-[#A78BFA]">
              <Code2 size={14} strokeWidth={2.25} />
            </span>
            <p className="truncate text-[11px] font-semibold text-white sm:text-xs">AI Developer</p>
            <p className="truncate text-[9px] text-[#94A3B8] sm:text-[10px]">Automation Expert</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
