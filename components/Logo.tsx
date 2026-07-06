import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

const sizeStyles = {
  sm: {
    primary: "text-lg sm:text-xl",
    secondary: "text-[0.55rem] sm:text-[0.65rem] tracking-[0.28em]",
  },
  md: {
    primary: "text-xl sm:text-2xl",
    secondary: "text-[0.6rem] sm:text-xs tracking-[0.32em]",
  },
  lg: {
    primary: "text-2xl sm:text-3xl",
    secondary: "text-xs sm:text-sm tracking-[0.35em]",
  },
};

export function Logo({ className, size = "md", onClick }: LogoProps) {
  const styles = sizeStyles[size];

  return (
    <Link
      href="#home"
      onClick={onClick}
      className={cn("group inline-flex flex-col leading-none", className)}
      aria-label="Generic Bistro Home"
    >
      <span
        className={cn(
          "font-logo font-semibold logo-gradient transition-all duration-500 group-hover:logo-gradient-shine",
          styles.primary,
        )}
      >
        Generic
      </span>
      <span
        className={cn(
          "font-logo mt-0.5 font-medium uppercase logo-gradient-subtle",
          styles.secondary,
        )}
      >
        Bistro
      </span>
    </Link>
  );
}
