'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playPageTurnSound } from '../utils/sound';
import { useContent } from '../utils/siteContent';
import { FAQS_DATA, type FAQItem } from '../data/faqs';

export const FAQSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'seva'>('general');
  // Default open first question just like Framer preview
  const [openId, setOpenId] = useState<string | null>(null);

  const remoteFaqs = useContent<any>('faqs', FAQS_DATA);
  const adminGeneral: FAQItem[] = remoteFaqs.filter((f: any) => f.group !== 'Seva & donations');
  const adminSeva: FAQItem[] = remoteFaqs.filter((f: any) => f.group === 'Seva & donations');
  const currentFaqs = activeTab === 'general' ? adminGeneral : adminSeva;

  const handleToggle = (id: string) => {
    try {
      playPageTurnSound();
    } catch (e) {
      // fallback
    }
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 md:py-28 lg:py-32 bg-white text-[#1D2029] relative overflow-hidden border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Heading & FAQ label (Sticky on Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-sans font-medium text-[#1D2029] leading-[1.14] tracking-[-0.03em]">
              Answers to the
              <br />
              questions we
              <br />
              hear most often.
            </h2>

            <div className="flex items-center gap-4 pt-1">
              <span className="text-xs sm:text-sm font-medium tracking-wider uppercase text-stone-500">
                FAQ
              </span>

              {/* Tab Selector between General Agency and Seva Giving */}
              <div className="inline-flex items-center bg-[#F5EFE6] p-1 rounded-full text-xs font-medium border border-[#EFE7DC]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('general');
                    setOpenId(null);
                  }}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeTab === 'general'
                      ? 'bg-white text-[#1D2029] shadow-xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  General
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('seva');
                    setOpenId(null);
                  }}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeTab === 'seva'
                      ? 'bg-white text-[#1D2029] shadow-xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Seva & 80G
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Cream-Colored Accordion Cards */}
          <div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4">
            {currentFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  onClick={() => handleToggle(faq.id)}
                  className={`w-full rounded-[14px] p-5 sm:p-6 transition-all duration-300 ease-[cubic-bezier(0.35,0,0,1)] cursor-pointer select-none border border-[#F0E8DC] ${
                    isOpen
                      ? 'bg-[#F3ECE1] shadow-xs'
                      : 'bg-[#FAF6F0] hover:bg-[#F3ECE1]'
                  }`}
                >
                  {/* Question & Chevron Row */}
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-base sm:text-[18px] font-sans font-medium text-[#1D2029] leading-snug tracking-[-0.01em]">
                      {faq.question}
                    </h3>

                    {/* Framer Chevron Icon */}
                    <div className="shrink-0 w-6 h-6 flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`w-5 h-5 text-[#1D2029] transform transition-transform duration-400 ease-[cubic-bezier(0.35,0,0,1)] ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      >
                        <path d="M 6 9 L 12 15 L 18 9" />
                      </svg>
                    </div>
                  </div>

                  {/* Smooth Expanding Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: [0.35, 0, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-sm sm:text-[15.5px] leading-relaxed text-[#49505D] font-normal font-sans border-t border-[#E8DEC8]/70 mt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};