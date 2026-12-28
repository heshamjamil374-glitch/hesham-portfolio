import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { links } from "@/data/content";

export function WhatsAppButton() {
  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-fab group fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(37,211,102,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
    >
      <span className="whatsapp-fab-pulse" aria-hidden="true" />
      <WhatsAppIcon size={28} className="relative z-10" />
      <span className="pointer-events-none absolute right-[calc(100%+0.7rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0b1224]/95 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
