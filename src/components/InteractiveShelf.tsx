import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useBooks } from '../utils/booksManager';
import { Book } from '../types';
import { BookOpen, Star, Eye, ArrowRight, Sparkles } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { getBookRatingStats } from '../utils/reviewsManager';

interface InteractiveShelfProps {
  onSelectBook: (bookId: string) => void;
  onAddToCart: (book: Book, dedicationName?: string, origin?: React.MouseEvent) => void;
}

export const InteractiveShelf: React.FC<InteractiveShelfProps> = ({
  onSelectBook,
  onAddToCart,
}) => {
  const BOOKS_DATA = useBooks();
  const [activeBookId, setActiveBookId] = useState<string | null>(BOOKS_DATA[0].id);
  const [version, setVersion] = useState<number>(0);

  useEffect(() => {
    const handleUpdate = () => setVersion((v) => v + 1);
    window.addEventListener('jivadaya_reviews_updated', handleUpdate);
    return () => window.removeEventListener('jivadaya_reviews_updated', handleUpdate);
  }, []);

  const rawActiveBook = BOOKS_DATA.find((b) => b.id === activeBookId) || BOOKS_DATA[0];
  const activeStats = getBookRatingStats(rawActiveBook.id, rawActiveBook.rating, rawActiveBook.reviewsCount);
  const activeBook = {
    ...rawActiveBook,
    rating: activeStats.rating,
    reviewsCount: activeStats.reviewsCount
  };

  return (
    <section className="pt-20 pb-10 sm:pt-24 sm:pb-12 bg-[#FFFDFB] text-stone-900 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#E17726]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-3">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#2E1F14] tracking-tight leading-none">
            Our <span className="bg-gradient-to-r from-[#E17726] via-[#D06010] to-[#8C3A00] bg-clip-text text-transparent italic font-serif">Best Sellers</span>
          </h2>

          <div className="flex items-center justify-center space-x-3 pt-1">
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#E17726]/60"></span>
            <span className="text-[#E17726] text-sm">✦</span>
            <p className="font-cursive text-2xl sm:text-3xl lg:text-4xl text-[#E17726]">
              Most Treasured Literature Across the Globe
            </p>
            <span className="text-[#E17726] text-sm">✦</span>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#E17726]/60"></span>
          </div>
        </div>

        {/* 3D Bookshelf Layout Container */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Architectural Bookshelf (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#E17726]/25 p-6 sm:p-8 shadow-xl relative overflow-hidden">
            {/* Wooden Grain Texture Accent Top Bar */}
            <div className="h-4 w-full bg-gradient-to-r from-[#2E1F14] via-[#542d17] to-[#2E1F14] rounded-t-lg border-b border-[#E17726]/40 mb-8" />

            {/* Book Standing Shelf Row */}
            <div className="perspective-1000 min-h-[300px] flex items-end justify-center space-x-2 sm:space-x-4 pb-6 border-b-8 border-[#2E1F14] shadow-[0_10px_20px_rgba(46,31,20,0.3)] relative bg-[#FFF9F3]">
              {BOOKS_DATA.map((book) => {
                const isActive = activeBookId === book.id;

                return (
                  <motion.div
                    key={book.id}
                    onMouseEnter={() => {
                      if (!isActive) {
                        playPageTurnSound();
                        setActiveBookId(book.id);
                      }
                    }}
                    onClick={() => {
                      playSingingBowlSound();
                      onSelectBook(book.id);
                    }}
                    animate={{
                      z: isActive ? 40 : 0,
                      y: isActive ? -24 : 0,
                      rotateY: isActive ? -12 : 0,
                      scale: isActive ? 1.08 : 1,
                    }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className={`cursor-pointer w-12 sm:w-16 h-56 sm:h-64 rounded-t-md p-1.5 sm:p-2 flex flex-col justify-between border-2 transition-shadow relative group ${
                      isActive
                        ? 'bg-gradient-to-br from-[#2E1F14] via-[#4a3222] to-[#E17726] border-[#E17726] shadow-[0_20px_40px_rgba(225,119,38,0.4)] z-30'
                        : 'bg-stone-800 border-stone-700 hover:border-[#E17726]/80 z-10'
                    }`}
                  >
                    {/* Inner Clipping Container */}
                    <div className="w-full h-full flex flex-col justify-between overflow-hidden">
                      {/* Spine Title (Vertical) */}
                      <div className="flex-1 min-h-0 py-1 flex items-center justify-center overflow-hidden">
                        <p
                          className={`text-[10px] sm:text-xs font-serif font-bold tracking-wider text-center uppercase [writing-mode:vertical-rl] rotate-180 truncate max-h-full ${
                            isActive ? 'text-amber-200' : 'text-stone-300 group-hover:text-amber-200'
                          }`}
                        >
                          {book.title}
                        </p>
                      </div>

                      {/* Gold Foil Emblem At Base */}
                      <div className="w-full py-1 text-center border-t border-amber-500/20 shrink-0">
                        <BookOpen className={`w-3.5 h-3.5 mx-auto ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                      </div>
                    </div>

                    {/* Active Floating Tag */}
                    {isActive && (
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#E17726] text-white font-bold text-[9px] uppercase tracking-widest shadow-lg z-40">
                        SELECTED
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Wooden Shelf Base Plaque */}
            <div className="mt-4 text-center">
              <p className="font-cinzel text-xs text-[#2E1F14] tracking-widest uppercase font-bold">
                Mahogany Archival Collection • Touch any volume to examine
              </p>
            </div>
          </div>

          {/* Right Column: Selected Book Spotlight Showcase (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#E17726]/30 p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4 flex-wrap gap-2">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-[#E17726]/10 text-[#E17726] text-[10px] font-cinzel font-bold tracking-widest uppercase border border-[#E17726]/30">
                  {activeBook.category}
                </span>
                {activeBook.bestseller && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-bold tracking-widest uppercase shadow">
                    Bestseller
                  </span>
                )}
                {activeBook.outOfStock && (
                  <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase shadow-md">
                    Out of Stock
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-1 text-[#E17726] text-xs font-bold">
                <Star className="w-4 h-4 fill-[#E17726]" />
                <span>{activeBook.rating}</span>
                <span className="text-stone-500 font-normal">({activeBook.reviewsCount} reviews)</span>
              </div>
            </div>

            <div>
              <h3 className="font-della text-2xl sm:text-3xl lg:text-4xl font-bold text-black leading-snug">
                {activeBook.title}
              </h3>
              <div className="mt-2.5 grid grid-cols-[auto_1fr] items-baseline gap-x-2.5 gap-y-1 text-xs sm:text-[13.5px] font-avenir">
                <span className="font-bold text-black min-w-[70px]">Author:</span>
                <span className="font-normal text-[#5C381E] leading-normal">{activeBook.author}</span>

                <span className="font-bold text-black min-w-[70px]">Publisher:</span>
                <span className="font-normal text-[#5C381E] leading-normal">{activeBook.publisher || 'The Bhaktivedanta Book Trust (BBT)'}</span>
              </div>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed font-normal line-clamp-3">
              {activeBook.description}
            </p>

            <div className="bg-[#fdf8f2] p-4 rounded-2xl border border-[#E17726]/30 text-sm space-y-2">
              <p className="font-serif italic text-[#2E1F14] font-medium">
                "{activeBook.excerpt[0]}"
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div>
                <span className="text-xs text-stone-500 block">Single Copy Price:</span>
                <span className="font-abril text-2xl font-normal text-[#E17726]">
                  ${activeBook.price.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onSelectBook(activeBook.id)}
                  className="px-4 py-2.5 rounded-full bg-stone-100 text-[#2E1F14] hover:bg-stone-200 text-xs font-bold transition-all flex items-center space-x-1 border border-stone-300"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>PREVIEW</span>
                </button>

                <button
                  onClick={(e) => {
                    playSingingBowlSound();
                    onAddToCart(activeBook, undefined, e);
                  }}
                  className="group relative overflow-hidden rounded-full px-5 py-2.5 bg-[#F4ECE3] border border-[#E8D8C8] group-hover:border-[#E17726] text-[#6E3F1F] text-xs font-extrabold tracking-wider uppercase flex items-center space-x-2 shadow-sm active:scale-[0.98] transition-all duration-300 focus:outline-none"
                >
                  {/* Lusion Orange Wave Expansion */}
                  <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-110 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />

                  {/* Lusion Dual Text Rolling Effect */}
                  <div className="relative z-10 overflow-hidden h-4 flex items-center justify-center">
                    <span className="inline-block transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[130%] group-hover:opacity-0 text-[#6E3F1F]">
                      ADD TO CART
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center font-extrabold text-white transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-[130%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                      ADD TO CART
                    </span>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-[#E17726] group-hover:text-white group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 relative z-10" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};