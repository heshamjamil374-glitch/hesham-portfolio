"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.a
      href="#about"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="group absolute bottom-10 left-6 z-10 flex items-center gap-3 sm:left-10 lg:left-16"
    >
      <div className="flex h-9 w-6 justify-center rounded-full border border-white/15 p-1 transition-colors duration-300 group-hover:border-[#4F8CFF]/50">
        <motion.span
          animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-b from-[#4F8CFF] to-[#00C8FF]"
        />
      </div>
      <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#94A3B8] transition-colors duration-300 group-hover:text-white">
        Scroll Down
      </span>
    </motion.a>
  );
}
