"use client";

import { cn } from "@/lib/utils";

interface FilterBarProps {
  children: React.ReactNode;
  className?: string;
}

export function FilterBar({ children, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        "-mx-4 mb-8 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-10 sm:overflow-visible sm:px-0 sm:pb-0",
        className,
      )}
    >
      <div className="flex w-max min-w-full gap-2 sm:w-auto sm:min-w-0 sm:flex-wrap sm:justify-center">
        {children}
      </div>
    </div>
  );
}

interface FilterPillProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export function FilterPill({ active, onClick, children }: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-5",
        active
          ? "bg-accent text-primary shadow-lg shadow-accent/20"
          : "bg-white/5 text-muted hover:bg-white/10 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
