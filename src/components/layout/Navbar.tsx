"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { links, nav } from "@/data/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function scrollToHash(href: string) {
    const target = document.querySelector(href);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
    setActive(href);
  }

  function handleMobileNav(href: string) {
    return (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setOpen(false);
      window.setTimeout(() => scrollToHash(href), 40);
    };
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled || open ? "py-3" : "py-5"
      )}
    >
      <div className="container-px mx-auto max-w-[87.5rem]">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500",
            scrolled || open
              ? "nav-panel shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
              : "bg-transparent"
          )}
        >
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F78F5] to-[#6D63F2] font-display text-sm font-bold text-white shadow-[0_0_22px_rgba(91,134,255,0.5)] transition-transform duration-300 group-hover:scale-105">
              HJ
            </span>
            <span className="font-display hidden text-lg font-bold tracking-tight text-white sm:inline">
              Hesham<span className="text-gradient">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active === item.href
                    ? "text-white"
                    : "text-[#A7B5C9] hover:text-white"
                )}
              >
                {active === item.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                <span className="absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-[#5B86FF] to-[#2AD8D0] transition-all duration-300 group-hover:w-5" />
              </a>
            ))}
          </nav>

          <a
            href={links.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine hidden rounded-full bg-gradient-to-r from-[#4F78F5] via-[#5B86FF] to-[#6D63F2] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(91,134,255,0.42)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_34px_rgba(91,134,255,0.58)] lg:inline-flex"
          >
            Book a call →
          </a>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="nav-panel flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="container-px mx-auto max-w-[87.5rem] overflow-hidden lg:hidden"
          >
            <div className="nav-panel mt-3 flex flex-col gap-1 rounded-2xl p-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileNav(item.href)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#DCE5F2] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-gradient-to-r from-[#4F78F5] via-[#5B86FF] to-[#6D63F2] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Book a call →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
