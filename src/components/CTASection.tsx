import React from 'react';
import { motion } from 'motion/react';
import { Heart, Users, Sparkles } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface CTASectionProps {
  onOpenDonateModal: () => void;
  onNavigateToStore?: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onOpenDonateModal,
  onScrollToSection,
}) => {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF5EB] text-stone-900 relative overflow-hidden border-t border-amber-200/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 text-[#E17726] text-xs font-cinzel font-semibold tracking-widest uppercase shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#E17726]" />
          <span>Become Part of the Eternal Journey</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight leading-tight max-w-2xl mx-auto"
        >
          Support Our Mission
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed max-w-2xl mx-auto"
        >
          Whether by volunteering on mobile vans, assisting local seva programs, or sponsoring library grants—you hold the power to keep eternal wisdom alive.
        </motion.p>

        {/* 2 Primary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto relative z-10"
        >
          {/* Volunteer Button */}
          <button
            onClick={() => {
              playPageTurnSound();
              onScrollToSection('contact');
            }}
            className="group p-5 rounded-2xl bg-gradient-to-br from-[#FFF8F0] via-[#FDF3E7] to-[#FFEAD4] text-stone-900 border-2 border-amber-300/80 hover:border-[#E17726] hover:scale-[1.02] transition-all shadow-md flex flex-col items-center space-y-2 text-center"
          >
            <div className="w-11 h-11 rounded-full bg-orange-100/90 border border-orange-200 flex items-center justify-center text-[#E17726] group-hover:bg-[#E17726] group-hover:text-white transition-colors">
              <Users className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-base text-[#2E1F14] group-hover:text-[#E17726] transition-colors">Volunteer</span>
            <span className="text-xs text-stone-600 font-medium">Join local distribution</span>
          </button>

          {/* Donate / Sponsor Books Button */}
          <button
            onClick={() => {
              playSingingBowlSound();
              onOpenDonateModal();
            }}
            className="group p-5 rounded-2xl bg-gradient-to-br from-[#FFF8F2] via-[#FDF1E8] to-[#FFE8DA] text-stone-900 border-2 border-rose-300/80 hover:border-rose-500 hover:scale-[1.02] transition-all shadow-md flex flex-col items-center space-y-2 text-center"
          >
            <div className="w-11 h-11 rounded-full bg-rose-50 border border-rose-200/80 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors flex items-center justify-center">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <span className="font-serif font-bold text-base text-[#2E1F14] group-hover:text-rose-700 transition-colors">Sponsor Books</span>
            <span className="text-xs text-stone-600 font-medium">Fund library grants</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

