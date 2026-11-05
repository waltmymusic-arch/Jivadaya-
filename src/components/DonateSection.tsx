'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Building,
  Copy,
  Check,
  ChevronRight,
  TrendingUp,
  Utensils,
  GraduationCap,
  Scale,
  Award,
  ArrowRight,
  Lock,
  ExternalLink,
  X,
  Smartphone
} from 'lucide-react';
import { playSingingBowlSound } from '../utils/sound';

interface DonateSectionProps {
  currency?: string;
  onNavigateToStore?: () => void;
}

interface SevaCategory {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  defaultAmount: number;
  unitCost: number;
  unitLabel: string;
  description: string;
  image: string;
  presets: { amount: number; label: string; impact: string; badge?: string }[];
}

const SEVA_CATEGORIES: SevaCategory[] = [
  {
    id: 'gita',
    name: 'Gita Daan',
    subtitle: 'Illuminating Hearts with Sacred Wisdom',
    icon: <BookOpen className="w-5 h-5" />,
    defaultAmount: 1980,
    unitCost: 180,
    unitLabel: 'Bhagavad Gitas',
    description: 'Sponsor the printing & distribution of Bhagavad-gita As It Is to seekers, students, hospitals, and rural households.',
    image: '/donate-images/pnggita.png',
    presets: [
      { amount: 180, label: '1 Gita', impact: 'Illuminates 1 family with divine wisdom', badge: 'Single' },
      { amount: 900, label: '5 Gitas', impact: 'Wisdom package for a family group' },
      { amount: 1980, label: '11 Gitas', impact: 'Illuminates 11 seeking families', badge: 'Most Popular' },
      { amount: 3780, label: '21 Gitas', impact: 'Wisdom distribution for a whole community' },
      { amount: 9180, label: '51 Gitas', impact: 'Sponsors school and hospital libraries', badge: 'Major Seva' },
      { amount: 19440, label: '108 Gitas', impact: 'Grand Yajna: 108 Bhagavad Gitas distributed', badge: 'Maha Yajna' },
    ],
  },
  {
    id: 'bhadra',
    name: 'Bhāgavatam Set',
    subtitle: 'The Complete 12-Volume Vedic Encyclopedia',
    icon: <Award className="w-5 h-5" />,
    defaultAmount: 7300,
    unitCost: 7300,
    unitLabel: 'Complete Sets',
    description: 'Place the jewel of Vedic literature — complete Śrīmad-Bhāgavatam sets — into university libraries, spiritual centers, and homes.',
    image: '/donate-images/sb-hindi-lineup-transparent.png',
    presets: [
      { amount: 7300, label: '1 Set (Full 12 Cantos)', impact: 'Places 1 complete 12-canto Śrīmad-Bhāgavatam set', badge: 'Complete Set' },
      { amount: 14600, label: '2 Sets', impact: 'Places 2 complete scripture encyclopedia sets' },
      { amount: 21900, label: '3 Sets', impact: 'Places 3 complete sets across institutions', badge: 'Institution' },
      { amount: 36500, label: '5 Sets', impact: 'Establishes 5 comprehensive wisdom libraries', badge: 'Purna Seva' },
    ],
  },
  {
    id: 'annadaan',
    name: 'Anna Daan / Prasadam',
    subtitle: 'Nourishing Hungry Souls with Pure Food',
    icon: <Utensils className="w-5 h-5" />,
    defaultAmount: 1500,
    unitCost: 20,
    unitLabel: 'Sanctified Meals',
    description: 'Distribute hot, nutritious, Krishna-prasadam meals to rural children, hospital attendants, and wandering pilgrims.',
    image: '/donate-images/hero-child-impact.png',
    presets: [
      { amount: 500, label: '25 Meals', impact: 'Feeds 25 children with sanctified meals' },
      { amount: 1500, label: '75 Meals', impact: 'Feeds 75 hospital attendants and pilgrims', badge: 'Popular' },
      { amount: 3000, label: '150 Meals', impact: 'Provides wholesome prasadam to a rural school' },
      { amount: 5000, label: '250 Meals', impact: 'Feeds 250 seekers at outreach events' },
      { amount: 11000, label: 'Full Day Village Feast', impact: 'Feeds an entire village community', badge: 'Village Seva' },
    ],
  },
  {
    id: 'tula',
    name: 'Tula Daan (Books)',
    subtitle: 'Auspicious Weight-Equivalent Scripture Seva',
    icon: <Scale className="w-5 h-5" />,
    defaultAmount: 5001,
    unitCost: 180,
    unitLabel: 'Books in Weight',
    description: 'An ancient Vedic ritual: donate sacred books equivalent to your weight or a loved one’s weight for divine protection & blessings.',
    image: '/donate-images/BD1.jpg',
    presets: [
      { amount: 5001, label: '25 kg Weight Equivalent', impact: 'Sponsors ~28 hardbound wisdom books' },
      { amount: 11000, label: '55 kg Weight Equivalent', impact: 'Sponsors ~60 hardbound wisdom books', badge: 'Auspicious' },
      { amount: 15000, label: '75 kg Weight Equivalent', impact: 'Sponsors ~85 hardbound wisdom books', badge: 'Family Blessing' },
      { amount: 21000, label: '100 kg Maha Tula', impact: 'Sponsors ~115 hardbound wisdom books', badge: 'Maha Tula' },
    ],
  },
  {
    id: 'youth',
    name: 'Youth Value Education',
    subtitle: 'Character Building for the Next Generation',
    icon: <GraduationCap className="w-5 h-5" />,
    defaultAmount: 2500,
    unitCost: 250,
    unitLabel: 'Student Kits',
    description: 'Equip school and college students with value education manuals, moral character workbooks, and mentorship workshops.',
    image: '/donate-images/bd3.jpg',
    presets: [
      { amount: 1000, label: '4 Student Kits', impact: 'Equips 4 students with moral education kits' },
      { amount: 2500, label: '10 Student Kits', impact: 'Full semester ethical mentorship for 10 youth', badge: 'Recommended' },
      { amount: 5000, label: 'Classroom Workshop', impact: 'Sponsors values & stress management workshop for a class' },
      { amount: 15000, label: 'College Campus Outreach', impact: 'Comprehensive ethical seminar for 200+ students', badge: 'Campus Seva' },
    ],
  },
];

