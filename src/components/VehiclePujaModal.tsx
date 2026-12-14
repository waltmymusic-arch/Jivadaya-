'use client';

import React, { useState, useEffect } from 'react';
import { submitForm } from '../utils/submitForm';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowLeft,
  Calendar,
  Clock,
  Car,
  CheckCircle2,
  Phone,
  Mail,
  User,
  ShieldCheck,
  Sparkles,
  Printer,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { playSingingBowlSound, playPageTurnSound } from '../utils/sound';

interface VehiclePujaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VehiclePujaModal: React.FC<VehiclePujaModalProps> = ({ isOpen, onClose }) => {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (09:00 AM - 11:00 AM)');
  const [vehicleType, setVehicleType] = useState('4-Wheeler (Car / SUV / EV)');
  const [vehicleModel, setVehicleModel] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Set default tomorrow date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setPreferredDate(tomorrow.toISOString().split('T')[0]);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submitForm('booking', {
      name,
      email,
      phone,
      subject: 'Booking: Vehicle Pūjā',
      service: 'Vehicle Pūjā',
      preferredDate,
      preferredTime,
      vehicleType,
      vehicleModel,
      message: notes,
    });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    playSingingBowlSound();
    setBookingId(res.reference || 'JD-NEW');
    setSubmitted(true);
  };

  const handleReset = () => {
    playPageTurnSound();
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    setVehicleModel('');
    setNotes('');
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ textTransform: 'none' }}
        className="fixed inset-0 z-[99999] bg-[#FAF5EB] overflow-y-auto no-scrollbar text-[#2C1A12] selection:bg-[#E17726]/20 font-sans [text-transform:none]"
      >
        {/* Top Floating Sticky Header */}
        <header className="sticky top-0 z-50 bg-[#FAF5EB]/95 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-stone-700 hover:text-[#C2570C] transition-colors py-1.5 px-3 rounded-full hover:bg-stone-200/60 text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Showcase</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#E17726]/10 flex items-center justify-center text-[#E17726]">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-serif font-bold tracking-wide text-sm sm:text-base text-[#2C1A12]">
              ISKCON Pune NVCC
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-200/70 hover:bg-stone-300 flex items-center justify-center text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Main Separate Page Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {!submitted ? (
            <div>
              {/* Hero Banner */}
              <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
                <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C2570C] bg-[#C2570C]/10 px-3.5 py-1 rounded-full mb-3">
                  Sacred Ceremony Booking
                </span>
                <h1
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", textTransform: 'none' }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2C1A12] leading-[1.08]"
                >
                  Auspicious Vehicle Pūjā
                </h1>
                <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-normal" style={{ textTransform: 'none' }}>
                  Consecrate your vehicle with traditional Vedic slokas, lemons, coconut, kumkum, and Lord Krishna’s divine protection at ISKCON NVCC Pune.
                </p>
              </div>

              {/* Two Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Info Panel */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Highlights Card */}
                  <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    <h3 className="font-serif font-bold text-xl text-[#2C1A12] flex items-center gap-2" style={{ textTransform: 'none' }}>
                      <ShieldCheck className="w-5 h-5 text-[#E17726]" />
                      Ceremony Highlights
                    </h3>

                    <ul className="space-y-4 text-sm text-stone-700" style={{ textTransform: 'none' }}>
                      <li className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#E17726]/10 text-[#E17726] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                          ✓
                        </span>
                        <span>
                          <strong className="text-stone-900 font-semibold">Vedic Mantras &amp; Sankalpa:</strong> Chanted by resident temple Brahmins invoked for the owner and passengers' safety.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#E17726]/10 text-[#E17726] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                          ✓
                        </span>
                        <span>
                          <strong className="text-stone-900 font-semibold">Sacred Samagri:</strong> Fresh lemon wheel-crushing, whole coconut breaking, pure sindoor, and sacred garland consecration.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#E17726]/10 text-[#E17726] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                          ✓
                        </span>
                        <span>
                          <strong className="text-stone-900 font-semibold">Hanuman Raksha Sutra:</strong> Blessed sacred thread tied inside the vehicle along with sanctified temple prasadam.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Venue & Location Card */}
                  <div className="bg-gradient-to-br from-[#2C1A12] to-[#1E110A] text-[#FAF5EB] rounded-3xl p-6 sm:p-8 shadow-xl space-y-4" style={{ textTransform: 'none' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#E17726]/20 flex items-center justify-center text-[#E17726]">
                        <Compass className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold tracking-wider text-[#E17726] uppercase">Ceremony Venue</span>
                        <h4 className="font-serif font-bold text-lg text-white">Temple Courtyard</h4>
                      </div>
                    </div>
                    <p className="text-sm text-stone-300 leading-relaxed font-normal">
                      ISKCON NVCC Temple, Katraj-Kondhwa Bypass Road, Tilekar Nagar, Kondhwa, Pune, Maharashtra 411048.
                    </p>
                    <div className="pt-2 border-t border-white/10 text-xs text-stone-400 flex items-center justify-between">
                      <span>Priest Dakshina: Voluntary Seva</span>
                      <span className="text-[#E17726] font-medium">Daily 9 AM - 8 PM</span>
                    </div>
                  </div>
                </div>

                {/* Right Form Panel */}
                <div className="lg:col-span-7">
                  <div className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-10 shadow-lg shadow-stone-200/50">
                    <form onSubmit={handleSubmit} className="space-y-6" style={{ textTransform: 'none' }}>
                      <div className="border-b border-stone-200 pb-4 mb-2">
                        <h2 className="font-serif font-bold text-2xl text-[#2C1A12]" style={{ textTransform: 'none' }}>
                          Devotee &amp; Vehicle Form
                        </h2>
                        <p className="text-xs sm:text-sm text-stone-500 mt-1 font-normal" style={{ textTransform: 'none' }}>
                          Please enter your details to reserve your preferred auspicious slot.
                        </p>
                      </div>

                      {/* Devotee Name */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                          Full Name / Devotee Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Radhika Sharma"
                            style={{ textTransform: 'none' }}
                            className="w-full pl-11 pr-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900"
                          />
                        </div>
                      </div>

                      {/* Contact row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                            WhatsApp / Phone *
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 98765 43210"
                              style={{ textTransform: 'none' }}
                              className="w-full pl-11 pr-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="radhika@example.com"
                              style={{ textTransform: 'none' }}
                              className="w-full pl-11 pr-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Date & Time Slot */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                            Preferred Date *
                          </label>
                          <div className="relative">
                            <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                            <input
                              type="date"
                              required
                              value={preferredDate}
                              onChange={(e) => setPreferredDate(e.target.value)}
                              style={{ textTransform: 'none' }}
                              className="w-full pl-11 pr-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                            Time Slot *
                          </label>
                          <div className="relative">
                            <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                            <select
                              value={preferredTime}
                              onChange={(e) => setPreferredTime(e.target.value)}
                              style={{ textTransform: 'none' }}
                              className="w-full pl-11 pr-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900 cursor-pointer"
                            >
                              <option value="Morning (09:00 AM - 11:00 AM)">Morning (09:00 AM - 11:00 AM)</option>
                              <option value="Mid-Day (11:00 AM - 01:00 PM)">Mid-Day (11:00 AM - 01:00 PM)</option>
                              <option value="Afternoon (04:00 PM - 06:00 PM)">Afternoon (04:00 PM - 06:00 PM)</option>
                              <option value="Evening (06:00 PM - 08:00 PM)">Evening (06:00 PM - 08:00 PM)</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Vehicle Category & Model */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                            Vehicle Category *
                          </label>
                          <div className="relative">
                            <Car className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                            <select
                              value={vehicleType}
                              onChange={(e) => setVehicleType(e.target.value)}
                              style={{ textTransform: 'none' }}
                              className="w-full pl-11 pr-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900 cursor-pointer"
                            >
                              <option value="2-Wheeler (Motorcycle / Scooter)">2-Wheeler (Motorcycle / Scooter)</option>
                              <option value="4-Wheeler (Car / SUV / EV)">4-Wheeler (Car / SUV / EV)</option>
                              <option value="Commercial (Auto / Taxi / Van)">Commercial (Auto / Taxi / Van)</option>
                              <option value="Heavy Vehicle (Bus / Truck)">Heavy Vehicle (Bus / Truck)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                            Model &amp; Reg. Number (Optional)
                          </label>
                          <input
                            type="text"
                            value={vehicleModel}
                            onChange={(e) => setVehicleModel(e.target.value)}
                            placeholder="e.g. Creta / MH 12 AB 1234"
                            style={{ textTransform: 'none' }}
                            className="w-full px-4 py-3 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900"
                          />
                        </div>
                      </div>

                      {/* Special Prayers */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                          Special Sankalpa / Devotee Prayer Note (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g. In family member's name / auspicious new delivery date"
                          style={{ textTransform: 'none' }}
                          className="w-full px-4 py-2.5 bg-[#FAF5EB]/50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726] focus:border-transparent text-sm transition-all text-stone-900 resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#C2570C] via-[#E17726] to-[#d66518] text-white font-medium text-base tracking-wide shadow-lg shadow-[#E17726]/30 hover:shadow-xl hover:shadow-[#E17726]/40 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-3"
                      >
                        <span>Confirm Vehicle Pūjā Booking</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Confirmation Receipt View */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textTransform: 'none' }}
              className="max-w-2xl mx-auto bg-white border border-stone-200/90 rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C2570C] bg-[#C2570C]/10 px-3.5 py-1 rounded-full">
                  Booking Confirmed
                </span>
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", textTransform: 'none' }}
                  className="text-3xl sm:text-4xl font-bold text-[#2C1A12] mt-3"
                >
                  Hare Krishna! Ceremony Reserved
                </h2>
                <p className="text-stone-600 text-sm sm:text-base mt-2 font-normal" style={{ textTransform: 'none' }}>
                  Your vehicle pūjā has been scheduled. An official confirmation has been registered with ISKCON Pune NVCC.
                </p>
              </div>

              {/* Reference ID Ticket */}
              <div className="bg-[#FAF5EB] border border-stone-300 rounded-2xl p-6 text-left space-y-3" style={{ textTransform: 'none' }}>
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <span className="text-xs uppercase tracking-wider text-stone-500 font-medium">Reference ID</span>
                  <span className="font-mono text-base sm:text-lg font-bold text-[#C2570C]">{bookingId}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm pt-1">
                  <div>
                    <span className="block text-stone-500 text-[11px]">Devotee</span>
                    <strong className="text-stone-800">{name}</strong>
                  </div>
                  <div>
                    <span className="block text-stone-500 text-[11px]">Vehicle</span>
                    <strong className="text-stone-800">{vehicleType}</strong>
                  </div>
                  <div>
                    <span className="block text-stone-500 text-[11px]">Date</span>
                    <strong className="text-stone-800">{preferredDate}</strong>
                  </div>
                  <div>
                    <span className="block text-stone-500 text-[11px]">Time Slot</span>
                    <strong className="text-stone-800">{preferredTime}</strong>
                  </div>
                </div>
                {vehicleModel && (
                  <div className="pt-2 border-t border-stone-200 text-xs">
                    <span className="text-stone-500">Model / Reg: </span>
                    <strong className="text-stone-800">{vehicleModel}</strong>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100 text-sm font-medium transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Book Another</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E17726] hover:bg-[#C2570C] text-white text-sm font-medium transition-colors shadow-md cursor-pointer"
                >
                  <span>Close &amp; Return</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};
