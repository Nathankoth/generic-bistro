"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import { SITE } from "@/constants/site";
import { Button } from "@/components/ui/Button";
import { defaultTransition } from "@/lib/animations";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 bg-black">
        <Image
          src="/images/spaghetti.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black/70" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="gold-orb pointer-events-none absolute -left-32 top-1/4 hidden h-96 w-96 rounded-full blur-3xl sm:block" />
      <div className="gold-orb pointer-events-none absolute -right-32 bottom-1/4 hidden h-80 w-80 rounded-full blur-3xl sm:block" />

      <div className="section-container relative z-10 w-full py-24 pt-28 text-center sm:py-32 sm:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...defaultTransition, delay: 0.2 }}
          className="mb-5 inline-flex max-w-[90vw] items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs text-accent sm:mb-6 sm:px-4 sm:py-2 sm:text-sm"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-pulse" />
          Open Daily · 10 AM to 10 PM
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...defaultTransition, delay: 0.35 }}
          className="font-heading text-4xl font-bold leading-[1.1] text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Taste the
          <br />
          <span className="text-gradient-gold">Extraordinary</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...defaultTransition, delay: 0.5 }}
          className="mx-auto mt-4 max-w-xl px-2 text-base leading-relaxed text-muted sm:mt-6 sm:text-lg md:text-xl"
        >
          Premium fast food crafted with passion in Somolu, Lagos. Burgers,
          shawarma, pizza, and more. Dine in, drive through, or order delivery.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...defaultTransition, delay: 0.65 }}
          className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 px-2 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
        >
          <Button
            href={SITE.orderUrl}
            external
            size="lg"
            icon
            className="w-full sm:w-auto"
          >
            Order Now
          </Button>
          <Button
            href="#menu"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            View Menu
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...defaultTransition, delay: 0.9 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 px-2 text-xs text-muted sm:mt-12 sm:flex-row sm:gap-8 sm:text-sm"
        >
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-accent" />
            {SITE.address.area}, {SITE.address.city}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-accent" />
            {SITE.hours.time}
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:bottom-8 sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
