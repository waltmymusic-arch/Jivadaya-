import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

interface TopCategoriesProps {
  onNavigateToStore: (category?: string) => void;
}

export const TopCategories: React.FC<TopCategoriesProps> = ({ onNavigateToStore }) => {
  const collections = [
    {
      title: 'Bhagavad Gita Series',
      count: '10+ Editions',
      category: 'Ancient Classics',
      bg: 'from-amber-950 to-stone-900',
      description: 'Timeless spiritual dialogue on duty, devotion, and supreme knowledge.'
    },
    {
      title: 'Srimad Bhagavatam',
      count: '12 Cantos',
      category: 'Ancient Classics',
      bg: 'from-stone-900 to-amber-900',
      description: 'The postgraduate study of the science of Godhead and universal cosmology.'
    },
    {
      title: 'Beginner Collection',
      count: 'Essential Philosophy',
      category: 'Philosophy',
      bg: 'from-amber-900 to-yellow-950',
      description: 'Clear introductory guides on karma, reincarnation, and meditation.'
    },
    {
      title: 'Children & Youth',
      count: 'Illustrated Parables',
      category: 'Children & Youth',
      bg: 'from-amber-800 to-amber-950',
      description: 'Inspiring stories of bravery, virtue, and compassion with vibrant art.'
    },
  ];

  return (
    <section className="py-10 sm:py-12 bg-[#FFFDFB] text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#2E1F14] tracking-tight leading-none"
          >
            Top <span className="bg-gradient-to-r from-[#D96B27] via-[#C85A17] to-[#8C3A00] bg-clip-text text-transparent italic font-serif">Categories</span>
          </motion.h2>

          <div className="flex items-center justify-center space-x-3 pt-2">
            <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D96B27]/40"></span>
            <span className="text-[#D96B27] text-base sm:text-lg">✦</span>
            <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17]">
              Curated Collections of Transcendental Wisdom
            </p>
            <span className="text-[#D96B27] text-base sm:text-lg">✦</span>
            <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D96B27]/40"></span>
          </div>
        </div>

        {/* 4 Top Category Cards Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => {
                playPageTurnSound();
                onNavigateToStore(col.category);
              }}
              className="p-7 rounded-3xl bg-gradient-to-br from-[#FFF8F0] via-[#FDF2E4] to-[#FFEAD4] text-stone-900 border-2 border-[#E17726]/30 shadow-[0_10px_30px_rgba(225,119,38,0.10)] cursor-pointer hover:scale-[1.03] hover:shadow-[0_18px_40px_rgba(225,119,38,0.22)] hover:border-[#E17726] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden min-h-[260px]"
            >
              {/* Background subtle golden glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#E17726]/15 via-amber-200/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="space-y-3 z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100/90 text-amber-900 text-[10px] font-cinzel tracking-widest uppercase font-bold border border-amber-300/80 shadow-xs">
                  {col.count}
                </span>
                <h3 className="font-serif text-2xl font-bold leading-tight text-[#2E1F14] group-hover:text-[#D96B27] transition-colors">
                  {col.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-sans line-clamp-2">
                  {col.description}
                </p>
              </div>

              <div className="pt-6 flex items-center justify-between text-xs font-semibold text-[#D96B27] z-10 border-t border-amber-200/80">
                <span className="group-hover:text-[#8C3A00] transition-colors font-medium">Browse Collection</span>
                <div className="w-8 h-8 rounded-full bg-amber-100/90 border border-amber-300/80 group-hover:bg-[#E17726] text-[#D96B27] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
