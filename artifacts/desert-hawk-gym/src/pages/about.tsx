import React from "react";
import { motion } from "framer-motion";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import facility1 from "@/assets/images/facility-1.png";
import facility2 from "@/assets/images/facility-2.png";
import aboutHero from "@/assets/images/about-hero.png";
import aboutOrigin from "@/assets/images/about-origin.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      <SiteNav />

      {/* HEADER SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <img src={aboutHero} alt="Desert Hawk Gym Origin" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-[8rem] leading-none font-display uppercase tracking-tighter text-white mb-6 drop-shadow-2xl"
          >
            Our <span className="text-primary italic">Story</span>
          </motion.h1>
        </div>
      </section>

      {/* MANIFESTO SECTION */}
      <section className="py-24 px-6 md:px-12 bg-background relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-primary text-sm font-sans font-bold uppercase tracking-[0.3em] mb-8">
              The Manifesto
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-3xl md:text-5xl font-display leading-[1.2] uppercase text-white mb-10">
              Forged in the heat. Built for the relentless. We are the predator, not the prey.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-xl leading-relaxed">
              Desert Hawk wasn't created to be another chain gym. We stripped away the juice bars, the neon lights, and the distractions. What remains is a crucible of iron and grit, a place where excuses die and real strength is born.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ORIGIN STORY WITH IMAGE */}
      <section className="py-24 px-6 md:px-12 bg-secondary relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full order-2 md:order-1"
          >
            <img src={aboutOrigin} alt="Chalked hands" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125" />
            <div className="absolute inset-0 border-2 border-primary -translate-x-4 translate-y-4 -z-10" />
          </motion.div>
          <motion.div 
            className="order-1 md:order-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h3 variants={fadeInUp} className="text-5xl md:text-7xl font-display leading-[0.9] mb-8 uppercase text-white">
              The <br/><span className="text-primary">Origin</span>
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-6 leading-relaxed">
              It started with a simple idea: training should be hard. It shouldn't be comfortable. The modern fitness industry has softened the edges of what it means to truly push the human body.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-6 leading-relaxed">
              Desert Hawk was founded by athletes who wanted a space where the only metric that mattered was effort. We took a raw space in the Tiger Building on Al Taawun St, filled it with the heaviest, most resilient equipment we could find, and opened the doors to those willing to do the work.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY VALUES */}
      <section className="py-32 px-6 md:px-12 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[150px] -z-10 rounded-full" />
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-display uppercase text-white">Our <span className="text-primary">Philosophy</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Discipline", desc: "Motivation is fleeting. Discipline is absolute. Show up, especially when you don't want to." },
              { title: "Strength", desc: "Physical power breeds mental fortitude. We lift heavy to make life feel lighter." },
              { title: "Endurance", desc: "The ability to withstand the storm. We push past the point where others break." },
              { title: "Brotherhood", desc: "No one survives the desert alone. We suffer together, and we grow together." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="border border-border p-8 hover:border-primary transition-colors duration-300"
              >
                <div className="text-5xl font-display text-primary mb-6 opacity-50">{String(i + 1).padStart(2, '0')}</div>
                <h4 className="text-2xl font-display uppercase text-white mb-4">{value.title}</h4>
                <p className="text-gray-400 font-sans">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
