import React from "react";
import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-black border-t border-border">

      {/* MAP STRIP */}
      <div className="w-full">
        <iframe
          src="https://maps.google.com/maps?q=Tiger+Building+Al+Taawun+St+Sharjah+UAE&output=embed&z=16"
          width="100%"
          height="320"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Desert Hawk Gym Location"
        />
        <div className="bg-secondary px-6 md:px-12 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2 text-gray-400 font-sans text-sm">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            Tiger Building, Al Taawun St, Sharjah, UAE — Daily 5:00 AM – 1:30 AM
          </div>
          <a
            href="https://maps.app.goo.gl/gEFLpbJidXHWwvNy5"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-sans text-sm font-bold uppercase tracking-widest hover:underline shrink-0"
          >
            Get Directions →
          </a>
        </div>
      </div>

      {/* FOOTER LINKS */}
      <div className="pt-16 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="text-4xl font-display uppercase tracking-widest flex items-center gap-2 mb-6 text-white">
              <span className="text-primary">Desert</span>
              <span>Hawk</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 font-sans text-gray-400">
              <li className="flex items-center"><MapPin className="w-4 h-4 mr-3 text-primary shrink-0" /> Tiger Building, Al Taawun St, Sharjah</li>
              <li className="flex items-center"><Phone className="w-4 h-4 mr-3 text-primary shrink-0" /> +971 54 221 4525</li>
              <li className="flex items-center"><Mail className="w-4 h-4 mr-3 text-primary shrink-0" /> sweat@deserthawk.fit</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-6">Socials</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/deserthawkgym?igsh=MXBwOWRjb29oMDAwcA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm font-sans">
          <p>&copy; {new Date().getFullYear()} Desert Hawk Gym. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
