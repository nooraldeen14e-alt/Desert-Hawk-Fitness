import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, type Variants } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Link } from "wouter";

import heroBg from "@/assets/images/hero.webp";
import trainer1 from "@/assets/images/trainer-wassim.webp";
import trainer2 from "@/assets/images/trainer-elena.webp";
import trainer3 from "@/assets/images/trainer-marcus.webp";
import trainer4 from "@/assets/images/trainer-4.webp";
import facility1 from "@/assets/images/facility-1.webp";
import aboutHero from "@/assets/images/about-hero.webp";
import aboutOrigin from "@/assets/images/about-origin.webp";
import facility2 from "@/assets/images/facility-2.webp";
import swimmingPool from "@/assets/images/swimming-pool.webp";
import boxingVideo from "@/assets/videos/mohammad-boxing.mp4";
import gymActionVideo from "@/assets/videos/gym-action.mp4";
import gymActionVideo2 from "@/assets/videos/gym-action-2.mp4";
import gymActionVideo3 from "@/assets/videos/gym-action-3.mp4";
import gymActionVideo4 from "@/assets/videos/gym-action-4.mp4";

// --- ANIMATION VARIANTS ---
const fadeInUp: Variants = {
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
          <img src={heroBg} alt="Desert Hawk Gym" className="w-full h-full object-cover object-center opacity-60" fetchPriority="high" />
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

          {/* Real gym media only */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Swimming Pool */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0 }}
              className="overflow-hidden"
            >
              <img src={swimmingPool} alt="Swimming pool" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ minHeight: '500px', maxHeight: '500px' }} />
            </motion.div>

            {/* Boxing video */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="overflow-hidden relative bg-black"
            >
              <video
                src={boxingVideo}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ minHeight: '500px', maxHeight: '500px' }}
              />
            </motion.div>

            {/* Gym action video */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="overflow-hidden relative bg-black"
            >
              <video
                src={gymActionVideo}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ minHeight: '500px', maxHeight: '500px' }}
              />
            </motion.div>

            {/* Gym action video 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="overflow-hidden relative bg-black"
            >
              <video
                src={gymActionVideo2}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ minHeight: '500px', maxHeight: '500px' }}
              />
            </motion.div>

            {/* Gym action video 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
              className="overflow-hidden relative bg-black"
            >
              <video
                src={gymActionVideo3}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ minHeight: '500px', maxHeight: '500px' }}
              />
            </motion.div>

            {/* Gym action video 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
              className="overflow-hidden relative bg-black"
            >
              <video
                src={gymActionVideo4}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ minHeight: '500px', maxHeight: '500px' }}
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <Link href="/contact">
              <Button size="lg" className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-lg tracking-widest px-10 py-6 uppercase transition-all duration-300 group">
                Visit Our Gym
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CHAMPIONSHIP SECTION */}
      <section id="programs" className="py-32 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[150px] -z-10 rounded-full" />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-12 md:text-center"
          >
            <h2 className="text-5xl md:text-7xl font-display uppercase text-white">
              <span className="text-primary">Championship</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto md:text-center border-l-4 md:border-l-0 md:border-t-4 border-primary pl-6 md:pl-0 md:pt-8"
          >
            <p className="text-xl md:text-2xl text-gray-300 font-sans leading-relaxed">
              We host <span className="text-primary font-semibold">championships from time to time</span> for our members and the wider community.
            </p>
            <p className="mt-6 text-base md:text-lg text-gray-500 font-sans uppercase tracking-[0.2em]">
              Stay tuned · Further notice coming soon
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Link href="/contact">
              <Button size="lg" className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-lg tracking-widest px-10 py-6 uppercase transition-all duration-300 group">
                Be Part Of The Next One
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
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
            <Link href="/trainers">
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-black uppercase font-bold tracking-widest">
                View All Trainers
              </Button>
            </Link>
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
                <img src={trainer.img} alt={trainer.name} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-primary text-sm uppercase tracking-[0.2em] font-bold mb-2">{trainer.role}</h4>
                  <h3 className="text-3xl font-display text-white uppercase">{trainer.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <Link href="/contact">
              <Button size="lg" className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-lg tracking-widest px-10 py-6 uppercase transition-all duration-300 group">
                Train With Our Coaches
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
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
            <p className="text-gray-400 mt-4 max-w-xl mx-auto font-sans text-lg">Straightforward pricing. No hidden fees. Just results. All prices include VAT.</p>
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
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">one-time · VAT included</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'Standard Gym Equipment', 'Locker Room Access', 'Month-to-Month'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-none border-primary group-hover:bg-black group-hover:border-black text-primary group-hover:text-primary hover:bg-black hover:text-primary hover:border-black uppercase font-bold tracking-widest py-5 transition-colors duration-300 cursor-default">
                Enquire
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
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">175 AED/mo · VAT included</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '1 PT Session per Month', 'Recovery Sauna Access'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-none border-primary group-hover:bg-black group-hover:border-black text-primary group-hover:text-primary hover:bg-black hover:text-primary hover:border-black uppercase font-bold tracking-widest py-5 transition-colors duration-300 cursor-default">
                Enquire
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
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">157.50 AED/mo · VAT included</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '1 PT Session per Month', 'Recovery Sauna Access', 'Priority Booking'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-none border-primary group-hover:bg-black group-hover:border-black text-primary group-hover:text-primary hover:bg-black hover:text-primary hover:border-black uppercase font-bold tracking-widest py-5 transition-colors duration-300 cursor-default">
                Enquire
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
              <p className="text-gray-500 group-hover:text-black/60 font-sans text-xs mb-6 transition-colors duration-300">131.25 AED/mo · VAT included</p>
              <ul className="space-y-3 mb-8 flex-1">
                {['24/7 Access to Facilities', 'All Premium Equipment', 'Unlimited Group Classes', '2 PT Sessions per Month', 'Recovery Sauna Access', 'Priority Booking'].map((feat, i) => (
                  <li key={i} className="flex items-center text-gray-300 group-hover:text-black font-sans text-sm transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-primary group-hover:text-black mr-2 flex-shrink-0 transition-colors duration-300" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-none border-primary group-hover:bg-black group-hover:border-black text-primary group-hover:text-primary hover:bg-black hover:text-primary hover:border-black uppercase font-bold tracking-widest py-5 transition-colors duration-300 cursor-default">
                Enquire
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <Link href="/contact">
              <Button size="lg" className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-lg tracking-widest px-10 py-6 uppercase transition-all duration-300 group">
                Talk To Us About A Plan
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section className="py-0 relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src={facility2} alt="Power racks" loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-display uppercase text-white"
          >
            Ready To <br/> <span className="text-primary">Burn?</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mt-10"
          >
            <Link href="/contact">
              <Button size="lg" className="rounded-none bg-primary hover:bg-white hover:text-black text-white font-display text-xl md:text-2xl tracking-widest px-10 md:px-14 py-7 md:py-8 uppercase transition-all duration-300 group">
                Start Today
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
