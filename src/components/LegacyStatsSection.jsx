import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Landmark, Scale, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LegacyStatsSection({ onOpenInquiry }) {
  const [activeTab, setActiveTab] = useState(0);

  const legacyMilestones = [
    {
      year: '1948',
      title: 'Foundation of Nation-Building',
      description: 'Built on principles of perseverance and enterprise, establishing trust as our primary currency across generations.',
      badge: 'Genesis',
    },
    {
      year: '1985',
      title: 'Structural Mastery & Engineering',
      description: 'Expanding into urban landmarks across 7+ sectors of operation with zero compromise on engineering standards.',
      badge: 'Evolution',
    },
    {
      year: '2015',
      title: 'The MUREC Vision Launch',
      description: 'Consolidating luxury residential developments into Madhusudan Urban Real Estate Collection (MUREC).',
      badge: 'Milestone',
    },
    {
      year: '2026',
      title: 'IGBC Certified Sustainable Living',
      description: 'Pioneering eco-conscious luxury high-rise landmarks designed for contemporary urban living.',
      badge: 'Present',
    },
  ];

  const murecGroupStats = [
    { value: '78+', label: 'Years of Legacy', sub: 'Since 1948' },
    { value: '100M+', label: 'Families Impacted', sub: 'Across Group Enterprise' },
    { value: '7+', label: 'Sectors of Operation', sub: 'Diverse Business Ecosystem' },
    { value: '100%', label: 'Transparency Oath', sub: 'Quality Before Profit' },
  ];

  const corePillars = [
    {
      icon: Award,
      title: 'Quality Before Profit',
      desc: 'Refining architectural materials, acoustic insulation, and spatial identity over short-term returns.',
    },
    {
      icon: Shield,
      title: 'Trust Before Everything',
      desc: 'Complete legal transparency, timely execution, and unbending integrity in every commitment.',
    },
    {
      icon: Landmark,
      title: 'Architectural Character',
      desc: 'Designing timeless landmarks in collaboration with international master architects and interior sculptors.',
    },
    {
      icon: Scale,
      title: 'Sustainable Future',
      desc: 'Envisioned to align with IGBC standards, reducing environmental impact quietly and thoughtfully.',
    },
  ];

  return (
    <section id="legacy" className="relative py-12 sm:py-16 lg:py-24 bg-[#0b0c10] border-y border-white/5 overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
      <div className="absolute top-10 right-0 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 lg:mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-[#c5a059] font-bold mb-2 sm:mb-3">
              <span className="w-8 h-[1px] bg-[#c5a059]" />
              <span>Heritage & Foundation</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl text-white font-light leading-tight">
              THE LEGACY <br />
              <span className="font-italic text-[#c5a059]">BEYOND COMPARE</span>
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-xl">
            <p className="text-xs sm:text-base text-white/80 font-light leading-relaxed mb-3 sm:mb-4">
              For over seven decades, we stood for perseverance, integrity, and nation-building through enterprise. Every step was guided by one oath: quality before profit, trust before everything.
            </p>
            {/* MUREC Official Mission Statement */}
            <div className="p-3.5 sm:p-4 rounded-2xl glass-panel-gold border-l-2 border-[#c5a059] text-xs text-[#e6c278] leading-relaxed">
              <strong className="uppercase font-bold tracking-widest block text-[10px] text-[#c5a059] mb-1">MUREC Mission Statement:</strong>
              “Our mission is to blend legacy with innovation, turning values into living spaces that endure for generations. Guided by transparency, uncompromising quality, and the promise of trust.”
            </div>
          </div>
        </div>

        {/* Group Performance Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12 lg:mb-16">
          {murecGroupStats.map((stat, i) => (
            <div key={i} className="glass-panel p-4 sm:p-6 rounded-2xl border border-white/10 hover:border-[#c5a059]/40 transition-all">
              <div className="font-heading text-2xl sm:text-4xl font-bold text-[#c5a059] mb-1">{stat.value}</div>
              <div className="text-[11px] sm:text-xs font-semibold text-white">{stat.label}</div>
              <div className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-wider mt-0.5 sm:mt-1">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Milestone Timeline Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-12 lg:mb-16">
          {/* Left Column - Active Milestone Highlight */}
          <div className="lg:col-span-5 glass-panel-gold p-6 sm:p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#c5a059]/10 rounded-full blur-2xl" />

            <div>
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#c5a059]/20 text-[#e6c278] border border-[#c5a059]/40 mb-4 sm:mb-6">
                {legacyMilestones[activeTab].badge}
              </span>
              <div className="font-heading text-5xl sm:text-7xl font-bold text-[#c5a059] mb-3 sm:mb-4">
                {legacyMilestones[activeTab].year}
              </div>
              <h3 className="font-heading text-xl sm:text-3xl text-white font-semibold mb-3 sm:mb-4">
                {legacyMilestones[activeTab].title}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                {legacyMilestones[activeTab].description}
              </p>
            </div>

            <div className="mt-6 sm:mt-10 border-t border-white/10 pt-4 sm:pt-6 flex items-center justify-between">
              <span className="text-xs text-white/50">Milestone 0{activeTab + 1} of 04</span>
              <button
                onClick={onOpenInquiry}
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#c5a059] hover:text-[#e6c278] transition-colors"
              >
                <span>Read Full History</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column - Milestone Nav Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {legacyMilestones.map((m, idx) => (
              <div
                key={m.year}
                onClick={() => setActiveTab(idx)}
                className={`p-5 sm:p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeTab === idx
                    ? 'bg-white/[0.08] border-[#c5a059] shadow-lg shadow-[#c5a059]/10'
                    : 'glass-panel hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span className="font-heading text-xl sm:text-2xl font-bold text-white/90">{m.year}</span>
                  {activeTab === idx && <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#c5a059]" />}
                </div>
                <h4 className="text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">{m.title}</h4>
                <p className="text-xs text-white/50 line-clamp-2">{m.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {corePillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-5 sm:p-6 rounded-2xl hover:border-[#c5a059]/50 transition-all duration-300 group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-[#c5a059]/40 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-[#c5a059]/10 transition-all">
                <pillar.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#c5a059]" />
              </div>
              <h3 className="font-heading text-lg sm:text-xl text-white font-semibold mb-2 group-hover:text-[#e6c278] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
