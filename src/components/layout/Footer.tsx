import { CalendarDays, Mail } from "lucide-react";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { identity, links, nav, socialLinks } from "@/data/content";

const socialIcons = {
  LinkedIn: LinkedinIcon,
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08]">
      <div className="container-px mx-auto max-w-[87.5rem] py-16 pb-28 sm:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col items-start gap-4">
            <a href="#home" className="font-display text-2xl font-semibold tracking-tight text-white">
              Hesham<span className="text-gradient">.</span>
            </a>
            <p className="max-w-md text-sm leading-relaxed text-[#A7B5C9]">
              {identity.role}
              <span className="mt-1 block">Founder of {identity.founderOf}</span>
              <span className="mt-1 block">Host of {identity.hostOf}</span>
              <span className="mt-1 block">{identity.location} · Working globally</span>
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href={links.email} className="text-white transition-colors hover:text-[#A9C4FF]">
                {identity.email}
              </a>
              <a href={links.emailAlt} className="text-white transition-colors hover:text-[#A9C4FF]">
                {identity.emailAlt}
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4F78F5] via-[#5B86FF] to-[#6D63F2] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <CalendarDays size={14} />
                Book a call
              </a>
              <a
                href={links.email}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Mail size={14} />
                Email
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <nav className="flex flex-col gap-2 text-sm text-[#A7B5C9]">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Explore
              </p>
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Social
              </p>
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.platform as keyof typeof socialIcons];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[#A7B5C9] transition-colors hover:text-white"
                  >
                    <Icon size={15} />
                    {social.platform}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#6B7C96]">
            © {new Date().getFullYear()} {identity.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#6B7C96]">{identity.location}</p>
        </div>
      </div>
    </footer>
  );
}
