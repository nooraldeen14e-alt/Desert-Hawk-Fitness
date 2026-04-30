import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, MapPin, Phone, Instagram, Facebook, Twitter, Dumbbell, Shield, Target, Flame } from "lucide-react";

export function EarthSteel() {
  return (
    <div className="min-h-screen bg-[#1c1a17] text-[#e0d6c8] font-sans selection:bg-[#4a533f] selection:text-[#e0d6c8] overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-[#151412]/90 backdrop-blur-md border-b border-[#2d2a25]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#4a533f] flex items-center justify-center rounded-sm">
            <Dumbbell className="text-[#151412] w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase text-[#e0d6c8]">
            Desert Hawk
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-bold tracking-wide uppercase text-sm text-[#8c867a]">
          <a href="#ethos" className="hover:text-[#e0d6c8] transition-colors">Ethos</a>
          <a href="#programs" className="hover:text-[#e0d6c8] transition-colors">Programs</a>
          <a href="#trainers" className="hover:text-[#e0d6c8] transition-colors">Trainers</a>
          <a href="#pricing" className="hover:text-[#e0d6c8] transition-colors">Enlist</a>
        </div>
        <button className="hidden md:flex items-center justify-center px-6 py-3 bg-[#4a533f] text-[#151412] font-black uppercase tracking-widest hover:bg-[#5c674e] transition-colors rounded-sm">
          Join the Ranks
        </button>
      </nav>

      {/* Hero */}
      <section className="relative h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/earth-hero.png" 
            alt="Desert Hawk Training Camp" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#151412]/80 via-[#151412]/50 to-[#1c1a17]"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-block px-4 py-1.5 border border-[#4a533f] bg-[#151412]/80 text-[#4a533f] font-bold uppercase tracking-widest text-xs mb-6 backdrop-blur-sm">
              Operation: Iron Will
            </div>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8 text-[#e0d6c8]">
              Earn Your <br />
              <span className="text-[#8c867a]">Stripes.</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#a39c8f] max-w-2xl font-medium mb-10 border-l-4 border-[#4a533f] pl-6 py-2">
              No mirrors. No AC. No excuses. High-intensity desert conditioning for those who want to be forged in the fire.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 px-8 py-4 bg-[#4a533f] text-[#151412] font-black uppercase tracking-widest hover:bg-[#5c674e] transition-colors rounded-sm group">
                Start Training
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-3 px-8 py-4 border border-[#4a533f] text-[#e0d6c8] font-bold uppercase tracking-widest hover:bg-[#4a533f]/10 transition-colors rounded-sm">
                View Intel
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ethos */}
      <section id="ethos" className="py-24 bg-[#151412] border-t border-[#2d2a25] relative overflow-hidden">
        <div className="absolute -right-20 top-20 text-[20rem] font-black text-[#1c1a17] select-none pointer-events-none opacity-50">
          01
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 text-[#e0d6c8]">
                The <span className="text-[#4a533f]">Hawk</span> Ethos
              </h2>
              <p className="text-lg text-[#a39c8f] mb-6 leading-relaxed">
                We believe that strength is built when comfort ends. Our training methods are rooted in military conditioning, designed to push you beyond your perceived limits and forge unshakeable resilience.
              </p>
              <p className="text-lg text-[#a39c8f] mb-8 leading-relaxed">
                This isn't a place to look good; it's a place to become capable. Every drop of sweat is an investment in your survival and strength.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-[#2d2a25] pt-8">
                <div>
                  <div className="text-4xl font-black text-[#4a533f] mb-2">10K+</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-[#8c867a]">Hours Trained</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-[#4a533f] mb-2">0</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-[#8c867a]">Excuses Accepted</div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square border-4 border-[#2d2a25] p-2 bg-[#1c1a17]"
            >
              <div className="absolute inset-0 border-2 border-[#4a533f]/30 m-4"></div>
              <div className="w-full h-full bg-[#2d2a25] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#e0d6c8] via-transparent to-transparent"></div>
                <Target className="w-32 h-32 text-[#4a533f] opacity-50" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-24 bg-[#1c1a17] relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="text-[#4a533f] font-bold uppercase tracking-widest text-sm mb-4">Training Regimens</div>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#e0d6c8]">
                Combat Ready <br/>Programs
              </h2>
            </div>
            <button className="flex items-center gap-2 text-[#8c867a] font-bold uppercase tracking-widest hover:text-[#e0d6c8] transition-colors group">
              View Schedule
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Iron Forge", icon: Shield, desc: "Heavy lifting, structural strength, raw power.", time: "0500 HRS" },
              { title: "Desert Conditioning", icon: Flame, desc: "High-intensity endurance under extreme conditions.", time: "1800 HRS" },
              { title: "Combat Training", icon: Target, desc: "Tactical striking, grappling, and agility drills.", time: "1930 HRS" },
              { title: "Power Hour", icon: Dumbbell, desc: "60 minutes of unrelenting full-body brutal output.", time: "1200 HRS" }
            ].map((program, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#151412] border border-[#2d2a25] p-8 hover:border-[#4a533f] transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 text-xs font-black text-[#2d2a25] group-hover:text-[#4a533f]/20 transition-colors">
                  0{i + 1}
                </div>
                <program.icon className="w-10 h-10 text-[#4a533f] mb-6" />
                <h3 className="text-xl font-black uppercase tracking-tight mb-3 text-[#e0d6c8]">{program.title}</h3>
                <p className="text-[#8c867a] text-sm mb-6 leading-relaxed">{program.desc}</p>
                <div className="flex items-center justify-between border-t border-[#2d2a25] pt-4 mt-auto">
                  <span className="text-xs font-bold text-[#8c867a] uppercase tracking-wider">{program.time}</span>
                  <ArrowRight className="w-4 h-4 text-[#4a533f] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section id="trainers" className="py-24 bg-[#151412] border-t border-[#2d2a25]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#e0d6c8] mb-4">
              Commanders
            </h2>
            <p className="text-[#8c867a] font-medium max-w-xl mx-auto">
              Veterans of iron and sweat. They don't just instruct; they lead from the front.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Wassim Hassan", role: "Head of Strength", specialty: "Powerlifting / Strongman" },
              { name: "Elena Reyes", role: "Tactical Conditioning", specialty: "HIIT / Endurance" },
              { name: "Marcus Thorne", role: "Combat Specialist", specialty: "Striking / Agility" }
            ].map((trainer, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] bg-[#1c1a17] border border-[#2d2a25] relative mb-6 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 bg-[#2d2a25]">
                     {/* Placeholder for trainer image - using abstract shapes for now since we don't have images */}
                     <Shield className="w-24 h-24 text-[#151412]" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#151412] to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-xs font-bold text-[#4a533f] uppercase tracking-widest">{trainer.specialty}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-[#e0d6c8] mb-1">{trainer.name}</h3>
                <p className="text-[#8c867a] uppercase tracking-widest text-sm font-bold">{trainer.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-[#1c1a17] relative">
         <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[15rem] font-black text-[#151412] select-none pointer-events-none whitespace-nowrap overflow-hidden w-full">
          ENLIST NOW
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#e0d6c8] mb-4">
              Deployment Options
            </h2>
            <p className="text-[#8c867a] font-medium">Commit to the grind.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Recruit", price: "250", period: "mo", features: ["Basic Facility Access", "Standard Hours", "Locker Room", "1 Assessment"] },
              { name: "Operator", price: "400", period: "mo", featured: true, features: ["24/7 Access", "All Combat Classes", "Recovery Zone", "Monthly Assessment", "Guest Passes"] },
              { name: "Vanguard", price: "4000", period: "yr", features: ["Everything in Operator", "Personal Nutrition Protocol", "1-on-1 Tactical Sessions", "Priority Booking"] }
            ].map((tier, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`border ${tier.featured ? 'border-[#4a533f] bg-[#22251d]' : 'border-[#2d2a25] bg-[#151412]'} p-8 flex flex-col relative`}
              >
                {tier.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#4a533f] text-[#151412] text-xs font-black uppercase tracking-widest px-4 py-1">
                    Standard Issue
                  </div>
                )}
                <h3 className="text-xl font-black uppercase tracking-widest text-[#e0d6c8] mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-8 pb-8 border-b border-[#2d2a25]">
                  <span className="text-[#8c867a] font-bold text-xl">AED</span>
                  <span className="text-5xl font-black text-[#e0d6c8]">{tier.price}</span>
                  <span className="text-[#8c867a] font-bold">/{tier.period}</span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-[#a39c8f] text-sm font-medium">
                      <ChevronRight className="w-5 h-5 text-[#4a533f] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 font-black uppercase tracking-widest transition-colors ${
                  tier.featured 
                    ? 'bg-[#4a533f] text-[#151412] hover:bg-[#5c674e]' 
                    : 'border border-[#4a533f] text-[#e0d6c8] hover:bg-[#4a533f]/10'
                }`}>
                  Select Tier
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer & Contact */}
      <footer className="bg-[#100f0d] border-t-4 border-[#4a533f] pt-16 pb-8 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-[#4a533f] flex items-center justify-center rounded-sm">
                  <Dumbbell className="text-[#151412] w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tighter uppercase text-[#e0d6c8]">
                  Desert Hawk
                </span>
              </div>
              <p className="text-[#8c867a] text-sm leading-relaxed mb-6">
                High-intensity military-style conditioning. No excuses, just results. Forged in the desert.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 border border-[#2d2a25] flex items-center justify-center text-[#8c867a] hover:bg-[#4a533f] hover:text-[#151412] hover:border-[#4a533f] transition-colors rounded-sm">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 border border-[#2d2a25] flex items-center justify-center text-[#8c867a] hover:bg-[#4a533f] hover:text-[#151412] hover:border-[#4a533f] transition-colors rounded-sm">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 border border-[#2d2a25] flex items-center justify-center text-[#8c867a] hover:bg-[#4a533f] hover:text-[#151412] hover:border-[#4a533f] transition-colors rounded-sm">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[#e0d6c8] font-black uppercase tracking-widest mb-6">Links</h4>
              <ul className="space-y-3 text-sm font-bold text-[#8c867a]">
                <li><a href="#" className="hover:text-[#4a533f] transition-colors uppercase tracking-wider">Ethos</a></li>
                <li><a href="#" className="hover:text-[#4a533f] transition-colors uppercase tracking-wider">Programs</a></li>
                <li><a href="#" className="hover:text-[#4a533f] transition-colors uppercase tracking-wider">Trainers</a></li>
                <li><a href="#" className="hover:text-[#4a533f] transition-colors uppercase tracking-wider">Pricing</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-[#e0d6c8] font-black uppercase tracking-widest mb-6">HQ Coordinates</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#4a533f] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#e0d6c8] font-bold uppercase tracking-wide">Base Camp</div>
                    <div className="text-[#8c867a] text-sm">Al Tawon Tiger 2 Tower<br/>Sharjah, UAE</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-[#4a533f] shrink-0" />
                  <div className="text-[#e0d6c8] font-bold">+971 542214525</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#2d2a25] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-[#5c5850] uppercase tracking-widest">
            <div>&copy; {new Date().getFullYear()} Desert Hawk Gym. All Rights Reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#8c867a] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#8c867a] transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
