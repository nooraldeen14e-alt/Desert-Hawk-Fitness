import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Link } from "wouter";
import CheckoutModal from "@/components/checkout-modal";

const PLANS = [
  { key: '1month',  name: '1 Month',   price: '210',  priceId: 'price_1TSgUXIOeMk3NQMlTSR3p5jN' },
  { key: '3months', name: '3 Months',  price: '525',  priceId: 'price_1TSgUYIOeMk3NQMlDGAJkYvk' },
  { key: '6months', name: '6 Months',  price: '945',  priceId: 'price_1TSgUYIOeMk3NQMlFWXgresh' },
  { key: '1year',   name: '1 Year',    price: '1575', priceId: 'price_1TSgUZIOeMk3NQMlW8dWC8uy' },
];

import heroBg from "@/assets/images/hero.png";
import trainer1 from "@/assets/images/trainer-wassim.jpg";
import trainer2 from "@/assets/images/trainer-elena.jpg";
import trainer3 from "@/assets/images/trainer-marcus.jpg";
import trainer4 from "@/assets/images/trainer-4.png";
import facility1 from "@/assets/images/facility-1.png";
import aboutHero from "@/assets/images/about-hero.png";
import aboutOrigin from "@/assets/images/about-origin.png";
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
  const [checkoutPlan, setCheckoutPlan] = useState<typeof PLANS[0] | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      <SiteNav />
      {checkoutPlan && (
        <CheckoutModal
          planName={checkoutPlan.name}
          planPrice={checkoutPlan.price}
          priceId={checkoutPlan.priceId}
          onClose={() => setCheckoutPlan(null)}
        />
      )}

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
              className="block text-5xl md:text-8xl tracking-widest"
              style={{ WebkitTextStroke: "2px white", color: "transparent" }}
            >
              Start Your
            </span>
            <span className="block text-6xl md:text-[9rem] tracking-tight">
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
              className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-xl md:text-2xl tracking-widest px-8 md:px-12 py-6 md:py-8 uppercase transition-all duration-300 group"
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

      {/* GYM GALLERY SECTION */}
      <section id="gallery" className="py-32 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-display uppercase text-white">Gym <span className="text-primary">Gallery</span></h2>
          </motion.div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {/* Large left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0 }}
              className="col-span-1 row-span-2 overflow-hidden"
            >
              <img src={facility1} alt="Gym floor" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ minHeight: '400px' }} />
            </motion.div>

            {/* Top middle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="overflow-hidden"
            >
              <img src={aboutHero} alt="Training area" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ minHeight: '195px' }} />
            </motion.div>

            {/* Top right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
              className="overflow-hidden"
            >
              <img src={facility2} alt="Power racks" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ minHeight: '195px' }} />
            </motion.div>

            {/* Bottom middle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="overflow-hidden"
            >
              <img src={aboutOrigin} alt="Gym origin" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ minHeight: '195px' }} />
            </motion.div>

            {/* Bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}
              className="overflow-hidden"
            >
              <img src={trainer4} alt="Trainer" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ minHeight: '195px' }} />
            </motion.div>

            {/* Bottom full-width strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="col-span-2 md:col-span-3 overflow-hidden"
            >
              <img src={heroBg} alt="Gym hero" className="w-full object-cover object-center hover:scale-105 transition-transform duration-700" style={{ maxHeight: '260px' }} />
            </motion.div>
          </div>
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
              <h2 className="text-5xl md:text-7xl font-display uppercase text-white">The <span className="text-primary">Coaches</span></h2>
              <p className="text-gray-400 mt-4 max-w-xl font-sans text-lg">They don't count reps, they count effort. Meet the apex predators of Desert Hawk.</p>
            </motion.div>
            <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-black uppercase font-bold tracking-widest">
              View All Trainers
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Wassim Hassan", role: "Owner / Head Coach", img: trainer1 },
              { name: "Moaiad", role: "Personal & Private Coach", img: trainer2 },
              { name: "Mohammad Malla", role: "Personal & Private Coach", img: trainer3 }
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
            <h2 className="text-5xl md:text-7xl font-display uppercase text-white">Pricing</h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto font-sans text-lg">Straightforward pricing. No hidden fees. Just sweat.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {/* 1 Month */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="group bg-background border border-border p-5 flex flex-col transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-105 cursor-pointer"
            >
              <h3 className="text-xl font-display uppercase text-white group-hover:text-black mb-2 transition-colors duration-300">1 Month</h3>
              <p className="text-gray-400 group-hover:text-black/70 mb-4 font-sans text-xs transition-colors duration-300">Kick things off. No commitment required.</p>
              <div className="text-4xl font-display text-primary group-hover:text-black mb-1 transition-colors duration-300">210<span className="text-sm text-gray-500 group-hover:text-black/60"> AED</span></div>
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">one-time</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'Standard Gym Equipment', 'Locker Room Access', 'Month-to-Month'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" onClick={() => setCheckoutPlan(PLANS[0])} className="w-full rounded-none border-primary group-hover:border-black text-primary group-hover:text-black group-hover:bg-black/10 uppercase font-bold tracking-widest py-5 transition-colors duration-300">
                Select Plan
              </Button>
            </motion.div>

            {/* 3 Months */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group bg-background border border-border p-5 flex flex-col relative transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-105 cursor-pointer"
            >
              <div className="absolute top-0 right-0 bg-primary group-hover:bg-black text-black group-hover:text-white text-xs font-bold uppercase tracking-widest py-1 px-3 transform translate-x-2 -translate-y-2 transition-colors duration-300">
                Most Chosen
              </div>
              <h3 className="text-xl font-display uppercase text-white group-hover:text-black mb-2 transition-colors duration-300">3 Months</h3>
              <p className="text-gray-400 group-hover:text-black/70 mb-4 font-sans text-xs transition-colors duration-300">Build the habit. Full access included.</p>
              <div className="text-4xl font-display text-primary group-hover:text-black mb-1 transition-colors duration-300">525<span className="text-sm text-gray-500 group-hover:text-black/60"> AED</span></div>
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">175 AED/mo</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '1 PT Session per Month', 'Recovery Sauna Access'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" onClick={() => setCheckoutPlan(PLANS[1])} className="w-full rounded-none border-primary group-hover:border-black text-primary group-hover:text-black group-hover:bg-black/10 uppercase font-bold tracking-widest py-5 transition-colors duration-300">
                Select Plan
              </Button>
            </motion.div>

            {/* 6 Months */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group bg-background border border-border p-5 flex flex-col transition-all duration-300 hover:bg-primary hover:border-primary hover:scale-105 cursor-pointer"
            >
              <h3 className="text-xl font-display uppercase text-white group-hover:text-black mb-2 transition-colors duration-300">6 Months</h3>
              <p className="text-gray-400 group-hover:text-black/70 mb-4 font-sans text-xs transition-colors duration-300">Serious commitment, serious results.</p>
              <div className="text-4xl font-display text-primary group-hover:text-black mb-1 transition-colors duration-300">945<span className="text-sm text-gray-500 group-hover:text-black/60"> AED</span></div>
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">157.50 AED/mo</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '1 PT Session per Month', 'Recovery Sauna Access', 'Priority Booking'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" onClick={() => setCheckoutPlan(PLANS[2])} className="w-full rounded-none border-primary group-hover:border-black text-primary group-hover:text-black group-hover:bg-black/10 uppercase font-bold tracking-widest py-5 transition-colors duration-300">
                Select Plan
              </Button>
            </motion.div>

            {/* 1 Year */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group bg-background border border-primary p-5 flex flex-col relative transition-all duration-300 hover:bg-primary hover:scale-105 cursor-pointer"
            >
              <div className="absolute top-0 right-0 bg-primary group-hover:bg-black text-black group-hover:text-white text-xs font-bold uppercase tracking-widest py-1 px-3 transform translate-x-2 -translate-y-2 transition-colors duration-300">
                Best Value
              </div>
              <h3 className="text-xl font-display uppercase text-white group-hover:text-black mb-2 transition-colors duration-300">1 Year</h3>
              <p className="text-gray-400 group-hover:text-black/70 mb-4 font-sans text-xs transition-colors duration-300">Go all in. Maximum savings, maximum gains.</p>
              <div className="text-4xl font-display text-primary group-hover:text-black mb-1 transition-colors duration-300">1575<span className="text-sm text-gray-500 group-hover:text-black/60"> AED</span></div>
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">131.25 AED/mo</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '2 PT Sessions per Month', 'Recovery Sauna Access', 'Priority Booking'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" onClick={() => setCheckoutPlan(PLANS[3])} className="w-full rounded-none border-primary group-hover:border-black text-primary group-hover:text-black group-hover:bg-black/10 uppercase font-bold tracking-widest py-5 transition-colors duration-300">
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

      <SiteFooter />
    </div>
  );
}
