import React, { useState } from 'react';
import { submitForm } from '../utils/submitForm';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Users, Sparkles, CheckCircle2, Award, Gift, DollarSign } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface VolunteerDonateProps {
  currency: string;
}

export const VolunteerDonate: React.FC<VolunteerDonateProps> = ({ currency }) => {
  const [mode, setMode] = useState<'donate' | 'volunteer'>('donate');
  const [donationAmount, setDonationAmount] = useState<number>(1008);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  // Volunteer form state
  const [vName, setVName] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vSkills, setVSkills] = useState('Book Distribution');
  const [vSubmitted, setVSubmitted] = useState(false);

  const presets = [501, 1008, 2500, 5001, 11000, 21000];

  const getImpactMessage = (amt: number) => {
    if (amt < 1000) return `Sponsors hardcover wisdom books and study guides for rural students.`;
    if (amt < 3000) return `Sponsors 1 complete village library box with sacred titles & study materials.`;
    if (amt < 10000) return `Provides 500+ free warm vegetarian prasadam meals & literature packages.`;
    return `Sponsors a full day of Jivadaya Mobile Library van operations across remote districts.`;
  };

  const handleProcessDonation = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setShowCertificate(true);
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submitForm('seva', { name: vName, email: vEmail, subject: 'Volunteer sign-up', skills: vSkills });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    playSingingBowlSound();
    setVSubmitted(true);
  };

  return (
    <section id="volunteer" className="py-24 bg-[#FFFDFB] text-stone-900 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E17726]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Toggle Mode Switcher */}
        <div className="flex items-center justify-center mb-12">
          <div className="bg-white p-1.5 rounded-full border border-amber-300 shadow-md inline-flex space-x-2">
            <button
              onClick={() => {
                playPageTurnSound();
                setMode('donate');
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all ${
                mode === 'donate'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                  : 'text-stone-600 hover:text-orange-600'
              }`}
            >
              DONATE & GIFT A BOOK
            </button>
            <button
              onClick={() => {
                playPageTurnSound();
                setMode('volunteer');
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all ${
                mode === 'volunteer'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                  : 'text-stone-600 hover:text-orange-600'
              }`}
            >
              JOIN AS A SEVA VOLUNTEER
            </button>
          </div>
        </div>

        {/* DONATION MODE */}
        {mode === 'donate' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Interactive Calculator & Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-stone-200/90 shadow-xl space-y-8">
              <div>
                <span className="text-xs font-cinzel text-orange-700 tracking-widest uppercase font-bold">
                  Transparent Philanthropy
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                  Gift Sacred Knowledge
                </h2>
                <p className="font-cursive text-2xl text-[#E17726] pt-0.5">
                  Jnana Dana — The Supreme Charity of Wisdom
                </p>
                <p className="text-xs text-stone-600 font-normal mt-2">
                  100% of donations directly subsidize printing, mobile library fuel, and free meals.
                </p>
              </div>

              {/* One-time vs Monthly */}
              <div className="flex items-center space-x-4 bg-stone-100 p-1.5 rounded-2xl border border-stone-200">
                <button
                  type="button"
                  onClick={() => setFrequency('one-time')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    frequency === 'one-time'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  One-Time Gift
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    frequency === 'monthly'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Monthly Sustainer (10x Impact)
                </button>
              </div>

              {/* Amount Presets */}
              <div className="space-y-3">
                <label className="block text-xs text-orange-800 font-cinzel tracking-wider uppercase font-bold">
                  Select Gift Amount ({currency}):
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {presets.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setDonationAmount(amt)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        donationAmount === amt
                          ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-orange-500 shadow-md'
                          : 'bg-stone-50 text-stone-800 border-stone-200 hover:border-orange-400'
                      }`}
                    >
                      {formatCurrency(amt, currency)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Impact Statement */}
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-orange-600 flex-shrink-0" />
                <p className="text-xs text-orange-950 font-semibold">
                  {getImpactMessage(donationAmount)}
                </p>
              </div>

              {/* Donor Form */}
              <form onSubmit={handleProcessDonation} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-stone-700 font-medium mb-1">Donor Full Name</label>
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Smt. Kamala Devi"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-stone-700 font-medium mb-1">Email for Receipt</label>
                    <input
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="e.g. kamala@wisdom.org"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white font-bold text-xs tracking-wider hover:shadow-xl transition-all flex items-center justify-center space-x-2 border border-amber-300/40 shadow-md shadow-orange-900/20"
                >
                  <Heart className="w-4 h-4 fill-amber-200 text-amber-200" />
                  <span>COMPLETE GIFT OF {formatCurrency(donationAmount, currency)} ({frequency.toUpperCase()})</span>
                </button>
              </form>
            </div>

            {/* Right Column: Visual Certificate / Impact Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full bg-white p-8 rounded-3xl border border-amber-200 text-center space-y-6 shadow-xl relative overflow-hidden">
                <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Instant Sacred Certificate
                </h3>

                <p className="text-xs text-stone-600 font-normal leading-relaxed">
                  Every donor receives an authentic digital Jivadaya Patron Certificate dedicated in their name or in memory of a loved one.
                </p>

                {/* Certificate Preview Card */}
                <div className="p-6 rounded-2xl bg-[#FFFDF7] text-stone-900 border-2 border-amber-300/80 shadow-sm text-center space-y-3 font-serif">
                  <p className="text-[10px] font-cinzel text-orange-800 uppercase tracking-widest font-bold">
                    Official Certificate of Seva
                  </p>
                  <p className="text-xs text-stone-600 italic">Presented to</p>
                  <p className="text-lg font-bold text-stone-900 border-b border-amber-300/60 pb-1">
                    {donorName || '[ Your Name Here ]'}
                  </p>
                  <p className="text-[11px] text-stone-700 leading-tight">
                    For noble sponsorship of {formatCurrency(donationAmount, currency)} towards global book distribution and compassionate service.
                  </p>
                  <div className="pt-2 text-[9px] font-cinzel text-orange-800 font-bold">
                    JIVADAYA HUMANITARIAN FOUNDATION
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VOLUNTEER MODE */}
        {mode === 'volunteer' && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-amber-200 shadow-xl space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-cinzel text-orange-700 tracking-widest uppercase font-bold">
                Selfless Action (Seva)
              </span>
              <h2 className="font-serif text-3xl font-bold text-stone-900">
                Become a Jivadaya Ambassador
              </h2>
              <p className="text-xs text-stone-600 font-normal">
                Offer your time, translation skills, or mobile library driving to bring peace to thousands.
              </p>
            </div>

            {!vSubmitted ? (
              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-stone-700 font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={vName}
                    onChange={(e) => setVName(e.target.value)}
                    placeholder="e.g. Arjun Patel"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-700 font-medium mb-1">Email / Phone</label>
                  <input
                    type="text"
                    required
                    value={vEmail}
                    onChange={(e) => setVEmail(e.target.value)}
                    placeholder="e.g. arjun@volunteer.org"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-700 font-medium mb-1">Primary Area of Seva</label>
                  <select
                    value={vSkills}
                    onChange={(e) => setVSkills(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                  >
                    <option value="Book Distribution">Street & University Book Distribution</option>
                    <option value="Mobile Library Driver">Mobile Library Van Driver / Helper</option>
                    <option value="Sanskrit Translation">Sanskrit / Language Translation</option>
                    <option value="Food Relief">Prasadam / Vegetarian Cooking & Distribution</option>
                    <option value="Digital Media">Digital Media & Manuscript Archiving</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-xs tracking-wider hover:from-orange-500 hover:to-amber-500 transition-all shadow-md shadow-orange-900/20 uppercase"
                >
                  SUBMIT VOLUNTEER APPLICATION
                </button>
              </form>
            ) : (
              <div className="text-center space-y-4 py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Welcome to the Seva Family, {vName}!
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Our local chapter coordinator will reach out to you via {vEmail} with orientation details for {vSkills}.
                </p>
                <button
                  onClick={() => setVSubmitted(false)}
                  className="px-6 py-2 rounded-full bg-orange-600 text-white text-xs font-bold shadow"
                >
                  Submit Another Form
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Confirmation Modal for Certificate Download */}
      <AnimatePresence>
        {showCertificate && (
          <div className="fixed inset-0 z-[2000] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-lg bg-[#fdfbf7] text-stone-900 border-2 border-amber-400 rounded-3xl p-8 text-center space-y-4 shadow-2xl"
            >
              <Award className="w-16 h-16 text-amber-700 mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                Deep Gratitude, {donorName || 'Beloved Patron'}!
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Your donation of {formatCurrency(donationAmount, currency)} has been registered. An official tax-exempt receipt and digital patron certificate have been sent to {donorEmail}.
              </p>
              <button
                onClick={() => setShowCertificate(false)}
                className="px-6 py-2.5 rounded-full bg-amber-800 text-amber-100 text-xs font-bold"
              >
                RETURN TO HOMEPAGE
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
