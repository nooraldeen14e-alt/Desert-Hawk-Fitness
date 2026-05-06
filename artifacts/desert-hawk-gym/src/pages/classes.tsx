import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import facility2 from "@/assets/images/facility-2.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

type ClassEntry = {
  time: string;
  name: string;
  duration: string;
  trainer: string;
  intensity: "Low" | "Medium" | "High" | "Extreme";
  audience?: string;
};

type DayName =
  | "Saturday"
  | "Sunday"
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday";

const days: DayName[] = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

const swimMen = (time: string): ClassEntry => ({
  time,
  name: "Swimming Pool — Gents",
  duration: "60 Min",
  trainer: "Khodor",
  intensity: "Medium",
  audience: "Gents Only",
});
const swimKids = (time: string): ClassEntry => ({
  time,
  name: "Swimming Pool — Kids",
  duration: "60 Min",
  trainer: "Sahar",
  intensity: "Low",
  audience: "Kids",
});
const swimLadies = (time: string): ClassEntry => ({
  time,
  name: "Swimming Pool — Ladies",
  duration: "60 Min",
  trainer: "Sahar",
  intensity: "Medium",
  audience: "Ladies Only",
});
const karate: ClassEntry = {
  time: "6:00 PM",
  name: "Karate",
  duration: "60 Min",
  trainer: "Khodor",
  intensity: "High",
};

const schedule: Record<DayName, ClassEntry[]> = {
  Saturday: [swimMen("3:00 PM"), swimMen("4:00 PM")],
  Sunday: [
    swimMen("4:00 PM"),
    swimMen("5:00 PM"),
    karate,
    swimKids("6:00 PM"),
    swimKids("7:00 PM"),
    swimLadies("8:00 PM"),
  ],
  Monday: [swimMen("4:00 PM"), swimMen("5:00 PM")],
  Tuesday: [
    swimMen("4:00 PM"),
    swimMen("5:00 PM"),
    karate,
    swimKids("6:00 PM"),
    swimKids("7:00 PM"),
    swimLadies("8:00 PM"),
  ],
  Wednesday: [swimMen("4:00 PM"), swimMen("5:00 PM")],
  Thursday: [
    swimMen("4:00 PM"),
    swimMen("5:00 PM"),
    karate,
    swimKids("6:00 PM"),
    swimKids("7:00 PM"),
    swimLadies("8:00 PM"),
  ],
  Friday: [],
};

export default function Classes() {
  const [activeDay, setActiveDay] = React.useState<DayName>("Saturday");
  const todays = schedule[activeDay];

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
            Weekly Schedule
          </motion.p>
        </div>
      </section>

      {/* SCHEDULE SECTION */}
      <section className="py-20 px-6 md:px-12 bg-background relative">
        <div className="max-w-7xl mx-auto">
          {/* Days Navigation */}
          <div className="flex gap-4 mb-16 border-b border-border pb-6 overflow-x-auto scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`text-xl font-display uppercase tracking-wider transition-colors duration-300 shrink-0 ${
                  activeDay === day ? "text-primary" : "text-gray-600 hover:text-white"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Schedule List */}
          {todays.length === 0 ? (
            <motion.div
              key={activeDay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="border border-border bg-secondary p-12 text-center"
            >
              <h3 className="text-3xl md:text-4xl font-display uppercase text-white mb-3">
                Rest Day
              </h3>
              <p className="text-gray-400 font-sans text-lg">
                No scheduled classes on {activeDay}. Open gym still available for members.
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {todays.map((cls, i) => (
                <motion.div
                  key={`${activeDay}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="group flex flex-col md:flex-row items-start md:items-center justify-between border border-border p-6 md:p-8 bg-secondary hover:border-primary transition-colors duration-300"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-16 w-full md:w-auto mb-6 md:mb-0">
                    <div className="text-3xl md:text-5xl font-display text-primary whitespace-nowrap min-w-[180px]">
                      {cls.time}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-2xl md:text-4xl font-display uppercase text-white group-hover:text-primary transition-colors">
                          {cls.name}
                        </h3>
                        {cls.audience && (
                          <span
                            className={`inline-block px-3 py-1.5 font-display text-xs md:text-sm uppercase tracking-widest font-bold ${
                              cls.audience === "Ladies Only"
                                ? "bg-pink-500 text-black"
                                : cls.audience === "Gents Only"
                                ? "bg-primary text-black"
                                : "bg-blue-400 text-black"
                            }`}
                          >
                            {cls.audience}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm font-sans text-gray-400 uppercase tracking-wider font-semibold">
                        <span>{cls.duration}</span>
                        <span className="text-gray-600">•</span>
                        <span>Coach {cls.trainer}</span>
                        <span className="text-gray-600">•</span>
                        <span
                          className={
                            cls.intensity === "Extreme"
                              ? "text-red-500"
                              : cls.intensity === "High"
                              ? "text-orange-500"
                              : cls.intensity === "Medium"
                              ? "text-yellow-500"
                              : "text-green-500"
                          }
                        >
                          {cls.intensity} Intensity
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link href="/contact" className="w-full md:w-auto">
                    <Button className="rounded-none bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-black font-display text-xl tracking-widest px-8 py-6 uppercase transition-all duration-300 shrink-0 w-full md:w-auto">
                      Details
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Boxing note */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-12 border-l-4 border-primary bg-secondary p-6 md:p-8"
          >
            <h3 className="text-2xl font-display uppercase text-white mb-2">
              Boxing <span className="text-primary">— By Appointment</span>
            </h3>
            <p className="text-gray-400 font-sans">
              Boxing sessions are arranged directly with the coach. Contact us to book your slot.
            </p>
          </motion.div>

          {/* Intro & CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-24 text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-display uppercase text-white mb-6">
              Open Gym <span className="text-primary">Always Available</span>
            </h2>
            <p className="text-gray-400 font-sans text-lg mb-10 leading-relaxed">
              When classes aren't running, the floor is yours. Our facility is accessible to members for autonomous training. No excuses.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-none bg-primary text-black hover:bg-white font-display text-2xl tracking-widest px-12 py-8 uppercase transition-all duration-300">
                Get Your Pass
              </Button>
            </Link>
          </motion.div>

        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
