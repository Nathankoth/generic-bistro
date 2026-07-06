"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/constants/site";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "safe-top fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled || isOpen
          ? "border-b border-white/[0.06] bg-primary/95 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
          : "border-b border-white/[0.04] bg-primary/95 backdrop-blur-xl",
      )}
    >
      <nav className="section-container relative flex h-[4.5rem] items-center justify-between lg:h-[5rem]">
        {/* Logo */}
        <div className="relative z-10 shrink-0">
          <Logo size="md" onClick={() => setIsOpen(false)} />
        </div>

        {/* Desktop nav — centered */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="nav-link group relative px-4 py-2">
                <span className="relative z-10 text-[0.8125rem] font-medium uppercase tracking-[0.12em] text-muted transition-colors duration-300 group-hover:text-white">
                  {link.label}
                </span>
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="relative z-10 hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-3.5 py-2 text-sm text-muted transition-all duration-300 hover:border-accent/30 hover:text-white"
            aria-label="Call us"
          >
            <Phone className="h-3.5 w-3.5 text-accent" />
            <span className="hidden xl:inline">{SITE.phone}</span>
          </a>
          <Button href={SITE.orderUrl} external size="sm" icon>
            Order Now
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 lg:hidden",
            isOpen
              ? "border-accent/40 bg-accent/10 text-accent"
              : "border-white/10 bg-white/[0.03] text-white hover:border-accent/30",
          )}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 top-[4.5rem] z-30 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-x-0 top-[4.5rem] z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-white/[0.06] bg-primary/98 backdrop-blur-2xl lg:hidden"
            >
              <div className="section-container py-8 pb-12">
                <div className="mb-8 flex justify-center border-b border-white/[0.06] pb-8">
                  <Logo size="lg" onClick={() => setIsOpen(false)} />
                </div>

                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-4 py-4 transition-colors hover:bg-white/[0.04]"
                      >
                        <span className="font-logo text-xl font-medium text-white transition-colors group-active:text-accent">
                          {link.label}
                        </span>
                        <span className="h-px w-8 bg-gradient-to-r from-accent/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-8">
                  <Button
                    href={SITE.orderUrl}
                    external
                    size="lg"
                    icon
                    className="w-full"
                  >
                    Order Now
                  </Button>
                  <Button
                    href={SITE.phoneHref}
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call {SITE.phone}
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
