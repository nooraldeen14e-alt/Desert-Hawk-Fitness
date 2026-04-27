import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function SiteNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 mix-blend-difference text-white">
      <Link href="/" className="text-3xl font-display uppercase tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity">
        <span className="text-primary">Desert</span>
        <span>Hawk</span>
      </Link>
      <div className="hidden md:flex items-center gap-8 font-sans text-sm font-semibold uppercase tracking-wider">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <Link href="/classes" className="hover:text-primary transition-colors">Classes</Link>
        <Link href="/trainers" className="hover:text-primary transition-colors">Trainers</Link>
        <Link href="/about" className="hover:text-primary transition-colors">About</Link>
        <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
      </div>
      <Button className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-display text-lg tracking-wider px-8 uppercase h-12">
        Join Now
      </Button>
    </nav>
  );
}
