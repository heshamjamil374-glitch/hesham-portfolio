import { Mail } from "lucide-react";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { nav } from "@/data/content";

const socialIcons = [
  {
    icon: FacebookIcon,
    href: "https://www.facebook.com/share/1MhTipDeY2/",
    label: "Facebook",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/hesham-jamil-franchisewala-a31630345?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    label: "LinkedIn",
  },
  {
    icon: InstagramIcon,
    href: "https://www.instagram.com/heshamjamilfranchisewala?igsh=d3Y0cGtoZGIxeGY2",
    label: "Instagram",
  },
  {
    icon: YoutubeIcon,
    href: "https://youtube.com/@heshamjamil-d3t?si=xi921uwXgzquAQoy",
    label: "YouTube",
  },
  { icon: Mail, href: "mailto:heshamjamil374@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="container-px mx-auto max-w-[87.5rem] py-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <a href="#home" className="font-display text-lg font-bold text-white">
              Hesham<span className="text-gradient">.</span>
            </a>
            <p className="max-w-xs text-center text-sm leading-relaxed text-[#94A3B8] sm:text-left">
              Founder <span className="text-[#4F8CFF]/50">•</span> AI
              Specialist <span className="text-[#4F8CFF]/50">•</span> AI
              Automation Engineer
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
            © {new Date().getFullYear()} Hesham Jamil. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialIcons.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform hover:-translate-y-0.5"
              >
                <s.icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
