import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bookmark, BookOpen, Heart, Award, Clock, Download, ArrowRight, Trash2 } from 'lucide-react';
import { Book } from '../types';
import { useBooks } from '../utils/booksManager';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface UserLibraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBookDetail: (bookId: string) => void;
  currency: string;
}

export const UserLibraryDrawer: React.FC<UserLibraryDrawerProps> = ({
  isOpen,
  onClose,
  onOpenBookDetail,
  currency,
}) => {
  const BOOKS_DATA = useBooks();
  const [savedWishlist, setSavedWishlist] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'wishlist' | 'downloads' | 'certificates'>('wishlist');

  useEffect(() => {
    // Load stored wishlist from localStorage
    try {
      const stored = localStorage.getItem('jivadaya_wishlist');
      if (stored) {
        setSavedWishlist(JSON.parse(stored));
      } else {
        // Default seed
        setSavedWishlist(['gita-as-it-is', 'compassion-to-all-living-beings']);
      }
    } catch (e) {
      setSavedWishlist(['gita-as-it-is']);
    }
  }, [isOpen]);

  const handleRemoveWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playPageTurnSound();
    const updated = savedWishlist.filter((bookId) => bookId !== id);
    setSavedWishlist(updated);
    try {
      localStorage.setItem('jivadaya_wishlist', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('jivadaya_wishlist_updated'));
    } catch (e) {}
  };

  const wishlistBooks = BOOKS_DATA.filter((b) => savedWishlist.includes(b.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm z-[9000]"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-[#14120e] text-[#fdfbf7] z-[9001] shadow-2xl flex flex-col border-l border-amber-500/30"
          >
            {/* Header */}
            <div className="p-6 border-b border-amber-500/20 flex items-center justify-between bg-stone-950">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-full bg-rose-500/15 border border-rose-400/40 flex items-center justify-center text-rose-400">
                  <Heart className="w-5 h-5 fill-rose-400 text-rose-400" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 flex items-center space-x-1.5">
                    <span>My Sacred Library & Saved Items</span>
                  </h3>
                  <p className="text-[11px] text-stone-400">Personal Wisdom Repository & Saved Books</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="grid grid-cols-3 border-b border-amber-900/40 bg-stone-900/80 text-xs">
              <button
                onClick={() => {
                  playPageTurnSound();
                  setActiveTab('wishlist');
                }}
                className={`py-3 font-semibold flex items-center justify-center space-x-1.5 transition-colors ${
                  activeTab === 'wishlist'
                    ? 'border-b-2 border-amber-400 text-amber-300 bg-amber-500/10'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Saved ({wishlistBooks.length})</span>
              </button>

              <button
                onClick={() => {
                  playPageTurnSound();
                  setActiveTab('downloads');
                }}
                className={`py-3 font-semibold flex items-center justify-center space-x-1.5 transition-colors ${
                  activeTab === 'downloads'
                    ? 'border-b-2 border-amber-400 text-amber-300 bg-amber-500/10'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Download className="w-3.5 h-3.5" />
                <span>E-Books PDF</span>
              </button>

              <button
                onClick={() => {
                  playPageTurnSound();
                  setActiveTab('certificates');
                }}
                className={`py-3 font-semibold flex items-center justify-center space-x-1.5 transition-colors ${
                  activeTab === 'certificates'
                    ? 'border-b-2 border-amber-400 text-amber-300 bg-amber-500/10'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Certificates</span>
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {activeTab === 'wishlist' && (
                <>
                  {wishlistBooks.length > 0 ? (
                    wishlistBooks.map((book) => (
                      <div
                        key={book.id}
                        onClick={() => {
                          onClose();
                          onOpenBookDetail(book.id);
                        }}
                        className="p-4 rounded-2xl bg-stone-900 border border-amber-500/20 hover:border-amber-400/60 cursor-pointer flex items-center justify-between transition-all group"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-16 rounded bg-gradient-to-br from-amber-950 to-stone-900 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-serif font-bold text-sm text-amber-100 group-hover:text-amber-300 transition-colors">
                              {book.title}
                            </h4>
                            <p className="text-[11px] text-stone-400">{book.author}</p>
                            <p className="text-xs font-bold text-amber-400 mt-1">
                              {formatCurrency(book.price, currency)}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={(e) => handleRemoveWishlist(book.id, e)}
                          className="p-2 rounded-full text-stone-500 hover:text-red-400 hover:bg-stone-800 transition-colors"
                          title="Remove from saved"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-16 text-stone-500 space-y-3">
                      <Bookmark className="w-10 h-10 mx-auto text-amber-500/40" />
                      <p className="text-sm font-serif">Your saved library is currently empty.</p>
                      <p className="text-xs text-stone-600">Browse our store and click the bookmark icon to save titles for later study.</p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'downloads' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200 leading-relaxed font-serif">
                    ✨ Every JIVADAYA hardcover purchase includes free lifetime access to high-resolution digital PDF & EPUB editions.
                  </div>

                  {BOOKS_DATA.filter((b) => b.downloadablePdf).map((book) => (
                    <div
                      key={book.id}
                      className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <BookOpen className="w-5 h-5 text-amber-400 flex-shrink-0" />
                        <div>
                          <p className="font-serif font-bold text-amber-100">{book.title}</p>
                          <p className="text-[10px] text-stone-400">{book.language}</p>
                        </div>
                      </div>

                      <a
                        href="#preview"
                        onClick={(e) => {
                          e.preventDefault();
                          playSingingBowlSound();
                          onClose();
                          onOpenBookDetail(book.id);
                        }}
                        className="px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 hover:bg-amber-500/30 transition-colors flex items-center space-x-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Read PDF</span>
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'certificates' && (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950 via-stone-900 to-stone-950 border border-amber-400/40 shadow-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-cinzel text-[9px] font-bold tracking-widest uppercase">
                        Official Donor Certificate
                      </span>
                      <Award className="w-5 h-5 text-amber-400" />
                    </div>

                    <h4 className="font-serif font-bold text-amber-100 text-sm">
                      Patron of Sacred Literature
                    </h4>
                    <p className="text-[11px] text-stone-300 font-light">
                      Issued to honored seekers who sponsor free book distribution to rural schools and libraries.
                    </p>

                    <div className="pt-2 border-t border-amber-900/50 flex items-center justify-between text-[11px] text-amber-400">
                      <span>Status: Verified Patron</span>
                      <button
                        onClick={() => {
                          playSingingBowlSound();
                          alert('Certificate verified: JIVADAYA Foundation Seal #8942');
                        }}
                        className="underline hover:text-amber-200"
                      >
                        View Seal
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-amber-900/40 bg-stone-950 text-center text-xs text-stone-500">
              JIVADAYA Sacred Wisdom Foundation • Unbroken Lineage
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};