import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAM_MEMBERS } from '../data/team';
import { TeamMember } from '../types';
import { Sparkles, MapPin, Award, ChevronRight, ChevronLeft, X, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';
import { useContent } from '../utils/siteContent';

const MEMBERS_PER_PAGE = 6;

export const TeamSection: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const sectionTopRef = useRef<HTMLDivElement>(null);
  const TEAM = useContent<TeamMember>('team', TEAM_MEMBERS);

  const totalPages = Math.ceil(TEAM.length / MEMBERS_PER_PAGE);
  const startIndex = (currentPage - 1) * MEMBERS_PER_PAGE;
  const currentMembers = TEAM.slice(startIndex, startIndex + MEMBERS_PER_PAGE);

  const handleOpenMember = (member: TeamMember) => {
    playPageTurnSound();
    setSelectedMember(member);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      playPageTurnSound();
      setCurrentPage(newPage);
      if (sectionTopRef.current) {
        sectionTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section id="team" ref={sectionTopRef} className="py-24 bg-[#F8F5EE] text-stone-900 relative border-y border-[#E8DFC8]/60 scroll-mt-20">
      {/* Decorative subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e17726_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
          >
            Meet Our Dedicated Team
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17] pt-0.5">
            Guided by Devotion, Unified in Compassionate Service
          </p>

          <p className="text-xs sm:text-sm text-[#786C62] font-medium">
            Page {currentPage} of {totalPages} • Showing {startIndex + 1}–{Math.min(startIndex + MEMBERS_PER_PAGE, TEAM.length)} of {TEAM.length} dedicated sevaks
          </p>
        </div>

        {/* Team Grid with Balanced Photos & Page Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {currentMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => handleOpenMember(member)}
                className="group relative bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-md hover:shadow-xl hover:border-amber-400/80 transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Portrait Image (Slightly Smaller Square Format) */}
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-100 shadow-inner">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top filter brightness-95 group-hover:brightness-105 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />

                  <div className="absolute bottom-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="p-1.5 rounded-full bg-white/90 text-amber-900 shadow-lg flex items-center justify-center">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Name & Post (Clean Minimal Info) */}
                <div className="pt-3.5 pb-1 px-1 text-center space-y-0.5">
                  <h3 className="text-xl font-serif font-bold text-[#2E1F14] group-hover:text-[#E17726] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#E17726]">
                    {member.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="inline-flex items-center space-x-2 p-1.5 rounded-2xl bg-white border border-stone-200 shadow-sm">
            {/* Previous Page Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#2E1F14] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-amber-50 hover:text-[#E17726] transition-all flex items-center space-x-1 cursor-pointer"
              title="Previous Team Page"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Numeric Page Buttons */}
            <div className="flex items-center space-x-1 px-1 border-x border-stone-200">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  type="button"
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold font-cinzel transition-all cursor-pointer ${
                    currentPage === pageNum
                      ? 'bg-[#E17726] text-white shadow-md scale-105'
                      : 'text-stone-700 hover:bg-amber-50 hover:text-[#E17726]'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            {/* Next Page Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#2E1F14] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-amber-50 hover:text-[#E17726] transition-all flex items-center space-x-1 cursor-pointer"
              title="Next Team Page"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Join Our Team Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 bg-gradient-to-r from-[#FFF6EC] via-[#FDF0E0] to-[#FFE7CD] rounded-3xl p-8 sm:p-10 text-stone-900 shadow-xl relative overflow-hidden border-2 border-[#E17726]/35 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-[#E17726]/10 blur-3xl pointer-events-none" />

          <div className="space-y-3 text-center md:text-left z-10 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/12 text-[#C25410] text-xs font-cinzel tracking-widest uppercase font-bold border border-[#E17726]/30 shadow-xs">
              <HeartHandshake className="w-3.5 h-3.5 text-[#E17726]" />
              <span>Offer Your Skills in Sevā</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2E1F14]">
              Desire to Serve in Book Outreach or Technology?
            </h3>
            <p className="text-[#5C4533] text-sm sm:text-base leading-relaxed font-medium">
              Whether you are a translator, graphic artist, software engineer, or enthusiastic book distributor, your talents can inspire thousands of seeking souls.
            </p>
          </div>

          <div className="z-10 flex-shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const contactEl = document.getElementById('contact');
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#E17726] via-orange-500 to-amber-500 text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-orange-500/35 hover:brightness-105 active:scale-95 transition-all border border-amber-300/40"
            >
              <Sparkles className="w-4 h-4 text-amber-100" />
              <span>Become a Team Sevak</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Team Member Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-300/50 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header Banner */}
              <div className="relative bg-gradient-to-r from-[#2E1F14] to-[#432d1d] p-6 text-white flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-md flex-shrink-0">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold font-cinzel tracking-wider uppercase border border-amber-400/30">
                      {selectedMember.roleCategory}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white mt-1">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs text-amber-200/90 font-medium">
                      {selectedMember.title}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto font-sans text-stone-800">
                {/* Meta details bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200/80 text-xs text-stone-700">
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span className="font-semibold">Base: {selectedMember.location}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span className="font-semibold">{selectedMember.yearsOfService}</span>
                  </div>
                </div>

                {/* Personal Quote */}
                <div className="p-4 bg-[#FFFDFB] border-l-4 border-[#E17726] rounded-r-2xl shadow-sm italic text-stone-800 font-serif text-sm sm:text-base leading-relaxed">
                  "{selectedMember.quote}"
                </div>

                {/* Full Biography */}
                <div className="space-y-2">
                  <h4 className="text-sm font-cinzel font-bold text-[#2E1F14] uppercase tracking-wider flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#E17726]" />
                    <span>Sevā Biography</span>
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {selectedMember.bio}
                  </p>
                </div>

                {/* Key Contributions */}
                <div className="space-y-3">
                  <h4 className="text-sm font-cinzel font-bold text-[#2E1F14] uppercase tracking-wider flex items-center space-x-2">
                    <Award className="w-4 h-4 text-[#E17726]" />
                    <span>Key Sevā Milestones</span>
                  </h4>
                  <div className="space-y-2">
                    {selectedMember.keyContributions.map((contrib, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{contrib}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
