import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Search, ThumbsUp, ChevronDown, Check } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface FAQItem {
  id: string;
  category: 'General' | 'Publications' | 'Distribution' | 'Seva';
  question: string;
  answer: string;
  votes: number;
}

export const FAQSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>('1');
  const [votedMap, setVotedMap] = useState<Record<string, boolean>>({});

  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      id: '1',
      category: 'Publications',
      question: 'What makes JIVADAYA editions of classical Vedantic texts unique?',
      answer: 'JIVADAYA editions include pristine word-for-word Sanskrit transliterations, Roman pronunciation guides, and unaltered purports from authentic disciplic successions. Each volume is printed on acid-free archival paper designed to last for centuries.',
      votes: 142,
    },
    {
      id: '2',
      category: 'Distribution',
      question: 'How are funds raised for book distribution utilized?',
      answer: '100% of public donations for literature distribution go directly toward paper manufacturing, eco-friendly printing, and logistics. Our distribution volunteers serve selflessly without drawing commercial salaries.',
      votes: 98,
    },
    {
      id: '3',
      category: 'General',
      question: 'Can non-profit institutions or schools request free book grants?',
      answer: 'Yes! Libraries, high schools, universities, and prison rehabilitation centers can apply through our Seva Services drawer for free institutional grants of the Bhagavad Gita and Upanishads.',
      votes: 87,
    },
    {
      id: '4',
      category: 'Seva',
      question: 'How can I volunteer for JIVADAYA in my local city?',
      answer: 'You can volunteer by joining local mobile library vans, hosting book reading circles, assisting in digital manuscript transcription, or supporting vegetarian prasadam meal distributions.',
      votes: 115,
    },
    {
      id: '5',
      category: 'Publications',
      question: 'Are digital E-books and audiobooks available for all titles?',
      answer: 'Yes, every published title offers a downloadable PDF, EPUB, and verse-by-verse audio recitation stream accessible through our Digital Library portal.',
      votes: 73,
    },
  ]);

  const categories = ['All', 'General', 'Publications', 'Distribution', 'Seva'];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggle = (id: string) => {
    playPageTurnSound();
    setOpenId(openId === id ? null : id);
  };

  const handleVote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (votedMap[id]) return;

    playSingingBowlSound();
    setVotedMap((prev) => ({ ...prev, [id]: true }));
    setFaqs((prev) =>
      prev.map((faq) => (faq.id === id ? { ...faq, votes: faq.votes + 1 } : faq))
    );
  };

  return (
    <section id="faq" className="py-24 bg-[#FFFDFB] text-stone-900 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/15 border border-[#E17726]/40 text-[#2E1F14] text-xs font-cinzel tracking-widest uppercase font-bold"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Seekers Knowledge Base</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>

          <p className="font-cursive text-2xl sm:text-3xl text-[#E17726] pt-0.5">
            Clarity & Understanding for Every Curious Seeker
          </p>

          <p className="text-base sm:text-lg text-stone-600 font-light">
            Find immediate answers regarding our literature, distribution, authenticity, and volunteer opportunities.
          </p>
        </div>

        {/* Search & Category Tabs */}
        <div className="mt-12 space-y-6">
          {/* Search bar */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or keywords (e.g., Sanskrit, Grants, Volunteer)..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
            />
          </div>

          {/* Category Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playPageTurnSound();
                  setActiveCategory(cat);
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-800 text-amber-100 shadow-md'
                    : 'bg-stone-200/70 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="mt-10 space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              const hasVoted = votedMap[faq.id];

              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:border-amber-400/50"
                >
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-cinzel font-bold">
                        {faq.category}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-stone-900">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-800 transform transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6 pt-0 border-t border-stone-100 text-stone-600 text-xs leading-relaxed font-light space-y-4"
                      >
                        <p className="mt-3">{faq.answer}</p>

                        <div className="flex items-center justify-between pt-3 text-[11px] text-stone-500">
                          <span>Was this answer helpful to your search?</span>
                          <button
                            onClick={(e) => handleVote(faq.id, e)}
                            className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border transition-all ${
                              hasVoted
                                ? 'bg-amber-100 border-amber-300 text-amber-900'
                                : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                            }`}
                          >
                            {hasVoted ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-amber-700" />
                                <span>Voted ({faq.votes})</span>
                              </>
                            ) : (
                              <>
                                <ThumbsUp className="w-3.5 h-3.5 text-amber-700" />
                                <span>Helpful ({faq.votes})</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-stone-500 text-xs">
              No questions found matching "{searchQuery}". Please try another keyword.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
