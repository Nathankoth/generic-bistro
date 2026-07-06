"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types";

interface FoodCardProps {
  item: MenuItem;
  variant?: "featured" | "grid";
}

export function FoodCard({ item, variant = "grid" }: FoodCardProps) {
  const isFeatured = variant === "featured";

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "group relative overflow-hidden rounded-xl glass-card sm:rounded-2xl",
        isFeatured && "flex flex-col md:flex-row md:items-stretch",
      )}
    >
      <div
        className={cn(
          "relative w-full shrink-0 overflow-hidden",
          isFeatured
            ? "aspect-[16/10] md:aspect-auto md:h-auto md:min-h-[240px] md:w-1/2 lg:min-h-[280px]"
            : "aspect-[4/3]",
        )}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes={
            isFeatured
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-accent/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary sm:left-4 sm:top-4 sm:px-3 sm:text-xs">
          {item.category}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-col justify-center p-4 sm:p-6",
          isFeatured && "md:w-1/2 md:p-8",
        )}
      >
        <h3
          className={cn(
            "font-heading font-bold text-white",
            isFeatured
              ? "text-xl sm:text-2xl md:text-3xl"
              : "text-lg sm:text-xl",
          )}
        >
          {item.name}
        </h3>
        <p
          className={cn(
            "mt-1.5 text-muted sm:mt-2",
            isFeatured
              ? "text-sm leading-relaxed sm:text-base"
              : "line-clamp-2 text-sm",
          )}
        >
          {item.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4">
          <span className="text-base font-semibold text-accent sm:text-lg">
            {formatPrice(item.price)}
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-wider text-white/40 transition-colors group-hover:text-accent sm:inline">
            Order Now →
          </span>
        </div>
      </div>
    </motion.article>
  );
}
