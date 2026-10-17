import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IMPACT_STATS } from '../data/impact';
import { BookOpen, Building2, Users, Utensils, Globe, Sparkles, GraduationCap, Video, FileText, HelpCircle, Award, CheckCircle2, Clock, ArrowRight, X, Play, Check, Laptop } from 'lucide-react';
import { formatNumber } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface ELearningFeature {
  title: string;
  description: string;
  icon: React.ElementType;
}

const CARD_1_DATA = {
  badge: 'E-Learning Platform',
  title: 'Learn at Your Own Pace. Grow Spiritually Every Day.',
  description: 'Structured video lessons, downloadable notes, interactive quizzes, and certificates—all rooted in timeless Vedic teachings. Begin your transformative journey today with our comprehensive online learning platform.',
  image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
  highlights: [
    'Structured Video Lessons by Renowned Teachers',
    'Downloadable Notes & Reference Material',
    'Interactive Quizzes & Self-Assessments',
    'Official Completion Certificates'
  ]
};

const CARD_2_FEATURES: ELearningFeature[] = [
  {
    title: 'Video Lessons',
    description: 'High-quality spiritual discourse videos by renowned teachers',
    icon: Video
  },
  {
    title: 'Downloadable Notes',
    description: 'Comprehensive study materials and reference guides',
    icon: FileText
  },
  {
    title: 'Interactive Quizzes',
    description: 'Test your understanding with engaging assessments',
    icon: HelpCircle
  },
  {
    title: 'Certificates',
    description: 'Earn completion certificates for your spiritual journey',
    icon: Award
  },
  {
    title: 'Cross-Device Access',
    description: 'Learn anywhere, anytime on all your devices',
    icon: Laptop
  }
];

