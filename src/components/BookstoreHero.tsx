import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, BookOpen, Compass, Search, Bot, ArrowRight, Check, Heart } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { useBooks } from '../utils/booksManager';
import { Book } from '../types';

interface BookstoreHeroProps {
  onSelectBook: (bookId: string) => void;
  onSelectCategory: (category: string) => void;
  onOpenLibraryDrawer: () => void;
}

export const BookstoreHero: React.FC<BookstoreHeroProps> = ({
  onSelectBook,
  onSelectCategory,
  onOpenLibraryDrawer,
}) => {
  const BOOKS_DATA = useBooks();
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [recommendedBooks, setRecommendedBooks] = useState<Book[]>([]);

  const collectionPills = [
    { label: 'Bhagavad Gita', category: 'Ancient Classics' },
    { label: 'Srimad Bhagavatam', category: 'Ancient Classics' },
    { label: 'Beginner Collection', category: 'Philosophy' },
    { label: 'Mind & Meditation', category: 'Meditation' },
    { label: 'Youth & Children', category: 'Children & Youth' },
    { label: 'Ahimsa & Compassion', category: 'Compassion & Veganism' },
  ];

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    playSingingBowlSound();
    setAiLoading(true);
    setAiResponse(null);

    try {
      const res = await fetch('/api/wisdom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiQuery, context: 'Bookstore AI Discovery' }),
      });
      const data = await res.json();
      setAiResponse(data.answer || 'Spiritual wisdom illuminates every genuine seeker.');

      // Smart recommendation match
      const queryLower = aiQuery.toLowerCase();
      const matched = BOOKS_DATA.filter((b) => {
        return (
          b.title.toLowerCase().includes(queryLower) ||
          b.description.toLowerCase().includes(queryLower) ||
          b.tags.some((t) => queryLower.includes(t.toLowerCase())) ||
          (queryLower.includes('begin') && b.category === 'Philosophy') ||
          (queryLower.includes('mind') && b.category === 'Meditation') ||
          (queryLower.includes('child') && b.category === 'Children & Youth') ||
          (queryLower.includes('karma') && b.tags.includes('Karma'))
        );
      });

      setRecommendedBooks(matched.length > 0 ? matched.slice(0, 3) : BOOKS_DATA.slice(0, 2));
    } catch (err) {
      setAiResponse('Vedic literature guides us from delusion to eternal truth. Explore our primary texts below.');
      setRecommendedBooks(BOOKS_DATA.slice(0, 2));
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="relative bg-[#FAF5EB] text-stone-900 pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-amber-200">
      {/* Ambient Radial Temple Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-amber-400/20 via-orange-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-xs font-cinzel font-semibold tracking-widest uppercase shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>Digital Library & Sacred Repository</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-900 tracking-tight leading-none"
          >
            Discover <span className="text-orange-600">Timeless Wisdom</span>
          </motion.h1>

          <p className="font-cursive text-3xl sm:text-4xl text-[#E17726] pt-1">
            Sacred Scriptures, Commentaries & Spiritual Guides
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-xl text-stone-600 font-normal max-w-2xl mx-auto leading-relaxed"
          >
            Step into a sanctuary of authentic Vedantic literature. Every volume is crafted with gold-foil covers, word-for-word Sanskrit transliteration, and purports from classical lineages.
          </motion.p>

          {/* Collection Pills Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center justify-center flex-wrap gap-2.5 pt-2"
          >
            {collectionPills.map((pill) => (
              <button
                key={pill.label}
                onClick={() => {
                  playPageTurnSound();
                  onSelectCategory(pill.category);
                  const storeEl = document.getElementById('store-grid');
                  if (storeEl) storeEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-full bg-white border border-amber-300 hover:border-orange-500 text-stone-800 text-xs font-serif font-semibold hover:bg-orange-50 transition-all shadow-sm"
              >
                {pill.label}
              </button>
            ))}
            <button
              onClick={() => {
                playPageTurnSound();
                onOpenLibraryDrawer();
              }}
              className="px-4 py-2 rounded-full bg-orange-600 border border-orange-500 text-white text-xs font-cinzel font-bold hover:bg-orange-700 transition-all flex items-center space-x-1.5 shadow-md"
            >
              <Heart className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
              <span>My Saved Library</span>
            </button>
          </motion.div>

          {/* AI Discovery Bar */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 max-w-2xl mx-auto bg-white border border-amber-300 rounded-3xl p-3 sm:p-4 shadow-xl"
          >
            <form onSubmit={handleAiAsk} className="flex items-center space-x-2">
              <div className="pl-2 text-orange-600">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Ask the AI Wisdom Guide (e.g. 'Books for managing anxiety', 'What is Karma?')..."
                className="w-full bg-transparent text-xs sm:text-sm text-stone-900 font-medium placeholder-stone-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-xs tracking-wider uppercase hover:shadow-md transition-all flex items-center space-x-1.5 flex-shrink-0 disabled:opacity-50"
              >
                {aiLoading ? (
                  <span className="animate-spin text-white">⏳</span>
                ) : (
                  <>
                    <span>Seek</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {/* AI Answer & Recommended Books Box */}
            <AnimatePresence>
              {aiResponse && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-amber-900/50 text-left space-y-3 px-2"
                >
                  <div className="flex items-start space-x-2 text-amber-200 text-xs font-serif leading-relaxed bg-amber-950/60 p-3 rounded-2xl border border-amber-500/30">
                    <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-amber-300 mb-1">Wisdom Assistant Recommendation:</p>
                      <p>{aiResponse}</p>
                    </div>
                  </div>

                  {recommendedBooks.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] font-cinzel text-amber-400 uppercase tracking-widest font-semibold">
                        Recommended Texts for You:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {recommendedBooks.map((bk) => (
                          <div
                            key={bk.id}
                            onClick={() => {
                              playPageTurnSound();
                              onSelectBook(bk.id);
                            }}
                            className="p-2.5 rounded-xl bg-stone-950 border border-amber-500/30 hover:border-amber-400 cursor-pointer flex items-center justify-between transition-colors"
                          >
                            <div className="flex items-center space-x-2 overflow-hidden">
                              <BookOpen className="w-4 h-4 text-amber-400 flex-shrink-0" />
                              <div>
                                <h4 className="text-xs font-serif font-bold text-amber-100 truncate">
                                  {bk.title}
                                </h4>
                                <p className="text-[10px] text-stone-400">{bk.category}</p>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-amber-300">${bk.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};