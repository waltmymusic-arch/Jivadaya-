import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book } from '../types';
import {
  X,
  BookOpen,
  ShoppingBag,
  Star,
  Download,
  Gift,
  Volume2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Type,
  Sun,
  Moon,
  ThumbsUp,
  Bookmark,
  Check,
  Share2,
  ZoomIn,
  Play,
  Pause
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
  onAddToCart: (book: Book, dedicationName?: string, origin?: React.MouseEvent) => void;
  currency: string;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  onClose,
  onAddToCart,
  currency,
}) => {
  const [activeTab, setActiveTab] = useState<'reader' | 'overview' | 'reviews' | 'ask-ai'>('reader');
  const [excerptIndex, setExcerptIndex] = useState(0);
  const [isGift, setIsGift] = useState(false);
  const [dedicationName, setDedicationName] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [paperTheme, setPaperTheme] = useState<'parchment' | 'gold' | 'temple'>('parchment');
  const [fontSize, setFontSize] = useState<number>(14);
  const [reviewHelpfulCount, setReviewHelpfulCount] = useState<number>(34);
  const [hasVoted, setHasVoted] = useState(false);
  const [isAutoSlideActive, setIsAutoSlideActive] = useState<boolean>(true);

  // Book-specific AI Question State
  const [bookAiQuery, setBookAiQuery] = useState('');
  const [bookAiResponse, setBookAiResponse] = useState<string | null>(null);
  const [bookAiLoading, setBookAiLoading] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const galleryImages = (book?.images && book.images.length > 0)
    ? book.images
    : (book?.coverImage ? [book.coverImage] : []);
  const currentImage = galleryImages[activeImageIndex] || book?.coverImage;

  const GALLERY_LABELS = [
    'Cover Artwork',
    'Sanskrit Manuscript',
    'Interior Art Plate',
    'Deluxe Hardcover Spine',
    'Archival Study Edition',
  ];

  // Amazon-style Product Image Hover Zoom & Side Magnifier Window State
  const imageContainerRef = React.useRef<HTMLDivElement>(null);
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const ZOOM_PANEL_W = 440;
  const ZOOM_PANEL_H = 320;
  const ZOOM_RATIO = 3.0;

  const [lensState, setLensState] = useState({
    x: 0,
    y: 0,
    lensWidth: 100,
    lensHeight: 120,
    imgWidth: 224 * ZOOM_RATIO,
    imgHeight: 320 * ZOOM_RATIO,
    bgPosX: 0,
    bgPosY: 0,
  });

  // Auto-slide on quick modal every 4.5s
  useEffect(() => {
    if (!isAutoSlideActive || galleryImages.length <= 1 || isHoveringImage) return;

    const timer = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isAutoSlideActive, galleryImages.length, isHoveringImage, book?.id]);

  const handlePrevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    playPageTurnSound();
    setIsAutoSlideActive(false); // Stop automatic sliding on back arrow
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    playPageTurnSound();
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    const lensWidth = Math.min(rect.width * 0.45, 100);
    const lensHeight = Math.min(rect.height * 0.45, 120);

    // Normalized progress across book cover [0, 1]
    const normX = Math.max(0, Math.min(1, rawX / rect.width));
    const normY = Math.max(0, Math.min(1, rawY / rect.height));

    // Position lens centered on mouse cursor, clamped strictly within container
    let lensX = rawX - lensWidth / 2;
    let lensY = rawY - lensHeight / 2;
    lensX = Math.max(0, Math.min(rect.width - lensWidth, lensX));
    lensY = Math.max(0, Math.min(rect.height - lensHeight, lensY));

    const imgWidth = rect.width * ZOOM_RATIO;
    const imgHeight = rect.height * ZOOM_RATIO;

    // Shift limits ensuring the magnified image completely covers the zoom panel without black margins
    const maxShiftX = Math.max(0, imgWidth - ZOOM_PANEL_W);
    const maxShiftY = Math.max(0, imgHeight - ZOOM_PANEL_H);

    const bgPosX = normX * maxShiftX;
    const bgPosY = normY * maxShiftY;

    setLensState({
      x: lensX,
      y: lensY,
      lensWidth,
      lensHeight,
      imgWidth,
      imgHeight,
      bgPosX,
      bgPosY,
    });
  };

  if (!book) return null;

  const handleAskBookAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookAiQuery.trim()) return;

    playSingingBowlSound();
    setBookAiLoading(true);
    setBookAiResponse(null);

    try {
      const res = await fetch('/api/wisdom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `Regarding the book "${book.title}" (${book.subtitle || ''}): ${bookAiQuery}`,
          context: `BookDetailModal: ${book.title}`,
        }),
      });
      const data = await res.json();
      setBookAiResponse(data.answer || 'Eternal light guides every sincere seeker.');
    } catch (err) {
      setBookAiResponse('Wisdom shines in the patient heart. Please ask again in a moment.');
    } finally {
      setBookAiLoading(false);
    }
  };

  const handleNextExcerpt = () => {
    playPageTurnSound();
    setExcerptIndex((prev) => (prev + 1) % book.excerpt.length);
  };

  const handlePrevExcerpt = () => {
    playPageTurnSound();
    setExcerptIndex((prev) => (prev - 1 + book.excerpt.length) % book.excerpt.length);
  };

  const handleAudioSample = () => {
    playSingingBowlSound();
    setIsPlayingAudio(true);
    setTimeout(() => setIsPlayingAudio(false), 4000);
  };

  const handleAddToCartWithGift = (e?: React.MouseEvent) => {
    onAddToCart(book, isGift ? dedicationName : undefined, e);
    onClose();
  };

  const paperThemeStyles = {
    parchment: 'bg-[#fef9c3] text-stone-900 border-amber-300',
    gold: 'bg-[#faf0ca] text-amber-950 border-amber-400',
    temple: 'bg-[#181512] text-amber-100 border-amber-900/60',
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9500] bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-5xl bg-[#fdfbf7] text-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-amber-300/60 my-6"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-stone-900 text-amber-100 border-b border-amber-900/30">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span className="font-cinzel text-xs tracking-widest uppercase font-bold">
                Luxury Digital Reader & Manuscript
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-stone-400 hover:text-amber-300 hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: 3D Hardcover Cover & Reader Controls */}
            <div className="lg:col-span-4 flex flex-col items-center space-y-4">
              {/* Book Cover Wrapper */}
              <div className="relative w-56">
                {/* 3D Hardcover Cover Container */}
                <div
                  ref={imageContainerRef}
                  onMouseEnter={() => setIsHoveringImage(true)}
                  onMouseMove={handleImageMouseMove}
                  onMouseLeave={() => {
                    setIsHoveringImage(false);
                    setLensState((prev) => ({ ...prev, x: 0, y: 0 }));
                  }}
                  className="w-56 h-80 rounded-r-lg bg-gradient-to-br from-amber-950 via-stone-900 to-amber-900 flex flex-col justify-between book-shadow border-2 border-amber-400/40 text-center relative overflow-hidden cursor-crosshair select-none group"
                >
                  {currentImage ? (
                    <div className="relative w-full h-full">
                      <img
                        key={currentImage}
                        src={currentImage}
                        alt={book.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center filter brightness-105 contrast-105 pointer-events-none select-none transition-opacity duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-black/10 pointer-events-none" />

                      {/* Left & Right Chevrons to cycle views directly on the cover */}
                      {galleryImages.length > 1 && !isHoveringImage && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrevImage}
                            className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/80 hover:bg-[#E17726] border border-amber-400/40 text-amber-100 flex items-center justify-center transition-all z-20 shadow-lg cursor-pointer opacity-80 hover:opacity-100 hover:scale-110"
                            title="Previous Image View (Stops auto-slide)"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextImage}
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/80 hover:bg-[#E17726] border border-amber-400/40 text-amber-100 flex items-center justify-center transition-all z-20 shadow-lg cursor-pointer opacity-80 hover:opacity-100 hover:scale-110"
                            title="Next Image View"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      )}

                      {/* Amazon-style Magnifier Lens Box on the Book */}
                      {isHoveringImage && (
                        <div
                          className="absolute pointer-events-none border-2 border-[#E17726] bg-amber-400/30 rounded-md shadow-lg backdrop-brightness-125 z-20 transition-all duration-75"
                          style={{
                            width: `${lensState.lensWidth}px`,
                            height: `${lensState.lensHeight}px`,
                            left: `${lensState.x}px`,
                            top: `${lensState.y}px`,
                            boxShadow: '0 0 14px rgba(225, 119, 38, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.5)',
                          }}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="p-6 flex flex-col justify-between h-full">
                      <div className="pt-2">
                        <p className="text-[10px] font-cinzel text-amber-300 uppercase tracking-widest font-bold">
                          {book.category}
                        </p>
                        <h3 className="font-serif text-lg font-bold text-amber-100 mt-2 leading-tight">
                          {book.title}
                        </h3>
                      </div>

                      <div className="w-14 h-14 mx-auto rounded-full border border-amber-400/40 bg-amber-950/80 flex items-center justify-center my-2">
                        <BookOpen className="w-7 h-7 text-amber-300" />
                      </div>

                      <div>
                        <p className="text-xs text-amber-200/90 italic font-serif">{book.author}</p>
                      </div>
                    </div>
                  )}

                  {/* Spine Effect */}
                  <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-amber-950 to-transparent border-r border-amber-500/30 pointer-events-none z-10" />

                  {/* Bestseller Badge */}
                  {book.bestseller && (
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-bold tracking-widest uppercase shadow z-20 pointer-events-none">
                      Bestseller
                    </span>
                  )}

                  {/* Out of Stock Tag in Down Corner in Red */}
                  {book.outOfStock && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase shadow-md z-20 pointer-events-none">
                      Out of Stock
                    </span>
                  )}

                  {/* Amazon-style Roll Over to Zoom Interactive Indicator */}
                  {currentImage && (
                    <div className={`absolute bottom-3 ${book.outOfStock ? 'right-3' : 'left-1/2 -translate-x-1/2'} z-20 pointer-events-none transition-all duration-200`}>
                      <div className="px-2 py-0.5 rounded-full bg-stone-950/85 backdrop-blur-md border border-amber-400/40 text-amber-200 text-[9px] font-semibold flex items-center space-x-1 shadow-lg whitespace-nowrap">
                        <ZoomIn className={`w-3 h-3 ${isHoveringImage ? 'text-[#E17726]' : 'text-amber-400'}`} />
                        <span>{isHoveringImage ? 'Viewing side zoom' : 'Roll over image to zoom'}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Amazon-style Big Magnified Zoom Flyout Panel (Positioned fully visible next to the cover) */}
                {isHoveringImage && currentImage && (
                  <div className="absolute left-[calc(100%+1.25rem)] top-0 w-[440px] h-[320px] rounded-2xl bg-stone-950 border-2 border-[#E17726] shadow-2xl z-50 overflow-hidden hidden md:block pointer-events-none animate-in fade-in zoom-in-95 duration-150">
                    <div className="relative w-full h-full bg-stone-950 overflow-hidden">
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundImage: `url(${currentImage})`,
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: `${lensState.imgWidth}px ${lensState.imgHeight}px`,
                          backgroundPosition: `-${lensState.bgPosX}px -${lensState.bgPosY}px`,
                        }}
                      />
                      {/* Top Header Badge */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-950/90 backdrop-blur-md border border-[#E17726]/60 text-amber-300 text-xs font-cinzel font-bold flex items-center space-x-2 z-10 shadow-lg">
                        <Sparkles className="w-3.5 h-3.5 text-[#E17726]" />
                        <span>{GALLERY_LABELS[activeImageIndex] || 'Detailed Zoom View'} (3×)</span>
                      </div>
                      {/* Bottom Helper */}
                      <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-stone-950/90 backdrop-blur-md border border-stone-700 text-stone-300 text-[10px] font-medium z-10 shadow-md">
                        Move cursor on image to pan details
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 5-Image Gallery Thumbnail Strip & Auto-Slide Controls */}
              {galleryImages.length > 1 && (
                <div className="w-56 space-y-2">
                  <div className="flex items-center justify-between mb-1 px-0.5">
                    <span className="text-[10px] font-cinzel font-bold text-stone-600 uppercase tracking-wider flex items-center space-x-1">
                      <Sparkles className="w-2.5 h-2.5 text-[#E17726]" />
                      <span>{galleryImages.length} Views</span>
                    </span>
                    <span className="text-[9px] text-[#E17726] font-bold truncate max-w-[120px]">
                      {GALLERY_LABELS[activeImageIndex] || `View ${activeImageIndex + 1}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5">
                    {galleryImages.map((imgSrc, idx) => {
                      const isSelected = activeImageIndex === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            playPageTurnSound();
                            setActiveImageIndex(idx);
                          }}
                          onMouseEnter={() => setActiveImageIndex(idx)}
                          className={`group/thumb relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all cursor-pointer shadow-2xs ${
                            isSelected
                              ? 'border-[#E17726] ring-1 ring-[#E17726]/40 scale-105 shadow-xs'
                              : 'border-stone-200 hover:border-amber-400 opacity-70 hover:opacity-100'
                          }`}
                          title={GALLERY_LABELS[idx] || `View ${idx + 1}`}
                        >
                          <img
                            src={imgSrc}
                            alt={`${book.title} view ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-300"
                          />
                          {isSelected && (
                            <div className="absolute inset-0 bg-[#E17726]/10" />
                          )}
                          <span className="absolute bottom-0 inset-x-0 bg-stone-950/85 text-amber-200 text-[7px] font-bold text-center py-0.5 leading-none">
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Auto-Slide Status Toggle */}
                  <div className="flex items-center justify-between px-2 py-1 rounded-lg bg-stone-100 border border-stone-200 text-[9px]">
                    <span className="text-stone-600 font-medium truncate max-w-[140px]">
                      {isAutoSlideActive ? 'Auto-sliding (4.5s)' : 'Auto-slide stopped'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAutoSlideActive((prev) => !prev)}
                      className="font-bold text-[#E17726] hover:underline cursor-pointer"
                    >
                      {isAutoSlideActive ? 'Pause' : 'Resume'}
                    </button>
                  </div>
                </div>
              )}

              {/* Reader Preferences Bar */}
              <div className="w-full bg-stone-100 p-4 rounded-2xl border border-stone-200 space-y-3 text-xs">
                <div className="flex items-center justify-between font-cinzel font-bold text-amber-900">
                  <span>Paper Texture:</span>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setPaperTheme('parchment')}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        paperTheme === 'parchment' ? 'bg-amber-800 text-amber-100' : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      Parchment
                    </button>
                    <button
                      onClick={() => setPaperTheme('gold')}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        paperTheme === 'gold' ? 'bg-amber-800 text-amber-100' : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      Gold Leaf
                    </button>
                    <button
                      onClick={() => setPaperTheme('temple')}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        paperTheme === 'temple' ? 'bg-amber-800 text-amber-100' : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      Temple Dark
                    </button>
                  </div>
                </div>

                {/* Font Size Slider */}
                <div className="flex items-center justify-between">
                  <span className="font-cinzel font-bold text-amber-900 flex items-center space-x-1">
                    <Type className="w-3.5 h-3.5" />
                    <span>Font Size:</span>
                  </span>
                  <input
                    type="range"
                    min={12}
                    max={20}
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-24 accent-amber-800"
                  />
                  <span className="font-bold text-stone-700">{fontSize}px</span>
                </div>
              </div>

              {/* Audio Recitation Button */}
              <button
                onClick={handleAudioSample}
                className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                  isPlayingAudio
                    ? 'bg-amber-800 text-amber-100 animate-pulse'
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                <Volume2 className="w-4 h-4 text-amber-800" />
                <span>{isPlayingAudio ? 'Chanting Sacred Verses...' : 'Play Audio Recitation Sample'}</span>
              </button>
            </div>

            {/* Right Column: Interactive Reader Canvas & Details */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
              <div>
                {/* Navigation Tabs */}
                <div className="flex items-center space-x-2 border-b border-stone-200 pb-3">
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setActiveTab('reader');
                    }}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                      activeTab === 'reader'
                        ? 'bg-amber-800 text-amber-100'
                        : 'text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    3D Interactive Reader
                  </button>
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setActiveTab('overview');
                    }}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                      activeTab === 'overview'
                        ? 'bg-amber-800 text-amber-100'
                        : 'text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    Overview & Purport
                  </button>
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setActiveTab('reviews');
                    }}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all ${
                      activeTab === 'reviews'
                        ? 'bg-amber-800 text-amber-100'
                        : 'text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    Reader Reviews ({book.reviewsCount})
                  </button>
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setActiveTab('ask-ai');
                    }}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all flex items-center space-x-1.5 ${
                      activeTab === 'ask-ai'
                        ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-amber-100 shadow-md'
                        : 'bg-amber-100/80 text-amber-950 hover:bg-amber-200'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                    <span>Ask AI About This Book</span>
                  </button>
                </div>

                {/* Tab 1: 3D Interactive Reader Page Flip */}
                {activeTab === 'reader' && (
                  <div className="pt-4 space-y-4">
                    <div
                      className={`p-6 sm:p-8 rounded-3xl border shadow-inner transition-colors duration-300 relative min-h-[260px] flex flex-col justify-between ${paperThemeStyles[paperTheme]}`}
                    >
                      <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3">
                        <span className="font-cinzel text-[10px] uppercase font-bold tracking-widest opacity-80">
                          Verse Excerpt {excerptIndex + 1} of {book.excerpt.length}
                        </span>
                        <Sparkles className="w-4 h-4 opacity-70" />
                      </div>

                      <p
                        style={{ fontSize: `${fontSize}px` }}
                        className="font-serif italic leading-relaxed my-2"
                      >
                        "{book.excerpt[excerptIndex]}"
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-amber-500/20 mt-4 text-xs font-bold">
                        <span className="opacity-70">{book.language}</span>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={handlePrevExcerpt}
                            className="p-1.5 rounded-full bg-stone-900/10 hover:bg-stone-900/20 transition-colors"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            onClick={handleNextExcerpt}
                            className="p-1.5 rounded-full bg-stone-900/10 hover:bg-stone-900/20 transition-colors"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Overview & Purport */}
                {activeTab === 'overview' && (
                  <div className="pt-4 space-y-4 text-xs">
                    <div>
                      <h2 className="font-della text-2xl font-bold text-black">
                        {book.title}
                      </h2>
                      <div className="mt-2.5 grid grid-cols-[auto_1fr] items-baseline gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-avenir">
                        <span className="font-bold text-black min-w-[70px]">Author:</span>
                        <span className="font-normal text-[#5C381E] leading-normal">{book.author}</span>

                        <span className="font-bold text-black min-w-[70px]">Publisher:</span>
                        <span className="font-normal text-[#5C381E] leading-normal">{book.publisher || 'The Bhaktivedanta Book Trust (BBT)'}</span>
                      </div>
                    </div>

                    <p className="text-stone-700 leading-relaxed font-light">{book.description}</p>

                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                      <h4 className="font-cinzel text-amber-900 font-bold uppercase mb-1">
                        Philosophical Summary:
                      </h4>
                      <p className="text-stone-800 leading-relaxed font-light">{book.summary}</p>
                    </div>
                  </div>
                )}

                {/* Tab 3: Reader Reviews */}
                {activeTab === 'reviews' && (
                  <div className="pt-4 space-y-4 text-xs">
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                      <div>
                        <span className="font-serif text-2xl font-bold text-amber-900">{book.rating}</span>
                        <span className="text-stone-500"> / 5.0 Rating</span>
                        <p className="text-[11px] text-stone-600">Based on {book.reviewsCount} verified reader reviews</p>
                      </div>

                      <button
                        onClick={() => {
                          if (!hasVoted) {
                            playSingingBowlSound();
                            setReviewHelpfulCount((c) => c + 1);
                            setHasVoted(true);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center space-x-1.5 ${
                          hasVoted
                            ? 'bg-amber-800 text-amber-100 border-amber-800'
                            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{hasVoted ? 'Voted Helpful' : 'Helpful'} ({reviewHelpfulCount})</span>
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-stone-900">Dr. Ananya Sharma</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                          Verified Reader
                        </span>
                      </div>
                      <div className="flex items-center text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                      </div>
                      <p className="text-stone-700 font-serif leading-relaxed">
                        "The clarity of the word-for-word Sanskrit breakdown in this edition is unparalleled. It brings deep serenity every time I open it."
                      </p>
                    </div>
                  </div>
                )}

                {/* Tab 4: Ask AI About This Book */}
                {activeTab === 'ask-ai' && (
                  <div className="pt-4 space-y-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-stone-900 to-amber-950 text-amber-100 border border-amber-500/40 space-y-3">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-5 h-5 text-amber-400" />
                        <h3 className="font-serif text-sm font-bold text-amber-200">
                          Ask Gemini AI about "{book.title}"
                        </h3>
                      </div>
                      <p className="text-xs text-amber-100/80 font-light">
                        Inquire about specific chapters, Sanskrit verses, purports, philosophical takeaways, or how this book applies to your life.
                      </p>

                      <form onSubmit={handleAskBookAi} className="flex gap-2">
                        <input
                          type="text"
                          value={bookAiQuery}
                          onChange={(e) => setBookAiQuery(e.target.value)}
                          placeholder={`Ask about ${book.title}...`}
                          className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-950 border border-amber-500/40 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                        />
                        <button
                          type="submit"
                          disabled={bookAiLoading || !bookAiQuery.trim()}
                          className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs uppercase transition-colors disabled:opacity-40"
                        >
                          {bookAiLoading ? 'Asking...' : 'Ask AI'}
                        </button>
                      </form>
                    </div>

                    {bookAiResponse && (
                      <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-stone-900 font-serif leading-relaxed space-y-2">
                        <span className="font-cinzel text-amber-900 text-[10px] tracking-widest uppercase font-bold block">
                          AI Wisdom Purport Response:
                        </span>
                        <div className="whitespace-pre-line text-stone-800">
                          {bookAiResponse}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Gift Homage & Cart Action Footer */}
              <div className="pt-4 border-t border-stone-200 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-xs text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isGift}
                      onChange={(e) => setIsGift(e.target.checked)}
                      className="rounded text-amber-800 focus:ring-amber-500"
                    />
                    <Gift className="w-4 h-4 text-amber-800" />
                    <span>Include custom dedication or homage message</span>
                  </label>

                  <span className="font-serif text-2xl font-bold text-stone-900">
                    {formatCurrency(book.price, currency)}
                  </span>
                </div>

                {isGift && (
                  <input
                    type="text"
                    value={dedicationName}
                    onChange={(e) => setDedicationName(e.target.value)}
                    placeholder="e.g. Dedicated to my spiritual mentor on Guru Purnima"
                    className="w-full px-4 py-2 rounded-xl border border-stone-300 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                )}

                <div className="flex items-center space-x-3">
                  <button
                    onClick={(e) => handleAddToCartWithGift(e)}
                    className="group relative overflow-hidden flex-1 py-3.5 rounded-full bg-[#F4ECE3] border border-[#E8D8C8] group-hover:border-[#E17726] text-[#6E3F1F] text-xs font-extrabold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm active:scale-[0.98] focus:outline-none"
                  >
                    {/* Lusion Orange Wave Expansion */}
                    <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-110 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />

                    <ShoppingBag className="w-4 h-4 text-[#E17726] group-hover:text-white group-hover:scale-110 transition-all duration-300 flex-shrink-0 relative z-10" />

                    {/* Lusion Dual Text Rolling Effect */}
                    <div className="relative z-10 overflow-hidden h-4 flex items-center justify-center">
                      <span className="inline-block transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[130%] group-hover:opacity-0 text-[#6E3F1F]">
                        ADD TO CART
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center font-extrabold text-white transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-[130%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                        ADD TO CART
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
