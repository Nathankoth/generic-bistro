"use client";

import { FEATURED_MEALS } from "@/constants/menu";
import { SITE } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoodCard } from "@/components/ui/FoodCard";
import { Button } from "@/components/ui/Button";
import { StaggerContainer, StaggerItem } from "@/components/ui/AnimatedReveal";

export function FeaturedMeals() {
  return (
    <section id="featured" className="section-padding relative">
      <div className="gold-orb pointer-events-none absolute left-0 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full opacity-50 blur-3xl md:block" />

      <div className="section-container relative">
        <SectionHeading
          label="Chefs Selection"
          title="Featured Meals"
          description="Handpicked favorites that keep our customers coming back for more."
        />

        <StaggerContainer className="space-y-5 sm:space-y-8">
          {FEATURED_MEALS.map((item) => (
            <StaggerItem key={item.id}>
              <a
                href={SITE.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <FoodCard item={item} variant="featured" />
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 text-center sm:mt-12">
          <Button
            href={SITE.orderUrl}
            external
            variant="outline"
            icon
            className="w-full sm:w-auto"
          >
            Order on Chowdeck
          </Button>
        </div>
      </div>
    </section>
  );
}
