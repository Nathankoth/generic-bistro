"use client";

import {
  Leaf,
  Truck,
  Tag,
  ChefHat,
  Heart,
} from "lucide-react";
import { FEATURES } from "@/constants/features";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/AnimatedReveal";

const iconMap = {
  leaf: Leaf,
  truck: Truck,
  tag: Tag,
  "chef-hat": ChefHat,
  heart: Heart,
};

export function WhyChooseUs() {
  return (
    <section id="about" className="section-padding relative bg-secondary/50">
      <div className="section-container">
        <SectionHeading
          label="Why Generic Bistro"
          title="Why Choose Us"
          description="We're more than fast food. We're a premium dining experience that fits your lifestyle."
        />

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={feature.id}>
                <div className="group h-full rounded-xl glass-card p-5 transition-all duration-500 sm:rounded-2xl sm:p-8 hover:border-accent/20 hover:bg-white/[0.07]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent/20 sm:mb-5 sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:mt-3">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
