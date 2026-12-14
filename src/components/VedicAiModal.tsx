import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Sparkles, X, Send, BookOpen, MessageSquare, ArrowRight, RefreshCw, HelpCircle, Book, CheckCircle2 } from 'lucide-react';
import { playSingingBowlSound, playPageTurnSound } from '../utils/sound';
import { useBooks } from '../utils/booksManager';
import { Book as BookType } from '../types';

interface VedicAiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBook: (bookId: string) => void;
}

export const VedicAiModal: React.FC<VedicAiModalProps> = ({
  isOpen,
  onClose,
  onSelectBook,
}) => {
  const BOOKS_DATA = useBooks();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [history, setHistory] = useState<{ q: string; a: string; time: string }[]>([]);
  const [matchedBooks, setMatchedBooks] = useState<BookType[]>([]);

  const samplePrompts = [
    'What does Bhagavad-gita say about managing anxiety & the restless mind?',
    'Explain Chapter 2 Verse 47 of Bhagavad-gita As It Is.',
    'What is Karma and how does non-attached action (Nishkama Karma) work?',
    'Why is Jiva Daya (compassion to all animals) essential for spiritual growth?',
    'Which book should I read first as a complete beginner to Vedic philosophy?',
    'What is the difference between the body and the soul (Atman)?',
  ];

  const handleAsk = async (userQuery: string) => {
    const activeQuery = userQuery || query;
    if (!activeQuery.trim()) return;

    playSingingBowlSound();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/wisdom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: activeQuery,
          context: 'Vedic AI Book Assistant Floating Modal',
        }),
      });

      const data = await res.json();
      const aiText = data.answer || 'Eternal wisdom illuminates every sincere seeker.';
      setResponse(aiText);

      // Add to conversation history
      setHistory((prev) => [
        { q: activeQuery, a: aiText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        ...prev,
      ]);

      // Smart Book Matching
      const qLower = activeQuery.toLowerCase();
      const matched = BOOKS_DATA.filter((b) => {
        return (
          b.title.toLowerCase().includes(qLower) ||
          b.description.toLowerCase().includes(qLower) ||
          b.tags.some((t) => qLower.includes(t.toLowerCase())) ||
          (qLower.includes('begin') && b.id === 'science-of-self-realization') ||
          (qLower.includes('gita') && b.id === 'gita-as-it-is') ||
          (qLower.includes('bhagavatam') && b.id === 'srimad-bhagavatam-vol1') ||
          (qLower.includes('animal') || qLower.includes('vegan') || qLower.includes('compassion') || qLower.includes('jiva') ? b.id === 'compassion-to-all-living-beings' : false) ||
          (qLower.includes('mantra') || qLower.includes('meditat') || qLower.includes('sound') ? b.id === 'mindful-meditation-and-mantra' : false)
        );
      });

      setMatchedBooks(matched.length > 0 ? matched.slice(0, 3) : [BOOKS_DATA[0], BOOKS_DATA[2]]);
    } catch (err) {
      setResponse(
        'The ancient texts remind us that truth shines eternally in the heart of every patient seeker. Please ask again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAsk(query);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#2E1F14]/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl bg-[#FFFDFB] border-2 border-[#E17726]/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-[#2E1F14]"
        >
          {/* Header Bar */}
          <div className="p-5 bg-gradient-to-r from-[#FFF2E5] via-[#FFFDFB] to-[#FFE4CD] border-b border-[#E17726]/30 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#E17726] to-amber-500 p-0.5 shadow-md">
                <div className="w-full h-full bg-[#FFFDFB] rounded-[14px] flex items-center justify-center">
                  <Bot className="w-6 h-6 text-[#E17726] animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2E1F14]">
                    Sacred Book & Vedic Wisdom AI
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#E17726]/15 text-[#E17726] border border-[#E17726]/30 text-[10px] font-cinzel font-bold">
                    GEMINI 3.6
                  </span>
                </div>
                <p className="text-xs text-[#2E1F14]/70">
                  Ask any question about Bhagavad-gita, Srimad-Bhagavatam & Srila Prabhupada's Books
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                playPageTurnSound();
                onClose();
              }}
              className="p-2 rounded-full bg-[#2E1F14]/5 text-[#2E1F14] hover:text-[#E17726] hover:bg-[#E17726]/15 transition-colors border border-[#E17726]/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 custom-scrollbar bg-[#FFFDFB]">
            {/* Input Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask a question about any book, verse, or spiritual topic..."
                  className="w-full pl-4 pr-28 py-3.5 rounded-2xl bg-[#FFF2E5]/80 border border-[#E17726]/40 text-sm text-[#2E1F14] placeholder-stone-500 focus:outline-none focus:border-[#E17726] focus:ring-1 focus:ring-[#E17726]/50 shadow-inner"
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="absolute right-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#E17726] to-[#b85813] text-white font-bold text-xs uppercase hover:brightness-110 transition-all flex items-center space-x-1.5 shadow-md disabled:opacity-40"
                >
                  {loading ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <>
                      <span>Ask</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Sample Prompt Chips */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-cinzel text-[#E17726] uppercase tracking-widest font-bold flex items-center space-x-1">
                  <HelpCircle className="w-3.5 h-3.5 text-[#E17726]" />
                  <span>Popular Scripture & Book Inquiries:</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {samplePrompts.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setQuery(p);
                        handleAsk(p);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#FFF2E5] hover:bg-[#FFE4CD] border border-[#E17726]/30 hover:border-[#E17726] text-[11px] text-[#2E1F14] font-medium transition-all text-left"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </form>

            {/* AI Active Response Box */}
            {loading && (
              <div className="p-6 rounded-2xl bg-[#FFF2E5] border border-[#E17726]/40 flex items-center justify-center space-x-3 text-[#E17726]">
                <RefreshCw className="w-5 h-5 animate-spin text-[#E17726]" />
                <span className="text-xs font-serif italic text-[#2E1F14]">
                  Consulting sacred purports & Prabhupada's translations...
                </span>
              </div>
            )}

            {response && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl bg-[#FAF5E8] border-2 border-[#E17726]/30 shadow-md space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#E17726]/20 pb-3">
                  <div className="flex items-center space-x-2 text-[#E17726] text-xs font-cinzel font-bold">
                    <Sparkles className="w-4 h-4 text-[#E17726]" />
                    <span>Scriptural Guidance & Purport Answer</span>
                  </div>
                  <span className="text-[10px] text-[#2E1F14]/60">JIVADAYA Book Knowledge</span>
                </div>

                <div className="text-xs sm:text-sm text-[#2E1F14] leading-relaxed font-serif whitespace-pre-line space-y-2">
                  {response}
                </div>

                {/* Matched Books Display */}
                {matchedBooks.length > 0 && (
                  <div className="pt-4 border-t border-[#E17726]/20 space-y-2">
                    <span className="text-[11px] font-cinzel text-[#E17726] uppercase tracking-widest font-bold flex items-center space-x-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>Recommended Books to Read Further:</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {matchedBooks.map((b) => (
                        <div
                          key={b.id}
                          onClick={() => {
                            playPageTurnSound();
                            onSelectBook(b.id);
                            onClose();
                          }}
                          className="p-3 rounded-xl bg-[#FFFDFB] border border-[#E17726]/30 hover:border-[#E17726] hover:bg-[#FFF2E5] cursor-pointer flex items-center justify-between group transition-all"
                        >
                          <div className="flex items-center space-x-2.5 overflow-hidden">
                            <Book className="w-4 h-4 text-[#E17726] flex-shrink-0 group-hover:scale-110 transition-transform" />
                            <div className="truncate">
                              <h5 className="text-xs font-serif font-bold text-[#2E1F14] truncate">
                                {b.title}
                              </h5>
                              <p className="text-[10px] text-stone-500 truncate">{b.subtitle}</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-[#E17726] flex items-center space-x-1 flex-shrink-0">
                            <span>${b.price.toFixed(2)}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Past History */}
            {history.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#E17726]/20">
                <h4 className="text-xs font-cinzel text-[#2E1F14]/70 uppercase tracking-wider font-semibold">
                  Recent Inquiries in this Session:
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {history.map((h, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#FFF2E5]/80 border border-[#E17726]/20 text-xs space-y-1"
                    >
                      <div className="flex justify-between items-center text-[#E17726] font-bold">
                        <span className="truncate">Q: {h.q}</span>
                        <span className="text-[10px] text-stone-500 flex-shrink-0">{h.time}</span>
                      </div>
                      <p className="text-[#2E1F14] line-clamp-2 text-[11px] font-serif italic">
                        {h.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 bg-[#FFF2E5] border-t border-[#E17726]/30 text-center text-[11px] text-[#2E1F14]/80 flex items-center justify-between">
            <span className="flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E17726]" />
              <span>Grounded in authentic Prabhupada translations & purports</span>
            </span>
            <button
              onClick={() => {
                setResponse(null);
                setQuery('');
              }}
              className="text-[#E17726] hover:text-[#b85813] text-xs font-serif font-bold underline"
            >
              Clear Conversation
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};