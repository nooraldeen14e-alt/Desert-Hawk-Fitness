import React from "react";
import { motion } from "framer-motion";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import trainer1 from "@/assets/images/trainer-wassim.jpg";
import trainer2 from "@/assets/images/trainer-elena.jpg";
import trainer3 from "@/assets/images/trainer-marcus.jpg";
import trainer4 from "@/assets/images/trainer-4.png";
import trainer5 from "@/assets/images/trainer-khodor.jpg";
import trainer6 from "@/assets/images/trainer-mohammad.jpg";
import mohammadBoxingVideo from "@/assets/videos/mohammad-boxing.mp4";
import gymActionVideo from "@/assets/videos/gym-action.mp4";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const trainers = [
  {
    name: "Wassim Hassan",
    role: "Owner / Head Coach",
    img: trainer1,
    bio: "The man who built Desert Hawk from the ground up. IFBB Thailand Pro Overall champion and Mr. Olympia Amateur Overall winner. Wassim coaches in person across Dubai and runs an online programming roster for athletes worldwide. No shortcuts. Just results.",
    specialties: ["Bodybuilding", "Contest Prep", "Online Coaching"],
    certs: "IFBB Thailand Pro Overall · Mr. Olympia Amateur Overall · Personal Trainer (Dubai) · Online Coach"
  },
  {
    name: "Moaiad",
    role: "Personal & Private Coach",
    img: trainer2,
    bio: "One-on-one focus, zero distractions. Moaiad is a certified professional coach running personal and private sessions tailored to each client, whether you're building serious size, cutting hard, or training in total privacy. Every program is built around you.",
    specialties: ["Personal Training", "Private Coaching", "Custom Programs"],
    certs: "Certified Professional Coach · Personal Training License",
    availability: "8:00 AM – 5:00 PM"
  },
  {
    name: "Mohammad Malla",
    role: "Personal & Private Coach",
    img: trainer3,
    bio: "Sharp eye, no compromises. Mohammad is a certified professional coach who works with clients privately and one-on-one, dialing in technique, structure, and discipline. Whether you're a beginner finding your footing or chasing a stage, he builds the plan around your goal.",
    specialties: ["Personal Training", "Private Coaching", "Custom Programs"],
    certs: "Certified Professional Coach · Personal Training License",
    availability: "5:00 PM – 2:00 AM"
  },
  {
    name: "Khodor",
    role: "Karate · CrossFit · Swimming",
    img: trainer5,
    bio: "Three disciplines, one relentless coach. Khodor trains clients in karate, CrossFit, and swimming, blending striking technique, full-body conditioning, and water-based endurance into one complete athlete. Whether you want to fight, lift, or swim, he'll get you there.",
    specialties: ["Karate", "CrossFit", "Swimming Lessons"],
    certs: "Certified Karate Instructor · CrossFit Coach · Certified Swimming Instructor"
  },
  {
    name: "Yanal",
    role: "Ladies Coach",
    img: trainer4,
    bio: "Built for women, by a woman who knows what it takes. Yanal coaches female clients with patience, precision, and zero judgement, helping them build real strength, sculpt their physique, and own every rep with confidence.",
    specialties: ["Women's Strength", "Toning & Sculpting", "Confidence Coaching"],
    certs: "Certified Personal Trainer · Women's Fitness Specialist",
    availability: "9:00 AM – 1:00 PM  ·  6:00 PM – 10:00 PM"
  },
  {
    name: "Mohammad",
    role: "Boxing Coach",
    img: trainer6,
    bio: "14× World Champion in Syria. Power, precision, and pure intensity. Mohammad brings championship-level boxing experience to every session, coaching fighters and beginners alike. From your first jab to your hundredth round, he's already been where you're trying to go.",
    specialties: ["Boxing", "Sparring", "Pad Work"],
    certs: "14× World Champion (Syria) · Certified Boxing Coach",
    video: mohammadBoxingVideo,
    videoLabel: "In Action"
  }
];

export default function Trainers() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      <SiteNav />

      {/* HEADER SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-20 bg-secondary">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.15),transparent_50%)]" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-[8rem] leading-none font-display uppercase tracking-tighter text-white mb-6"
          >
            The <span className="text-primary italic">Coaches</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 font-sans text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed"
          >
            Meet the predators of Desert Hawk. Elite specialists forged in the fire of discipline.
          </motion.p>
        </div>
      </section>

      {/* FEATURED GYM VIDEO */}
      <section className="py-16 px-6 md:px-12 bg-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden border border-border bg-black"
          >
            <video
              src={gymActionVideo}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto object-cover max-h-[700px]"
            />
            <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white font-sans font-bold uppercase tracking-wider text-xs pointer-events-none z-10">
              Inside Desert Hawk
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* ROSTER SECTION */}
      <section className="py-24 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col gap-32">
          {trainers.map((trainer, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2 relative group">
                <div className="relative h-[600px] overflow-hidden border border-border">
                  <img 
                    src={trainer.img} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>
                {trainer.video && (
                  <div className="mt-6 relative overflow-hidden border border-border">
                    <video
                      src={trainer.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white font-sans font-bold uppercase tracking-wider text-xs pointer-events-none">
                      {trainer.videoLabel ?? "In Action"}
                    </div>
                  </div>
                )}
                {/* Decorative Elements */}
                <div className="absolute -bottom-6 -right-6 text-8xl font-display text-primary opacity-20 pointer-events-none">
                  0{i + 1}
                </div>
              </div>

              {/* Info */}
              <div className="w-full md:w-1/2 flex flex-col">
                <h4 className="text-primary font-sans font-bold uppercase tracking-[0.2em] mb-4">
                  {trainer.role}
                </h4>
                <h2 className="text-5xl md:text-7xl font-display uppercase text-white mb-8">
                  {trainer.name}
                </h2>
                <p className="text-gray-400 font-sans text-lg mb-8 leading-relaxed">
                  {trainer.bio}
                </p>
                
                <div className="mb-8">
                  <h5 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-4">Specialties</h5>
                  <div className="flex flex-wrap gap-3">
                    {trainer.specialties.map((spec, j) => (
                      <span key={j} className="px-4 py-2 bg-secondary border border-border text-gray-300 font-sans text-sm uppercase tracking-wider">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">Credentials</h5>
                  <p className="text-gray-500 font-sans">{trainer.certs}</p>
                </div>

                {trainer.availability && (
                  <div className="mt-8 border-l-2 border-primary pl-4">
                    <h5 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">Availability</h5>
                    <p className="text-primary font-sans font-semibold tracking-wide">{trainer.availability}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
