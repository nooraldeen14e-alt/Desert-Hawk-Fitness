import React from "react";
import { motion } from "framer-motion";
import { 
  ChevronRight, 
  Dumbbell, 
  Target, 
  Flame, 
  Zap, 
  MapPin, 
  Phone, 
  Instagram,
  CheckCircle2,
  Mail
} from "lucide-react";

export function GoldChrome() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans overflow-x-hidden selection:bg-[#C9A84C] selection:text-black">
      {/* Navigation */}
      <nav className="absolute top-0 w-full z-50 flex items-center justify-between px-8 py-6 max-w-[1400px] mx-auto left-0 right-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-[#C9A84C] flex items-center justify-center">
            <span className="font-serif font-bold text-[#C9A84C] text-xl">DH</span>
          </div>
          <span className="font-serif text-xl tracking-widest uppercase">Desert Hawk</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm tracking-widest uppercase text-gray-400">
          <a href="#ethos" className="hover:text-[#C9A84C] transition-colors">Ethos</a>
          <a href="#programs" className="hover:text-[#C9A84C] transition-colors">Programs</a>
          <a href="#trainers" className="hover:text-[#C9A84C] transition-colors">Coaches</a>
          <a href="#memberships" className="hover:text-[#C9A84C] transition-colors">Memberships</a>
        </div>
        <button className="hidden md:block px-6 py-2 border border-[#C9A84C] text-[#C9A84C] text-sm uppercase tracking-widest hover:bg-[#C9A84C] hover:text-black transition-all duration-300">
          Apply Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[900px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/gold-hero.png" 
            alt="Luxury Gym Interior" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A] opacity-90"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent opacity-80"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1400px] px-8 mx-auto flex flex-col justify-center h-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.p variants={fadeUp} className="text-[#C9A84C] tracking-[0.3em] uppercase text-sm mb-6 font-semibold">
              The Standard of Excellence
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-6xl md:text-8xl leading-[1.1] mb-8 font-medium">
              FOR THOSE WHO <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#E5C77A]">DEMAND MORE.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-xl leading-relaxed">
              An elite performance center designed for the dedicated. Experience world-class conditioning in an environment built for champions.
            </motion.p>
            <motion.div variants={fadeUp} className="flex items-center gap-6">
              <button className="px-8 py-4 bg-[#C9A84C] text-black text-sm uppercase tracking-widest font-semibold hover:bg-white transition-all duration-300 flex items-center gap-2 group">
                Begin Your Journey
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-[#C9A84C]/30 text-white text-sm uppercase tracking-widest hover:border-[#C9A84C] transition-all duration-300">
                Explore The Space
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Ethos Section */}
      <section id="ethos" className="py-32 bg-[#0A0A0A] relative">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-8">
                NOT JUST A GYM.<br/>
                <span className="text-[#C9A84C]">A PROVING GROUND.</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                Desert Hawk was forged for a singular purpose: to provide the ultimate environment for human optimization. We don't do casual fitness. We do measurable, relentless progress.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
                Our limited membership ensures you always have access to premium equipment, undisturbed focus, and the undivided attention of our elite coaching staff.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-serif text-[#C9A84C] mb-2">24/7</div>
                  <div className="text-sm tracking-widest uppercase text-gray-500">Access</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-[#C9A84C] mb-2">300</div>
                  <div className="text-sm tracking-widest uppercase text-gray-500">Member Cap</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-[#141414] border border-[#222] relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 border border-[#C9A84C]/20 rounded-full flex items-center justify-center">
                    <div className="w-24 h-24 border border-[#C9A84C]/40 rounded-full flex items-center justify-center">
                      <div className="w-16 h-16 bg-[#C9A84C]/10 rounded-full flex items-center justify-center">
                        <span className="font-serif text-[#C9A84C] text-xl">DH</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#C9A84C] blur-[120px] opacity-10 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-32 bg-[#121212] border-y border-[#222]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-[#C9A84C] tracking-[0.3em] uppercase text-sm mb-4 block font-semibold">Disciplines</span>
            <h2 className="font-serif text-4xl md:text-5xl">ELITE CONDITIONING</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Iron Forge",
                desc: "Pure strength and powerlifting mechanics. Master the compound movements with Olympic-grade equipment.",
                icon: <Dumbbell className="w-8 h-8" />
              },
              {
                title: "Desert Conditioning",
                desc: "High-intensity metabolic conditioning designed to push cardiovascular thresholds and build raw endurance.",
                icon: <Flame className="w-8 h-8" />
              },
              {
                title: "Combat Training",
                desc: "Striking and tactical movement. Precision-focused martial arts conditioning for agility and power.",
                icon: <Target className="w-8 h-8" />
              },
              {
                title: "Power Hour",
                desc: "Sixty minutes of concentrated, hyper-focused athletic development. Minimal rest, maximum output.",
                icon: <Zap className="w-8 h-8" />
              }
            ].map((program, idx) => (
              <div key={idx} className="bg-[#0A0A0A] border border-[#222] p-8 hover:border-[#C9A84C]/50 transition-colors duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A84C] blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                <div className="text-[#C9A84C] mb-6 transform group-hover:-translate-y-2 transition-transform duration-500">
                  {program.icon}
                </div>
                <h3 className="font-serif text-xl mb-4 text-white group-hover:text-[#C9A84C] transition-colors">{program.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed mb-8">
                  {program.desc}
                </p>
                <div className="flex items-center text-xs tracking-widest uppercase text-white/50 group-hover:text-white transition-colors">
                  <span>View Details</span>
                  <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-32 bg-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[#C9A84C] tracking-[0.3em] uppercase text-sm mb-4 block font-semibold">The Architects</span>
              <h2 className="font-serif text-4xl md:text-5xl">ELITE COACHING</h2>
            </div>
            <p className="text-gray-400 font-light max-w-md">
              Our coaching staff is composed of former professional athletes and tactical conditioning experts. They demand as much from you as they do themselves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Wassim Hassan",
                title: "Head of Strength & Conditioning",
                specialty: "Olympic Weightlifting, Power Mechanics"
              },
              {
                name: "Elena Reyes",
                title: "Director of Performance",
                specialty: "Metabolic Conditioning, Athletic Recovery"
              },
              {
                name: "Marcus Thorne",
                title: "Tactical Specialist",
                specialty: "Combat Arts, Functional Hypertrophy"
              }
            ].map((trainer, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-[#141414] border border-[#222] mb-6 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                  <div className="w-16 h-16 border border-[#222] rounded-full flex items-center justify-center group-hover:border-[#C9A84C] transition-colors duration-500">
                    <span className="font-serif text-[#C9A84C] text-lg opacity-50">{trainer.name.charAt(0)}</span>
                  </div>
                </div>
                <h3 className="font-serif text-2xl mb-2 text-white">{trainer.name}</h3>
                <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-2">{trainer.title}</p>
                <p className="text-gray-500 font-light text-sm">{trainer.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships Section */}
      <section id="memberships" className="py-32 bg-[#121212] border-t border-[#222]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">MEMBERSHIP TIERS</h2>
            <p className="text-gray-400 font-light">Join the ranks of the elite. Applications reviewed weekly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Standard */}
            <div className="bg-[#0A0A0A] border border-[#222] p-10 flex flex-col h-full">
              <h3 className="font-serif text-2xl mb-2">Initiate</h3>
              <p className="text-gray-400 font-light text-sm mb-8 pb-8 border-b border-[#222]">For those beginning their pursuit of excellence.</p>
              <div className="mb-8">
                <span className="text-4xl font-serif">$250</span>
                <span className="text-gray-500 text-sm"> / month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Full Facility Access', 'Standard Group Classes', 'Locker Room Access', 'App Tracking'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A84C]/50" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 border border-[#333] text-white text-sm uppercase tracking-widest hover:border-white transition-colors">
                Apply Now
              </button>
            </div>

            {/* Premium */}
            <div className="bg-[#1A1A1A] border border-[#C9A84C] p-12 relative shadow-[0_0_50px_rgba(201,168,76,0.1)] transform md:-translate-y-4 h-full flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C9A84C] text-black text-xs font-bold uppercase tracking-widest px-4 py-1">
                Recommended
              </div>
              <h3 className="font-serif text-2xl mb-2 text-[#C9A84C]">Vanguard</h3>
              <p className="text-gray-400 font-light text-sm mb-8 pb-8 border-b border-[#333]">The complete performance package.</p>
              <div className="mb-8">
                <span className="text-5xl font-serif text-white">$450</span>
                <span className="text-gray-500 text-sm"> / month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Unlimited Facility Access', 'All Elite Classes', 'Private Locker', 'Monthly Performance Assessment', 'Recovery Lounge Access'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-200 font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A84C]" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 bg-[#C9A84C] text-black font-semibold text-sm uppercase tracking-widest hover:bg-white transition-colors">
                Apply Now
              </button>
            </div>

            {/* Elite */}
            <div className="bg-[#0A0A0A] border border-[#222] p-10 flex flex-col h-full">
              <h3 className="font-serif text-2xl mb-2">Apex</h3>
              <p className="text-gray-400 font-light text-sm mb-8 pb-8 border-b border-[#222]">Unrestricted access and dedicated coaching.</p>
              <div className="mb-8">
                <span className="text-4xl font-serif">$900</span>
                <span className="text-gray-500 text-sm"> / month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Everything in Vanguard', '4x Personal Training / mo', 'Dedicated Nutritionist', 'Laundry Service', 'Priority Booking'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A84C]/50" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 border border-[#333] text-white text-sm uppercase tracking-widest hover:border-white transition-colors">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] pt-24 pb-12 border-t border-[#222]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-[#C9A84C] flex items-center justify-center">
                  <span className="font-serif font-bold text-[#C9A84C] text-xl">DH</span>
                </div>
                <span className="font-serif text-xl tracking-widest uppercase">Desert Hawk</span>
              </div>
              <p className="text-gray-500 font-light max-w-sm mb-8 leading-relaxed">
                Elite performance center for those who refuse to settle for average. Train with purpose, recover with precision.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 border border-[#222] flex items-center justify-center text-gray-400 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 border border-[#222] flex items-center justify-center text-gray-400 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white uppercase tracking-widest text-sm mb-6 font-semibold">Location</h4>
              <div className="flex items-start gap-3 text-gray-400 font-light mb-4">
                <MapPin className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
                <span>Al Tawon Tiger 2 Tower<br/>Sharjah, UAE</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 font-light">
                <Phone className="w-5 h-5 text-[#C9A84C] shrink-0" />
                <span>+971 542214525</span>
              </div>
            </div>

            <div>
              <h4 className="text-white uppercase tracking-widest text-sm mb-6 font-semibold">Hours</h4>
              <ul className="space-y-3 text-gray-400 font-light">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="text-white">5:00 AM - 11:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sat - Sun</span>
                  <span className="text-white">6:00 AM - 9:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#222] flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest text-gray-600 uppercase">
            <p>&copy; {new Date().getFullYear()} Desert Hawk. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-[#C9A84C] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#C9A84C] transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
