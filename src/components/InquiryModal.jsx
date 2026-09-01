import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, MapPin, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function InquiryModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    collection: 'Forest Walk Collection',
    preferredDate: '',
    timeSlot: 'Morning (10 AM - 1 PM)',
    name: '',
    email: '',
    phone: '',
    comments: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#c5a059', '#e6c278', '#ffffff', '#4a3715'],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    triggerConfetti();
  };

  const handleReset = () => {
    setStep(1);
    setSubmitted(false);
    setFormData({
      collection: 'Forest Walk Collection',
      preferredDate: '',
      timeSlot: 'Morning (10 AM - 1 PM)',
      name: '',
      email: '',
      phone: '',
      comments: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl glass-panel-gold rounded-3xl p-5 sm:p-10 border border-[#c5a059]/40 shadow-2xl overflow-y-auto max-h-[92vh] my-auto"
        >
          {/* Background Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#c5a059]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button - Responsive Position Fix */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full border border-white/20 hover:border-[#c5a059] bg-[#070708]/90 text-white hover:text-[#c5a059] transition-all z-30 shadow-lg"
            aria-label="Close Modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {!submitted ? (
            <div>
              {/* Header */}
              <div className="mb-6 sm:mb-8 pr-8 sm:pr-10">
                <div className="inline-flex items-center space-x-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#c5a059] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Private Consultation & Site Visit</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-4xl text-white font-light leading-tight">
                  SCHEDULE YOUR <span className="font-italic text-[#c5a059]">EXPERIENCE</span>
                </h3>
                <p className="text-[11px] sm:text-xs text-white/60 mt-1.5 font-light">
                  Madhusudan Urban Real Estate Collection — Noida Sector 136, Uttar Pradesh.
                </p>
              </div>

              {/* Progress Bar */}
              <div className="flex items-center space-x-2 mb-6 sm:mb-8">
                {[1, 2].map((s) => (
                  <div
                    key={s}
                    className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                      step >= s ? 'bg-[#c5a059]' : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit}>
                {step === 1 ? (
                  <div className="space-y-5 sm:space-y-6">
                    {/* Collection Selection */}
                    <div>
                      <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-2.5">
                        Select Collection Interest
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                        {[
                          'Forest Walk Collection',
                          'Sky Residence Penthouse',
                          'Clubhouse & Lobbies',
                          'IGBC Eco Sanctuary',
                        ].map((item) => (
                          <div
                            key={item}
                            onClick={() => setFormData({ ...formData, collection: item })}
                            className={`p-3.5 sm:p-4 rounded-xl cursor-pointer transition-all border text-xs font-semibold ${
                              formData.collection === item
                                ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#e6c278]'
                                : 'glass-panel border-white/10 text-white/70 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{item}</span>
                              {formData.collection === item && (
                                <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preferred Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-1.5">
                          Preferred Visit Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            required
                            value={formData.preferredDate}
                            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                            className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:border-[#c5a059] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-1.5">
                          Preferred Time Window
                        </label>
                        <select
                          value={formData.timeSlot}
                          onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                          className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-[#0b0c10] border border-white/10 text-white text-xs focus:border-[#c5a059] focus:outline-none transition-colors"
                        >
                          <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                          <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                          <option value="Sunset Hour (4 PM - 7 PM)">Sunset Hour (4 PM - 7 PM)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2 sm:pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="btn-rotation-border w-full sm:w-auto"
                      >
                        <div className="btn-rotation-border-inner text-xs px-6 sm:px-8 py-2.5 sm:py-3 w-full justify-center">
                          <span>Next: Contact Details</span>
                        </div>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Viram Singh"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:border-[#c5a059] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="viram@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:border-[#c5a059] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 97177 73229"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:border-[#c5a059] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] sm:text-xs uppercase font-bold tracking-wider text-white/70 mb-1.5">
                        Special Architectural Requirements (Optional)
                      </label>
                      <textarea
                        rows="3"
                        placeholder="Specify preferred floor, interior customizations, or investment goals..."
                        value={formData.comments}
                        onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                        className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:border-[#c5a059] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="pt-3 sm:pt-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs uppercase font-bold tracking-wider text-white/50 hover:text-white transition-colors"
                      >
                        Back
                      </button>

                      <button type="submit" className="btn-rotation-border">
                        <div className="btn-rotation-border-inner text-xs px-6 sm:px-8 py-2.5 sm:py-3">
                          <Sparkles className="w-4 h-4 text-[#c5a059]" />
                          <span>Confirm Reservation</span>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          ) : (
            /* Submission Confirmation Screen */
            <div className="text-center py-6 sm:py-8 space-y-5 sm:space-y-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#c5a059]/20 border border-[#c5a059] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-[#e6c278]" />
              </div>

              <div>
                <h3 className="font-heading text-2xl sm:text-3xl text-white font-bold mb-1.5">
                  CONSULTATION CONFIRMED
                </h3>
                <p className="text-xs sm:text-sm text-[#e6c278] font-bold uppercase tracking-widest">
                  Thank You, {formData.name || 'Valued Guest'}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                Your private visit request for <strong className="text-white">{formData.collection}</strong> has been registered. Our executive luxury advisory team will contact you shortly at <strong className="text-[#c5a059]">{formData.phone || '+91 97177 73229'}</strong>.
              </p>

              <div className="p-4 rounded-2xl glass-panel text-left max-w-md mx-auto space-y-2 text-xs text-white/60">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#c5a059] shrink-0" />
                  <span>Noida Sector 136, Uttar Pradesh - 201301</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#c5a059] shrink-0" />
                  <span>Confirmation dispatched to {formData.email || 'your email'}</span>
                </div>
              </div>

              <button onClick={handleReset} className="btn-rotation-border">
                <div className="btn-rotation-border-inner text-xs px-8 py-3">
                  <span>Return to Homepage</span>
                </div>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