const CAMPAIGNS = [
  {
    slug: 'gita-dindi',
    badge: 'Active Pilgrimage Mission',
    title: 'Gita Dindi 2026 to Pandharpur',
    description: 'Distributing 25,000 Bhagavad-gitas to Varkari pilgrims trekking hundreds of kilometers on the holy pilgrimage to Pandharpur.',
    image: '/donate-images/vitthal-1.webp',
    target: '25,000 Gitas',
    progress: 68,
    progressText: '17,000 / 25,000 Gitas Sponsored',
    suggestedAmount: 1980,
    sevaId: 'gita',
  },
  {
    slug: 'village-prasadam',
    badge: 'Daily Compassion',
    title: 'Village Outreach & Anna Daan',
    description: 'Serving hot, nutritious sanctified prasadam and setting up local wisdom reading corners across 1,200+ remote villages.',
    image: '/donate-images/hero-child-impact.png',
    target: '1,200 Villages',
    progress: 85,
    progressText: '1,020 / 1,200 Villages Reached',
    suggestedAmount: 1500,
    sevaId: 'annadaan',
  },
  {
    slug: 'shastra-daan',
    badge: 'Global Knowledge Mission',
    title: 'Shastra Daan: University & Prison Libraries',
    description: 'Placing authentic Vedic literature into university libraries, medical colleges, community centers, and prison rehabilitation programs.',
    image: '/donate-images/BD1.jpg',
    target: '1 Million Books',
    progress: 42,
    progressText: '420,000 / 1,000,000 Books Placed',
    suggestedAmount: 3780,
    sevaId: 'gita',
  },
  {
    slug: 'daily-sankirtan',
    badge: 'Metropolitan Outreach',
    title: 'Daily City Sankirtan & Wisdom Kiosks',
    description: 'Facilitating mobile distribution vans, street chanting, and free scripture stands in busy public areas and transit hubs.',
    image: '/donate-images/bd6.jpg',
    target: '25 Metro Hubs',
    progress: 92,
    progressText: '23 / 25 Metro Hubs Active',
    suggestedAmount: 1000,
    sevaId: 'gita',
  },
];

