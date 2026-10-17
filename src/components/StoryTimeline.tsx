import React, { useState } from 'react';
import { motion } from 'motion/react';
import { History, Sparkles, Flag, Milestone, Sun, Rocket, ChevronRight } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

interface TimelineItem {
  year: string;
  stage: string;
  title: string;
  description: string;
  details: string;
  icon: any;
  metric: string;
}

export const StoryTimeline: React.FC = () => {
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null);

  const timelineData: TimelineItem[] = [
    {
      year: '1965',
      stage: 'The Sacred Seed',
      title: 'Jaladuta Transatlantic Voyage',
      description: 'Srila Prabhupada boarded the freighter Jaladuta with 40 rupees and 200 sets of Srimad-Bhagavatam to bring Vedic wisdom to the West.',
      details: 'Overcoming two heart attacks at sea, Srila Prabhupada composed the historic Boston Harbor Prayer, laying the foundation for global book distribution.',
      icon: Flag,
      metric: '200 Sets of Srimad-Bhagavatam',
    },
    {
      year: '1966',
      stage: 'Founding Chapter',
      title: '26 Second Ave & First Gita Dictation',
      description: 'Incorporation of ISKCON in New York City and typing the original manuscript of Bhagavad-Gita As It Is.',
      details: 'Every verse was dictated with word-for-word Sanskrit transliteration, purports, and deep devotion, sparking the worldwide Krishna Consciousness movement.',
      icon: Milestone,
      metric: 'First English Manuscript',
    },
    {
      year: '1972',
      stage: 'Global Expansion',
      title: 'Macmillan Publishing & Sankirtan Revolution',
      description: 'Macmillan published the unabridged Bhagavad-Gita As It Is, leading to millions of books distributed globally by dedicated disciples.',
      details: 'Established world-class translation and printing divisions, printing sacred literatures in over 80 major world languages.',
      icon: History,
      metric: 'Millions Distributed Globally',
    },
    {
      year: '1975',
      stage: 'Monumental Marathon',
      title: '17-Volume Sri Chaitanya-Charitamrita Sprint',
      description: 'Completed the translation, editing, illustrating, and publishing of 17 full volumes of Chaitanya-Charitamrita in just 2 months.',
      details: 'Working day and night, scholars and artists achieved an unprecedented publishing marathon praised by academics worldwide.',
      icon: Sparkles,
      metric: '17 Hardcover Volumes in 60 Days',
    },
    {
      year: '2012',
      stage: 'Jivadaya Pune Sanctuary',
      title: 'ISKCON NVCC Pune & Jivadaya Initiative',
      description: 'Establishment of the NVCC Temple in Pune and the Jivadaya Trust dedicated to book distribution, wisdom education, and prasadam relief.',
      details: 'Jivadaya Pune expanded mobile wisdom vans, e-learning courses, youth outreach, and Gita contests reaching millions of seekers.',
      icon: Sun,
      metric: '5M+ Literatures Distributed',
    },
    {
      year: '2026+',
      stage: '130th Vyasapuja Mission',
      title: 'Global Homage & Universal Literature Outreach',
      description: 'Celebrating the 130th Vyasapuja of Srila Prabhupada with massive book distribution marathons and digital archives.',
      details: 'Distributing 10 Million sacred texts in schools, universities, hospitals, and digital platforms globally in honour of the Guru Parampara.',
      icon: Rocket,
      metric: 'Goal: 10M Souls Enlightened',
    },
  ];

  return (
    <section id="story" className="py-24 bg-[#141210] text-[#fdfbf7] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-cinzel tracking-widest uppercase"
          >
            <History className="w-3.5 h-3.5 text-amber-400" />
            <span>Chapter I • Our Sacred Journey</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#FAF5E8] bg-gradient-to-r from-[#FFFDFB] via-[#FFE4CD] to-[#FFD2A8] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(225,119,38,0.25)]"
          >
            Half a Century of Unbroken Service
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-amber-300 pt-1">
            From Jaladuta Transatlantic Voyage to Worldwide Book Distribution
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-amber-100/90 font-light leading-relaxed"
          >
            From Srila Prabhupada’s historic ocean voyage aboard the Jaladuta to Jivadaya ISKCON Pune’s worldwide book distribution mission — trace our sacred evolution through decades of devotion.
          </motion.p>
        </div>

        {/* Animated Interactive Timeline */}
        <div className="mt-20 relative">
          {/* Central Connecting Golden Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/10 via-amber-400/80 to-amber-500/10 hidden md:block" />

          <div className="space-y-12 md:space-y-16">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const IconComp = item.icon;
              const isHovered = activeMilestone === idx;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                  onMouseEnter={() => {
                    playPageTurnSound();
                    setActiveMilestone(idx);
                  }}
                  onMouseLeave={() => setActiveMilestone(null)}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Box */}
                  <div className="w-full md:w-1/2 px-0 md:px-8">
                    <div
                      className={`p-8 rounded-3xl bg-stone-900/90 border transition-all duration-300 shadow-2xl relative space-y-3 cursor-pointer ${
                        isHovered
                          ? 'border-amber-400 bg-stone-900 shadow-[0_0_30px_rgba(212,175,55,0.25)] scale-[1.02]'
                          : 'border-amber-500/20 hover:border-amber-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 font-cinzel text-[10px] tracking-widest uppercase border border-amber-500/30">
                          {item.stage}
                        </span>
                        <span className="font-cinzel text-xl font-bold text-amber-400">
                          {item.year}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-100">
                        {item.title}
                      </h3>

                      <p className="text-xs text-stone-300 font-light leading-relaxed">
                        {item.description}
                      </p>

                      {/* Expanded Details on Hover / Tap */}
                      <div className="pt-3 border-t border-amber-900/40 flex items-center justify-between text-xs text-amber-200">
                        <span className="italic font-serif">{item.metric}</span>
                        <ChevronRight className={`w-4 h-4 transform transition-transform ${isHovered ? 'translate-x-1 text-amber-300' : 'text-stone-500'}`} />
                      </div>

                      {isHovered && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="text-[11px] text-amber-200/90 bg-amber-950/60 p-3 rounded-xl border border-amber-500/30 mt-2 font-serif leading-relaxed"
                        >
                          ✨ {item.details}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Center Node / Emblem */}
                  <div className="my-4 md:my-0 flex items-center justify-center z-20">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isHovered
                        ? 'bg-amber-400 text-stone-950 border-amber-200 shadow-[0_0_20px_#d4af37] scale-125'
                        : 'bg-stone-950 text-amber-400 border-amber-500/50'
                    }`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Empty Spacer Column for Desktop Alternate Grid */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
