import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

export default function PartnersSection({ onOpenInquiry }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote:
        '“We are engaged to sculpt the architectural vision for Murec as a contemporary residential landmark—an address conceived for refined urban living, where design elegance is thoughtfully interwoven with functional planning to shape a premium high-rise environment of enduring character and aspiration.”',
      author: 'Principal Architectural Visionary',
      firm: 'International Urban Design Studio',
      role: 'Master Plan & Architectural Design',
    },
    {
      id: 2,
      quote:
        '“We are engaged to conceptualize the interiors for Murec’s clubhouse and tower lobbies, with a focus on refined luxury and strong spatial identity.”',
      author: 'Lead Interior Design Partner',
      firm: 'Luxury Spatial Atelier',
      role: 'Clubhouse & Lobby Interiors',
    },
  ];

  const newsInsights = [
    {
      category: 'Media Release',
      date: 'Aug 2026',
      title: 'MUREC Redefines Luxury Living in Noida Sector 136 with IGBC Certified High-Rise',
      snippet: 'Combining 78+ years of legacy with contemporary eco-luxury architecture.',
    },
    {
      category: 'Architectural Digest',
      date: 'Jul 2026',
      title: 'Designing Enduring Character: Inside MUREC’s Clubhouse & Spatial Identity',
      snippet: 'How spatial elegance and Italian craftsmanship create a landmark residential experience.',
    },
    {
      category: 'Insights Blog',
      date: 'Jun 2026',
      title: 'Quality Before Profit: The Principles Behind Madhusudan’s 7-Decade Journey',
      snippet: 'Unpacking the oath of transparency and trust in urban real estate enterprise.',
    },
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="partners" className="relative py-12 sm:py-16 lg:py-24 bg-[#0b0c10] border-t border-white/5 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-[#c5a059]/5 rounded-full blur-[140px] sm:blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-[#c5a059] font-bold mb-3">
            <span className="w-8 h-[1px] bg-[#c5a059]" />
            <span>Collaborations & Press</span>
            <span className="w-8 h-[1px] bg-[#c5a059]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl text-white font-light leading-tight">
            FROM OUR <span className="font-italic text-[#c5a059]">PARTNERS</span>
          </h2>
        </div>

        {/* Testimonial Quote Carousel Card */}
        <div className="glass-panel-gold rounded-3xl p-6 sm:p-14 relative mb-12 sm:mb-16 max-w-5xl mx-auto overflow-hidden">
          <Quote className="w-10 h-10 sm:w-16 sm:h-16 text-[#c5a059]/20 absolute top-4 left-4 sm:top-6 sm:left-6 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 text-center space-y-4 sm:space-y-6"
            >
              <p className="font-heading text-base sm:text-3xl text-white/90 font-light italic leading-relaxed max-w-3xl mx-auto px-2">
                {testimonials[activeTestimonial].quote}
              </p>

              <div className="pt-3 sm:pt-4 border-t border-white/10 max-w-md mx-auto">
                <div className="font-heading text-base sm:text-lg font-bold text-[#e6c278]">
                  {testimonials[activeTestimonial].author}
                </div>
                <div className="text-[11px] sm:text-xs text-white/60">
                  {testimonials[activeTestimonial].firm} • {testimonials[activeTestimonial].role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4 mt-6 sm:mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2.5 sm:p-3 rounded-full glass-panel hover:border-[#c5a059] text-white hover:text-[#c5a059] transition-all"
              aria-label="Previous Partner Quote"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <span className="text-xs text-white/40">
              0{activeTestimonial + 1} / 0{testimonials.length}
            </span>
            <button
              onClick={nextTestimonial}
              className="p-2.5 sm:p-3 rounded-full glass-panel hover:border-[#c5a059] text-white hover:text-[#c5a059] transition-all"
              aria-label="Next Partner Quote"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Media & Insights Section */}
        <div>
          <div className="flex items-center justify-between mb-6 sm:mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5a059] font-bold">
                News & Insights
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl text-white font-light mt-1">
                MEDIA & PUBLICATIONS
              </h3>
            </div>

            <button
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center space-x-2 text-xs uppercase font-bold tracking-widest text-[#c5a059] hover:text-[#e6c278] transition-colors"
            >
              <span>View All News</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Insight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {newsInsights.map((article, idx) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 hover:border-[#c5a059]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-white/40 mb-2.5 sm:mb-3">
                    <span className="uppercase tracking-widest text-[#c5a059] font-bold">
                      {article.category}
                    </span>
                    <span>{article.date}</span>
                  </div>

                  <h4 className="font-heading text-lg sm:text-xl text-white font-semibold mb-2.5 sm:mb-3 group-hover:text-[#e6c278] transition-colors line-clamp-2">
                    {article.title}
                  </h4>

                  <p className="text-xs text-white/60 leading-relaxed font-light mb-4 sm:mb-6">
                    {article.snippet}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50 group-hover:text-[#c5a059] transition-colors">
                  <span>Read Article</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
