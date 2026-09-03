import React from "react";
import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Youtube } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function SiteFooter() {
  return (
    <footer className="bg-black border-t border-border">

      {/* FOOTER LINKS */}
      <div className="pt-16 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="text-4xl font-display uppercase tracking-widest flex items-center gap-2 mb-6 text-white">
              <span className="text-primary">Desert</span>
              <span>Hawk</span>
            </div>
            {/* Small map box */}
            <div className="rounded-lg overflow-hidden border border-border w-full max-w-sm">
              <iframe
                src="https://maps.google.com/maps?q=Tiger+1+Building+Al+Taawun+St+Sharjah+UAE&output=embed&z=16"
                width="100%"
                height="180"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Desert Hawk Gym Location"
              />
              <a
                href="https://maps.app.goo.gl/gEFLpbJidXHWwvNy5"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-secondary px-3 py-2 text-gray-400 hover:text-primary transition-colors font-sans text-xs"
              >
                <MapPin className="w-3 h-3 text-primary shrink-0" />
                Tiger 1 Building, Al Taawun St, Sharjah
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 font-sans text-gray-400">
              <li className="flex items-center"><MapPin className="w-4 h-4 mr-3 text-primary shrink-0" /> Tiger 1 Building, Al Taawun St, Sharjah</li>
              <li className="flex items-center"><Phone className="w-4 h-4 mr-3 text-primary shrink-0" /> +971 54 221 4525</li>
              <li className="flex items-center"><Mail className="w-4 h-4 mr-3 text-primary shrink-0" /> deserthawkprowassim@gmail.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-6">Socials</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/deserthawkgym?igsh=MXBwOWRjb29oMDAwcA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@Wassim_Hassan" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://wa.me/971542214525" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 border border-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                <FaWhatsapp className="w-5 h-5" />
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
