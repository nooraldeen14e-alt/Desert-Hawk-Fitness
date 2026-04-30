import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ChevronRight, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Link } from "wouter";

import heroBg from "@/assets/images/hero.png";
import trainer1 from "@/assets/images/trainer-wassim.jpg";
import trainer2 from "@/assets/images/trainer-2.png";
import trainer3 from "@/assets/images/trainer-3.png";
import facility1 from "@/assets/images/facility-1.png";
import facility2 from "@/assets/images/facility-2.png";

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      <SiteNav />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <img src={heroBg} alt="Desert Hawk Gym" className="w-full h-full object-cover object-center opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="leading-none font-display uppercase text-white mb-6"
          >
            <span
              className="block text-6xl md:text-8xl tracking-widest"
              style={{ WebkitTextStroke: "2px white", color: "transparent" }}
            >
              Start Your
            </span>
            <span className="block text-7xl md:text-[9rem] tracking-tight">
              Journey{" "}
              <span className="text-primary">Today</span>
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl font-sans text-gray-300 max-w-2xl font-light mb-10"
          >
            More than a gym, this is where discipline is built and limits are broken. Train with purpose at Desert Hawk.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              size="lg"
              onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-2xl tracking-widest px-12 py-8 uppercase transition-all duration-300 group"
            >
              Join Us!
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-gray-500 font-sans">Descend</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section id="philosophy" className="py-32 px-6 md:px-12 bg-background relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-primary text-sm font-sans font-bold uppercase tracking-[0.3em] mb-4">
              The Crucible
            </motion.h2>
            <motion.h3 variants={fadeInUp} className="text-5xl md:text-7xl font-display leading-[0.9] mb-8 uppercase text-white">
              We Don't Do <br/> Comfortable.
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-8 leading-relaxed">
              The desert doesn't care about your excuses. Here at Desert Hawk, we strip away the neon lights, the juice bars, and the distractions. What's left is raw iron, chalk, and the will to push past your limits. 
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-8 leading-relaxed">
              Whether you're a seasoned lifter or stepping into the grit for the first time, you will find no judgment—only an expectation of absolute effort.
            </motion.p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full"
          >
            <img src={facility1} alt="Gym floor" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 border-2 border-primary translate-x-4 translate-y-4 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="py-32 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[150px] -z-10 rounded-full" />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-20 md:text-center"
          >
            <h2 className="text-5xl md:text-7xl font-display uppercase text-white">Choose Your <span className="text-primary">Trial</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Iron Forge", desc: "Pure strength. Powerlifting, olympic lifting, and strongman training in a dedicated gritty environment.", icon: "01" },
              { title: "Sandstorm HIIT", desc: "High-intensity conditioning designed to break you down and build you back up with unmatched endurance.", icon: "02" },
              { title: "Predator Combat", desc: "Boxing, Muay Thai, and MMA conditioning. Sharp, focused, and aggressive striking mechanics.", icon: "03" }
            ].map((prog, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group border border-border bg-background p-10 relative overflow-hidden hover:border-primary transition-colors duration-300 cursor-pointer"
              >
                <div className="absolute top-0 right-0 p-6 text-6xl font-display text-muted opacity-20 group-hover:text-primary group-hover:opacity-10 transition-all duration-500">
                  {prog.icon}
                </div>
                <h3 className="text-3xl font-display uppercase text-white mb-4 relative z-10 group-hover:text-primary transition-colors">{prog.title}</h3>
                <p className="text-gray-400 font-sans relative z-10">{prog.desc}</p>
                <div className="mt-8 flex items-center text-primary font-bold uppercase tracking-wider text-sm relative z-10">
                  Explore <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINers SECTION */}
      <section id="trainers" className="py-32 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-5xl md:text-7xl font-display uppercase text-white">The <span className="text-primary">Alphas</span></h2>
              <p className="text-gray-400 mt-4 max-w-xl font-sans text-lg">They don't count reps, they count effort. Meet the apex predators of Desert Hawk.</p>
            </motion.div>
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-black uppercase font-bold tracking-widest">
              View All Trainers
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Wassim Hassan", role: "Powerlifting Coach", img: trainer1 },
              { name: "Elena Reyes", role: "HIIT & Conditioning", img: trainer2 },
              { name: "Marcus Thorne", role: "Combat Specialist", img: trainer3 }
            ].map((trainer, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group relative h-[500px] overflow-hidden"
              >
                <img src={trainer.img} alt={trainer.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-primary text-sm uppercase tracking-[0.2em] font-bold mb-2">{trainer.role}</h4>
                  <h3 className="text-3xl font-display text-white uppercase">{trainer.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER MARQUEE */}
      <div className="bg-primary py-4 overflow-hidden flex whitespace-nowrap border-y-4 border-black">
        <motion.div 
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="flex gap-8 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-black font-display text-4xl uppercase tracking-wider">No Excuses</span>
              <span className="text-black/50 text-2xl">✦</span>
              <span className="text-black font-display text-4xl uppercase tracking-wider">Only Results</span>
              <span className="text-black/50 text-2xl">✦</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-32 px-6 md:px-12 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-display uppercase text-white">Join The <span className="text-primary">Flock</span></h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto font-sans text-lg">Straightforward pricing. No hidden fees. Just sweat.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Standard */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-background border border-border p-10 flex flex-col"
            >
              <h3 className="text-3xl font-display uppercase text-white mb-2">Lone Wolf</h3>
              <p className="text-gray-400 mb-8 font-sans">For those who train alone and train hard.</p>
              <div className="text-6xl font-display text-primary mb-8">$65<span className="text-xl text-gray-500">/mo</span></div>
              <ul className="space-y-4 mb-10 flex-1">
                {['24/7 Access to Facilities', 'Standard Gym Equipment', 'Locker Room Access', 'No Commitment Month-to-Month'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 font-sans">
                    <ChevronRight className="w-5 h-5 text-primary mr-2 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-none border-primary text-primary hover:bg-primary hover:text-black uppercase font-bold tracking-widest py-6">
                Select Plan
              </Button>
            </motion.div>

            {/* Premium */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary p-10 flex flex-col relative shadow-[0_0_50px_rgba(255,107,0,0.15)]"
            >
              <div className="absolute top-0 right-0 bg-black text-white text-xs font-bold uppercase tracking-widest py-1 px-4 transform translate-x-2 -translate-y-2">
                Most Chosen
              </div>
              <h3 className="text-3xl font-display uppercase text-black mb-2">Apex Predator</h3>
              <p className="text-black/80 mb-8 font-sans">Full access. Classes included. Maximum results.</p>
              <div className="text-6xl font-display text-black mb-8">$110<span className="text-xl text-black/60">/mo</span></div>
              <ul className="space-y-4 mb-10 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '1 PT Session per Month', 'Recovery Sauna Access'].map((feat, i) => (
                  <li key={i} className="flex items-center text-black font-sans font-medium">
                    <ChevronRight className="w-5 h-5 text-black mr-2 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Button className="w-full rounded-none bg-black text-white hover:bg-white hover:text-black uppercase font-bold tracking-widest py-6 border-2 border-black transition-colors">
                Select Plan
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section className="py-0 relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src={facility2} alt="Power racks" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-display uppercase text-white mb-8"
          >
            Ready To <br/> <span className="text-primary">Burn?</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button size="lg" className="rounded-none bg-primary text-black hover:bg-white hover:text-black font-display text-2xl tracking-widest px-12 py-8 uppercase transition-all duration-300">
              Claim Your Free Pass
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FIND US MAP SECTION */}
      <section className="py-24 px-6 md:px-12 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <p className="text-primary font-sans font-bold uppercase tracking-[0.3em] text-sm mb-3">Location</p>
            <h2 className="text-4xl md:text-6xl font-display uppercase text-white">Find <span className="text-primary">Us</span></h2>
            <p className="text-gray-400 font-sans mt-4">Tiger Building, Al Taawun St, Sharjah — Open Daily 5:00 AM – 1:30 AM</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/10"
          >
            <iframe
              src="https://maps.google.com/maps?q=Tiger+Building+Al+Taawun+St+Sharjah+UAE&output=embed&z=16"
              width="100%"
              height="450"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Desert Hawk Gym Location"
            />
            <div className="bg-secondary px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white font-sans text-sm">Tiger Building, Al Taawun St, Sharjah, UAE</span>
              </div>
              <a
                href="https://maps.app.goo.gl/gEFLpbJidXHWwvNy5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-sans font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors shrink-0"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
