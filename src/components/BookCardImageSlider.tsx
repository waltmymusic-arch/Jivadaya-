import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book } from '../types';
import { Eye, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

interface BookCardImageSliderProps {
  book: Book;
  onOpenDetail: (bookId: string) => void;
  className?: string;
}

const IMAGE_LABELS = [
  'Cover Artwork',
  'Sanskrit Manuscript',
  'Interior Art Plate',
  'Hardcover Spine',
  'Archival Study Edition',
];

export const BookCardImageSlider: React.FC<BookCardImageSliderProps> = ({
  book,
  onOpenDetail,
  className = '',
}) => {
  // Ensure we always have 4-5 images
  const images: string[] = (book.images && book.images.length > 0)
    ? book.images
    : book.coverImage
    ? [book.coverImage]
    : [];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lastScrubTimeRef = useRef<number>(0);

  // Auto slide on hover when cursor rests - slow, serene pacing (5.0s interval)
  useEffect(() => {
    if (isHovered && images.length > 1) {
      timerRef.current = setInterval(() => {
        setSlideDirection('right');
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 5000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered, images.length]);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly reset back to cover image when mouse departs
    setCurrentIndex(0);
  };

  // Cursor scrub across card width - deliberate pacing so it never rushes
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || images.length <= 1) return;
    const now = Date.now();
    // 300ms gentle debounce so sweeping the mouse across does not rapid-fire images
    if (now - lastScrubTimeRef.current < 300) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const progress = Math.max(0, Math.min(0.999, x / rect.width));
    const targetIdx = Math.floor(progress * images.length);

    if (targetIdx !== currentIndex) {
      lastScrubTimeRef.current = now;
      setSlideDirection(targetIdx > currentIndex ? 'right' : 'left');
      setCurrentIndex(targetIdx);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPageTurnSound();
    setSlideDirection('left');
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPageTurnSound();
    setSlideDirection('right');
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const activeImage = images[currentIndex] || book.coverImage;

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={() => onOpenDetail(book.id)}
      className={`relative aspect-[3/4] rounded-2xl bg-gradient-to-br from-amber-950 via-stone-900 to-amber-900 flex flex-col justify-between cursor-pointer overflow-hidden book-shadow group-hover:scale-[1.02] transition-transform duration-300 select-none ${className}`}
    >
      {/* Dynamic Sliding Image Container */}
      {activeImage ? (
        <div className="relative w-full h-full overflow-hidden bg-stone-950">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={`${book.id}-img-${currentIndex}`}
              src={activeImage}
              alt={`${book.title} - View ${currentIndex + 1}`}
              referrerPolicy="no-referrer"
              initial={{
                opacity: 0.6,
                x: slideDirection === 'right' ? 24 : -24,
                scale: 1.02,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: slideDirection === 'right' ? -24 : 24,
                scale: 0.98,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center filter brightness-105 contrast-105"
            />
          </AnimatePresence>

          {/* Vignette Shadow Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/30 pointer-events-none" />
        </div>
      ) : (
        <div className="p-6 flex flex-col justify-between h-full">
          <div className="space-y-2 z-10">
            <span className="text-[10px] font-cinzel text-amber-400 uppercase tracking-widest font-bold">
              {book.language} Edition
            </span>
            <h4 className="font-serif text-lg font-bold text-amber-100 leading-snug">
              {book.title}
            </h4>
          </div>
          <div className="text-center z-10">
            <p className="text-[11px] text-stone-300 italic">{book.author}</p>
          </div>
        </div>
      )}

      {/* Segmented Top Progress Indicators (Shows active photo out of 5) */}
      {images.length > 1 && (
        <div className="absolute top-2.5 inset-x-3 z-30 flex items-center space-x-1 pointer-events-none">
          {images.map((_, idx) => (
            <div
              key={idx}
              className="h-1 flex-1 rounded-full overflow-hidden bg-black/40 backdrop-blur-xs transition-all duration-200"
            >
              <div
                className={`h-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'bg-amber-400 w-full shadow-[0_0_8px_rgba(251,191,36,0.8)]'
                    : 'bg-white/30 w-full'
                }`}
              />
            </div>
          ))}
        </div>
      )}


      {/* Left/Right Subtle Navigation Chevrons on Card Hover */}
      <AnimatePresence>
        {isHovered && images.length > 1 && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-200 border border-amber-400/30 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-amber-400 hover:text-stone-950 transition-all z-30 cursor-pointer"
              title="Previous Image"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-200 border border-amber-400/30 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-amber-400 hover:text-stone-950 transition-all z-30 cursor-pointer"
              title="Next Image"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </>
        )}
      </AnimatePresence>

      {/* Bestseller Badge (Placed on bottom-right corner) */}
      {book.bestseller && (
        <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-bold tracking-widest uppercase shadow z-20 pointer-events-none">
          Bestseller
        </span>
      )}

      {/* Out of Stock Tag in Down Corner in Red */}
      {book.outOfStock && (
        <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase shadow-md z-20 pointer-events-none">
          Out of Stock
        </span>
      )}
    </div>
  );
};
