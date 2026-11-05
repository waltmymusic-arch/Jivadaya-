import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Video, Clock, ArrowRight, Check } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { RoshanWorkSection } from './RoshanWorkSection';

type BookingType = 'vehicle-puja' | 'bhagavatam-sthapanam';

interface BookingOption {
  id: BookingType;
  title: string;
  tagline: string;
  locationOrMode: string;
  modeType: 'location' | 'online';
  price: string;
  description: string;
  leadTime: string;
  features: string[];
}

const BOOKING_OPTIONS: BookingOption[] = [
  {
    id: 'vehicle-puja',
    title: 'Vehicle Pūjā',
    tagline: '🚗 Vehicle Pūjā at ISKCON',
    locationOrMode: 'Jivadaya ISKCON Pune',
    modeType: 'location',
    price: '₹ 501.00',
    description: 'A traditional Vedic consecration ceremony for your new or existing vehicle by ISKCON NVCC monastics. Includes chanting of auspicious Shanti mantras, coconut offering, garland adornment, sacred water aspersion, and special car talisman for divine protection and safe travels.',
    leadTime: 'Book 1-2 days in advance',
    features: [
      'Authentic Vedic Shanti Mantras & Chanting',
      'Flower Garland, Kumkum & Chandan Blessing',
      'Coconut Arpan & Holy Water Purification',
      'Maha-Prasadam & Car Protection Talisman'
    ],
  },
  {
    id: 'bhagavatam-sthapanam',
    title: 'Bhagavatam Sthapanam',
    tagline: 'Invite Lord Krishna to your home & heart',
    locationOrMode: 'Online',
    modeType: 'online',
    price: '₹ 501.00',
    description: 'An auspicious ceremony welcoming and enthroning the sacred Srimad Bhagavatam (the literary incarnation of Lord Krishna) in your home. Monastics conduct the sacred sthapana ritual with Vedic shlokas, prayer sankalpa for your family, and step-by-step reading guidance to invite eternal peace, wisdom, and auspiciousness.',
    leadTime: 'Book 2-3 days in advance',
    features: [
      'Sacred Enthronement of Srimad Bhagavatam',
      'Conducted Online (Live Interactive Zoom) or In-Person',
      'Family Sankalpa & Home Sanctification Prayers',
      'Daily Shloka Recitation & Study Guidance'
    ],
  },
];

const STEPS = [
  { n: '01', title: 'Choose a ceremony', text: 'Select the pūjā that suits your need.' },
  { n: '02', title: 'Share your details', text: 'Tell us your preferred date and time.' },
  { n: '03', title: 'Receive our call', text: 'A seva coordinator confirms everything.' },
];

const EASE = [0.7, 0, 0.2, 1] as const;

const fieldClass =
  'w-full bg-transparent border-0 border-b border-stone-300 px-0 py-2.5 text-[15px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#E17726] transition-colors duration-300 rounded-none';
const labelClass =
  'block text-[11px] font-cinzel font-bold uppercase tracking-[0.18em] text-stone-500 mb-1';

/** Thin line-art mandala used as a slow-turning backdrop. */
const Mandala: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 500 500" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    {Array.from({ length: 36 }).map((_, i) => (
      <line
        key={i}
        x1="250"
        y1="250"
        x2="250"
        y2={i % 2 === 0 ? 8 : 52}
        transform={`rotate(${i * 10} 250 250)`}
      />
    ))}
    <circle cx="250" cy="250" r="190" />
    <circle cx="250" cy="250" r="150" strokeDasharray="2 6" />
    <circle cx="250" cy="250" r="96" />
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse key={i} cx="250" cy="170" rx="16" ry="44" transform={`rotate(${i * 30} 250 250)`} />
    ))}
  </svg>
);

