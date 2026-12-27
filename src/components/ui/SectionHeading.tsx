import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16 flex w-full flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left"
      )}
    >
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AA8BD]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF] shadow-[0_0_8px_#4F8CFF]" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08} className="w-full">
        <h2 className="font-display mx-auto max-w-5xl text-balance text-[2.05rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[3rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16} className="w-full">
          <p
            className={cn(
              "mx-auto max-w-3xl text-pretty text-base leading-[1.75] text-[#9AA8BD] sm:text-lg",
              align === "center" ? "" : "mx-0"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
