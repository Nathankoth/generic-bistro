import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: boolean;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-primary hover:bg-accent/90 shadow-lg shadow-accent/20",
  secondary:
    "bg-white/10 text-white hover:bg-white/15 border border-white/10",
  outline:
    "border border-accent/50 text-accent hover:bg-accent/10 hover:border-accent",
  ghost: "text-muted hover:text-white hover:bg-white/5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  icon = false,
  external = false,
  onClick,
  type = "button",
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  const content = (
    <>
      {children}
      {icon && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("group", styles)}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cn("group", styles)}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn("group", styles)}>
      {content}
    </button>
  );
}