export const ImpactSection: React.FC = () => {
  const [isEnrolledCard1, setIsEnrolledCard1] = useState<boolean>(false);
  const [isEnrolledCard2, setIsEnrolledCard2] = useState<boolean>(false);
  const [showSuccessToast, setShowSuccessToast] = useState<string | null>(null);

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Book': return BookOpen;
      case 'Building2': return Building2;
      case 'Users': return Users;
      case 'Utensils': return Utensils;
      default: return Globe;
    }
  };

  const handleEnrollCard1 = () => {
    playSingingBowlSound();
    setIsEnrolledCard1(true);
    setShowSuccessToast('Successfully enrolled in the E-Learning Platform!');
    setTimeout(() => setShowSuccessToast(null), 4500);
  };

  const handleEnrollCard2 = () => {
    playSingingBowlSound();
    setIsEnrolledCard2(true);
    setShowSuccessToast('Successfully registered for Cross-Device Access & Portal Features!');
    setTimeout(() => setShowSuccessToast(null), 4500);
  };

  return (
    <section id="impact" className="py-24 bg-[#FFFDFB] text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/10 border border-[#E17726]/30 text-[#8F4410] text-xs font-cinzel tracking-widest uppercase font-bold"
          >
            <Globe className="w-3.5 h-3.5 text-[#D96B27]" />
            <span>Global Footprint of Light</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
          >
            Measurable Spiritual Impact
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17] pt-1">
            Illuminating Lives with Sacred Wisdom & Compassion
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-800 font-medium leading-relaxed"
          >
            Every volume distributed, every meal cooked, and every sanctuary opened represents a beacon of hope for humanity.
          </motion.p>
        </div>

        {/* Counters Grid with 3D Flip Card Effect */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_STATS.map((stat, idx) => {
            const IconComponent = getStatIcon(stat.icon);
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="impact-flip-card cursor-pointer"
              >
                <div className="impact-flip-card-inner">
                  {/* FRONT FACE */}
                  <div className="impact-flip-card-front space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFF2E5] border border-[#E17726]/30 flex items-center justify-center text-[#E17726] shadow-sm">
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-cinzel text-3xl sm:text-4xl font-bold text-[#2E1F14]">
                        {formatNumber(stat.value)}{stat.suffix}
                      </p>
                      <p className="text-xs font-bold text-[#E17726] uppercase tracking-wider">
                        {stat.label}
                      </p>
                    </div>

                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[11px] font-semibold text-stone-500 border border-stone-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E17726] animate-pulse" />
                        Hover to flip
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className="impact-flip-card-back space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-white/90 border border-[#E17726]/35 flex items-center justify-center text-[#E17726] shadow-xs">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <p className="font-serif text-sm font-bold text-[#C85A17] uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#2E1F14]">
                        {formatNumber(stat.value)}{stat.suffix}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C4533] leading-relaxed font-medium">
                      {stat.description}
                    </p>

                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#E17726]/35 text-[11px] font-semibold text-[#C85A17] shadow-2xs">
                        ✨ Verified Global Seva
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* JIVADAYA E-LEARNING PORTAL SECTION (Replaces Regional Map) */}
        {/* ========================================================= */}
        <div className="mt-24 relative">
          {/* Portal Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#E17726]/10 text-[#E17726] text-xs font-cinzel tracking-widest uppercase font-bold">
              <GraduationCap className="w-4 h-4 text-[#E17726]" />
              <span>Jivadaya E-Learning Portal</span>
              <Sparkles className="w-3.5 h-3.5 text-[#E17726]" />
            </div>

            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E1F14] tracking-tight">
              E-Learning Portal – Timeless Vedic Wisdom Online
            </h3>

            <p className="text-sm sm:text-base text-stone-600 font-normal max-w-2xl mx-auto leading-relaxed">
              Explore structured online courses rooted in authentic Vedic teachings. Learn anywhere, anytime, with video lectures, study guides, interactive quizzes, and certified completions.
            </p>

            {/* Portal Features Banner */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-stone-700">
              <div className="px-3.5 py-1.5 rounded-full bg-stone-100/80 border border-stone-200 flex items-center space-x-1.5">
                <Video className="w-3.5 h-3.5 text-[#E17726]" />
                <span>Structured Video Lessons</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-stone-100/80 border border-stone-200 flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5 text-[#E17726]" />
                <span>Downloadable Notes</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-stone-100/80 border border-stone-200 flex items-center space-x-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#E17726]" />
                <span>Interactive Quizzes</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-stone-100/80 border border-stone-200 flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-[#E17726]" />
                <span>Completion Certificates</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-stone-100/80 border border-stone-200 flex items-center space-x-1.5">
                <Laptop className="w-3.5 h-3.5 text-[#E17726]" />
                <span>Cross-Device Access</span>
              </div>
            </div>
          </div>

          {/* 2 E-Learning Portal Cards */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* CARD 1: E-Learning Platform */}
            <div className="bg-white rounded-2xl border-2 border-[#E17726]/25 shadow-lg overflow-hidden flex flex-col justify-between hover:border-[#E17726] hover:shadow-2xl transition-all duration-300 group">
              <div>
                {/* Cover Banner */}
                <div className="relative h-52 sm:h-60 overflow-hidden bg-stone-900">
                  <img
                    src={CARD_1_DATA.image}
                    alt={CARD_1_DATA.badge}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E1F14]/90 via-[#2E1F14]/30 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#E17726] text-white text-[11px] font-bold tracking-widest uppercase shadow-md">
                      {CARD_1_DATA.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                    <div className="flex items-center space-x-1.5 bg-[#2E1F14]/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                      <GraduationCap className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>Online Portal</span>
                    </div>
                    <div className="flex items-center space-x-1.5 bg-[#2E1F14]/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                      <Clock className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>Self-Paced</span>
                    </div>
                  </div>
                </div>

                {/* Card Main Body */}
                <div className="p-6 sm:p-8 space-y-4">
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#2E1F14] group-hover:text-[#E17726] transition-colors leading-snug">
                    {CARD_1_DATA.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-normal">
                    {CARD_1_DATA.description}
                  </p>

                  <div className="space-y-2.5 pt-3 border-t border-stone-100">
                    {CARD_1_DATA.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs font-medium text-stone-800">
                        <CheckCircle2 className="w-4 h-4 text-[#E17726] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 sm:p-8 pt-0 bg-stone-50/50 border-t border-stone-100 flex items-center justify-between gap-4 mt-4">
                <span className="text-xs font-bold text-stone-600">
                  Jivadaya E-Learning
                </span>

                <button
                  onClick={handleEnrollCard1}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold shadow-md transition-all flex items-center justify-center space-x-2 ${
                    isEnrolledCard1
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'bg-gradient-to-r from-[#E17726] to-[#2E1F14] text-white hover:shadow-lg hover:scale-105'
                  }`}
                >
                  {isEnrolledCard1 ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Enrolled</span>
                    </>
                  ) : (
                    <>
                      <span>Start Learning Today</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* CARD 2: Features List */}
            <div className="bg-white rounded-2xl border-2 border-[#E17726]/25 shadow-lg overflow-hidden flex flex-col justify-between hover:border-[#E17726] hover:shadow-2xl transition-all duration-300 group">
              <div>
                {/* Header Banner */}
                <div className="p-6 sm:p-8 bg-gradient-to-r from-[#2E1F14] via-[#3D291B] to-[#2E1F14] text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E17726]/20 rounded-full blur-2xl" />
                  <span className="px-3.5 py-1.5 rounded-full bg-[#E17726] text-white text-[10px] font-bold tracking-widest uppercase shadow-md inline-block mb-3">
                    E-Learning Portal Features
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-amber-100">
                    Comprehensive Learning Resources
                  </h4>
                  <p className="text-xs text-stone-300 mt-1">
                    Everything you need for a complete spiritual educational experience.
                  </p>
                </div>

                {/* 5 Features List */}
                <div className="p-6 sm:p-8 space-y-4">
                  {CARD_2_FEATURES.map((feat, idx) => {
                    const IconComp = feat.icon;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#FFF9F3] border border-[#E17726]/20 hover:border-[#E17726] hover:bg-[#FFF2E5] transition-all flex items-start space-x-3.5 group/feat"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#E17726]/15 text-[#E17726] group-hover/feat:bg-[#E17726] group-hover/feat:text-white transition-colors flex items-center justify-center shrink-0 mt-0.5">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="text-sm font-bold text-[#2E1F14] group-hover/feat:text-[#E17726] transition-colors">
                            {feat.title}
                          </h5>
                          <p className="text-xs text-stone-600 mt-0.5 leading-relaxed font-normal">
                            {feat.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 sm:p-8 pt-0 bg-stone-50/50 border-t border-stone-100 flex items-center justify-between gap-4 mt-2">
                <span className="text-xs font-bold text-stone-600">
                  Cross-Device & Certified
                </span>

                <button
                  onClick={handleEnrollCard2}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold shadow-md transition-all flex items-center justify-center space-x-2 ${
                    isEnrolledCard2
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'bg-gradient-to-r from-[#E17726] to-[#2E1F14] text-white hover:shadow-lg hover:scale-105'
                  }`}
                >
                  {isEnrolledCard2 ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Registered</span>
                    </>
                  ) : (
                    <>
                      <span>Access Portal Features</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Enrollment Notification Toast */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 max-w-md bg-[#2E1F14] text-white p-4 rounded-2xl border-2 border-[#E17726] shadow-2xl flex items-center space-x-3"
          >
            <div className="w-10 h-10 rounded-full bg-[#E17726] text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-amber-300">Enrollment Successful!</p>
              <p className="text-xs text-stone-200 mt-0.5">{showSuccessToast}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

