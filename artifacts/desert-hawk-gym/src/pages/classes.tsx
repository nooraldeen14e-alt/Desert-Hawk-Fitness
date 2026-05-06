import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Waves, Shield, Hand } from "lucide-react";
import { Button } from "@/components/ui/button";
import facility2 from "@/assets/images/facility-2.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

type ClassItem = {
  name: string;
  tagline: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
};

const classes: ClassItem[] = [
  {
    name: "Swimming — Ladies",
    tagline: "Private & Separate",
    Icon: Waves,
    description:
      "Dedicated ladies-only swimming sessions in a private, fully separated environment. Perfect for technique, fitness, and confidence in the water.",
    highlights: ["Ladies only", "Private pool access", "All levels welcome"],
  },
  {
    name: "Swimming — Gents",
    tagline: "Private & Separate",
    Icon: Waves,
    description:
      "Men's swimming sessions held separately for a comfortable, focused training environment. Build endurance, technique, and full-body strength.",
    highlights: ["Gents only", "Private pool access", "All levels welcome"],
  },
  {
    name: "Karate",
    tagline: "Discipline · Power · Focus",
    Icon: Shield,
    description:
      "Traditional karate training led by certified instructors. Build discipline, self-defense skills, coordination, and inner strength — for kids and adults.",
    highlights: ["Kids & adults", "Beginner to advanced", "Self-defense focus"],
  },
  {
    name: "Boxing",
    tagline: "Power · Speed · Conditioning",
    Icon: Hand,
    description:
      "Step into the ring. Learn proper boxing fundamentals, footwork, and combinations while getting one of the best full-body workouts available.",
    highlights: ["All fitness levels", "Heavy bag & pad work", "Strength + cardio"],
  },
];

export default function Classes() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      <SiteNav />

      {/* HEADER SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden pt-20">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <img src={facility2} alt="Classes" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-[8rem] leading-none font-display uppercase tracking-tighter text-white mb-6 drop-shadow-2xl"
          >
            Our <span className="text-primary italic">Classes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 font-sans text-xl uppercase tracking-widest"
          >
            Train Hard. Train Right.
          </motion.p>
        </div>
      </section>

      {/* CLASSES GRID */}
      <section className="py-24 px-6 md:px-12 bg-background relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-20"
          >
            <p className="text-primary text-sm font-sans font-bold uppercase tracking-[0.3em] mb-6">
              What We Offer
            </p>
            <h2 className="text-4xl md:text-6xl font-display uppercase text-white leading-tight">
              Classes Available <span className="text-primary">For Everyone</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {classes.map((cls, i) => {
              const Icon = cls.Icon;
              return (
                <motion.div
                  key={cls.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="group border border-border bg-secondary p-8 md:p-10 hover:border-primary transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 border-2 border-primary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-sans font-bold uppercase tracking-widest text-primary">
                      {cls.tagline}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-display uppercase text-white mb-4 group-hover:text-primary transition-colors">
                    {cls.name}
                  </h3>

                  <p className="text-gray-400 font-sans text-base leading-relaxed mb-6 flex-grow">
                    {cls.description}
                  </p>

                  <ul className="space-y-2 border-t border-border pt-6">
                    {cls.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center text-gray-300 font-sans text-sm"
                      >
                        <span className="w-1.5 h-1.5 bg-primary mr-3 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-24 text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-display uppercase text-white mb-6">
              Ready To <span className="text-primary">Join?</span>
            </h2>
            <p className="text-gray-400 font-sans text-lg mb-10 leading-relaxed">
              Reach out to us to ask about class times, pricing, and availability for any of our programs.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="rounded-none bg-primary text-black hover:bg-white font-display text-2xl tracking-widest px-12 py-8 uppercase transition-all duration-300"
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
