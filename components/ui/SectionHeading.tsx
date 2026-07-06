import { cn } from "@/lib/utils";
import { AnimatedReveal } from "./AnimatedReveal";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <AnimatedReveal
      className={cn(
        "mb-8 sm:mb-12 lg:mb-16",
        align === "center" && "mx-auto max-w-2xl text-center",
        align === "left" && "max-w-xl text-left",
        className,
      )}
    >
      {label && (
        <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-accent sm:mb-3 sm:text-sm sm:tracking-[0.2em]">
          {label}
        </span>
      )}
      <h2 className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base md:text-lg">
          {description}
        </p>
      )}
    </AnimatedReveal>
  );
}