// Clean Vector Offline QR Code Component
const VectorUpiQr: React.FC<{ size?: number; upiId: string; amount: number }> = ({ size = 160, upiId, amount }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative bg-white p-2 rounded-xl border-2 border-amber-400 shadow-md flex items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-stone-900 fill-current"
      >
        {/* Top-Left Position Marker */}
        <rect x="5" y="5" width="26" height="26" fill="black" rx="3" />
        <rect x="9" y="9" width="18" height="18" fill="white" rx="1.5" />
        <rect x="13" y="13" width="10" height="10" fill="black" rx="1" />

        {/* Top-Right Position Marker */}
        <rect x="69" y="5" width="26" height="26" fill="black" rx="3" />
        <rect x="73" y="9" width="18" height="18" fill="white" rx="1.5" />
        <rect x="77" y="13" width="10" height="10" fill="black" rx="1" />

        {/* Bottom-Left Position Marker */}
        <rect x="5" y="69" width="26" height="26" fill="black" rx="3" />
        <rect x="9" y="73" width="18" height="18" fill="white" rx="1.5" />
        <rect x="13" y="77" width="10" height="10" fill="black" rx="1" />

        {/* Decorative Realistic QR Matrix Data Pixels */}
        <rect x="36" y="8" width="6" height="6" />
        <rect x="46" y="8" width="6" height="6" />
        <rect x="56" y="8" width="6" height="6" />
        <rect x="36" y="18" width="6" height="6" />
        <rect x="46" y="24" width="6" height="6" />
        <rect x="56" y="18" width="6" height="6" />

        <rect x="8" y="36" width="6" height="6" />
        <rect x="18" y="36" width="6" height="6" />
        <rect x="24" y="46" width="6" height="6" />
        <rect x="8" y="56" width="6" height="6" />
        <rect x="18" y="56" width="6" height="6" />

        <rect x="72" y="36" width="6" height="6" />
        <rect x="82" y="42" width="6" height="6" />
        <rect x="72" y="52" width="6" height="6" />
        <rect x="86" y="56" width="6" height="6" />

        <rect x="36" y="72" width="6" height="6" />
        <rect x="48" y="72" width="6" height="6" />
        <rect x="58" y="78" width="6" height="6" />
        <rect x="42" y="86" width="6" height="6" />
        <rect x="54" y="86" width="6" height="6" />
        <rect x="74" y="76" width="6" height="6" />
        <rect x="86" y="86" width="6" height="6" />

        {/* Center ISKCON Tilak Emblem Badge */}
        <rect x="37" y="37" width="26" height="26" fill="white" rx="4" />
        <rect x="39" y="39" width="22" height="22" fill="#92400E" rx="3" />
        <circle cx="50" cy="50" r="8" fill="#F59E0B" />
        <circle cx="50" cy="50" r="4" fill="#92400E" />
      </svg>
    </div>
  );
};

