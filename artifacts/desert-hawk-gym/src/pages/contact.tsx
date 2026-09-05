import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Loader2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function Contact() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const isNetlifyForms = import.meta.env.VITE_NETLIFY_FORMS === "true";
      const res = isNetlifyForms
        ? await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              "form-name": "contact",
              ...form,
              "bot-field": "",
            }).toString(),
          })
        : await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send message");
      }
      toast({
        title: "Message Sent",
        description: "We got it. Expect a reply soon. Keep training.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (err: any) {
      toast({
        title: "Couldn't Send Message",
        description: err.message || "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-white">
      <SiteNav />

      {/* HEADER SECTION */}
      <section className="relative pt-28 pb-10 md:pt-40 md:pb-20 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-[8rem] leading-none font-display uppercase tracking-tighter text-white mb-6"
          >
            Enter the <span className="text-primary italic">Fire</span>
          </motion.h1>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-12 px-6 md:px-12 bg-background relative z-10 mb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Contact Info & Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col gap-12"
          >
            <div>
              <h2 className="text-4xl font-display uppercase text-white mb-8">Reach Out</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">Location</h4>
                    <p className="text-gray-400 font-sans">Tiger 1 Building<br/>Al Taawun St, Sharjah<br/>UAE</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">Phone</h4>
                    <a href="tel:+971542214525" className="text-gray-400 font-sans hover:text-primary transition-colors">+971 54 221 4525</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">Email</h4>
                    <a href="mailto:deserthawkprowassim@gmail.com" className="text-gray-400 font-sans hover:text-primary transition-colors">deserthawkprowassim@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">Hours</h4>
                    <p className="text-gray-400 font-sans">
                      Saturday – Thursday<br />
                      05:00 AM – 02:00 AM<br />
                      Friday<br />
                      04:00 PM – 12:00 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaWhatsapp className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="text-white font-sans font-bold uppercase tracking-wider text-sm mb-2">WhatsApp</h4>
                    <Button
                      asChild
                      className="rounded-none bg-primary text-black hover:bg-white font-display tracking-widest uppercase px-4 py-2 h-auto min-h-0"
                    >
                      <a
                        href="https://wa.me/971542214525"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Message Us
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary p-8 border border-border">
              <h3 className="text-2xl font-display uppercase text-white mb-6">Drop a Line</h3>
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="bot-field" value="" />
                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase tracking-widest text-gray-400">Name</label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    disabled={submitting}
                    className="bg-background border-border text-white rounded-none focus-visible:ring-primary h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase tracking-widest text-gray-400">Email</label>
                  <Input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    disabled={submitting}
                    className="bg-background border-border text-white rounded-none focus-visible:ring-primary h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase tracking-widest text-gray-400">Message</label>
                  <Textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    disabled={submitting}
                    className="bg-background border-border text-white rounded-none focus-visible:ring-primary min-h-[120px]"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-none bg-primary text-black hover:bg-white font-display text-xl tracking-widest uppercase py-6 disabled:opacity-60"
                >
                  {submitting ? (
                    <span className="inline-flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending…
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-full min-h-[500px] border border-border relative group overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none border-2 border-primary translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            <iframe 
              src="https://www.google.com/maps?q=Tiger+1+Building+Al+Taawun+St+Sharjah&output=embed" 
              className="w-full h-full grayscale contrast-125 opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Custom orange pin overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center" style={{ paddingBottom: '8%' }}>
              <div className="flex flex-col items-center">
                <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}>
                  <path d="M18 0C8.059 0 0 8.059 0 18c0 13.5 18 26 18 26S36 31.5 36 18C36 8.059 27.941 0 18 0z" fill="#F97316"/>
                  <circle cx="18" cy="18" r="7" fill="white"/>
                </svg>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
