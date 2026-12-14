import React, { useState, useMemo } from 'react';
import { submitForm } from '../utils/submitForm';
import { useContent } from '../utils/siteContent';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Briefcase,
  Heart,
  Mail,
  Phone,
  Sparkles,
  ChevronRight,
  X,
  CheckCircle2,
  Send,
  Compass,
  ArrowRight
} from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

import { SEVA_POSITIONS, type SevaPosition } from '../data/positions';
export type { SevaPosition };

export const SevaOpportunitiesSection: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string>('All Departments');
  const [selectedType, setSelectedType] = useState<string>('All Types');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Application Modal State
  const [applyingFor, setApplyingFor] = useState<SevaPosition | null>(null);
  const [isGeneralInquiry, setIsGeneralInquiry] = useState<boolean>(false);
  const [applicantName, setApplicantName] = useState<string>('');
  const [applicantEmail, setApplicantEmail] = useState<string>('');
  const [applicantPhone, setApplicantPhone] = useState<string>('');
  const [applicantCity, setApplicantCity] = useState<string>('');
  const [applicantNotes, setApplicantNotes] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const remotePositions = useContent<any>('positions', SEVA_POSITIONS);
  const positions: SevaPosition[] = useMemo(() => {
    const typeMap: Record<string, SevaPosition['type']> = { 'full-time': 'Full-Time', 'part-time': 'Part-Time', volunteer: 'Volunteer', remote: 'Remote' };
    return remotePositions.map((p: any) => ({
      ...p,
      department: p.department || '',
      departmentCode: p.departmentCode || p.department || 'General',
      type: typeMap[String(p.type || '').toLowerCase()] || 'Volunteer',
      openPositions: p.openPositions ?? 1,
      location: p.location || '',
      description: p.description || '',
      skills: p.skills || [],
    }));
  }, [remotePositions]);

  // Departments list for filter
  const departments = useMemo(() => {
    const set = new Set<string>();
    positions.forEach((pos) => set.add(pos.departmentCode));
    return ['All Departments', ...Array.from(set)];
  }, [positions]);

  // Types list for filter
  const types = ['All Types', 'Full-Time', 'Part-Time', 'Volunteer', 'Remote'];

  // Filtered positions
  const filteredPositions = useMemo(() => {
    return positions.filter((pos) => {
      const matchDept = selectedDept === 'All Departments' || pos.departmentCode === selectedDept;
      const matchType = selectedType === 'All Types' || pos.type === selectedType;
      const matchSearch =
        searchQuery.trim() === '' ||
        pos.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pos.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pos.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pos.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchDept && matchType && matchSearch;
    });
  }, [positions, selectedDept, selectedType, searchQuery]);

  const handleOpenApplication = (position?: SevaPosition) => {
    playPageTurnSound();
    if (position) {
      setApplyingFor(position);
      setIsGeneralInquiry(false);
    } else {
      setApplyingFor(null);
      setIsGeneralInquiry(true);
    }
    setIsSubmitted(false);
  };

  const handleCloseModal = () => {
    setApplyingFor(null);
    setIsGeneralInquiry(false);
    setIsSubmitted(false);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    const res = await submitForm('seva', {
      name: applicantName,
      email: applicantEmail,
      phone: applicantPhone,
      city: applicantCity,
      subject: applyingFor ? `Seva application: ${applyingFor.title}` : 'General seva inquiry',
      position: applyingFor?.title,
      message: applicantNotes,
    });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    playSingingBowlSound();
    setIsSubmitted(true);
    setTimeout(() => {
      // Auto-reset form after 4 seconds
      setApplicantName('');
      setApplicantEmail('');
      setApplicantPhone('');
      setApplicantCity('');
      setApplicantNotes('');
    }, 4000);
  };

  return (
    <section id="seva-opportunities" className="py-20 bg-[#FAF7F2] text-stone-900 relative border-b border-[#E8DFC8]/60 scroll-mt-24">
      {/* Decorative ambient backdrop */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Top Header with Badge */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-100/80 border border-amber-300 text-amber-900 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Join Our Mission & Devotional Service</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight">
            Jivadaya Sevak Opportunities
          </h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17]">
            Offer Your Talents & Dedication in the Service of Sacred Wisdom
          </p>

          <p className="text-stone-600 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            Discover meaningful ways to dedicate your skills—from multimedia and outreach to technology and publications—helping spread transcendental peace worldwide.
          </p>
        </div>

        {/* Interactive Filter Toolbar (Professional Redesign matching the requested layout) */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Left Title / Count Indicator */}
          <div className="flex items-center space-x-2 text-stone-800 font-serif font-bold text-sm sm:text-base shrink-0">
            <Compass className="w-4 h-4 text-[#E17726]" />
            <span>Open Positions:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#E17726]/10 text-[#E17726] text-xs font-bold font-sans">
              {filteredPositions.length} Available
            </span>
          </div>

          {/* Right Filters & Live Search */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1 justify-end">
            
            {/* Department Dropdown Filter */}
            <div className="relative min-w-[150px]">
              <select
                value={selectedDept}
                onChange={(e) => {
                  playPageTurnSound();
                  setSelectedDept(e.target.value);
                }}
                className="w-full appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-300 hover:border-amber-400 text-stone-800 text-xs sm:text-sm font-medium rounded-xl px-3.5 py-2.5 pr-8 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
                ▼
              </div>
            </div>

            {/* Type Dropdown Filter */}
            <div className="relative min-w-[130px]">
              <select
                value={selectedType}
                onChange={(e) => {
                  playPageTurnSound();
                  setSelectedType(e.target.value);
                }}
                className="w-full appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-300 hover:border-amber-400 text-stone-800 text-xs sm:text-sm font-medium rounded-xl px-3.5 py-2.5 pr-8 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
                ▼
              </div>
            </div>

            {/* Search Input Bar */}
            <div className="relative flex-1 sm:max-w-xs min-w-[180px]">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search opportunities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50 hover:bg-stone-100 focus:bg-white border border-stone-300 focus:border-[#E17726] text-stone-800 text-xs sm:text-sm rounded-xl pl-9 pr-3.5 py-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs cursor-pointer p-1"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2-Column Responsive Layout: Left = Cards List, Right = Mission & Contact Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 cols): Opportunities List */}
          <div className="lg:col-span-7 space-y-4">
            {filteredPositions.length > 0 ? (
              filteredPositions.map((pos) => (
                <motion.div
                  key={pos.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="group bg-white rounded-2xl p-5 sm:p-6 border border-stone-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden"
                >
                  {/* Left Edge Accent Bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E17726] opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Position Details */}
                  <div className="space-y-2.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2E1F14] group-hover:text-[#E17726] transition-colors">
                        {pos.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold">
                        {pos.openPositions} open position{pos.openPositions > 1 ? 's' : ''}
                      </span>
                    </div>

                    {/* Metadata Items with Icons matching user request */}
                    <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-stone-600 font-medium">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#E17726]" />
                        <span>{pos.location}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#E17726]" />
                        <span>{pos.department}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#E17726]" />
                        <span>{pos.type}</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed pt-1">
                      {pos.description}
                    </p>

                    {/* Skills pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {pos.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="shrink-0 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleOpenApplication(pos)}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E17726] to-[#d66518] hover:from-[#d66518] hover:to-[#b84e0a] text-white font-serif font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <span>Apply</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="p-10 rounded-2xl bg-white border border-dashed border-stone-300 text-center space-y-3">
                <Compass className="w-8 h-8 text-stone-400 mx-auto" />
                <p className="font-serif text-lg font-bold text-stone-700">No matching seva opportunities found</p>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Try clearing your search query or filters, or send a general seva inquiry to offer custom devotional support.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDept('All Departments');
                    setSelectedType('All Types');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* Right Column (5 cols): Devotional Seva Mission & Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-md space-y-6 relative overflow-hidden">
              
              {/* Professional Sacred Image (NOT using the attached third-party photo, using authentic Jivadaya devotion image) */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-stone-100 shadow-inner group">
                <img
                  src="/donate-images/bdnvcc.jpeg"
                  alt="Jivadaya Devotees Book Distribution and Temple Seva"
                  className="w-full h-full object-cover object-center filter brightness-95 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />
                
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[10px] font-cinzel font-bold text-amber-300 uppercase tracking-widest">
                    Pure Devotional Service
                  </p>
                  <p className="font-serif text-sm font-bold text-white/95">
                    ISKCON Pune NVCC · Global Sankirtan Mission
                  </p>
                </div>
              </div>

              {/* Devotional Mission Narrative */}
              <div className="space-y-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1F14] leading-tight">
                  United in Compassion & Purpose
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  We are a dedicated team of devotees, volunteers, and professionals passionate about uplifting humanity through authentic Vedic wisdom, sacred literature distribution, and universal welfare.
                </p>
              </div>

              {/* Contact Us Details with Icons */}
              <div className="pt-2 border-t border-stone-200 space-y-3">
                <p className="text-xs font-cinzel font-bold text-[#C85A17] uppercase tracking-wider">
                  Direct Seva Helpline
                </p>

                <div className="space-y-2 text-xs sm:text-sm text-stone-700">
                  <a
                    href="mailto:admin@jivadaya.org"
                    className="flex items-center gap-2.5 hover:text-[#E17726] transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-[#E17726] group-hover:bg-[#E17726] group-hover:text-white transition-colors shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-stone-400 font-semibold uppercase">Email Us</span>
                      <span className="font-semibold text-stone-900">admin@jivadaya.org</span>
                    </div>
                  </a>

                  <a
                    href="tel:+918380077622"
                    className="flex items-center gap-2.5 hover:text-[#E17726] transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-[#E17726] group-hover:bg-[#E17726] group-hover:text-white transition-colors shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-stone-400 font-semibold uppercase">Call / WhatsApp</span>
                      <span className="font-semibold text-stone-900">+91 83800 77622</span>
                    </div>
                  </a>

                  <div className="flex items-center gap-2.5 text-stone-600 pt-1">
                    <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <span className="block text-[10px] text-stone-400 font-semibold uppercase">Temple Location</span>
                      <span>ISKCON Pune NVCC, Katraj-Kondhwa Bypass, Pune, India</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* General Inquiry Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenApplication()}
                  className="w-full py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-serif font-bold text-xs uppercase tracking-wider transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-[#E17726] fill-amber-200" />
                  <span>Send General Seva Inquiry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE SEVA APPLICATION MODAL
          ========================================================================= */}
      <AnimatePresence>
        {(applyingFor || isGeneralInquiry) && (
          <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-stone-950/70 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200 z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>

              {isSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#2E1F14]">
                    Hare Krishna! Application Received
                  </h3>

                  <p className="text-stone-600 text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-stone-900">{applicantName}</strong>. Our Seva Coordination team will contact you shortly via email and phone.
                  </p>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-2.5 rounded-full bg-stone-900 text-amber-200 text-xs font-bold uppercase tracking-wider hover:bg-stone-800 transition-all cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  {/* Modal Header */}
                  <div>
                    <span className="text-[10px] font-cinzel font-bold text-[#E17726] uppercase tracking-wider">
                      {applyingFor ? applyingFor.department : 'General Volunteer Inquiry'}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#2E1F14] leading-tight mt-0.5">
                      {applyingFor ? `Apply for ${applyingFor.title}` : 'Join the Jivadaya Sevak Team'}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      {applyingFor
                        ? `${applyingFor.type} • ${applyingFor.location}`
                        : 'Tell us about your interests, skills, and how you wish to serve.'}
                    </p>
                  </div>

                  {/* Form Inputs */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="e.g. Radhika Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#E17726] text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#E17726] text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#E17726] text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Current City / Location
                      </label>
                      <input
                        type="text"
                        value={applicantCity}
                        onChange={(e) => setApplicantCity(e.target.value)}
                        placeholder="e.g. Pune, Maharashtra"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#E17726] text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Brief Experience, Skills & Devotional Background
                      </label>
                      <textarea
                        rows={3}
                        value={applicantNotes}
                        onChange={(e) => setApplicantNotes(e.target.value)}
                        placeholder="Share your background, portfolio links, or specific seva interests..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#E17726] text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#E17726] to-[#d66518] hover:from-[#d66518] hover:to-[#b84e0a] text-white font-serif font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Seva Application</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};