export const BookingsSection: React.FC = () => {
  const [selectedType, setSelectedType] = useState<BookingType>('vehicle-puja');
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Common Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (09:00 AM - 11:00 AM)');
  const [specialNotes, setSpecialNotes] = useState('');

  // Vehicle Puja Specific Fields
  const [vehicleType, setVehicleType] = useState('4-Wheeler (Car / SUV)');
  const [vehicleNumber, setVehicleNumber] = useState('');

  // Bhagavatam Sthapanam Specific Fields
  const [sthapanamMode, setSthapanamMode] = useState('Online (Interactive Zoom)');
  const [familyMembers, setFamilyMembers] = useState('');
  const [cityAddress, setCityAddress] = useState('');

  const activeOption = BOOKING_OPTIONS.find(o => o.id === selectedType) || BOOKING_OPTIONS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    const generatedId = 'JIV-BK-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(generatedId);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setVehicleNumber('');
    setFamilyMembers('');
    setCityAddress('');
    setSpecialNotes('');
  };

  return (
    <div className="bg-[#FAF5EB] text-stone-900 relative min-h-screen overflow-x-clip">
      {/* ───────── ROSHAN SAHU IMMERSIVE SECTION (HERO TO SELECTED WORK) ───────── */}
      <RoshanWorkSection />

      {/* ───────── HERO ───────── */}
      <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <Mandala className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[min(120vw,820px)] text-[#E17726]/[0.13] animate-[spin_120s_linear_infinite]" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-block text-[11px] sm:text-xs font-cinzel font-bold uppercase tracking-[0.35em] text-[#C2570C]"
          >
            Sacred Ceremonies &amp; Seva
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="mt-5 font-serif font-bold tracking-tight text-[#2C1A12] text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Auspicious
            <br />
            <span className="italic font-semibold text-[#E17726]">Pūjā &amp; Sthapanam</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
            className="mt-6 mx-auto max-w-xl text-base sm:text-lg text-stone-600 leading-relaxed"
          >
            Choose a traditional Vehicle Pūjā at ISKCON Pune, or a sacred Bhagavatam Sthapanam to consecrate your home with timeless transcendental grace.
          </motion.p>
        </div>

        {/* How it works */}
        <motion.ol
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
          className="relative max-w-4xl mx-auto mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-px bg-stone-300/60 border-y border-stone-300/60"
        >
          {STEPS.map((s) => (
            <li key={s.n} className="bg-[#FAF5EB] px-5 py-5 sm:py-6 flex items-start gap-4 text-left">
              <span className="font-serif text-2xl text-[#E17726]/80 leading-none pt-0.5">{s.n}</span>
              <span>
                <span className="block text-sm font-bold text-[#2C1A12]">{s.title}</span>
                <span className="block text-sm text-stone-500 mt-0.5">{s.text}</span>
              </span>
            </li>
          ))}
        </motion.ol>
      </section>

      {/* ───────── CEREMONY SELECTOR ───────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A12]">Choose your ceremony</h2>
            <span className="hidden sm:block text-sm text-stone-500">Tap a card to select</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6" role="radiogroup" aria-label="Ceremony">
            {BOOKING_OPTIONS.map((opt, index) => {
              const isSelected = selectedType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    if (!isSelected) playPageTurnSound();
                    setSelectedType(opt.id);
                    setSubmitted(false);
                  }}
                  className={`group relative text-left rounded-[2rem] p-7 sm:p-9 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E17726] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF5EB] border transition-colors duration-500 ${
                    isSelected ? 'border-transparent' : 'border-stone-300 hover:border-[#E17726]/60'
                  }`}
                >
                  {/* Sliding highlight — the one signature move */}
                  {isSelected && (
                    <motion.span
                      layoutId="booking-active-card"
                      transition={{ duration: 0.55, ease: EASE }}
                      className="absolute inset-0 rounded-[2rem] bg-[#2C1A12] shadow-[0_30px_60px_-25px_rgba(44,26,18,0.55)]"
                    />
                  )}

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`font-serif text-5xl sm:text-6xl leading-none transition-colors duration-500 ${
                          isSelected ? 'text-[#E17726]' : 'text-stone-300 group-hover:text-[#E17726]/60'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`shrink-0 mt-1 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-500 ${
                          isSelected ? 'bg-[#E17726] border-[#E17726] text-white scale-100' : 'border-stone-400 text-transparent'
                        }`}
                      >
                        <Check className="w-4 h-4" strokeWidth={3} />
                      </span>
                    </div>

                    <h3
                      className={`mt-6 font-serif font-bold text-3xl sm:text-4xl leading-tight transition-colors duration-500 ${
                        isSelected ? 'text-[#FAF5EB]' : 'text-[#2C1A12]'
                      }`}
                    >
                      {opt.title}
                    </h3>

                    <p
                      className={`mt-2 font-serif italic text-lg transition-colors duration-500 ${
                        isSelected ? 'text-[#F2B27A]' : 'text-[#C2570C]'
                      }`}
                    >
                      {opt.tagline}
                    </p>

                    <div
                      className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm transition-colors duration-500 ${
                        isSelected ? 'text-stone-300' : 'text-stone-600'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {opt.modeType === 'location' ? <MapPin className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                        {opt.locationOrMode}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {opt.leadTime}
                      </span>
                    </div>

                    <p
                      className={`mt-5 text-[15px] leading-relaxed transition-colors duration-500 ${
                        isSelected ? 'text-stone-300' : 'text-stone-600'
                      }`}
                    >
                      {opt.description}
                    </p>

                    <ul
                      className={`mt-6 pt-6 border-t grid grid-cols-1 gap-2.5 transition-colors duration-500 ${
                        isSelected ? 'border-white/15' : 'border-stone-200'
                      }`}
                    >
                      {opt.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-3 text-sm transition-colors duration-500 ${
                            isSelected ? 'text-stone-200' : 'text-stone-700'
                          }`}
                        >
                          <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#E17726] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 pt-6 flex items-end justify-between gap-4 flex-1">
                      <div className="self-end">
                        <span
                          className={`block text-[11px] font-cinzel font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${
                            isSelected ? 'text-stone-400' : 'text-stone-500'
                          }`}
                        >
                          Dakshina
                        </span>
                        <span
                          className={`font-serif text-3xl font-bold transition-colors duration-500 ${
                            isSelected ? 'text-[#FAF5EB]' : 'text-[#2C1A12]'
                          }`}
                        >
                          {opt.price}
                        </span>
                      </div>
                      <span
                        className={`self-end inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-all duration-500 ${
                          isSelected ? 'text-[#E17726]' : 'text-[#C2570C] group-hover:gap-3'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Choose'}
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── RESERVATION ───────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-6 lg:gap-0 rounded-[2rem] overflow-hidden border border-stone-300/70 bg-white shadow-[0_40px_80px_-40px_rgba(44,26,18,0.35)]">
          {/* Summary rail */}
          <aside className="relative bg-[#2C1A12] text-[#FAF5EB] p-8 sm:p-10 lg:p-12 overflow-hidden">
            <Mandala className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] text-[#E17726]/[0.14] animate-[spin_160s_linear_infinite_reverse]" />
            <div className="relative lg:sticky lg:top-28">
              <span className="text-[11px] font-cinzel font-bold uppercase tracking-[0.3em] text-[#E17726]">
                Your reservation
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOption.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-bold leading-tight">{activeOption.title}</h2>
                  <p className="mt-2 font-serif italic text-[#F2B27A]">{activeOption.tagline}</p>

                  <dl className="mt-8 divide-y divide-white/10 border-y border-white/10 text-sm">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-stone-400">Where</dt>
                      <dd className="text-right">{activeOption.locationOrMode}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-stone-400">Notice</dt>
                      <dd className="text-right">{activeOption.leadTime}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-stone-400">Dakshina</dt>
                      <dd className="text-right font-serif text-2xl text-[#E17726]">{activeOption.price}</dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>

              <p className="mt-8 text-sm text-stone-400 leading-relaxed">
                Submitting this form sends a request. Our temple seva coordinator will contact you to confirm the ritual and timings.
              </p>
            </div>
          </aside>

          {/* Form / confirmation */}
          <div className="p-8 sm:p-10 lg:p-14">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleBookingSubmit}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="space-y-10"
                >
                  {/* 1 — details */}
                  <fieldset className="space-y-6">
                    <legend className="flex items-center gap-3 mb-2">
                      <span className="font-serif text-xl text-[#E17726]">1</span>
                      <span className="font-serif text-xl font-bold text-[#2C1A12]">Your details</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Full Name / Devotee Name *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Radhika Sharma"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Email Address *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. radhika@example.com"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className={fieldClass}
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* 2 — date & time */}
                  <fieldset className="space-y-6">
                    <legend className="flex items-center gap-3 mb-2">
                      <span className="font-serif text-xl text-[#E17726]">2</span>
                      <span className="font-serif text-xl font-bold text-[#2C1A12]">Date &amp; time</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      <div>
                        <label className={labelClass}>Preferred Ceremony Date *</label>
                        <input
                          type="date"
                          required
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Preferred Time Slot</label>
                        <select
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className={fieldClass}
                        >
                          <option value="Morning (09:00 AM - 11:00 AM)">Morning (09:00 AM - 11:00 AM)</option>
                          <option value="Mid-Day (11:00 AM - 01:00 PM)">Mid-Day (11:00 AM - 01:00 PM)</option>
                          <option value="Afternoon (04:00 PM - 06:00 PM)">Afternoon (04:00 PM - 06:00 PM)</option>
                          <option value="Evening (06:00 PM - 08:00 PM)">Evening (06:00 PM - 08:00 PM)</option>
                        </select>
                      </div>
                    </div>
                  </fieldset>

                  {/* 3 — ceremony specifics */}
                  <fieldset className="space-y-6">
                    <legend className="flex items-center gap-3 mb-2">
                      <span className="font-serif text-xl text-[#E17726]">3</span>
                      <span className="font-serif text-xl font-bold text-[#2C1A12]">About the ceremony</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      {selectedType === 'vehicle-puja' ? (
                        <>
                          <div>
                            <label className={labelClass}>Vehicle Type *</label>
                            <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)} className={fieldClass}>
                              <option value="2-Wheeler (Motorcycle / Scooter)">2-Wheeler (Motorcycle / Scooter)</option>
                              <option value="4-Wheeler (Car / SUV / EV)">4-Wheeler (Car / SUV / EV)</option>
                              <option value="Commercial (Auto / Taxi / Van)">Commercial (Auto / Taxi / Van)</option>
                              <option value="Heavy Vehicle (Bus / Truck)">Heavy Vehicle (Bus / Truck)</option>
                            </select>
                          </div>
                          <div>
                            <label className={labelClass}>Model &amp; Registration (Optional)</label>
                            <input
                              type="text"
                              value={vehicleNumber}
                              onChange={(e) => setVehicleNumber(e.target.value)}
                              placeholder="e.g. Hyundai Creta / MH 12 AB 1234"
                              className={fieldClass}
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className={labelClass}>Ceremony Mode *</label>
                            <select value={sthapanamMode} onChange={(e) => setSthapanamMode(e.target.value)} className={fieldClass}>
                              <option value="Online (Interactive Zoom)">📹 Online (Interactive Zoom)</option>
                              <option value="In-Person at Pune NVCC">📍 In-Person at Pune NVCC</option>
                            </select>
                          </div>
                          <div>
                            <label className={labelClass}>City / Home Town *</label>
                            <input
                              type="text"
                              required
                              value={cityAddress}
                              onChange={(e) => setCityAddress(e.target.value)}
                              placeholder="e.g. Pune, Maharashtra"
                              className={fieldClass}
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className={labelClass}>Family Names for Sankalpa (Optional)</label>
                            <input
                              type="text"
                              value={familyMembers}
                              onChange={(e) => setFamilyMembers(e.target.value)}
                              placeholder="e.g. Sharma family members"
                              className={fieldClass}
                            />
                          </div>
                        </>
                      )}
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Special Prayers / Sankalpa Requests (Optional)</label>
                        <textarea
                          rows={2}
                          value={specialNotes}
                          onChange={(e) => setSpecialNotes(e.target.value)}
                          placeholder="Any particular prayers, gotra, or requests for the pujari monastics..."
                          className={`${fieldClass} resize-none`}
                        />
                      </div>
                    </div>
                  </fieldset>

                  <button
                    type="submit"
                    className="group relative w-full overflow-hidden rounded-full bg-[#E17726] text-white py-4 sm:py-5 px-6 font-bold text-sm tracking-[0.14em] uppercase cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E17726] focus-visible:ring-offset-4"
                  >
                    <span className="absolute inset-0 bg-[#2C1A12] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]" />
                    <span className="relative flex items-center justify-center gap-3">
                      Confirm reservation · {activeOption.price}
                      <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="text-center py-4 sm:py-8"
                >
                  <svg viewBox="0 0 64 64" className="w-20 h-20 mx-auto" fill="none" aria-hidden="true">
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#E17726"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: EASE }}
                    />
                    <motion.path
                      d="M20 33 L29 42 L45 24"
                      stroke="#E17726"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
                    />
                  </svg>

                  <h3 className="mt-6 font-serif text-3xl sm:text-4xl font-bold text-[#2C1A12]">
                    Hare Krishna, {name}.
                  </h3>
                  <p className="mt-2 font-serif italic text-lg text-[#C2570C]">Your reservation request is received.</p>

                  {/* Receipt */}
                  <div className="mt-8 mx-auto max-w-md rounded-2xl bg-[#FAF5EB] border border-stone-300/70 text-left">
                    <div className="px-6 py-5 flex items-center justify-between gap-4">
                      <span className="text-[11px] font-cinzel font-bold uppercase tracking-[0.2em] text-stone-500">
                        Reference
                      </span>
                      <span className="font-mono text-lg font-bold text-[#C2570C]">{bookingId}</span>
                    </div>
                    <div className="border-t border-dashed border-stone-300 px-6 py-5 space-y-2.5 text-sm text-stone-700">
                      <p className="flex justify-between gap-4">
                        <span className="text-stone-500">Ceremony</span>
                        <span className="font-semibold text-right">{activeOption.title}</span>
                      </p>
                      <p className="flex justify-between gap-4">
                        <span className="text-stone-500">Dakshina</span>
                        <span className="font-semibold text-right">{activeOption.price}</span>
                      </p>
                      <p className="flex justify-between gap-4">
                        <span className="text-stone-500">Date &amp; time</span>
                        <span className="font-semibold text-right">
                          {preferredDate} ({preferredTime})
                        </span>
                      </p>
                      {selectedType === 'vehicle-puja' ? (
                        <p className="flex justify-between gap-4">
                          <span className="text-stone-500">Vehicle</span>
                          <span className="font-semibold text-right">
                            {vehicleType} {vehicleNumber ? `(${vehicleNumber})` : ''}
                          </span>
                        </p>
                      ) : (
                        <p className="flex justify-between gap-4">
                          <span className="text-stone-500">Mode</span>
                          <span className="font-semibold text-right">{sthapanamMode}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-6 mx-auto max-w-md text-sm text-stone-600 leading-relaxed">
                    Our temple seva coordinator will contact you at{' '}
                    <span className="font-semibold text-stone-900">{phone}</span> / {email} to coordinate rituals and timings.
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2C1A12] hover:bg-[#E17726] text-white px-8 py-3.5 text-sm font-bold uppercase tracking-wider transition-colors duration-500 cursor-pointer"
                  >
                    Book another ceremony
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};
