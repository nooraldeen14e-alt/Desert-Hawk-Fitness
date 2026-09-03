import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import desertHawkLogo from "@/assets/images/desert-hawk-logo-white.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Trainers", href: "/trainers" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteNav() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 mix-blend-difference text-white">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center hover:opacity-80 transition-opacity">
          <img src={desertHawkLogo} alt="Desert Hawk Gym" className="h-9 md:h-10 w-auto object-contain" />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm font-semibold uppercase tracking-wider">
          {navLinks.map(({ label, href }) => {
            const isActive = location === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative pb-1 transition-colors hover:text-primary"
              >
                {label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Button className="hidden md:flex rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-display text-lg tracking-wider px-8 uppercase h-12">
            Join Now
          </Button>
          {/* Hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map(({ label, href }) => {
              const isActive = location === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`text-4xl font-display uppercase tracking-widest transition-colors ${isActive ? "text-primary" : "text-white hover:text-primary"}`}
                >
                  {label}
                </Link>
              );
            })}
            <Button
              onClick={() => setOpen(false)}
              className="mt-4 rounded-none bg-primary text-black font-display text-xl tracking-widest px-10 uppercase h-14"
            >
              Join Now
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
