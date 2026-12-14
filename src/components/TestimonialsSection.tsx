import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { TESTIMONIALS_DATA as BUILT_IN_TESTIMONIALS } from '../data/testimonials';
import { useContent } from '../utils/siteContent';
import { Quote, Sparkles, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

export const TestimonialsSection: React.FC = () => {
  const TESTIMONIALS_DATA = useContent<(typeof BUILT_IN_TESTIMONIALS)[number]>('testimonials', BUILT_IN_TESTIMONIALS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  // Trigger as soon as the section approaches or enters viewport
  const isInView = useInView(sectionRef, { amount: 0.1, margin: '100px 0px 100px 0px' });

  // Automatically cycle quotes every 3.5 seconds when in view and not paused
  useEffect(() => {
    if (!isInView || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [isInView, isPaused]);

  const handleNext = () => {
    playPageTurnSound();
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    playPageTurnSound();
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section ref={sectionRef} className="pt-16 pb-4 sm:pb-6 bg-[#FFFDFB] text-stone-900 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/10 border border-[#E17726]/30 text-[#8F4410] text-xs font-cinzel tracking-widest uppercase font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D96B27]" />
            <span>Transformational Reader Stories</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E1F14]">
            Voices of Scholars & Readers
          </h2>
          <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17] pt-1">
            Heartfelt Reflections & Spiritual Realizations
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="mt-12 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-[#E17726]/20 shadow-xl text-center space-y-6 relative overflow-hidden"
            >
              <Quote className="w-12 h-12 text-amber-200 mx-auto" />

              <p className="font-serif text-lg sm:text-xl lg:text-2xl italic text-stone-800 leading-relaxed max-w-3xl mx-auto">
                "{current.quote}"
              </p>

              <div className="pt-4 border-t border-stone-100 space-y-1">
                <h4 className="font-bold text-stone-900 text-base font-serif flex items-center justify-center space-x-1">
                  <span>{current.author}</span>
                  {current.verifiedReader && (
                    <span title="Verified Reader">
                      <CheckCircle2 className="w-4 h-4 text-amber-600" />
                    </span>
                  )}
                </h4>
                <p className="text-xs text-amber-800 font-medium">
                  {[current.role, current.location].filter(Boolean).join(' • ')}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls & Pagination Dots */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between max-w-md mx-auto gap-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-stone-100 hover:bg-amber-100 text-stone-800 transition-colors shadow-sm"
              title="Previous Story"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center space-x-2">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    playPageTurnSound();
                    setCurrentIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-7 bg-[#E17726]'
                      : 'w-2.5 bg-amber-200 hover:bg-amber-300'
                  }`}
                  title={`Go to quote ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-stone-100 hover:bg-amber-100 text-stone-800 transition-colors shadow-sm"
              title="Next Story"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
