import React from 'react';
import { motion } from 'motion/react';
import { NEWS_DATA } from '../data/news';
import { NewsArticle } from '../types';
import { Clock, ArrowRight, Sparkles } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

interface NewsSectionProps {
  onOpenArticle?: (article: NewsArticle) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onOpenArticle }) => {
  const handleOpenArticle = (art: NewsArticle) => {
    playPageTurnSound();
    if (onOpenArticle) {
      onOpenArticle(art);
    }
  };

  return (
    <section id="news" className="py-24 bg-[#FFFDFB] text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/10 border border-[#E17726]/30 text-[#8F4410] text-xs font-cinzel tracking-widest uppercase font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D96B27]" />
            <span>Digital Journal & Stories</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
          >
            Latest Insights
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17] pt-0.5">
            Wisdom & Stories from the Divine Path
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            Insights, wisdom, and updates from our spiritual community
          </motion.p>
        </div>

        {/* Articles Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_DATA.slice(0, 3).map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              onClick={() => handleOpenArticle(article)}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-[#E17726] transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-950/80 text-amber-300 text-[10px] font-cinzel font-bold tracking-widest uppercase backdrop-blur-md">
                  {article.category}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-[11px] text-stone-500">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-amber-700" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-800">
                  <span>READ FULL ESSAY</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
