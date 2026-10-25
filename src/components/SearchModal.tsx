import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, BookOpen, Calendar, FileText } from 'lucide-react';
import { BOOKS_DATA } from '../data/books';
import { getStoredBooks } from '../utils/booksManager';
import { EVENTS_DATA } from '../data/events';
import { getStoredEvents } from '../utils/eventsManager';
import { NEWS_DATA } from '../data/news';
import { getStoredNews } from '../utils/newsManager';
import { playPageTurnSound } from '../utils/sound';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBook: (bookId: string) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectBook,
  onNavigateToSection,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const activeBooks = typeof window !== 'undefined' ? getStoredBooks() : BOOKS_DATA;

  const filteredBooks = query.trim()
    ? activeBooks.filter(b => b.title.toLowerCase().includes(query.toLowerCase()) || b.description.toLowerCase().includes(query.toLowerCase()) || b.tags.some(t => t.toLowerCase().includes(query.toLowerCase())))
    : [];

  const activeEvents = typeof window !== 'undefined' ? getStoredEvents() : EVENTS_DATA;
  const activeNews = typeof window !== 'undefined' ? getStoredNews() : NEWS_DATA;

  const filteredEvents = query.trim()
    ? activeEvents.filter(e => e.title.toLowerCase().includes(query.toLowerCase()) || e.description.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredNews = query.trim()
    ? activeNews.filter(n => n.title.toLowerCase().includes(query.toLowerCase()) || n.summary.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[3000] bg-stone-950/80 backdrop-blur-md flex items-start justify-center pt-20 p-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative w-full max-w-2xl bg-[#fdfbf7] text-stone-900 rounded-3xl p-6 border border-amber-300 shadow-2xl space-y-4"
        >
          <div className="flex items-center space-x-3 border-b border-stone-200 pb-3">
            <Search className="w-5 h-5 text-amber-800" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bhagavad Gita, Upanishads, events, news, or topics..."
              className="w-full bg-transparent text-sm text-stone-900 font-medium focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-full text-stone-400 hover:text-stone-800"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto space-y-4">
            {!query.trim() && (
              <div className="text-center py-8 text-xs text-stone-500">
                <p>Type keywords such as "Gita", "Karma", "Retreat", "Manuscripts"...</p>
              </div>
            )}

            {/* Books Results */}
            {filteredBooks.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-cinzel text-amber-900 uppercase font-bold tracking-widest">
                  Matching Sacred Books ({filteredBooks.length})
                </span>
                {filteredBooks.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => {
                      playPageTurnSound();
                      onSelectBook(b.id);
                      onClose();
                    }}
                    className="p-3 rounded-2xl bg-white hover:bg-amber-50 border border-stone-200 cursor-pointer flex items-center space-x-3 transition-colors"
                  >
                    <BookOpen className="w-5 h-5 text-amber-800 flex-shrink-0" />
                    <div>
                      <h4 className="font-serif text-sm font-bold text-stone-900">{b.title}</h4>
                      <p className="text-[11px] text-stone-500">{b.category} • {b.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Events Results */}
            {filteredEvents.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-cinzel text-amber-900 uppercase font-bold tracking-widest">
                  Matching Events ({filteredEvents.length})
                </span>
                {filteredEvents.map((e) => (
                  <div
                    key={e.id}
                    onClick={() => {
                      playPageTurnSound();
                      onNavigateToSection('events');
                      onClose();
                    }}
                    className="p-3 rounded-2xl bg-white hover:bg-amber-50 border border-stone-200 cursor-pointer flex items-center space-x-3 transition-colors"
                  >
                    <Calendar className="w-5 h-5 text-amber-800 flex-shrink-0" />
                    <div>
                      <h4 className="font-serif text-sm font-bold text-stone-900">{e.title}</h4>
                      <p className="text-[11px] text-stone-500">{e.date} • {e.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Articles Results */}
            {filteredNews.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-cinzel text-amber-900 uppercase font-bold tracking-widest">
                  Matching Journal Articles ({filteredNews.length})
                </span>
                {filteredNews.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      playPageTurnSound();
                      onNavigateToSection('news');
                      onClose();
                    }}
                    className="p-3 rounded-2xl bg-white hover:bg-amber-50 border border-stone-200 cursor-pointer flex items-center space-x-3 transition-colors"
                  >
                    <FileText className="w-5 h-5 text-amber-800 flex-shrink-0" />
                    <div>
                      <h4 className="font-serif text-sm font-bold text-stone-900">{n.title}</h4>
                      <p className="text-[11px] text-stone-500">{n.category} • {n.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {query.trim() && filteredBooks.length === 0 && filteredEvents.length === 0 && filteredNews.length === 0 && (
              <div className="text-center py-8 text-xs text-stone-500">
                <p>No matching wisdom records found for "{query}".</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
