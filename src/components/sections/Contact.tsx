"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { identity, links, socialLinks as socialProfiles } from "@/data/content";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = { name: "", email: "", subject: "", message: "" };

const emails = [
  {
    label: "Primary email",
    value: identity.email,
    href: links.email,
  },
  {
    label: "Franchise & partnerships",
    value: identity.emailAlt,
    href: links.emailAlt,
  },
];

const socialIcons = {
  LinkedIn: LinkedinIcon,
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!form.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.subject.trim()) errors.subject = "Please enter a subject.";
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

function buildMailto(form: FormState) {
  const subject = encodeURIComponent(form.subject);
  const body = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  );
  return `${links.email}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleChange(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      window.location.href = buildMailto(form);
      setStatus("ready");
      setForm(initialState);
      setTimeout(() => setStatus("idle"), 5000);
    }
  }

  const inputClass = (hasError?: string) =>
    cn(
      "rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#6B7C96] outline-none ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-[#5B86FF]",
      hasError && "ring-2 ring-red-400/60"
    );

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-px fab-safe mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Let's Build Something"
          title="Let's solve the work that slows your team down."
          description="Share the business problem, workflow, or product. I will map where automation, software, media, and research can help."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal direction="right" className="h-full">
            <div className="glass-strong relative flex h-full flex-col gap-8 overflow-hidden rounded-[1.85rem] p-8 sm:p-10">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#5B86FF]/12 blur-3xl" />

              <div className="relative">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5B86FF] shadow-[0_0_8px_#5B86FF]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B86FF]">
                    Let&apos;s Connect
                  </span>
                </div>
                <h3 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.15rem]">
                  Have a business problem?
                  <span className="mt-1 block">Let&apos;s build the working system.</span>
                </h3>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-[#A7B5C9] sm:text-base">
                  Whether you need missed-call recovery, a custom workflow, a
                  website, graphics and video, or competitor research, I&apos;m
                  open to ambitious work that saves a team real time.
                </p>
                <div className="mt-6">
                  <MagneticButton href={links.calendly}>
                    <CalendarDays size={16} />
                    Book a 30-min call
                    <ArrowRight size={16} />
                  </MagneticButton>
                </div>
              </div>

              <div className="relative space-y-3 border-t border-white/10 pt-6">
                {emails.map((email) => (
                  <a
                    key={email.value}
                    href={email.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors duration-300 hover:border-[#5B86FF]/30"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B86FF]/15 text-[#5B86FF]">
                      <Mail size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A7B5C9]">
                        {email.label}
                      </p>
                      <p className="text-[13px] font-semibold leading-snug text-white sm:text-sm">
                        {email.value.split("@")[0]}@<wbr />
                        {email.value.split("@")[1]}
                      </p>
                    </div>
                  </a>
                ))}

                <a
                  href={links.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors duration-300 hover:border-[#5B86FF]/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B86FF]/15 text-[#5B86FF]">
                    <CalendarDays size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A7B5C9]">
                      Book a call
                    </p>
                    <p className="text-sm font-semibold text-white">30-minute intro call</p>
                  </div>
                </a>

                <a
                  href={`tel:${identity.phone}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors duration-300 hover:border-[#5B86FF]/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B86FF]/15 text-[#5B86FF]">
                    <Phone size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A7B5C9]">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-white">{identity.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B86FF]/15 text-[#5B86FF]">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A7B5C9]">
                      Based In
                    </p>
                    <p className="text-sm font-semibold text-white">{identity.location}</p>
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
                    Available For New Projects
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A7B5C9]">
                  Currently open to selected AI automation, software, media, and
                  digital product opportunities.
                </p>
              </div>

              <div className="relative border-t border-white/10 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7B5C9]">
                  Inspect the work
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B5C9]">
                  Open a channel to review Franchise Insights episodes, AI demos,
                  and published updates before we talk.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3">
                  {socialProfiles.map((social) => {
                    const Icon = socialIcons[social.platform as keyof typeof socialIcons];
                    return (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors duration-300 hover:border-[#5B86FF]/30"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#5B86FF]">
                            <Icon size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">{social.platform}</p>
                            <p className="truncate text-xs text-[#A7B5C9]">{social.label}</p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-[#A7B5C9] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#5B86FF]"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" className="h-full">
            <div className="glass-strong relative flex h-full flex-col overflow-hidden rounded-[1.85rem] p-8 sm:p-10">
              <div className="mb-6">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5B86FF] shadow-[0_0_8px_#5B86FF]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B86FF]">
                    Start A Conversation
                  </span>
                </div>
                <h3 className="font-display text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Send a message
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-[#A7B5C9]">
                  Share the details and I&apos;ll get back to you. You can also
                  write directly to either email address.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-medium text-[#A7B5C9]">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Your full name"
                      className={inputClass(errors.name)}
                    />
                    {errors.name && <span className="text-xs text-red-400">{errors.name}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-medium text-[#A7B5C9]">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="you@company.com"
                      className={inputClass(errors.email)}
                    />
                    {errors.email && <span className="text-xs text-red-400">{errors.email}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-medium text-[#A7B5C9]">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    placeholder="What's this about?"
                    className={inputClass(errors.subject)}
                  />
                  {errors.subject && <span className="text-xs text-red-400">{errors.subject}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-medium text-[#A7B5C9]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Tell me about your project, business problem or automation idea..."
                    className={cn("resize-none", inputClass(errors.message))}
                  />
                  {errors.message && (
                    <span className="text-xs text-red-400">{errors.message}</span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                  <MagneticButton type="submit" className="group">
                    Send Message
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </MagneticButton>

                  {status === "ready" && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-sm font-medium text-[#2AD8D0]"
                    >
                      Opening your email app…
                    </motion.span>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
