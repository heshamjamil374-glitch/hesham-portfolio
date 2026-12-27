import { Mail } from "lucide-react";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { identity, links, nav } from "@/data/content";

const socialIcons = [
  { icon: LinkedinIcon, href: links.linkedin, label: "LinkedIn" },
  { icon: YoutubeIcon, href: links.youtube, label: "YouTube" },
  { icon: InstagramIcon, href: links.instagram, label: "Instagram" },
  { icon: FacebookIcon, href: links.facebook, label: "Facebook" },
  { icon: Mail, href: links.email, label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="container-px mx-auto max-w-[87.5rem] py-14">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <a href="#home" className="font-display text-lg font-bold text-white">
              Hesham<span className="text-gradient">.</span>
            </a>
            <p className="max-w-sm text-center text-sm leading-relaxed text-[#94A3B8] sm:text-left">
              {identity.role}
              <span className="mt-1 block">
                Founder of {identity.founderOf} · Host of {identity.hostOf}
              </span>
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#94A3B8] sm:justify-end">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-xs text-[#5b6b85]">
            © {new Date().getFullYear()} {identity.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialIcons.map((s) => {
              const external = s.href.startsWith("http");
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform hover:-translate-y-0.5"
                >
                  <s.icon size={14} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
