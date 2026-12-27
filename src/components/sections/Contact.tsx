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

const CONTACT_EMAIL = identity.email;
const CONTACT_PHONE = identity.phone;

const infoRows: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}[] = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_EMAIL,
    href: links.email,
  },
  {
    icon: CalendarDays,
    label: "Book a call",
    value: "30-minute intro call",
    href: links.calendly,
    external: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT_PHONE,
    href: `tel:${CONTACT_PHONE}`,
  },
  {
    icon: MapPin,
    label: "Based In",
    value: identity.location,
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
      "rounded-lg bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#5b6b85] outline-none ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-[#4F8CFF]",
      hasError && "ring-2 ring-red-400/60"
    );

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-px mx-auto max-w-[87.5rem]">
        <SectionHeading
          eyebrow="Let's Build Something"
          title="Book a call and let's automate the work that slows you down."
          description="Tell me about your business, product, or follow-up process. I'll help identify where AI automation and software can save time and keep leads moving."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left — Let's Connect */}
          <Reveal direction="right">
            <div className="relative flex h-full flex-col gap-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-9">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#4F8CFF]/10 blur-3xl" />

              <div className="relative">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] shadow-[0_0_8px_#4F8CFF]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F8CFF]">
                    Let&apos;s Connect
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Have an idea?
                  <br />
                  Let&apos;s turn it into something real.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Whether you need missed-call recovery, lead follow-up, an AI
                  agent, or a modern website, I&apos;m open to ambitious work
                  that saves a team real time.
                </p>
                <div className="mt-6">
                  <MagneticButton href={links.calendly}>
                    <CalendarDays size={16} />
                    Book a 30-min call
                    <ArrowRight size={16} />
                  </MagneticButton>
                </div>
              </div>

              {/* Contact details */}
              <div className="relative flex flex-col gap-5 border-t border-white/10 pt-6">
                {infoRows.map((row) => {
                  const content = (
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F8CFF]/15 text-[#4F8CFF]">
                        <row.icon size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#94A3B8]">
                          {row.label}
                        </p>
                        <p className="truncate text-sm font-semibold text-white">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  );
                  return row.href ? (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noopener noreferrer" : undefined}
                      className="group transition-opacity duration-300 hover:opacity-80"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={row.label}>{content}</div>
                  );
                })}
              </div>

              {/* Availability */}
              <div className="relative rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C8FF] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00C8FF]" />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
                    Available For New Projects
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  Currently open to selected AI automation, software and
                  digital product opportunities.
                </p>
              </div>

              {/* Social */}
              <div className="relative border-t border-white/10 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94A3B8]">
                  Inspect the work
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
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
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-colors duration-300 hover:border-[#4F8CFF]/30"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#4F8CFF]">
                            <Icon size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">{social.platform}</p>
                            <p className="truncate text-xs text-[#94A3B8]">{social.label}</p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-[#94A3B8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4F8CFF]"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — Form */}
          <Reveal direction="left">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-9">
              <div className="mb-6">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] shadow-[0_0_8px_#4F8CFF]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F8CFF]">
                    Start A Conversation
                  </span>
                </div>
                <p className="text-sm text-[#94A3B8]">
                  Have a project in mind? Send the details and I&apos;ll get
                  back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-medium text-[#94A3B8]">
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
                    <label htmlFor="email" className="text-xs font-medium text-[#94A3B8]">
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
                  <label htmlFor="subject" className="text-xs font-medium text-[#94A3B8]">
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
                  <label htmlFor="message" className="text-xs font-medium text-[#94A3B8]">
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

                <div className="mt-2 flex items-center justify-between gap-4">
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
                      className="text-sm font-medium text-[#00C8FF]"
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