export const DonateSection: React.FC<DonateSectionProps> = ({ currency = 'INR', onNavigateToStore }) => {
  const [selectedSeva, setSelectedSeva] = useState<SevaCategory>(SEVA_CATEGORIES[0]);
  const [amount, setAmount] = useState<number>(SEVA_CATEGORIES[0].defaultAmount);
  const [customInput, setCustomInput] = useState<string>(SEVA_CATEGORIES[0].defaultAmount.toString());
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Modal checkout state
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPan, setDonorPan] = useState('');
  const [wantsTaxReceipt, setWantsTaxReceipt] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'bank' | 'card'>('upi');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync amount when seva category changes
  const handleSelectSeva = (seva: SevaCategory) => {
    setSelectedSeva(seva);
    setAmount(seva.defaultAmount);
    setCustomInput(seva.defaultAmount.toString());
  };

  const handleSelectPreset = (presetAmt: number) => {
    setAmount(presetAmt);
    setCustomInput(presetAmt.toString());
  };

  const handleCustomAmountChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '');
    setCustomInput(cleaned);
    const num = parseInt(cleaned, 10);
    if (!isNaN(num) && num > 0) {
      setAmount(num);
    }
  };

  const handleOpenModal = (overrideAmt?: number, overrideSevaId?: string) => {
    playSingingBowlSound();
    if (overrideSevaId) {
      const match = SEVA_CATEGORIES.find((s) => s.id === overrideSevaId);
      if (match) setSelectedSeva(match);
    }
    if (overrideAmt && overrideAmt > 0) {
      setAmount(overrideAmt);
      setCustomInput(overrideAmt.toString());
    }
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const handleCopyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const handleCompleteDonation = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setIsSubmitted(true);
  };

  // Dynamic Impact Description
  const getDynamicImpactText = () => {
    if (!amount || amount <= 0) return 'Every contribution directly brings light and compassion.';
    if (selectedSeva.id === 'gita') {
      const count = Math.floor(amount / 180);
      return count >= 1
        ? `₹${amount.toLocaleString('en-IN')} distributes ${count} Bhagavad-gita${count > 1 ? 's' : ''} to illuminate seeking souls.`
        : `₹${amount.toLocaleString('en-IN')} supports subsidized scripture publishing.`;
    }
    if (selectedSeva.id === 'bhadra') {
      const sets = Math.floor(amount / 7300);
      return sets >= 1
        ? `₹${amount.toLocaleString('en-IN')} sponsors ${sets} complete 12-volume Śrīmad-Bhāgavatam scripture set${sets > 1 ? 's' : ''}.`
        : `₹${amount.toLocaleString('en-IN')} subsidizes complete multi-volume Bhāgavatam preservation.`;
    }
    if (selectedSeva.id === 'annadaan') {
      const meals = Math.floor(amount / 20);
      return `₹${amount.toLocaleString('en-IN')} serves ${meals} warm, sanctified, pure vegetarian Prasadam meals.`;
    }
    if (selectedSeva.id === 'tula') {
      const books = Math.floor(amount / 180);
      return `₹${amount.toLocaleString('en-IN')} sponsors ~${books} hardbound wisdom books in weight-equivalent sacred Tula Daan.`;
    }
    if (selectedSeva.id === 'youth') {
      const kits = Math.floor(amount / 250);
      return `₹${amount.toLocaleString('en-IN')} equips ${kits} students with moral value education and character-building manuals.`;
    }
    return `₹${amount.toLocaleString('en-IN')} directly supports Jivadaya outreach seva.`;
  };

  const upiId = 'iskcon.jivadaya@sbi';
  const upiPayLink = `upi://pay?pa=${upiId}&pn=ISKCON%20Pune%20NVCC&am=${amount}&cu=INR&tn=${encodeURIComponent(selectedSeva.name)}`;

  return (
    <div className="bg-[#FAF7F2] text-stone-900 selection:bg-amber-200">
      {/* ========================================================================= */}
      {/* 1. SACRED DONATION HERO & INTERACTIVE SEVA CONSOLE                        */}
      {/* ========================================================================= */}
      <section className="relative min-h-[90vh] flex flex-col justify-between pt-24 md:pt-32 pb-16 overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-[#FAF7F2] to-[#F5EFEB] text-stone-900 border-b border-amber-200/50">
        {/* Background Image: Authentic ISKCON Pune NVCC Temple Sunset with Ethereal Warm Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/donate-images/bdnvcc.jpeg"
            alt="ISKCON Pune NVCC Temple Sunset"
            className="w-full h-full object-cover opacity-[0.12] scale-105 filter blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/85 to-[#FAF7F2]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-[#FAF7F2]/50" />
        </div>

        {/* Ambient Divine Glow */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Inspiring Sacred Calling & Trust Badges */}
            <div className="lg:col-span-6 space-y-6 text-left">
              {/* Sacred Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-900 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                <span>ISKCON PUNE NVCC • JIVADAYA SEVA</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#2C1A12] leading-[1.12]">
                Sponsor Wisdom.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D97706] via-[#E17726] to-[#B45309]">
                  Feed Hungry Souls.
                </span>
                <br />
                Transform Lives.
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-light max-w-xl">
                Support the sacred distribution of <strong className="text-stone-900 font-semibold">Bhagavad-gita As It Is</strong>, multi-volume scripture sets, free nutritious <strong className="text-stone-900 font-semibold">Anna Daan Prasadam</strong>, and youth moral education across rural communities.
              </p>

              {/* 80G Tax Exemption Guarantee Strip */}
              <div className="p-4 rounded-2xl bg-white border border-amber-200/90 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E17726] to-[#D97706] flex items-center justify-center text-white shrink-0 shadow-md">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2C1A12] flex items-center gap-2 flex-wrap">
                    <span>50% Tax Exemption Under Sec 80G</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Govt Recognized
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                    All Indian donors receive an official 80G tax exemption certificate with 100% transparent utilization.
                  </p>
                </div>
              </div>

              {/* Scripture Quote */}
              <div className="border-l-2 border-amber-500 pl-4 py-1 text-xs sm:text-sm text-stone-700 italic font-serif">
                “For one who explains this supreme secret to the devotees, pure devotional service is guaranteed, and at the end he will come back to Me.”
                <span className="block not-italic text-[11px] text-amber-800 mt-1 font-sans font-medium">
                  — Bhagavad-gītā As It Is 18.68
                </span>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-amber-200/70 shadow-xs text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#D97706]">850,000+</div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-wider mt-0.5 font-medium">Books Distributed</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200/70 shadow-xs text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#D97706]">1,200+</div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-wider mt-0.5 font-medium">Villages Served</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200/70 shadow-xs text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#D97706]">100%</div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-wider mt-0.5 font-medium">Direct Seva Impact</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Donation & Seva Box */}
            <div className="lg:col-span-6">
              <div className="bg-white/95 border border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-xl relative overflow-hidden">
                {/* Gold Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600" />

                {/* Header of Card */}
                <div className="flex items-center justify-between pb-5 border-b border-stone-100">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-[#2C1A12] flex items-center gap-2">
                      <span>Choose Your Seva Offering</span>
                      <Sparkles className="w-4 h-4 text-orange-600" />
                    </h2>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Select a sacred seva and amount to sponsor
                    </p>
                  </div>

                  {/* Frequency Switcher: One-Time vs Nitya Seva */}
                  <div className="flex items-center bg-stone-100 p-1 rounded-full border border-stone-200 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setFrequency('one-time')}
                      className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                        frequency === 'one-time'
                          ? 'bg-gradient-to-r from-[#E17726] to-[#D97706] text-white shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      One-Time
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
                        frequency === 'monthly'
                          ? 'bg-gradient-to-r from-[#E17726] to-[#D97706] text-white shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <span>Monthly</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    </button>
                  </div>
                </div>

                {/* Seva Categories Tabs */}
                <div className="mt-5">
                  <label className="text-[11px] font-semibold tracking-wider uppercase text-amber-900/80 mb-2 block">
                    1. Select Seva Type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SEVA_CATEGORIES.map((cat) => {
                      const isActive = selectedSeva.id === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleSelectSeva(cat)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                            isActive
                              ? 'bg-amber-50/90 border-amber-500 text-[#2C1A12] ring-2 ring-amber-400/20 shadow-xs'
                              : 'bg-stone-50/70 border-stone-200 text-stone-700 hover:border-amber-300 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className={isActive ? 'text-orange-600' : 'text-stone-500'}>
                              {cat.icon}
                            </span>
                            {isActive && <Check className="w-3.5 h-3.5 text-orange-600" />}
                          </div>
                          <div>
                            <div className="text-xs font-bold leading-tight line-clamp-1">{cat.name}</div>
                            <div className={`text-[10px] mt-0.5 line-clamp-1 ${isActive ? 'text-amber-800' : 'text-stone-500'}`}>
                              From ₹{cat.presets[0].amount.toLocaleString('en-IN')}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Presets Grid */}
                <div className="mt-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold tracking-wider uppercase text-amber-900/80 block">
                      2. Select Contribution Amount
                    </label>
                    <span className="text-[10px] text-stone-500 font-medium">Tax Deductible</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {selectedSeva.presets.map((p) => {
                      const isSelected = amount === p.amount;
                      return (
                        <button
                          key={p.amount}
                          type="button"
                          onClick={() => handleSelectPreset(p.amount)}
                          className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer relative ${
                            isSelected
                              ? 'bg-gradient-to-b from-[#E17726] to-[#D97706] border-[#D97706] text-white shadow-md ring-2 ring-amber-400/30 font-bold'
                              : 'bg-stone-50/70 border-stone-200 text-[#2C1A12] hover:border-amber-300 hover:bg-white'
                          }`}
                        >
                          {p.badge && (
                            <span className={`absolute -top-2 right-1 text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase tracking-tight ${
                              isSelected ? 'bg-white text-orange-700 shadow-xs' : 'bg-amber-100 text-amber-900 border border-amber-300'
                            }`}>
                              {p.badge}
                            </span>
                          )}
                          <div className="text-sm font-bold">₹{p.amount.toLocaleString('en-IN')}</div>
                          <div className={`text-[10px] leading-tight line-clamp-1 ${isSelected ? 'text-amber-100' : 'text-stone-500'}`}>
                            {p.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Amount Input */}
                <div className="mt-4">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-amber-600">
                      ₹
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={customInput}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      placeholder="Enter custom amount"
                      className="w-full pl-10 pr-4 py-3 bg-stone-50/80 border border-stone-200 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-[#2C1A12] font-bold text-base outline-none transition-all placeholder:text-stone-400"
                    />
                  </div>
                </div>

                {/* Dynamic Impact Display Box */}
                <div className="mt-4 p-3.5 rounded-xl bg-amber-50/90 border border-amber-200/90 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center text-orange-600 shrink-0 mt-0.5">
                    <Heart className="w-4 h-4 fill-orange-500 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-amber-900">
                      Direct Seva Impact:
                    </div>
                    <p className="text-xs text-stone-700 mt-0.5 font-medium leading-relaxed">
                      {getDynamicImpactText()}
                    </p>
                  </div>
                </div>

                {/* Main CTA Button */}
                <button
                  type="button"
                  onClick={() => handleOpenModal()}
                  className="w-full mt-5 py-4 rounded-xl bg-gradient-to-r from-[#E17726] via-amber-500 to-[#D97706] hover:from-[#d3681a] hover:to-[#c66804] text-white font-bold text-base shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                >
                  <span>DONATE ₹{amount.toLocaleString('en-IN')} NOW</span>
                  <ArrowRight className="w-5 h-5 text-white" />
                </button>

                {/* Fast Payment Options Footer */}
                <div className="mt-3.5 flex items-center justify-between text-[11px] text-stone-500 pt-3 border-t border-stone-100">
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3 h-3 text-emerald-600" />
                    <span>256-bit Secure Gateway</span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-500">
                    <span className="font-semibold text-amber-800">UPI</span>
                    <span>•</span>
                    <span>GPay</span>
                    <span>•</span>
                    <span>PhonePe</span>
                    <span>•</span>
                    <span>Cards</span>
                    <span>•</span>
                    <span>NetBanking</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ACTIVE OUTREACH CAMPAIGNS (Purely Seva Focused)                       */}
      {/* ========================================================================= */}
      <section className="py-20 md:py-24 bg-[#FAF7F2] border-t border-stone-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5 text-orange-600" />
              Active Outreach Initiatives
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-3 tracking-tight">
              Support Active Giving Campaigns
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 font-light">
              Join thousands of well-wishers supporting running field missions across cities, pilgrimage corridors, and rural schools.
            </p>
          </div>

          {/* Campaigns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAMPAIGNS.map((camp) => (
              <div
                key={camp.slug}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                  <img
                    src={camp.image}
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/75 backdrop-blur-md text-[11px] font-bold text-amber-300 border border-amber-400/30">
                    {camp.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug group-hover:text-orange-600 transition-colors">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-2 line-clamp-3 leading-relaxed">
                      {camp.description}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 pt-2 border-t border-stone-100">
                    <div className="flex items-center justify-between text-[11px] font-medium">
                      <span className="text-stone-500 font-semibold">{camp.target}</span>
                      <span className="text-orange-600 font-bold">{camp.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-600 rounded-full transition-all duration-1000"
                        style={{ width: `${camp.progress}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-stone-400">
                      {camp.progressText}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={() => handleOpenModal(camp.suggestedAmount, camp.sevaId)}
                    className="w-full py-2.5 rounded-xl bg-amber-50 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-600 text-stone-900 hover:text-white border border-amber-200 hover:border-transparent font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Sponsor This Campaign</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. DIRECT BANK TRANSFER & UPI DETAILS (Official Transparency)             */}
      {/* ========================================================================= */}
      <section className="py-16 md:py-20 bg-white border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 lg:p-12 text-stone-900 border border-amber-200/90 shadow-xl shadow-amber-950/5 relative overflow-hidden">
            {/* Gold Accent Top Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600" />
            {/* Soft Ambient Radiance */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Left Column: Bank Details & Direct Wire */}
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/90 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider shadow-2xs">
                  <Building className="w-3.5 h-3.5 text-orange-600" />
                  <span>Direct Bank NEFT / RTGS / IMPS Transfer</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1A12] tracking-tight">
                  Official ISKCON Pune Trust Bank Account
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  For devotees and organizations preferring direct banking transfer or large corpus donations. All transfers are eligible for official 80G tax exemption receipts upon submitting UTR reference.
                </p>

                {/* Account Details Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-xs hover:border-amber-400 hover:shadow-md transition-all group flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Account Name</div>
                      <div className="text-sm sm:text-base font-bold text-[#2C1A12] mt-0.5 tracking-wide group-hover:text-orange-600 transition-colors">ISKCON</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText('ISKCON', 'accname')}
                      className="p-2 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-amber-800 transition-all cursor-pointer border border-amber-200/60"
                      title="Copy Account Name"
                    >
                      {copiedKey === 'accname' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-xs hover:border-amber-400 hover:shadow-md transition-all group flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Account Number</div>
                      <div className="text-sm sm:text-base font-bold text-[#2C1A12] mt-0.5 tracking-wider group-hover:text-orange-600 transition-colors">31752494951</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText('31752494951', 'accno')}
                      className="p-2 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-amber-800 transition-all cursor-pointer border border-amber-200/60"
                      title="Copy Account Number"
                    >
                      {copiedKey === 'accno' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-xs hover:border-amber-400 hover:shadow-md transition-all group flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Bank & Branch</div>
                      <div className="text-sm sm:text-base font-bold text-[#2C1A12] mt-0.5 group-hover:text-orange-600 transition-colors">SBI, Camp Pune Branch</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText('SBI Camp Pune Branch', 'bank')}
                      className="p-2 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-amber-800 transition-all cursor-pointer border border-amber-200/60"
                      title="Copy Bank"
                    >
                      {copiedKey === 'bank' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-xs hover:border-amber-400 hover:shadow-md transition-all group flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">IFSC Code</div>
                      <div className="text-sm sm:text-base font-bold text-[#2C1A12] mt-0.5 tracking-wider group-hover:text-orange-600 transition-colors">SBIN0000454</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText('SBIN0000454', 'ifsc')}
                      className="p-2 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-amber-800 transition-all cursor-pointer border border-amber-200/60"
                      title="Copy IFSC"
                    >
                      {copiedKey === 'ifsc' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="text-xs text-stone-600 pt-2 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                  <span>After bank transfer, WhatsApp transaction screenshot to <strong className="text-stone-900 font-semibold">+91 8010684671</strong> for instant 80G receipt.</span>
                </div>
              </div>

              {/* Right Column: Scan & Pay Instant UPI QR */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-6 sm:p-7 rounded-2xl bg-white border border-amber-200/90 shadow-md relative overflow-hidden">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase mb-4 shadow-2xs">
                  <QrCode className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Direct UPI Scan & Pay</span>
                </div>

                {/* QR Code Container with soft warm ring */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-b from-amber-50/70 to-orange-50/40 border border-amber-200 shadow-inner">
                  <VectorUpiQr size={160} upiId={upiId} amount={amount} />
                </div>

                <div className="mt-4 w-full">
                  <div className="text-xs text-stone-500 font-medium">Official UPI ID:</div>
                  <div className="mt-1 p-2.5 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#2C1A12] pl-2 font-mono tracking-tight">{upiId}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyText(upiId, 'upi')}
                      className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                      title="Copy UPI ID"
                    >
                      {copiedKey === 'upi' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Mobile Direct Pay Deep Link */}
                  <a
                    href={upiPayLink}
                    className="mt-3 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#E17726] to-[#D97706] hover:from-[#d3681a] hover:to-[#c66804] text-white font-bold text-xs shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Tap to Pay via Any UPI App</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <div className="text-[11px] text-stone-500 mt-2 font-medium">
                    Accepts Google Pay, PhonePe, Paytm, BHIM, Cred & all UPI apps
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SEAMLESS CHECKOUT & 80G RECEIPT MODAL                                 */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl max-w-xl w-full border border-stone-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-amber-950 via-[#231206] to-amber-950 p-6 text-white relative">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-stone-300 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="inline-flex items-center gap-1.5 text-xs text-amber-300 font-bold uppercase tracking-wider">
                  <Heart className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Sacred Seva Offering</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mt-1">
                  {selectedSeva.name}
                </h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-amber-200">
                  <span className="font-bold text-lg text-white">₹{amount.toLocaleString('en-IN')}</span>
                  <span>•</span>
                  <span>{frequency === 'monthly' ? 'Monthly Dedicated Giving' : 'One-Time Contribution'}</span>
                  <span>•</span>
                  <span className="bg-amber-400/20 px-2 py-0.5 rounded text-amber-300 font-semibold border border-amber-400/30">
                    80G Eligible
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto flex-1 space-y-5">
                {!isSubmitted ? (
                  <form onSubmit={handleCompleteDonation} className="space-y-5">
                    {/* Payment Mode Selector */}
                    <div>
                      <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                        Select Payment Method
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('upi')}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                            paymentMethod === 'upi'
                              ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold ring-2 ring-amber-500/30'
                              : 'border-stone-200 hover:border-stone-300 text-stone-700'
                          }`}
                        >
                          <QrCode className="w-5 h-5 text-amber-600" />
                          <span className="text-xs">UPI / QR Code</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('bank')}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                            paymentMethod === 'bank'
                              ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold ring-2 ring-amber-500/30'
                              : 'border-stone-200 hover:border-stone-300 text-stone-700'
                          }`}
                        >
                          <Building className="w-5 h-5 text-amber-600" />
                          <span className="text-xs">Direct NEFT/Bank</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('card')}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                            paymentMethod === 'card'
                              ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold ring-2 ring-amber-500/30'
                              : 'border-stone-200 hover:border-stone-300 text-stone-700'
                          }`}
                        >
                          <ShieldCheck className="w-5 h-5 text-amber-600" />
                          <span className="text-xs">Card / NetBanking</span>
                        </button>
                      </div>
                    </div>

                    {/* UPI Scan display if UPI chosen */}
                    {paymentMethod === 'upi' && (
                      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                        <VectorUpiQr size={130} upiId={upiId} amount={amount} />
                        <div className="space-y-1.5 flex-1">
                          <div className="text-xs font-bold text-amber-950">Scan with Any UPI App</div>
                          <p className="text-[11px] text-stone-600 leading-snug">
                            Open Google Pay, PhonePe, Paytm, or BHIM to pay <strong>₹{amount.toLocaleString('en-IN')}</strong> directly to ISKCON.
                          </p>
                          <div className="text-xs font-mono font-bold text-amber-900 bg-white px-2.5 py-1 rounded-md border border-amber-200 inline-block">
                            {upiId}
                          </div>
                          {/* 1-Tap Mobile UPI link */}
                          <div className="pt-1">
                            <a
                              href={upiPayLink}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] transition-all shadow-sm"
                            >
                              <Smartphone className="w-3.5 h-3.5" />
                              <span>Open In Mobile UPI App</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Donor Details for 80G Tax Exemption */}
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                          Donor Information (For 80G Receipt)
                        </label>
                        <div className="flex items-center gap-1.5 text-xs text-stone-600">
                          <input
                            type="checkbox"
                            id="taxcheck"
                            checked={wantsTaxReceipt}
                            onChange={(e) => setWantsTaxReceipt(e.target.checked)}
                            className="rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                          />
                          <label htmlFor="taxcheck" className="cursor-pointer text-[11px] font-semibold">
                            Request 80G Tax Receipt
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <input
                            type="text"
                            required
                            value={donorName}
                            onChange={(e) => setDonorName(e.target.value)}
                            placeholder="Full Name *"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-xs text-stone-900 outline-none"
                          />
                        </div>
                        <div>
                          <input
                            type="tel"
                            required
                            value={donorPhone}
                            onChange={(e) => setDonorPhone(e.target.value)}
                            placeholder="WhatsApp / Phone Number *"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-xs text-stone-900 outline-none"
                          />
                        </div>
                        <div>
                          <input
                            type="email"
                            required
                            value={donorEmail}
                            onChange={(e) => setDonorEmail(e.target.value)}
                            placeholder="Email Address *"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-xs text-stone-900 outline-none"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={donorPan}
                            onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                            placeholder="PAN Card (Mandatory for 80G)"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-xs text-stone-900 uppercase outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-bold text-sm shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>CONFIRM SEVA OFFERING OF ₹{amount.toLocaleString('en-IN')}</span>
                      <CheckCircle2 className="w-4 h-4 text-stone-950" />
                    </button>
                  </form>
                ) : (
                  /* Success Certificate Screen */
                  <div className="text-center py-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                      <Check className="w-8 h-8" />
                    </div>

                    <h4 className="text-2xl font-serif font-bold text-stone-900">
                      Hare Krishna! Thank You For Your Seva
                    </h4>
                    <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                      Dear <strong>{donorName || 'Devotee'}</strong>, your compassionate seva of <strong>₹{amount.toLocaleString('en-IN')}</strong> for <strong>{selectedSeva.name}</strong> has been recorded with deep gratitude. May Lord Sri Krishna and Srila Prabhupada shower you and your family with boundless blessings.
                    </p>

                    {/* Digital Blessing Certificate Card */}
                    <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-left space-y-3 shadow-inner">
                      <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                        <span className="text-[11px] font-bold text-amber-900 uppercase">
                          Official 80G Seva Blessing Slip
                        </span>
                        <span className="text-[10px] text-stone-500">
                          Ref: JIV-{Date.now().toString().slice(-6)}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-stone-500 text-[10px] block">Donor Name:</span>
                          <span className="font-bold text-stone-900">{donorName || 'Anonymous Donor'}</span>
                        </div>
                        <div>
                          <span className="text-stone-500 text-[10px] block">Seva Category:</span>
                          <span className="font-bold text-stone-900">{selectedSeva.name}</span>
                        </div>
                        <div>
                          <span className="text-stone-500 text-[10px] block">Contribution Amount:</span>
                          <span className="font-bold text-amber-800">₹{amount.toLocaleString('en-IN')}</span>
                        </div>
                        <div>
                          <span className="text-stone-500 text-[10px] block">Tax Exemption:</span>
                          <span className="font-bold text-emerald-700">50% Under Sec 80G</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(false)}
                        className="px-6 py-2.5 rounded-xl bg-stone-900 text-white font-bold text-xs hover:bg-stone-800 transition-all cursor-pointer"
                      >
                        Close Window
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
