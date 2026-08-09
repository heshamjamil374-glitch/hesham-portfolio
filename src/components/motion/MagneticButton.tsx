"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  type?: "button" | "submit";
};

export function MagneticButton({
  children,
  href,
  className,
  variant = "primary",
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.35, y: y * 0.45 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const base =
    "btn-shine relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 overflow-hidden";

  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-[#4F8CFF] to-[#7A5CFF] text-white shadow-[0_0_30px_rgba(79,140,255,0.35)] hover:shadow-[0_0_44px_rgba(79,140,255,0.6)]"
      : "glass text-white hover:bg-white/[0.08] hover:shadow-[0_0_28px_rgba(122,92,255,0.3)]";

  const sharedProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: pos.x, y: pos.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.4 },
    className: cn(base, styles, className),
  };

  if (href) {
    return (
      <motion.a ref={ref} href={href} onClick={onClick} {...sharedProps}>
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button ref={ref} type={type} onClick={onClick} {...sharedProps}>
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
