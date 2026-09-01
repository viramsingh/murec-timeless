import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, MapPin, Globe, Phone, Mail, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenInquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Noida Sector 136');
  const [selectedLang, setSelectedLang] = useState('EN');
  const [locationDropdown, setLocationDropdown] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Our Legacy', href: '#legacy' },
    { name: 'Principles', href: '#principles' },
    { name: 'MUREC Collection', href: '#collection' },
    { name: 'IGBC Sustainability', href: '#sustainability' },
    { name: 'Partner Vision', href: '#partners' },
    { name: 'Get In Touch', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-2.5 sm:py-3 bg-[#070708]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl'
            : 'py-3.5 sm:py-5 bg-gradient-to-b from-[#070708]/95 via-[#070708]/60 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Left Controls */}
          <div className="flex items-center space-x-2 shrink-0">
            {/* Menu Toggle Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="group flex items-center space-x-1.5 sm:space-x-2.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full border border-white/10 hover:border-[#c5a059]/50 bg-white/[0.03] hover:bg-white/[0.07] transition-all duration-300"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#c5a059] group-hover:rotate-90 transition-transform duration-300" />
              <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-white/90 group-hover:text-[#e6c278]">
                Menu
              </span>
            </button>

            {/* Location Switcher Dropdown */}
            <div className="relative hidden lg:block">
              <button
                onClick={() => setLocationDropdown(!locationDropdown)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] text-xs text-white/80 transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-[#c5a059]" />
                <span className="text-[11px] uppercase tracking-wider">{selectedLocation}</span>
                <ChevronDown className="w-3 h-3 text-white/40" />
              </button>

              <AnimatePresence>
                {locationDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-48 py-2 glass-panel-gold rounded-xl shadow-2xl z-50 overflow-hidden"
                  >
                    {['Noida Sector 136', 'Gurugram DLF', 'South Delhi'].map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setSelectedLocation(loc);
                          setLocationDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                          selectedLocation === loc
                            ? 'text-[#c5a059] font-bold bg-white/5'
                            : 'text-white/70 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language Switcher Dropdown */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setLangDropdown(!langDropdown)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] text-xs text-white/80 transition-all"
              >
                <Globe className="w-3.5 h-3.5 text-[#c5a059]" />
                <span className="text-[11px] font-bold tracking-wider">{selectedLang}</span>
              </button>

              <AnimatePresence>
                {langDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-24 py-1 glass-panel-gold rounded-xl shadow-2xl z-50"
                  >
                    {['EN', 'HI'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setSelectedLang(lang);
                          setLangDropdown(false);
                        }}
                        className={`w-full text-center px-3 py-1.5 text-xs transition-colors ${
                          selectedLang === lang
                            ? 'text-[#c5a059] font-bold bg-white/5'
                            : 'text-white/70 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {lang === 'EN' ? 'English' : 'हिंदी'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center Brand Logo */}
          <a href="#hero" className="flex flex-col items-center group shrink text-center">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#c5a059] shadow-[0_0_10px_#c5a059]" />
              <span className="font-display font-bold text-lg sm:text-2xl md:text-3xl tracking-[0.2em] sm:tracking-[0.3em] uppercase gold-shimmer">
                MUREC
              </span>
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#c5a059] shadow-[0_0_10px_#c5a059]" />
            </div>
            <span className="text-[7px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.4em] text-white/50 group-hover:text-[#c5a059]/80 transition-colors whitespace-nowrap">
              Madhusudan Collection
            </span>
          </a>

          {/* Right Action Button - Fixed Mobile Overlap */}
          <div className="flex items-center space-x-2 shrink-0">
            <button onClick={onOpenInquiry} className="btn-rotation-border shrink-0">
              <div className="btn-rotation-border-inner px-2.5 sm:px-6 py-1.5 sm:py-2 text-[10px] sm:text-xs">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#c5a059] shrink-0" />
                <span className="hidden sm:inline">Schedule Visit</span>
                <span className="sm:hidden font-bold">Visit</span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#070708]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-12 border-l border-white/10 overflow-y-auto"
          >
            {/* Top Bar of Menu */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xs uppercase tracking-[0.2em] text-[#c5a059] font-bold">
                  MUREC Navigation
                </span>
                <span className="text-white/30">|</span>
                <span className="text-xs text-white/50">Est. 1948</span>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2.5 rounded-full border border-white/20 hover:border-[#c5a059] bg-white/5 text-white hover:text-[#c5a059] transition-all"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="my-auto grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full py-6">
              <div className="space-y-3 sm:space-y-4">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="group flex items-center justify-between py-2 border-b border-white/10 hover:border-[#c5a059]/60 transition-all"
                  >
                    <span className="font-heading text-2xl sm:text-4xl text-white/80 group-hover:text-[#e6c278] group-hover:pl-3 transition-all duration-300">
                      {link.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/30 group-hover:text-[#c5a059] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </motion.a>
                ))}
              </div>

              {/* Sidebar Info in Menu */}
              <div className="glass-panel-gold p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-bold mb-3">
                    78+ Years of Legacy
                  </h4>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Guided by principles of perseverance, integrity, and nation-building. Quality before profit, trust before everything.
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/10 pt-6">
                  <div className="flex items-center space-x-3 text-xs text-white/80">
                    <Phone className="w-4 h-4 text-[#c5a059]" />
                    <span>+91 97177 73229</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-white/80">
                    <Mail className="w-4 h-4 text-[#c5a059]" />
                    <span>info@murec.com</span>
                  </div>
                  <div className="flex items-start space-x-3 text-xs text-white/60">
                    <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                    <span>Madhusudan, 2nd Floor, Riana Towers, Noida Sec 136</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full btn-rotation-border"
                >
                  <div className="btn-rotation-border-inner w-full justify-center text-xs py-2.5">
                    <span>Reserve Residence</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 border-t border-white/10 pt-4 sm:pt-6">
              <span>© 2026 MUREC — Madhusudan Urban Real Estate Collection</span>
              <div className="flex space-x-6 mt-3 sm:mt-0">
                <a href="#legacy" className="hover:text-[#c5a059] transition-colors">Legacy</a>
                <a href="#principles" className="hover:text-[#c5a059] transition-colors">Principles</a>
                <a href="#sustainability" className="hover:text-[#c5a059] transition-colors">IGBC Design</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
