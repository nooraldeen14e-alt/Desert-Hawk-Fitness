import React from "react";
import { motion, type Variants } from "framer-motion";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import facility1 from "@/assets/images/facility-1.webp";
import facility2 from "@/assets/images/facility-2.webp";
import aboutHero from "@/assets/images/about-hero.webp";
import aboutOrigin from "@/assets/images/about-origin.webp";
import trainer1 from "@/assets/images/trainer-wassim.webp";
import trainer2 from "@/assets/images/trainer-2.webp";
import trainer3 from "@/assets/images/trainer-3.webp";
import trainer4 from "@/assets/images/trainer-4.webp";
import heroBg from "@/assets/images/hero.webp";
import swimmingPool from "@/assets/images/swimming-pool.webp";
import wassimCreatineVideo from "@/assets/videos/wassim-creatine.mp4";
import boxingVideo from "@/assets/videos/mohammad-boxing.mp4";
import gymActionVideo from "@/assets/videos/gym-action.mp4";
import gymActionVideo2 from "@/assets/videos/gym-action-2.mp4";
import gymActionVideo3 from "@/assets/videos/gym-action-3.mp4";
import gymActionVideo4 from "@/assets/videos/gym-action-4.mp4";

const fadeInUp: Variants = {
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
          <img src={aboutHero} alt="Desert Hawk Gym Origin" className="w-full h-full object-cover opacity-50" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-[8rem] leading-none font-display uppercase tracking-tighter text-white mb-6 drop-shadow-2xl"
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
            <div className="absolute inset-0 bg-secondary border border-border flex flex-col items-center justify-center text-center px-8 overflow-hidden">
              {/* Decorative diagonal stripes */}
              <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #f97316 0 2px, transparent 2px 18px)' }} />
              <span className="text-primary text-xs font-sans font-bold uppercase tracking-[0.4em] mb-4 relative">Coming Soon</span>
              <h4 className="text-4xl md:text-5xl font-display uppercase text-white leading-[0.95] relative">
                Photos<br/><span className="text-primary">In Progress</span>
              </h4>
              <p className="text-gray-500 font-sans text-sm mt-6 max-w-xs relative">
                Our official gym photoshoot is on the way. Check back soon to see the Hawk in full detail.
              </p>
            </div>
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
              Our <br/><span className="text-primary">Story</span>
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-6 leading-relaxed">
              Desert Hawk wasn't built to be another gym. It was built to be a home for the people who refuse to coast — the early risers, the last-rep grinders, the ones who walk in tired and walk out unbreakable. In a city that never stops moving, we created a place where the only thing that matters when you step inside is the work you're about to do.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-6 leading-relaxed">
              The hawk is a symbol of this land — patient, sharp-eyed, and relentless once it commits. That's the standard we hold ourselves to. We brought together champions, coaches, and everyday fighters under one roof in Sharjah, and gave them serious iron, real expertise, and a community that pushes harder than any algorithm ever will.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-6 leading-relaxed">
              You won't find shortcuts here. No filters, no fluff, no excuses. Just honest sweat, heavy weights, and people who want to see you become the strongest version of yourself. Whether you're chasing a stage, a title, or the simple discipline of showing up — this is your nest. Welcome to the Hawk.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* WORDS FROM THE OWNER */}
      <section className="py-24 px-6 md:px-12 bg-background relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-primary text-sm font-sans font-bold uppercase tracking-[0.3em] mb-6">
              Words From The Owner
            </motion.h2>
            <motion.h3 variants={fadeInUp} className="text-5xl md:text-7xl font-display leading-[0.9] mb-8 uppercase text-white">
              Wassim<br/><span className="text-primary">on Creatine</span>
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-gray-400 font-sans text-lg mb-6 leading-relaxed">
              Straight from the owner himself — IFBB Thailand Pro and Mr. Olympia Amateur Overall champion Wassim Hassan breaks down what really matters when it comes to supplementation, training, and getting real results.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-500 font-sans text-base leading-relaxed">
              No marketing fluff. No shortcuts. Just direct, championship-tested advice from someone who has lived it.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden border border-border bg-black">
              <video
                src={wassimCreatineVideo}
                controls
                playsInline
                preload="metadata"
                className="w-full h-auto object-cover max-h-[600px]"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white font-sans font-bold uppercase tracking-wider text-xs pointer-events-none z-10">
                On Creatine
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-primary translate-x-4 -translate-y-4 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* GYM GALLERY */}
      <section className="py-32 px-6 md:px-12 bg-background">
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

          {/* Real gym media */}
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
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
