"use client";

import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { SITE } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

export function Location() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className="section-padding relative bg-secondary/50">
      <div className="section-container">
        <SectionHeading
          label="Find Us"
          title="Visit Generic Bistro"
          description="Located in the heart of Somolu, Lagos. Easy to find, impossible to forget."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <AnimatedReveal variant="fadeLeft">
            <div className="h-full overflow-hidden rounded-xl border border-white/5 sm:rounded-2xl">
              <iframe
                title="Generic Bistro location on Google Maps"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full grayscale-[30%] contrast-[1.1] transition-all duration-500 sm:h-[360px] lg:h-full lg:min-h-[400px] hover:grayscale-0"
              />
            </div>
          </AnimatedReveal>

          <AnimatedReveal variant="fadeRight" delay={0.15}>
            <div className="flex h-full flex-col justify-center rounded-xl glass-card p-5 sm:rounded-2xl sm:p-8 md:p-10">
              <h3 className="font-heading text-xl font-bold text-white sm:text-2xl md:text-3xl">
                {SITE.name}
              </h3>
              <p className="mt-1 text-sm text-muted sm:mt-2 sm:text-base">
                {SITE.tagline}
              </p>

              <div className="mt-6 space-y-5 sm:mt-8 sm:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60 sm:text-sm">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-white sm:text-base">
                      {SITE.address.street}
                    </p>
                    <p className="text-sm text-muted">
                      {SITE.address.area}, {SITE.address.city}{" "}
                      {SITE.address.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60 sm:text-sm">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm text-white sm:text-base">
                      {SITE.hours.label}
                    </p>
                    <p className="text-sm text-muted">{SITE.hours.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60 sm:text-sm">
                      Phone
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 block text-sm text-white transition-colors hover:text-accent sm:text-base"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
                {SITE.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-muted"
                  >
                    {service}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <Button href={mapsUrl} external icon className="w-full sm:w-auto">
                  Get Directions
                </Button>
                <Button
                  href={SITE.phoneHref}
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <Navigation className="mr-1 h-4 w-4" />
                  Call Now
                </Button>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
