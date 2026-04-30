import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Dumbbell, Zap, Target, Flame, Instagram, Twitter, Facebook, MapPin, Phone } from 'lucide-react';

export function NeonPredator() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      {/* Global CSS for Neon Effects */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');
        
        .font-cyber { font-family: 'Orbitron', sans-serif; }
        .font-hud { font-family: 'Rajdhani', sans-serif; }
        
        .neon-text-cyan {
          text-shadow: 0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 20px #00ffff;
        }
        .neon-text-magenta {
          text-shadow: 0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff;
        }
        
        .neon-box-cyan {
          box-shadow: 0 0 10px rgba(0, 255, 255, 0.5), inset 0 0 10px rgba(0, 255, 255, 0.2);
          border: 1px solid #00ffff;
        }
        .neon-box-magenta {
          box-shadow: 0 0 10px rgba(255, 0, 255, 0.5), inset 0 0 10px rgba(255, 0, 255, 0.2);
          border: 1px solid #ff00ff;
        }
        
        .glitch-hover:hover {
          animation: glitch-anim 0.3s linear infinite;
        }
        
        @keyframes glitch-anim {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }

        .scanline {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: linear-gradient(
            to bottom,
            rgba(255,255,255,0),
            rgba(255,255,255,0) 50%,
            rgba(0,0,0,0.2) 50%,
            rgba(0,0,0,0.2)
          );
          background-size: 100% 4px;
          pointer-events: none;
          z-index: 50;
          opacity: 0.3;
        }
      `}</style>

      <div className="scanline"></div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-[#050505]/80 backdrop-blur-md border-b border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-cyan-400" />
            <span className="font-cyber font-bold text-xl tracking-wider text-white uppercase">
              Desert <span className="text-cyan-400">Hawk</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-hud text-lg tracking-widest uppercase">
            <a href="#philosophy" className="text-gray-400 hover:text-cyan-400 transition-colors">Ethos</a>
            <a href="#programs" className="text-gray-400 hover:text-cyan-400 transition-colors">Programs</a>
            <a href="#trainers" className="text-gray-400 hover:text-cyan-400 transition-colors">Trainers</a>
            <a href="#pricing" className="text-gray-400 hover:text-cyan-400 transition-colors">Access</a>
          </div>
          <button className="neon-box-cyan px-6 py-2 font-cyber font-bold text-cyan-400 uppercase tracking-widest hover:bg-cyan-400 hover:text-black transition-all duration-300">
            Join Grid
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/neon-hero.png" 
            alt="Cyberpunk Gym" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-5xl px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-cyber text-6xl md:text-8xl font-black uppercase mb-6 tracking-tighter"
          >
            Upgrade Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500 neon-text-cyan">Hardware</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-hud text-xl md:text-3xl text-gray-300 mb-10 tracking-widest max-w-3xl mx-auto uppercase"
          >
            Welcome to the ultimate high-tech training facility. Push past your limits in the neon glow.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="group relative inline-flex items-center justify-center px-10 py-4 font-cyber font-bold text-xl uppercase tracking-widest text-black bg-cyan-400 overflow-hidden glitch-hover">
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
              <span className="relative flex items-center gap-2">
                Initialize Sequence <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="py-24 relative bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-4 py-1 neon-box-magenta mb-6 font-hud text-magenta-500 uppercase tracking-widest">
              System.Ethos
            </div>
            <h2 className="font-cyber text-4xl md:text-5xl font-bold uppercase mb-8">
              We Don't Just Train.<br/>
              <span className="text-magenta-500">We Override.</span>
            </h2>
            <p className="font-hud text-xl text-gray-400 leading-relaxed mb-8">
              Desert Hawk is not a standard gym. It is an enhancement facility. We combine brutal, raw physical exertion with a hyper-stimulating digital environment to force your body to adapt, evolve, and overcome. Leave your weak self offline.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center">
                <span className="font-cyber text-4xl text-cyan-400 font-bold mb-2">24/7</span>
                <span className="font-hud text-sm text-gray-500 uppercase tracking-widest">Uptime</span>
              </div>
              <div className="w-px h-12 bg-gray-800"></div>
              <div className="flex flex-col items-center">
                <span className="font-cyber text-4xl text-magenta-500 font-bold mb-2">100%</span>
                <span className="font-hud text-sm text-gray-500 uppercase tracking-widest">Intensity</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 blur-3xl rounded-full"></div>
            <div className="relative aspect-square neon-box-cyan bg-[#111] p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#00ffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              <div className="relative z-10 w-full h-full border border-gray-800 flex items-center justify-center bg-[#050505]/80 backdrop-blur-sm">
                <Zap className="w-32 h-32 text-cyan-400 opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-24 bg-[#050505] relative border-t border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-cyber text-4xl md:text-5xl font-bold uppercase mb-4 text-cyan-400">Available Protocols</h2>
            <p className="font-hud text-xl text-gray-400 uppercase tracking-widest">Select your enhancement vector</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Iron Forge", icon: Dumbbell, desc: "Raw strength protocol. Heavy mechanics. Lift to override.", color: "cyan" },
              { title: "Desert Conditioning", icon: Flame, desc: "High-heat endurance runs. Melt the fat. Expand lung capacity.", color: "magenta" },
              { title: "Combat Training", icon: Target, desc: "Tactical striking. Speed, precision, lethality. No respawns.", color: "cyan" },
              { title: "Power Hour", icon: Zap, desc: "60 minutes of uninterrupted max-output circuitry.", color: "magenta" }
            ].map((program, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className={`p-8 bg-[#0a0a0a] border-l-4 ${program.color === 'cyan' ? 'border-cyan-400 hover:neon-box-cyan' : 'border-magenta-500 hover:neon-box-magenta'} transition-all group`}
              >
                <program.icon className={`w-12 h-12 mb-6 ${program.color === 'cyan' ? 'text-cyan-400' : 'text-magenta-500'}`} />
                <h3 className="font-cyber text-2xl font-bold uppercase mb-4 group-hover:text-white text-gray-200">{program.title}</h3>
                <p className="font-hud text-lg text-gray-400">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section id="trainers" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16 border-b border-gray-800 pb-8">
            <div>
              <h2 className="font-cyber text-4xl md:text-5xl font-bold uppercase text-white">Grid Operatives</h2>
              <p className="font-hud text-xl text-magenta-500 mt-2 uppercase tracking-widest">Your guides to enhancement</p>
            </div>
            <div className="hidden md:block font-hud text-gray-600 uppercase tracking-widest">
              [ Authorization Level: High ]
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Wassim Hassan", role: "Combat Specialist", stat: "Striking 99" },
              { name: "Elena Reyes", role: "Strength Architect", stat: "Power 95" },
              { name: "Marcus Thorne", role: "Endurance Leader", stat: "Stamina 98" }
            ].map((trainer, idx) => (
              <div key={idx} className="relative group overflow-hidden bg-[#111]">
                <div className="aspect-[3/4] relative grayscale group-hover:grayscale-0 transition-all duration-500">
                  <div className="absolute inset-0 bg-[#00ffff]/10 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity"></div>
                  {/* Mock image placeholder via CSS pattern since we can't use external URLs */}
                  <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center border border-gray-800 relative">
                     <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}></div>
                     <span className="font-hud text-gray-700 text-6xl font-bold absolute z-0 opacity-20">0{idx+1}</span>
                  </div>
                </div>
                <div className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <h3 className="font-cyber text-xl font-bold uppercase text-cyan-400 mb-1">{trainer.name}</h3>
                  <p className="font-hud text-sm text-gray-400 uppercase tracking-widest mb-4">{trainer.role}</p>
                  <div className="flex items-center justify-between border-t border-gray-800 pt-4">
                    <span className="font-hud text-xs text-magenta-500 uppercase">{trainer.stat}</span>
                    <button className="text-white hover:text-cyan-400"><ChevronRight className="w-5 h-5" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-cyber text-4xl md:text-5xl font-bold uppercase mb-4 text-white">Access Tiers</h2>
            <p className="font-hud text-xl text-cyan-400 uppercase tracking-widest">Select your permission level</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Standard", price: "299", color: "gray", features: ["24/7 Grid Access", "Basic Equipment", "Locker Access", "1 Intro Class"] },
              { name: "Pro", price: "499", color: "cyan", popular: true, features: ["Everything in Standard", "Unlimited Classes", "Recovery Zone Access", "Monthly Body Scan"] },
              { name: "Elite", price: "899", color: "magenta", features: ["Everything in Pro", "Personal Protocol Design", "Private Locker", "Priority Booking", "Guest Pass (2/mo)"] }
            ].map((tier, idx) => (
              <div 
                key={idx} 
                className={`relative bg-[#0a0a0a] p-8 border ${
                  tier.color === 'cyan' ? 'border-cyan-400 neon-box-cyan transform md:-translate-y-4' : 
                  tier.color === 'magenta' ? 'border-magenta-500' : 'border-gray-800'
                } flex flex-col`}
              >
                {tier.popular && (
                  <div className="absolute top-0 right-0 bg-cyan-400 text-black font-hud text-xs font-bold uppercase tracking-widest px-3 py-1">
                    Recommended
                  </div>
                )}
                <h3 className={`font-cyber text-2xl font-bold uppercase mb-2 ${
                  tier.color === 'cyan' ? 'text-cyan-400' : 
                  tier.color === 'magenta' ? 'text-magenta-500' : 'text-gray-300'
                }`}>{tier.name}</h3>
                <div className="flex items-baseline gap-2 mb-8 border-b border-gray-800 pb-8">
                  <span className="font-cyber text-4xl font-bold text-white">AED {tier.price}</span>
                  <span className="font-hud text-gray-500 uppercase">/mo</span>
                </div>
                <ul className="flex-1 space-y-4 mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 font-hud text-lg text-gray-300">
                      <Zap className={`w-5 h-5 shrink-0 mt-0.5 ${
                        tier.color === 'cyan' ? 'text-cyan-400' : 
                        tier.color === 'magenta' ? 'text-magenta-500' : 'text-gray-600'
                      }`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 font-cyber font-bold uppercase tracking-widest transition-all ${
                  tier.color === 'cyan' ? 'bg-cyan-400 text-black hover:bg-white' : 
                  tier.color === 'magenta' ? 'bg-magenta-500 text-black hover:bg-white' : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}>
                  Select Tier
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer className="bg-[#0a0a0a] border-t border-gray-900 pt-16 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .3) 25%, rgba(255, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .3) 75%, rgba(255, 255, 255, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .3) 25%, rgba(255, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .3) 75%, rgba(255, 255, 255, .3) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <Zap className="w-10 h-10 text-cyan-400" />
              <span className="font-cyber font-bold text-3xl tracking-wider text-white uppercase">
                Desert <span className="text-cyan-400">Hawk</span>
              </span>
            </div>
            <p className="font-hud text-xl text-gray-400 max-w-md mb-8">
              Establish connection. Visit our main terminal to begin your upgrade sequence.
            </p>
            <div className="space-y-4 font-hud text-lg text-gray-300">
              <div className="flex items-center gap-4">
                <MapPin className="text-magenta-500 w-6 h-6" />
                <span>Al Tawon Tiger 2 Tower, Level 0</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-magenta-500 w-6 h-6" />
                <span>+971 54 221 4525</span>
              </div>
            </div>
          </div>
          <div className="flex md:justify-end items-end">
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-12 h-12 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all group">
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-12 h-12 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all group">
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between font-hud text-sm text-gray-600 uppercase tracking-widest relative z-10">
          <p>&copy; {new Date().getFullYear()} Desert Hawk System. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-cyan-400">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400">Privacy Protocol</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
