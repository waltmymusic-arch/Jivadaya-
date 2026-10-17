import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Truck, MapPin, Users, BookOpen, Mic, CheckCircle2, Sparkles, Clock, ArrowRight, X } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

type BookingType = 'van' | 'retreat' | 'stall' | 'speaker';

interface BookingOption {
  id: BookingType;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  leadTime: string;
  features: string[];
}

const BOOKING_OPTIONS: BookingOption[] = [
  {
    id: 'van',
    title: 'Mobile Library Van Visit',
    subtitle: 'Bring Jivadaya Eco-Van to Your School or Locality',
    description: 'Our mobile library van visits educational institutes, rural communities, hospitals, and residential societies with hundreds of books, free lending, and audiobooks.',
    icon: Truck,
    leadTime: 'Book 3-5 days in advance',
    features: [
      'Climate-controlled mobile reading pod',
      'Free introductory literature distribution',
      'Multilingual storytelling for children',
      'Zero cost for non-profit & rural visits'
    ],
  },
  {
    id: 'retreat',
    title: 'Retreat & Workshop Reservation',
    subtitle: 'Reserve Seats for Himalayan & Vrindavan Gatherings',
    description: 'Book accommodation, organic sattvic meals, and guided meditation seats for our flagship 3-day and 7-day spiritual retreats.',
    icon: Calendar,
    leadTime: 'Instant Confirmation',
    features: [
      'Ganges riverside or Vrindavan sanctuary stay',
      'Guided mantra meditation & yoga shala',
      'Daily shlokas study & question-answer hours',
      'Sattvic organic prasadam meals included'
    ],
  },
  {
    id: 'stall',
    title: 'Book Stall / Expo Space Booking',
    subtitle: 'Setup a Sacred Literature Exhibition at Your Event',
    description: 'Organizing a cultural festival, college expo, or temple celebration? Request a Jivadaya literature exhibition stall with gold-foil classics.',
    icon: BookOpen,
    leadTime: 'Book 1 week in advance',
    features: [
      'Custom mahogany display shelves provided',
      'Volunteers to manage distribution',
      'Subsidized book pricing for attendees',
      'Free bookmarks & wisdom pamphlets'
    ],
  },
  {
    id: 'speaker',
    title: 'Spiritual Lecture / Monastic Speaker',
    subtitle: 'Invite Senior Scholars for University & Corporate Talks',
    description: 'Invite senior monastics and Indologists to speak on Bhagavad Gita wisdom, stress management, ethics, and mind control.',
    icon: Mic,
    leadTime: 'Book 2 weeks in advance',
    features: [
      'In-person or virtual Zoom keynotes',
      'Customized talk topics for youth or executive teams',
      'Interactive Q&A session with attendees',
      'Complimentary book gifting for audience'
    ],
  },
];

export const BookingsSection: React.FC = () => {
  const [selectedType, setSelectedType] = useState<BookingType>('van');
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [estimatedAttendees, setEstimatedAttendees] = useState('50-100');
  const [specialNotes, setSpecialNotes] = useState('');

  const activeOption = BOOKING_OPTIONS.find(o => o.id === selectedType) || BOOKING_OPTIONS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    const generatedId = 'JIV-BK-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(generatedId);
    setSubmitted(true);
  };

  return (
    <div className="py-24 bg-[#FAF5EB] text-stone-900 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-xs font-cinzel font-semibold tracking-widest uppercase shadow-sm"
          >
            <Calendar className="w-4 h-4 text-orange-600" />
            <span>Service Reservations & Event Bookings</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight"
          >
            Bookings & <span className="text-orange-600">Seva Reservations</span>
          </motion.h1>

          <p className="font-cursive text-2xl sm:text-3xl text-[#E17726] pt-1">
            Mobile Vans, Retreat Seats & Monastic Speaker Invites
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed"
          >
            Schedule a mobile library van visit, reserve retreat seats, request a literature stall for your festival, or invite a monastic speaker to your institution.
          </motion.p>
        </div>

        {/* 4 Primary Booking Type Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOOKING_OPTIONS.map((opt) => {
            const IconComp = opt.icon;
            const isSelected = selectedType === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => {
                  playPageTurnSound();
                  setSelectedType(opt.id);
                  setSubmitted(false);
                }}
                className={`p-6 rounded-3xl border text-left transition-all duration-300 flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? 'bg-white border-orange-500 shadow-xl ring-2 ring-orange-500/20'
                    : 'bg-white/80 border-amber-200 hover:border-orange-400 hover:bg-white shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-700'
                  }`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-stone-900 text-lg">
                      {opt.title}
                    </h3>
                    <p className="text-[11px] text-stone-500 font-medium mt-1">
                      {opt.leadTime}
                    </p>
                  </div>
                </div>
                <div className="pt-2 text-xs font-bold text-orange-700 flex items-center space-x-1">
                  <span>{isSelected ? 'Selected' : 'Choose Option'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Booking Form Container */}
        <div className="bg-white rounded-3xl border border-amber-200 shadow-xl p-8 sm:p-12 max-w-4xl mx-auto space-y-8">
          <div>
            <span className="text-xs font-cinzel text-orange-800 tracking-widest uppercase font-bold">
              Reservation Details
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">
              {activeOption.title}
            </h2>
            <p className="text-xs text-stone-600 mt-1 font-medium">
              {activeOption.subtitle}
            </p>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed font-normal bg-orange-50/60 p-4 rounded-2xl border border-orange-200/80">
            {activeOption.description}
          </p>

          {!submitted ? (
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Full Name / Organizer Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Radhika Sharma"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. radhika@org.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Event City / Address *</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Modern High School, Jaipur"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Expected Attendees / Participants</label>
                  <select
                    value={estimatedAttendees}
                    onChange={(e) => setEstimatedAttendees(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="10-30">10 - 30 People</option>
                    <option value="50-100">50 - 100 People</option>
                    <option value="100-500">100 - 500 People</option>
                    <option value="500+">500+ Large Gathering</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Special Requirements / Notes</label>
                <textarea
                  rows={3}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="Tell us any specific requirements or questions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white font-bold text-xs tracking-wider uppercase hover:shadow-xl transition-all shadow-md"
              >
                SUBMIT RESERVATION REQUEST
              </button>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-stone-900">
                Booking Request Received!
              </h3>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 inline-block text-left max-w-md mx-auto space-y-1">
                <p className="text-xs font-bold text-orange-950">
                  Reference ID: <span className="font-mono text-orange-700">{bookingId}</span>
                </p>
                <p className="text-xs text-stone-700">Service: {activeOption.title}</p>
                <p className="text-xs text-stone-700">Location: {location}</p>
                <p className="text-xs text-stone-700">Date: {preferredDate}</p>
              </div>

              <p className="text-xs text-stone-600 max-w-lg mx-auto leading-relaxed">
                Thank you, <span className="font-bold text-stone-900">{name}</span>. Our regional logistics coordinator will contact you at <span className="font-bold text-stone-900">{phone}</span> / {email} within 24 hours to confirm itinerary details.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 rounded-full bg-stone-950 text-white font-bold text-xs uppercase"
              >
                Submit Another Request
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
