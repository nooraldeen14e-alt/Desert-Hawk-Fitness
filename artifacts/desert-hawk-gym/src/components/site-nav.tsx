import React from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Classes", href: "/classes" },
  { label: "Trainers", href: "/trainers" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 mix-blend-difference text-white">
      <Link href="/" className="text-3xl font-display uppercase tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity">
        <span className="text-primary">Desert</span>
        <span>Hawk</span>
      </Link>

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

      <Button className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-display text-lg tracking-wider px-8 uppercase h-12">
        Join Now
      </Button>
    </nav>
  );
}
