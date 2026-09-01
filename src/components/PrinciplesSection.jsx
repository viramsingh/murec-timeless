import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Gem, Eye, Cpu, ArrowUpRight } from 'lucide-react';

export default function PrinciplesSection({ onOpenInquiry }) {
  const [hoveredCard, setHoveredCard] = useState(null);

  const principles = [
    {
      id: 'trust',
      icon: ShieldCheck,
      number: '01',
      title: 'Building Trust',
      tagline: 'Foundational Pillar',
      description: 'Every commitment is etched in unyielding integrity. For 78+ years, our word is our bond—ensuring absolute peace of mind for every homeowner and investor.',
      details: ['Zero legal ambiguities', '100% on-time delivery record', 'Transparent escrow accounting'],
    },
    {
      id: 'quality',
      icon: Gem,
      number: '02',
      title: 'Delivering Quality',
      tagline: 'Craftsmanship Standard',
      description: 'We prioritize enduring architectural excellence over immediate profits. From acoustic insulation to high-grade steel reinforcement, quality governs every brick.',
      details: ['Double-glazed low-E glass facade', 'Italian marble lobbies', 'Acoustic soundproof walls'],
    },
    {
      id: 'transparency',
      icon: Eye,
      number: '03',
      title: 'Practicing Transparency',
      tagline: 'Open Operations',
      description: 'Complete clarity in specifications, IGBC environmental audits, pricing structures, and progress milestones without fine print or hidden fees.',
      details: ['Real-time digital construction portal', 'IGBC green compliance audit', 'Detailed breakdown of materials'],
    },
    {
      id: 'innovation',
      icon: Cpu,
      number: '04',
      title: 'Embracing Innovation',
      tagline: 'Future Ready',
      description: 'Integrating modern high-rise engineering, smart home automation, rainwater harvesters, and solar kinetic shading into contemporary living spaces.',
      details: ['EV charging infrastructure', 'AI energy optimization', 'Smart touchless access control'],
    },
  ];

  return (
    <section id="principles" className="relative py-12 sm:py-16 lg:py-24 bg-[#070708] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-[#c5a059]/5 rounded-full blur-[140px] sm:blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-[#c5a059] font-bold mb-3">
            <span className="w-8 h-[1px] bg-[#c5a059]" />
            <span>Guiding Philosophy</span>
            <span className="w-8 h-[1px] bg-[#c5a059]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl text-white font-light leading-tight">
            LIVING BY <span className="font-italic text-[#c5a059]">PRINCIPLES</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-white/70 font-light leading-relaxed px-2">
            MUREC is guided by values that shape every decision—building trust, delivering quality, practicing transparency, and embracing innovation as the foundation of everything we create.
          </p>
        </div>

        {/* 4 Interactive Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative glass-panel p-6 sm:p-10 rounded-3xl border border-white/10 hover:border-[#c5a059]/50 transition-all duration-500 overflow-hidden"
              >
                {/* Background Subtle Gradient Glow on Hover */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#c5a059]/10 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Top Card Header */}
                <div className="flex items-center justify-between mb-6 sm:mb-8">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:border-[#c5a059]/50 flex items-center justify-center group-hover:bg-[#c5a059]/10 transition-all duration-300">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#c5a059] group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="font-heading text-3xl sm:text-4xl font-light text-white/20 group-hover:text-[#c5a059]/40 transition-colors">
                    {item.number}
                  </span>
                </div>

                {/* Content */}
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
                  {item.tagline}
                </span>
                <h3 className="font-heading text-xl sm:text-3xl text-white font-semibold mt-1 mb-3 sm:mb-4 group-hover:text-[#e6c278] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-5 sm:mb-6">
                  {item.description}
                </p>

                {/* Bullet Feature Highlights */}
                <div className="space-y-2 border-t border-white/10 pt-4 sm:pt-6">
                  {item.details.map((detail, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Action Footer */}
                <div className="mt-6 sm:mt-8 flex items-center justify-between text-xs text-white/50 group-hover:text-[#c5a059] transition-colors">
                  <span className="font-bold tracking-wider uppercase">Explore Principle</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 sm:mt-14 text-center">
          <button
            onClick={onOpenInquiry}
            className="inline-flex items-center space-x-2.5 sm:space-x-3 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full glass-panel-gold hover:border-[#c5a059] transition-all text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#e6c278]"
          >
            <span>Learn More About Our Principles</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
