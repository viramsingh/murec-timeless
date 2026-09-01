import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Wind, Sun, Droplets, ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function SustainabilitySection({ onOpenInquiry }) {
  const [activeMetric, setActiveMetric] = useState(0);

  const ecoMetrics = [
    {
      title: 'Energy Conservation',
      value: '42%',
      unit: 'Reduction',
      icon: Sun,
      description: 'Double glazed low-emissivity glass facades and kinetic solar louvers minimize HVAC thermal loads.',
      features: ['Solar PV rooftop panels', 'Energy-efficient LED lighting', 'Smart motion sensor HVAC'],
    },
    {
      title: 'Water Management',
      value: '100%',
      unit: 'Recycled',
      icon: Droplets,
      description: 'On-site rainwater harvesting tanks and zero liquid discharge water treatment plants.',
      features: ['Rainwater recharge wells', 'Low-flow luxury plumbing fixtures', 'Greywater landscaping reuse'],
    },
    {
      title: 'Health & Air Quality',
      value: 'PM 2.5',
      unit: 'Filtered',
      icon: Wind,
      description: 'Centralized MERV 13 medical-grade air filtration systems ensuring purified indoor air in every apartment.',
      features: ['Low-VOC organic wall paints', 'Acoustic sound damping', 'Biophilic vertical gardens'],
    },
    {
      title: 'Green Cover Ratio',
      value: '60%+',
      unit: 'Open Landscape',
      icon: Leaf,
      description: 'Expansive forest canopy gardens, native flora landscaping, and serene aquatic reflection pools.',
      features: ['Native indigenous planting', 'Therapeutic walking trails', 'Tree canopy micro-climate cooling'],
    },
  ];

  return (
    <section id="sustainability" className="relative py-12 sm:py-16 lg:py-24 bg-[#070708] border-t border-white/5 overflow-hidden">
      {/* Green & Gold Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-[#2e5b38]/15 rounded-full blur-[140px] sm:blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#c5a059]/10 rounded-full blur-[110px] sm:blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center space-x-2.5 px-3.5 sm:px-4 py-1.5 rounded-full glass-panel-gold mb-3 sm:mb-4 border border-[#c5a059]/40">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#c5a059]" />
            <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[#e6c278]">
              IGBC Certification Standards
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl text-white font-light leading-tight">
            IGBC CERTIFIED <br />
            <span className="font-italic text-[#c5a059]">DESIGN PHILOSOPHY</span>
          </h2>

          <p className="mt-4 sm:mt-6 text-xs sm:text-base text-white/70 font-light leading-relaxed">
            The first MUREC collection is envisioned to align with the IGBC certification standards, reflecting a commitment to responsible development. From efficient resource planning to healthier living environments, the project integrates sustainability as a core design principle, thoughtfully, quietly, and with long-term impact in mind.
          </p>
        </div>

        {/* Grid Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-10 sm:mb-16">
          {/* Left Column: Interactive Metric Selector */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            {ecoMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              const isSelected = activeMetric === idx;
              return (
                <div
                  key={metric.title}
                  onClick={() => setActiveMetric(idx)}
                  className={`p-4 sm:p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'glass-panel-gold border-[#c5a059] shadow-xl shadow-[#c5a059]/10'
                      : 'glass-panel hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center ${isSelected ? 'bg-[#c5a059] text-black' : 'bg-white/5 text-[#c5a059]'}`}>
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-white">{metric.title}</h4>
                        <span className="text-[10px] sm:text-xs text-white/50">{metric.unit}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-heading text-xl sm:text-2xl font-bold text-[#c5a059]">
                        {metric.value}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Eco Feature Display */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 flex flex-col justify-between relative overflow-hidden">
            {/* Background Image Accent */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <img
                src="/images/murec_sustainable_philosophy_1788173905345.jpg"
                alt="Sustainable Philosophy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#c5a059] mb-3 sm:mb-4">
                <Leaf className="w-4 h-4" />
                <span>Eco Specification 0{activeMetric + 1}</span>
              </div>

              <h3 className="font-heading text-2xl sm:text-4xl text-white font-bold mb-3 sm:mb-4">
                {ecoMetrics[activeMetric].title}
              </h3>

              <p className="text-xs sm:text-base text-white/80 leading-relaxed font-light mb-6 sm:mb-8">
                {ecoMetrics[activeMetric].description}
              </p>

              {/* Bullet Features */}
              <div className="space-y-2.5 sm:space-y-3 border-t border-white/10 pt-4 sm:pt-6 mb-6 sm:mb-8">
                <h5 className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50 font-bold mb-2 sm:mb-3">
                  Technical Sustainability Features
                </h5>
                {ecoMetrics[activeMetric].features.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-2.5 sm:space-x-3 text-xs sm:text-sm text-white/90">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#c5a059] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="relative z-10 pt-4 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[10px] sm:text-xs text-white/50">
                Aligned with IGBC Green Homes Rating System
              </div>

              <button onClick={onOpenInquiry} className="btn-rotation-border shrink-0">
                <div className="btn-rotation-border-inner text-xs px-5 sm:px-6 py-2 sm:py-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Download IGBC Report</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
