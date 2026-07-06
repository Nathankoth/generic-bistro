"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/constants/menu";
import { SITE } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoodCard } from "@/components/ui/FoodCard";
import { Button } from "@/components/ui/Button";
import { FilterBar, FilterPill } from "@/components/ui/FilterBar";
import type { MenuCategory } from "@/types";

export function PopularMenu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Our Menu"
          title="Popular Dishes"
          description="Explore our full menu of burgers, pizza, chicken, shawarma, sides, and drinks."
        />

        <FilterBar className="scrollbar-hide">
          {MENU_CATEGORIES.map((category) => (
            <FilterPill
              key={category}
              active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </FilterPill>
          ))}
        </FilterBar>

        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <a
                  href={SITE.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <FoodCard item={item} variant="grid" />
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 text-center sm:mt-12">
          <Button
            href={SITE.orderUrl}
            external
            size="lg"
            icon
            className="w-full sm:w-auto"
          >
            Order Now
          </Button>
        </div>
      </div>
    </section>
  );
}
