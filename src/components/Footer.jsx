import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ArrowUp, Sparkles } from 'lucide-react';

export default function Footer({ onOpenInquiry }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-[#050506] border-t border-white/10 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12 overflow-hidden">
      {/* Radial Gold Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[200px] sm:h-[300px] bg-[#c5a059]/5 rounded-full blur-[120px] sm:blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Footer Banner Call-to-Action */}
        <div className="glass-panel-gold rounded-3xl p-6 sm:p-14 mb-10 sm:mb-16 lg:mb-20 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 border border-[#c5a059]/30">
          <div>
            <span className="text-[10px] sm:text-xs uppercase font-bold tracking-[0.25em] text-[#c5a059] mb-2 block">
              78+ Years of Nation-Building & Enterprise
            </span>
            <h3 className="font-heading text-2xl sm:text-4xl lg:text-5xl text-white font-light leading-tight">
              READY TO EXPERIENCE <br />
              <span className="font-italic text-[#c5a059]">THE MUREC COLLECTION?</span>
            </h3>
          </div>

          <button onClick={onOpenInquiry} className="btn-rotation-border shrink-0 w-full sm:w-auto">
            <div className="btn-rotation-border-inner text-xs px-6 sm:px-8 py-3 sm:py-4 w-full justify-center">
              <Sparkles className="w-4 h-4 text-[#c5a059]" />
              <span>Schedule Private Visit</span>
            </div>
          </button>
        </div>

        {/* Core Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 mb-10 sm:mb-16 pb-10 sm:pb-16 border-b border-white/10">
          {/* Brand & Tagline Column */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <a href="#hero" className="inline-block">
              <span className="font-display font-bold text-2xl sm:text-3xl tracking-[0.3em] uppercase gold-shimmer">
                MUREC
              </span>
              <div className="text-[9px] uppercase tracking-[0.4em] text-white/50">
                Madhusudan Collection
              </div>
            </a>
            <p className="text-xs text-white/60 leading-relaxed font-light max-w-sm">
              Madhusudan Urban Real Estate Collection offers luxury apartments with premium amenities, modern architectural design, IGBC sustainability, and prime urban locations.
            </p>
            <div className="flex space-x-3 text-xs text-[#c5a059]">
              <span className="px-3 py-1 rounded-full glass-panel border border-[#c5a059]/30">
                Est. 1948
              </span>
              <span className="px-3 py-1 rounded-full glass-panel border border-[#c5a059]/30">
                78+ Years
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c5a059]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#hero" className="hover:text-[#c5a059] transition-colors">Home</a></li>
              <li><a href="#legacy" className="hover:text-[#c5a059] transition-colors">Our Legacy</a></li>
              <li><a href="#principles" className="hover:text-[#c5a059] transition-colors">Principles</a></li>
              <li><a href="#collection" className="hover:text-[#c5a059] transition-colors">MUREC Collection</a></li>
              <li><a href="#sustainability" className="hover:text-[#c5a059] transition-colors">IGBC Design</a></li>
            </ul>
          </div>

          {/* Corporate Address */}
          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c5a059]">
              Corporate Office & Headquarters
            </h4>
            <div className="space-y-3 text-xs text-white/70">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <span>Madhusudan, 2nd Floor, Riana Towers, 51-52, Noida Sector 136, Uttar Pradesh - 201301</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#c5a059] shrink-0" />
                <a href="mailto:info@murec.com" className="hover:text-[#c5a059] transition-colors">info@murec.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#c5a059] shrink-0" />
                <a href="tel:+919717773229" className="hover:text-[#c5a059] transition-colors">+91 97177 73229</a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="p-4 sm:p-6 rounded-2xl glass-panel text-[10px] text-white/40 leading-relaxed mb-8 sm:mb-10 border border-white/5">
          <div className="font-bold text-white/60 mb-1 uppercase tracking-wider">Legal Disclaimer & Verification</div>
          This website is purely conceptual and not a legal document. All layouts, specifications, amenities, and visuals are subject to change as may be decided by MUREC or the competent authority. No information herein shall be construed as an offer, solicitation, or invitation to purchase. Interested parties are requested to verify all details, including approvals, specifications, and prices, directly with MUREC before making any commitments.
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3 sm:space-x-4 flex-wrap justify-center sm:justify-start gap-y-2">
            <span>Copyright © 2026 MUREC. All Rights Reserved.</span>
            <span>•</span>
            <a href="#privacy" className="hover:text-[#c5a059] transition-colors">Privacy Policy</a>
            <span>•</span>
            <span>Powered by Propacity</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-4 py-2 rounded-full glass-panel hover:border-[#c5a059] text-white/80 hover:text-[#c5a059] transition-all shrink-0"
          >
            <span className="text-[10px] uppercase font-bold tracking-widest">Back To Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
