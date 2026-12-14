import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book } from '../types';
import { BOOKS_DATA } from '../data/books';
import { getStoredBooks } from '../utils/booksManager';
import {
  ArrowLeft,
  BookOpen,
  ShoppingBag,
  Star,
  Download,
  Gift,
  Volume2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Type,
  Sun,
  Moon,
  ThumbsUp,
  Bookmark,
  Check,
  Share2,
  Truck,
  ShieldCheck,
  Clock,
  Award,
  Zap,
  Heart,
  MessageSquarePlus,
  ZoomIn,
  Play,
  Pause,
  X,
  Plus,
  Minus,
  Maximize2
} from 'lucide-react';
import { formatUsd } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { getAllReviewsForBook, getBookRatingStats, getReviewsForPage, BookReview } from '../utils/reviewsManager';
import { cartAnimationManager } from '../utils/cartAnimationManager';
import { GiveRatingModal } from './GiveRatingModal';

interface BookDetailPageProps {
  book: Book;
  onBack: () => void;
  onAddToCart: (book: Book, dedicationName?: string, origin?: React.MouseEvent | MouseEvent, quantity?: number) => void;
  onBuyNow?: (book: Book, dedicationName?: string, origin?: React.MouseEvent | MouseEvent, quantity?: number) => void;
  onSelectBook: (bookId: string) => void;
  currency: string;
}

export const BookDetailPage: React.FC<BookDetailPageProps> = ({
  book,
  onBack,
  onAddToCart,
  onBuyNow,
  onSelectBook,
  currency,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reader' | 'specs' | 'reviews' | 'ask-ai'>('overview');
  const tabsSectionRef = useRef<HTMLDivElement>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [excerptIndex, setExcerptIndex] = useState(0);
  const [isGift, setIsGift] = useState(false);
  const [dedicationName, setDedicationName] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isFullViewOpen, setIsFullViewOpen] = useState(false);
  const [reviewHelpfulCount, setReviewHelpfulCount] = useState<number>(48);
  const [hasVoted, setHasVoted] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [reviewPageIndex, setReviewPageIndex] = useState(0);
  const REVIEWS_PER_PAGE = 3; // Show 3 reviews per view

  const handleTabToggle = (tab: 'overview' | 'specs' | 'reviews' | 'ask-ai') => {
    playPageTurnSound();
    setActiveTab(tab);
  };

  // Sync wishlist state from localStorage & listen to custom events
  useEffect(() => {
    const syncWishlist = () => {
      try {
        const stored = localStorage.getItem('jivadaya_wishlist');
        if (stored) {
          const list = JSON.parse(stored);
          if (Array.isArray(list)) {
            setIsWishlisted(list.includes(book.id));
          }
        } else {
          setIsWishlisted(false);
        }
      } catch (e) {}
    };

    syncWishlist();
    window.addEventListener('jivadaya_wishlist_updated', syncWishlist);
    return () => window.removeEventListener('jivadaya_wishlist_updated', syncWishlist);
  }, [book.id]);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPageTurnSound();
    let updated: string[] = [];
    try {
      const stored = localStorage.getItem('jivadaya_wishlist');
      const currentList: string[] = stored ? JSON.parse(stored) : [];
      const isAdding = !currentList.includes(book.id);

      if (isAdding) {
        updated = [...currentList, book.id];
        cartAnimationManager.triggerFlyToLibrary(book, e);
      } else {
        updated = currentList.filter((id) => id !== book.id);
      }
      setIsWishlisted(isAdding);
      localStorage.setItem('jivadaya_wishlist', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('jivadaya_wishlist_updated'));
    } catch (err) {}
  };
  const [buyNowSuccess, setBuyNowSuccess] = useState(false);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [allReviewsModalOpen, setAllReviewsModalOpen] = useState(false);
  const [allReviewsModalPage, setAllReviewsModalPage] = useState(0);
  const [reviewsList, setReviewsList] = useState<BookReview[]>([]);
  const [ratingStats, setRatingStats] = useState({ rating: book.rating, reviewsCount: book.reviewsCount });
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isAutoSlideActive, setIsAutoSlideActive] = useState<boolean>(true);
  const [isFullscreenImageOpen, setIsFullscreenImageOpen] = useState<boolean>(false);

  const galleryImages = (book.images && book.images.length > 0)
    ? book.images
    : (book.coverImage ? [book.coverImage] : []);
  const currentImage = galleryImages[activeImageIndex] || book.coverImage;

  const GALLERY_LABELS = [
    'Cover Artwork',
    'Sanskrit Manuscript',
    'Interior Art Plate',
    'Deluxe Hardcover Spine',
    'Archival Study Edition',
  ];

  // Keyboard navigation & body scroll lock for Fullscreen Image Lightbox
  useEffect(() => {
    if (!isFullscreenImageOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreenImageOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isFullscreenImageOpen, galleryImages.length]);

  // Amazon-style Product Image Hover Zoom & Side Magnifier Window State
  const imageContainerRef = React.useRef<HTMLDivElement>(null);
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const ZOOM_PANEL_W = 480;
  const ZOOM_PANEL_H = 420;
  const ZOOM_RATIO = 3.0;

  const [lensState, setLensState] = useState({
    x: 0,
    y: 0,
    lensWidth: 120,
    lensHeight: 140,
    imgWidth: 288 * ZOOM_RATIO,
    imgHeight: 420 * ZOOM_RATIO,
    bgPosX: 0,
    bgPosY: 0,
  });

  // Auto-slide images on book detail page every 4.5s (pauses while hovering or if user clicks back arrow)
  useEffect(() => {
    if (!isAutoSlideActive || galleryImages.length <= 1 || isHoveringImage) return;

    const autoTimer = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4500);

    return () => clearInterval(autoTimer);
  }, [isAutoSlideActive, galleryImages.length, isHoveringImage, book.id]);

  // Previous and Next Book navigation
  const allBooks = typeof window !== 'undefined' ? getStoredBooks() : BOOKS_DATA;
  const currentBookIndex = allBooks.findIndex((b) => b.id === book.id);
  const prevBook = currentBookIndex > 0 ? allBooks[currentBookIndex - 1] : allBooks[allBooks.length - 1];
  const nextBook = currentBookIndex < allBooks.length - 1 ? allBooks[currentBookIndex + 1] : allBooks[0];

  // When user clicks the back arrow button to see previous book, auto-slide stops
  const handleGoToPrevBook = () => {
    playPageTurnSound();
    setIsAutoSlideActive(false); // Stop automatic sliding immediately
    setActiveImageIndex(0);
    if (onSelectBook && prevBook) {
      onSelectBook(prevBook.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoToNextBook = () => {
    playPageTurnSound();
    setActiveImageIndex(0);
    if (onSelectBook && nextBook) {
      onSelectBook(nextBook.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    playPageTurnSound();
    setIsAutoSlideActive(false); // Stop auto slide on manual back arrow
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

    const lensWidth = Math.min(rect.width * 0.45, 120);
    const lensHeight = Math.min(rect.height * 0.45, 140);

    // Normalized progress across book cover [0, 1]
    const normX = Math.max(0, Math.min(1, rawX / rect.width));
    const normY = Math.max(0, Math.min(1, rawY / rect.height));

    // Position lens centered on mouse cursor, clamped strictly within cover boundaries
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

  // Load reviews and dynamic rating stats
  const refreshReviews = () => {
    setReviewsList(getAllReviewsForBook(book.id));
    setRatingStats(getBookRatingStats(book.id, book.rating, book.reviewsCount));
  };

  useEffect(() => {
    refreshReviews();
    setReviewPageIndex(0);
  }, [book.id, book.rating, book.reviewsCount]);

  useEffect(() => {
    const handleUpdate = () => {
      refreshReviews();
    };
    window.addEventListener('jivadaya_reviews_updated', handleUpdate);
    return () => window.removeEventListener('jivadaya_reviews_updated', handleUpdate);
  }, [book.id, book.rating, book.reviewsCount]);

  // Book-specific AI Question State
  const [bookAiQuery, setBookAiQuery] = useState('');
  const [bookAiResponse, setBookAiResponse] = useState<string | null>(null);
  const [bookAiLoading, setBookAiLoading] = useState(false);

  // Reset states when book changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setExcerptIndex(0);
    setBookAiResponse(null);
    setBookAiQuery('');
  }, [book.id]);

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
          context: `BookDetailPage: ${book.title}`,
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

  const TOTAL_EXCERPT_PAGES = 3;
  const excerptLeaves = [0, 1, 2];

  const handleNextExcerpt = () => {
    playPageTurnSound();
    setExcerptIndex((prev) => (prev < TOTAL_EXCERPT_PAGES - 1 ? prev + 1 : 0));
  };

  const handlePrevExcerpt = () => {
    playPageTurnSound();
    setExcerptIndex((prev) => (prev > 0 ? prev - 1 : TOTAL_EXCERPT_PAGES - 1));
  };

  const handleAudioSample = () => {
    playSingingBowlSound();
    setIsPlayingAudio(true);
    setTimeout(() => setIsPlayingAudio(false), 4500);
  };

  const handleScrollToReviews = () => {
    playPageTurnSound();
    setAllReviewsModalPage(0);
    setAllReviewsModalOpen(true);
  };

  const handleAddToCart = (e?: React.MouseEvent) => {
    playPageTurnSound();
    onAddToCart(book, isGift ? dedicationName : undefined, e, quantity);
  };

  const handleBuyNow = (e?: React.MouseEvent) => {
    playSingingBowlSound();
    if (onBuyNow) {
      onBuyNow(book, isGift ? dedicationName : undefined, e, quantity);
    } else {
      onAddToCart(book, isGift ? dedicationName : undefined, e, quantity);
    }
    setBuyNowSuccess(true);
    setTimeout(() => setBuyNowSuccess(false), 3000);
  };

  // Filter related books
  const relatedBooks = allBooks.filter((b) => b.id !== book.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-stone-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Navigation Breadcrumbs & Back Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playPageTurnSound();
                setIsAutoSlideActive(false);
                onBack();
              }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-stone-100 hover:bg-[#FFF2E5] text-stone-800 hover:text-[#E17726] border border-stone-300 hover:border-[#E17726]/40 transition-all font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {/* Previous Book Back Arrow Button */}
            {prevBook && (
              <button
                type="button"
                onClick={handleGoToPrevBook}
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 hover:border-[#E17726] transition-all font-semibold text-xs cursor-pointer shadow-xs"
                title={`Previous Book: ${prevBook.title}`}
              >
                <ChevronLeft className="w-4 h-4 text-[#E17726]" />
                <span className="hidden sm:inline">Previous Book:</span>
                <span className="truncate max-w-[130px] font-bold">{prevBook.title}</span>
              </button>
            )}

            {/* Next Book Forward Arrow Button */}
            {nextBook && (
              <button
                type="button"
                onClick={handleGoToNextBook}
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 hover:border-stone-400 transition-all font-semibold text-xs cursor-pointer shadow-xs"
                title={`Next Book: ${nextBook.title}`}
              >
                <span className="hidden sm:inline">Next:</span>
                <span className="truncate max-w-[120px] font-bold">{nextBook.title}</span>
                <ChevronRight className="w-4 h-4 text-stone-600" />
              </button>
            )}
          </div>

          {/* Breadcrumb Trail */}
          <div className="flex items-center space-x-2 text-xs text-stone-500 font-medium">
            <span
              className="cursor-pointer hover:text-[#E17726]"
              onClick={() => {
                setIsAutoSlideActive(false);
                onBack();
              }}
            >
              Sacred Shop
            </span>
            <span>/</span>
            <span className="text-amber-800 font-semibold">{book.category}</span>
            <span>/</span>
            <span className="text-stone-900 font-bold truncate max-w-[200px] sm:max-w-xs">
              {book.title}
            </span>
          </div>
        </div>

        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Column 1: 3D Hardcover Book Showcase & Reader Extras */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-6">
            {/* Book Cover and Aura Wrapper */}
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-square">
              {/* Outer Decorative Aura */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-amber-500/15 via-orange-400/15 to-amber-600/10 rounded-3xl blur-2xl group-hover:scale-105 transition-all duration-500 pointer-events-none" />

              {/* Left & Right Chevrons outside the image to cycle photos cleanly */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E17726] border-2 border-amber-300 hover:border-[#E17726] text-[#E17726] hover:text-white flex items-center justify-center transition-all z-30 shadow-xl cursor-pointer hover:scale-110 active:scale-95 group/btn"
                    title="Previous Photo View"
                  >
                    <ChevronLeft className="w-5 h-5 group-hover/btn:-translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E17726] border-2 border-amber-300 hover:border-[#E17726] text-[#E17726] hover:text-white flex items-center justify-center transition-all z-30 shadow-xl cursor-pointer hover:scale-110 active:scale-95 group/btn"
                    title="Next Photo View"
                  >
                    <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </>
              )}

              {/* Amazon-style Square Product Image Container (Click opens full screen lightbox) */}
              <div
                ref={imageContainerRef}
                onClick={() => {
                  playPageTurnSound();
                  setIsHoveringImage(false);
                  setIsFullscreenImageOpen(true);
                }}
                onMouseEnter={() => setIsHoveringImage(true)}
                onMouseMove={handleImageMouseMove}
                onMouseLeave={() => {
                  setIsHoveringImage(false);
                  setLensState((prev) => ({ ...prev, x: 0, y: 0 }));
                }}
                className="relative w-full h-full rounded-2xl overflow-hidden cursor-zoom-in select-none transition-shadow duration-300 shadow-xl group/cover bg-stone-100"
                title="Click image to open full screen photo view"
              >
                {currentImage ? (
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-stone-900/5">
                    {/* Soft ambient blurred backdrop that matches any uploaded image's tones so all aspect ratios blend seamlessly */}
                    <img
                      src={currentImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-110 pointer-events-none select-none"
                    />

                    {/* Uncropped auto-fitted image: 100% complete, unclipped from sides, top, and bottom */}
                    <img
                      key={currentImage}
                      src={currentImage}
                      alt={book.title}
                      referrerPolicy="no-referrer"
                      className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain object-center pointer-events-none select-none transition-opacity duration-300 rounded-xl drop-shadow-sm"
                    />

                    {/* Amazon-style Magnifier Lens Box on the Image */}
                    {isHoveringImage && (
                      <div
                        className="absolute pointer-events-none border-2 border-[#E17726] bg-amber-400/30 rounded-md shadow-lg backdrop-brightness-125 z-20 transition-all duration-75"
                        style={{
                          width: `${lensState.lensWidth}px`,
                          height: `${lensState.lensHeight}px`,
                          left: `${lensState.x}px`,
                          top: `${lensState.y}px`,
                          boxShadow: '0 0 16px rgba(225, 119, 38, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.5)',
                        }}
                      />
                    )}
                  </div>
                ) : (
                  <div className="p-8 flex flex-col justify-between h-full text-center bg-stone-900">
                    <div>
                      <p className="text-xs font-cinzel text-amber-300 uppercase tracking-widest font-bold">
                        {book.category}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-amber-100 mt-3 leading-tight">
                        {book.title}
                      </h3>
                    </div>

                    <div className="w-16 h-16 mx-auto rounded-full border border-amber-400/50 bg-amber-950/80 flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-amber-300" />
                    </div>

                    <div>
                      <p className="text-sm text-amber-200/90 italic font-serif">{book.author}</p>
                    </div>
                  </div>
                )}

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

                {/* Rating Badge Overlay */}
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-stone-900/90 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center space-x-1.5 shadow-lg z-20 pointer-events-none">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{ratingStats.rating}</span>
                </div>

                {/* Roll Over to Zoom & Click for Fullscreen Indicator */}
                {currentImage && (
                  <div className={`absolute bottom-3 ${book.outOfStock ? 'right-3' : 'left-1/2 -translate-x-1/2'} z-20 pointer-events-none transition-all duration-200`}>
                    <div className="px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E17726]/40 text-[#8C3A00] text-[10px] font-semibold flex items-center space-x-1.5 shadow-md whitespace-nowrap">
                      <Maximize2 className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>{isHoveringImage ? 'Click to open full screen' : 'Roll over to zoom • Click for full screen'}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Amazon-style Big Magnified Zoom Flyout Panel (Positioned fully visible next to the cover) */}
              {isHoveringImage && currentImage && !isFullscreenImageOpen && (
                <div className="absolute left-[calc(100%+1.25rem)] top-0 w-[480px] h-[420px] rounded-2xl bg-stone-950 border-2 border-[#E17726] shadow-2xl z-[100] overflow-hidden hidden md:block pointer-events-none animate-in fade-in zoom-in-95 duration-150">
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
                      <span>{GALLERY_LABELS[activeImageIndex] || 'High-Definition Zoom'} (3×)</span>
                    </div>
                    {/* Bottom Helper */}
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-stone-950/90 backdrop-blur-md border border-stone-700 text-stone-300 text-[10px] font-medium z-10 shadow-md">
                      Move cursor on image to pan details
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5-Image Gallery Thumbnail Strip with Hover / Click Switching & Auto-Slide Controls */}
            {galleryImages.length > 1 && (
              <div className="w-full max-w-sm space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-cinzel font-bold text-stone-700 uppercase tracking-wider flex items-center space-x-1.5">
                    <Sparkles className="w-3 h-3 text-[#E17726]" />
                    <span>Product Gallery ({galleryImages.length} Views)</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        playPageTurnSound();
                        setIsFullscreenImageOpen(true);
                      }}
                      className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-100/90 hover:bg-amber-200 border border-amber-300/80 text-stone-900 text-[10px] font-bold transition-all cursor-pointer shadow-2xs"
                      title="Open Fullscreen Gallery"
                    >
                      <Maximize2 className="w-3 h-3 text-[#E17726]" />
                      <span>Full Screen</span>
                    </button>
                    <span className="text-[10px] text-[#E17726] font-bold">
                      {GALLERY_LABELS[activeImageIndex] || `View ${activeImageIndex + 1}`}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-2">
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
                        className={`group/thumb relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all cursor-pointer shadow-xs bg-stone-50 flex items-center justify-center p-0.5 ${
                          isSelected
                            ? 'border-[#E17726] ring-2 ring-[#E17726]/40 scale-105 shadow-md'
                            : 'border-stone-200 hover:border-amber-400 opacity-80 hover:opacity-100'
                        }`}
                        title={GALLERY_LABELS[idx] || `View ${idx + 1}`}
                      >
                        <img
                          src={imgSrc}
                          alt={`${book.title} view ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="max-w-full max-h-full w-auto h-auto object-contain object-center group-hover/thumb:scale-105 transition-transform duration-300"
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-[#E17726]/10 border-b-2 border-[#E17726]" />
                        )}
                        <span className="absolute bottom-0.5 inset-x-0 bg-stone-950/80 text-amber-200 text-[8px] font-bold text-center py-0.5 leading-none">
                          {idx + 1}/5
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Audio Recitation Player Button */}
            <button
              onClick={handleAudioSample}
              className={`w-full max-w-sm py-3 px-4 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2.5 transition-all shadow-md cursor-pointer ${
                isPlayingAudio
                  ? 'bg-amber-800 text-amber-100 animate-pulse ring-2 ring-amber-400'
                  : 'bg-amber-100 text-amber-950 hover:bg-amber-200 border border-amber-300'
              }`}
            >
              <Volume2 className="w-4 h-4 text-amber-800" />
              <span>{isPlayingAudio ? 'Chanting Sacred Verses...' : 'Play Audio Recitation Sample'}</span>
            </button>

            {/* Interactive Excerpt Reader: Frameless, Large 3D Book with Real Multi-Leaf Page Flip */}
            <div className="w-full space-y-3 pt-2">
              {/* Header with Title, Full View button & Page Counter */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-amber-700" />
                  <h3 className="font-cinzel text-xs font-bold text-amber-950 uppercase tracking-wider">
                    Interactive Excerpt Reader
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      playSingingBowlSound();
                      setIsFullViewOpen(true);
                    }}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100/90 hover:bg-amber-200 border border-amber-300/80 text-amber-950 text-[10px] sm:text-[11px] font-cinzel font-bold transition-all shadow-xs cursor-pointer"
                    title="Open Full View Mode"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-amber-800" />
                    <span>Full View</span>
                  </button>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-900 shadow-2xs">
                    {Math.min(excerptIndex + 1, TOTAL_EXCERPT_PAGES)}/{TOTAL_EXCERPT_PAGES}
                  </span>
                </div>
              </div>

              {/* Large 3D Interactive Hardcover Book Container with Real 3D Multi-Leaf Page Flip */}
              <div className="w-full h-[270px] sm:h-[300px] perspective-1200 transform-style-3d relative my-2 select-none">
                {/* Left Book Base (Left Spread Backdrop - Clean Blank Parchment) */}
                <div
                  onClick={handlePrevExcerpt}
                  className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-l-2xl border-l-2 border-y-2 border-amber-800/80 shadow-[-8px_12px_24px_rgba(0,0,0,0.5),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95] overflow-hidden cursor-pointer group"
                  title="Click left page to turn back"
                >
                  <div className="absolute inset-1 sm:inset-2 bg-gradient-to-br from-[#fdfbf3] via-[#f7f2de] to-[#eedfb8] rounded-l-xl border border-amber-300/80 p-3 sm:p-4 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                    {/* Spine Edge Shadow */}
                    <div className="absolute top-0 bottom-0 right-0 w-5 bg-gradient-to-l from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />
                    {/* Corner Ornaments */}
                    <span className="absolute top-2 left-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                    <span className="absolute bottom-2 left-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                    {/* Inner Gold Margin Border */}
                    <div className="absolute inset-2 border border-amber-300/40 rounded-l-md pointer-events-none" />
                  </div>
                </div>

                {/* Right Book Base (Base Stack Backdrop - Clean Blank Parchment) */}
                <div
                  className="absolute left-1/2 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-r-2xl border-r-2 border-y-2 border-amber-800/80 shadow-[8px_12px_24px_rgba(0,0,0,0.5),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95] overflow-hidden"
                >
                  <div className="absolute inset-1 sm:inset-2 bg-gradient-to-br from-[#fffef8] via-[#fbf7ea] to-[#f5ebd8] rounded-r-xl border border-amber-300/80 p-3 sm:p-4 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                    {/* Spine Edge Shadow */}
                    <div className="absolute top-0 bottom-0 left-0 w-5 bg-gradient-to-r from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />
                    {/* Corner Ornaments */}
                    <span className="absolute top-2 right-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                    <span className="absolute bottom-2 right-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                    {/* Inner Gold Margin Border */}
                    <div className="absolute inset-2 border border-amber-300/40 rounded-r-md pointer-events-none" />
                  </div>
                </div>

                {/* Real 3D Flipping Page Leaves (Each flipping 0° on Right to -180° on Left - Clean Blank on Both Sides) */}
                {excerptLeaves.map((_, index) => {
                  const isTurnedToLeft = index < excerptIndex;
                  const isActiveOnRight = index === excerptIndex;
                  const pageZIndex = isTurnedToLeft ? 20 + index : 100 - index;

                  return (
                    <motion.div
                      key={index}
                      initial={false}
                      animate={{
                        rotateY: isTurnedToLeft ? -180 : 0,
                      }}
                      transition={{
                        duration: 0.65,
                        ease: [0.22, 0.8, 0.25, 1],
                      }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                        position: 'absolute',
                        left: '50%',
                        top: '8px',
                        bottom: '8px',
                        width: 'calc(50% - 8px)',
                        zIndex: pageZIndex,
                      }}
                      className="pointer-events-auto"
                    >
                      {/* FRONT FACE OF LEAF (Right Page: Clean Blank Sacred Parchment) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          transform: 'rotateY(0deg)',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isActiveOnRight) {
                            handleNextExcerpt();
                          }
                        }}
                        className="absolute inset-0 bg-gradient-to-br from-[#fffdf5] via-[#fbf7ea] to-[#f4ead5] text-stone-900 rounded-r-lg sm:rounded-r-xl border border-amber-300/90 p-3 sm:p-4 flex flex-col justify-between overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.35)] cursor-pointer select-none transition-colors"
                      >
                        {/* Spine Shadow on Right Leaf */}
                        <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-stone-950/25 via-amber-950/10 to-transparent pointer-events-none" />

                        {/* Corner Ornaments */}
                        <span className="absolute top-2 left-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute top-2 right-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute bottom-2 left-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute bottom-2 right-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>

                        {/* Inner Gold Margin Border */}
                        <div className="absolute inset-2 border border-amber-300/40 rounded-r-md pointer-events-none" />
                      </div>

                      {/* BACK FACE OF LEAF (Left Page when flipped: Clean Blank Sacred Parchment) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrevExcerpt();
                        }}
                        className="absolute inset-0 bg-gradient-to-br from-[#fbf8ee] via-[#f5eed6] to-[#ebe0c0] text-stone-900 rounded-l-lg sm:rounded-l-xl border border-amber-300/90 p-3 sm:p-4 flex flex-col justify-between overflow-hidden shadow-[-2px_4px_12px_rgba(0,0,0,0.35)] cursor-pointer select-none"
                      >
                        {/* Spine Shadow on Left Leaf */}
                        <div className="absolute top-0 bottom-0 right-0 w-6 bg-gradient-to-l from-stone-950/25 via-amber-950/10 to-transparent pointer-events-none" />

                        {/* Corner Ornaments */}
                        <span className="absolute top-2 left-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute top-2 right-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute bottom-2 left-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute bottom-2 right-3 text-[10px] text-amber-700/40 select-none pointer-events-none font-serif">✧</span>

                        {/* Inner Gold Margin Border */}
                        <div className="absolute inset-2 border border-amber-300/40 rounded-l-md pointer-events-none" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Prev / Next Verse Navigation */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-[11px] text-stone-500 font-medium">Tap pages to flip</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrevExcerpt}
                    disabled={excerptIndex === 0}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all flex items-center space-x-1 cursor-pointer ${
                      excerptIndex === 0
                        ? 'opacity-40 bg-stone-100 text-stone-400 cursor-not-allowed'
                        : 'bg-stone-900/10 hover:bg-stone-900/20 text-stone-800'
                    }`}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    onClick={handleNextExcerpt}
                    disabled={excerptIndex >= TOTAL_EXCERPT_PAGES - 1}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all flex items-center space-x-1 cursor-pointer ${
                      excerptIndex >= TOTAL_EXCERPT_PAGES - 1
                        ? 'opacity-40 bg-stone-100 text-stone-400 cursor-not-allowed'
                        : 'bg-stone-900/10 hover:bg-stone-900/20 text-stone-800'
                    }`}
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Full Product Information, Pricing & Buy Now Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#E17726] font-cinzel text-xs font-bold uppercase tracking-wider">
                  {book.category}
                </span>
                <span className="text-xs text-stone-500 font-medium flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                  <span>{book.pages} Pages</span>
                </span>
              </div>

              <h1 className="font-della text-3xl sm:text-4xl font-bold text-black leading-tight">
                {book.title}
              </h1>

              {/* Language, Author & Publisher Details (Labels bold & black, values non-bold & brown) */}
              <div className="mt-3.5 grid grid-cols-[auto_1fr] items-baseline gap-x-2.5 gap-y-1 text-xs sm:text-[13.5px] font-avenir">
                <span className="font-bold text-black min-w-[70px]">Language:</span>
                <span className="font-normal text-[#5C381E] leading-normal">
                  {book.language?.includes('Sanskrit') ? book.language : `${book.language || 'English'} (with Sanskrit Text & Word-for-Word)`}
                </span>

                <span className="font-bold text-black min-w-[70px]">Author:</span>
                <span className="font-normal text-[#5C381E] leading-normal">{book.author}</span>

                <span className="font-bold text-black min-w-[70px]">Publisher:</span>
                <span className="font-normal text-[#5C381E] leading-normal">{book.publisher || 'The Bhaktivedanta Book Trust (BBT)'}</span>
              </div>
            </div>

            {/* Star Rating & Reviews Count */}
            <div className="pt-1 pb-0.5">
              <button
                type="button"
                onClick={handleScrollToReviews}
                className="inline-flex items-center space-x-2 text-left cursor-pointer group/rating hover:opacity-85 transition-opacity"
                title="Click to view all reviews and devotee ratings"
              >
                <div className="flex items-center text-amber-500 space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <span className="font-bold text-stone-900 text-sm">{ratingStats.rating}</span>
                <span className="text-xs text-stone-600 font-semibold group-hover/rating:text-[#E17726] group-hover/rating:underline transition-colors">
                  ({ratingStats.reviewsCount})
                </span>
              </button>
            </div>

            {/* Pricing Card: Styled with Distinguished Off-White Apple Glass */}
            <div className="relative overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-[#F4EBE1] via-[#EFE4D6] to-[#E8DCCB] backdrop-blur-2xl text-stone-900 shadow-[0_16px_36px_rgba(46,31,20,0.12),0_4px_12px_rgba(46,31,20,0.06),inset_0_1px_1px_rgba(255,255,255,0.7)] border-2 border-[#E0D2C2] border-l-4 border-l-[#d4af37] space-y-4 transition-all duration-700 ease-[cubic-bezier(0.15,0.83,0.66,1)] hover:shadow-[0_22px_45px_rgba(46,31,20,0.18)]">
              {/* Apple Glass Specular Top Highlight */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/40 via-white/10 to-transparent pointer-events-none rounded-t-3xl" />
              
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="space-y-3 flex-1">
                  {/* Quantity Option (+ / -) */}
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xs font-bold text-[#8c7364] uppercase tracking-wider">Qty:</span>
                    <div className="inline-flex items-center bg-[#f3e9dc]/70 backdrop-blur-md border border-white/80 rounded-xl p-1 shadow-xs">
                      <button
                        type="button"
                        onClick={() => {
                          playPageTurnSound();
                          setQuantity((q) => Math.max(1, q - 1));
                        }}
                        disabled={quantity <= 1}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#faf6f0] hover:bg-[#e7ddd4] text-[#2c1a12] disabled:opacity-30 disabled:bg-[#f3e9dc] transition-colors font-bold text-xs cursor-pointer active:scale-95"
                        title="Decrease Quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center font-bold text-[#2c1a12] text-xs select-none">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playPageTurnSound();
                          setQuantity((q) => q + 1);
                        }}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#faf6f0] hover:bg-[#e7ddd4] text-[#2c1a12] transition-colors font-bold text-xs cursor-pointer active:scale-95"
                        title="Increase Quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-baseline space-x-3 pt-1">
                    <span className="font-abril text-3xl sm:text-4xl font-normal text-[#2c1a12]">
                      {formatUsd(book.price * quantity)}
                    </span>
                    <span className="text-sm text-[#8c7364] line-through font-semibold">
                      {formatUsd(book.price * 1.25 * quantity)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-[#ff7b00]/15 text-[#ea580c] text-xs font-bold border border-[#ff7b00]/30 shadow-2xs">
                      Save 20%
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => handleToggleWishlist(e)}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer flex-shrink-0 ${
                    isWishlisted
                      ? 'bg-rose-600 border-rose-500 text-white shadow-[0_0_15px_rgba(225,29,72,0.5)] scale-105'
                      : 'bg-white/60 backdrop-blur-md border-white/80 text-[#ff7b00] hover:bg-[#ff7b00] hover:text-white shadow-xs'
                  }`}
                  title={isWishlisted ? 'Saved in Sacred Library' : 'Save to Sacred Library'}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
                </button>
              </div>

              {/* Dedication Checkbox */}
              <div className="pt-2.5 border-t border-[#e7ddd4] space-y-2">
                <label className="flex items-center space-x-2 text-xs text-[#8c7364] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="rounded text-[#ff7b00] focus:ring-[#ff7b00] cursor-pointer"
                  />
                  <Gift className="w-4 h-4 text-[#ff7b00]" />
                  <span>Include personalized dedication or homage message in package</span>
                </label>

                {isGift && (
                  <input
                    type="text"
                    value={dedicationName}
                    onChange={(e) => setDedicationName(e.target.value)}
                    placeholder="e.g. Dedicated to my family on Sri Krishna Janmashtami"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#faf6f0] border border-[#e7ddd4] text-xs text-[#2c1a12] placeholder-[#8c7364]/70 focus:outline-none focus:border-[#ff7b00] shadow-xs"
                  />
                )}
              </div>

              {/* Action Buttons: BUY NOW & ADD TO CART with Gopalkrishna Goswami Saffron & Gold */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {/* BUY NOW BUTTON (Clean solid button without rolling cart animation) */}
                <button
                  type="button"
                  onClick={(e) => handleBuyNow(e)}
                  className="w-full h-[52px] rounded-xl font-bold text-sm sm:text-base text-white tracking-wider bg-gradient-to-r from-[#8B1E1E] via-[#A82828] to-[#6E1414] border border-amber-400/40 hover:brightness-110 active:scale-[0.99] transition-all shadow-md shadow-red-950/25 flex items-center justify-center cursor-pointer"
                  title="Buy Now with Instant Express Checkout"
                >
                  <span className="font-semibold text-base">Buy Now</span>
                </button>

                {/* ADD TO CART BUTTON (WITH UIVERSE ROLLING CART ANIMATION) */}
                <button
                  type="button"
                  data-tooltip={`Price:-${formatUsd(book.price * quantity)}`}
                  onClick={(e) => handleAddToCart(e)}
                  className="uiverse-buy-btn w-full h-[52px] rounded-xl font-bold text-sm sm:text-base text-white tracking-wider uppercase bg-gradient-to-r from-[#ea580c] to-[#d4af37] hover:brightness-105 active:scale-[0.99] transition-all shadow-md shadow-amber-500/20 cursor-pointer"
                  title="Add Book to Sacred Cart"
                >
                  <div className="uiverse-buy-wrapper">
                    {/* Default State: ADD TO CART text */}
                    <div className="uiverse-buy-text flex items-center justify-center space-x-2">
                      <ShoppingBag className="w-4 h-4 text-white" />
                      <span className="font-semibold text-sm sm:text-base">ADD TO CART</span>
                    </div>

                    {/* Hover State: Slide up Shopping Cart Icon */}
                    <div className="uiverse-buy-icon flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-7 h-7 text-white"
                      >
                        <circle cx="8" cy="21" r="1" />
                        <circle cx="19" cy="21" r="1" />
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                      </svg>
                    </div>
                  </div>
                </button>
              </div>

              {buyNowSuccess && (
                <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-bold text-center flex items-center justify-center space-x-2">
                  <Check className="w-4 h-4 text-amber-300" />
                  <span>Item successfully added to your cart!</span>
                </div>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-2.5 pt-2">
              <h3 className="font-cinzel text-xs font-bold text-[#E17726] uppercase tracking-wider">
                Terms and Conditions
              </h3>
              <div className="space-y-2 text-stone-700 text-sm">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="font-medium text-stone-800">30-day money-back guarantee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span className="font-medium text-stone-800">Shipping: 2-3 Business Days</span>
                </div>
              </div>
            </div>

            {/* Options Tabs directly below Terms and Conditions */}
            <div ref={tabsSectionRef} className="pt-4 border-t border-stone-200 space-y-5">
              <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-3">
                <button
                  type="button"
                  onClick={() => handleTabToggle('overview')}
                  className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-bold rounded-full transition-all cursor-pointer font-avenir ${
                    activeTab === 'overview'
                      ? 'bg-amber-800 text-amber-100 shadow-md ring-2 ring-amber-600/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  Description
                </button>

                <button
                  type="button"
                  onClick={() => handleTabToggle('specs')}
                  className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-bold rounded-full transition-all cursor-pointer font-avenir ${
                    activeTab === 'specs'
                      ? 'bg-amber-800 text-amber-100 shadow-md ring-2 ring-amber-600/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  Specifications
                </button>

                <button
                  type="button"
                  onClick={() => handleTabToggle('reviews')}
                  className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-bold rounded-full transition-all cursor-pointer font-avenir ${
                    activeTab === 'reviews'
                      ? 'bg-amber-800 text-amber-100 shadow-md ring-2 ring-amber-600/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  Reviews ({ratingStats.reviewsCount})
                </button>

                <button
                  type="button"
                  onClick={() => handleTabToggle('ask-ai')}
                  className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-bold rounded-full transition-all flex items-center space-x-1.5 cursor-pointer font-avenir ${
                    activeTab === 'ask-ai'
                      ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-amber-100 shadow-md ring-2 ring-amber-600/30'
                      : 'bg-amber-100 text-amber-950 hover:bg-amber-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                  <span>Ask Vedic AI About Book</span>
                </button>
              </div>

              {/* TAB 1: OVERVIEW & PURPORT */}
              {activeTab === 'overview' && (
                <div className="space-y-6 text-base">
                  <div className="p-6 sm:p-7 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3">
                    <h4 className="font-cinzel text-amber-900 font-bold uppercase text-xs sm:text-sm tracking-widest">
                      Philosophical Essence & Summary:
                    </h4>
                    <p className="text-stone-800 leading-relaxed font-avenir text-sm sm:text-[15px]">
                      {book.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-6 rounded-3xl bg-white border border-stone-200 space-y-3">
                      <h4 className="font-cinzel text-stone-900 font-bold text-sm sm:text-base uppercase tracking-wider">
                        Key Spiritual Themes
                      </h4>
                      <ul className="space-y-3 text-stone-700 text-sm sm:text-[15px] pt-1">
                        <li className="flex items-start space-x-2.5">
                          <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">Authentic word-for-word Sanskrit transliteration & translation.</span>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">Elaborate purports highlighting Bhakti Yoga & divine consciousness.</span>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">Practical guidance for daily devotional meditation and reflection.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="p-6 rounded-3xl bg-white border border-stone-200 space-y-3">
                      <h4 className="font-cinzel text-stone-900 font-bold text-sm sm:text-base uppercase tracking-wider">
                        Archival Quality Highlights
                      </h4>
                      <ul className="space-y-3 text-stone-700 text-sm sm:text-[15px] pt-1">
                        <li className="flex items-start space-x-2.5">
                          <Award className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">Gold leaf embossed hardcover binding designed to last generations.</span>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <Award className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">Acid-free natural cream archival paper for glare-free comfortable reading.</span>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <Award className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">Includes full color classical Vaishnava artwork plates.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SPECIFICATIONS */}
              {activeTab === 'specs' && (
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-stone-200">
                  <h3 className="font-della text-lg sm:text-xl font-bold text-stone-900 mb-5">
                    Detailed Specifications
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 text-sm">
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block text-xs">Author / Translator</span>
                      <span className="font-bold text-stone-900 text-sm mt-1 block">{book.author}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block text-xs">Publisher</span>
                      <span className="font-bold text-stone-900 text-sm mt-1 block">{book.publisher || 'The Bhaktivedanta Book Trust (BBT)'}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block text-xs">Category</span>
                      <span className="font-bold text-stone-900 text-sm mt-1 block">{book.category}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block text-xs">Page Count</span>
                      <span className="font-bold text-stone-900 text-sm mt-1 block">{book.pages} Pages</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block text-xs">Language</span>
                      <span className="font-bold text-stone-900 text-sm mt-1 block">{book.language}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block text-xs">Binding Format</span>
                      <span className="font-bold text-stone-900 text-xs mt-0.5 block">Hardcover Gold Foil</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block">ISBN</span>
                      <span className="font-bold text-stone-900 text-xs mt-0.5 block">{book.isbn}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100">
                      <span className="text-stone-500 font-medium block">Item SKU</span>
                      <span className="font-bold text-stone-900 text-xs mt-0.5 block">BOOK-{book.id.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: REVIEWS */}
              {activeTab === 'reviews' && (
                <div className="rounded-3xl bg-white border border-stone-200/90 shadow-sm overflow-hidden font-avenir">
                  {/* Top Rating & Action Header inside the single card */}
                  <div className="p-3.5 sm:p-4 bg-gradient-to-r from-amber-50/70 via-orange-50/30 to-stone-50 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center space-x-2.5">
                      <div className="flex items-baseline space-x-1">
                        <span className="font-serif text-xl sm:text-2xl font-bold text-amber-950">{ratingStats.rating}</span>
                        <span className="text-xs text-stone-500 font-medium">/ 5.0</span>
                      </div>
                      <div className="flex items-center text-amber-500 space-x-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                      <span className="text-xs sm:text-sm text-stone-600 font-medium">
                        ({ratingStats.reviewsCount.toLocaleString()} reviews)
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setRatingModalOpen(true)}
                        className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#E17726] to-amber-700 text-white font-bold text-xs sm:text-[13px] uppercase tracking-wider shadow-2xs hover:brightness-105 transition-all flex items-center space-x-1.5 cursor-pointer font-avenir"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5" />
                        <span>Give Review</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!hasVoted) {
                            playSingingBowlSound();
                            setReviewHelpfulCount((c) => c + 1);
                            setHasVoted(true);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-bold border flex items-center space-x-1.5 cursor-pointer font-avenir ${
                          hasVoted
                            ? 'bg-amber-800 text-amber-100 border-amber-800'
                            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{reviewHelpfulCount}</span>
                      </button>
                    </div>
                  </div>

                  {/* Reviews List & Pagination inside the same card */}
                  {(() => {
                    const pagedData = getReviewsForPage(
                      book.id,
                      reviewPageIndex,
                      REVIEWS_PER_PAGE,
                      ratingStats.reviewsCount
                    );
                    const totalReviewPages = pagedData.totalPages;
                    const currentPagedReviews = pagedData.reviews;

                    return (
                      <div className="divide-y divide-stone-200/80">
                        {currentPagedReviews.map((rev) => (
                          <div
                            key={rev.id}
                            className="p-3.5 sm:p-4 space-y-1.5 hover:bg-amber-50/30 transition-colors font-avenir"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 rounded-full bg-amber-100 text-[#E17726] font-bold text-[11px] flex items-center justify-center border border-amber-300/50">
                                  {rev.userName.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-bold text-stone-900 text-xs sm:text-sm">{rev.userName}</span>
                              </div>
                              <div className="flex items-center text-amber-500 space-x-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3.5 h-3.5 ${
                                      i < rev.rating ? 'fill-amber-500 text-amber-500' : 'fill-stone-200 text-stone-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>

                            <p className="text-stone-700 leading-relaxed text-xs sm:text-[13.5px] font-avenir">
                              "{rev.feedback}"
                            </p>
                            <span className="text-[11px] text-stone-400 font-medium block text-right font-avenir">{rev.date}</span>
                          </div>
                        ))}

                        {/* See More Reviews Button (Opens Full Reviews Popup Modal) */}
                        <div className="p-3.5 sm:p-4 bg-stone-50/70 border-t border-stone-200/80 flex items-center justify-between text-xs sm:text-sm font-avenir">
                          <span className="text-xs text-stone-500 font-medium">
                            Showing top 3 of {ratingStats.reviewsCount.toLocaleString()} devotee reviews
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              playPageTurnSound();
                              setAllReviewsModalPage(0);
                              setAllReviewsModalOpen(true);
                            }}
                            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-[#E17726] hover:to-amber-600 border border-[#E17726]/40 hover:border-[#E17726] text-[#E17726] hover:text-white text-xs sm:text-[13px] font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-2xs hover:shadow-sm font-avenir"
                          >
                            <span>See More Reviews</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* TAB 4: ASK VEDIC AI */}
              {activeTab === 'ask-ai' && (
                <div className="space-y-4">
                  <div className="p-5 rounded-3xl bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-amber-100 border border-amber-500/40 space-y-3.5 shadow-xl">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <h3 className="font-serif text-sm font-bold text-amber-200">
                        Ask Vedic AI about "{book.title}"
                      </h3>
                    </div>
                    <p className="text-xs text-amber-100/80 font-light">
                      Ask about specific chapters, Sanskrit slokas, purports, philosophical takeaways, or daily spiritual practice.
                    </p>

                    <form onSubmit={handleAskBookAi} className="flex gap-2">
                      <input
                        type="text"
                        value={bookAiQuery}
                        onChange={(e) => setBookAiQuery(e.target.value)}
                        placeholder={`Ask about ${book.title}...`}
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#E17726]/30 text-xs text-[#2E1F14] placeholder-stone-400 focus:outline-none focus:border-[#E17726] shadow-xs"
                      />
                      <button
                        type="submit"
                        disabled={bookAiLoading || !bookAiQuery.trim()}
                        className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-40 cursor-pointer"
                      >
                        {bookAiLoading ? 'Asking...' : 'Ask AI'}
                      </button>
                    </form>
                  </div>

                  {bookAiResponse && (
                    <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 text-xs text-stone-900 font-serif leading-relaxed space-y-2">
                      <span className="font-cinzel text-amber-900 text-xs tracking-widest uppercase font-bold block">
                        Vedic AI Answer:
                      </span>
                      <div className="whitespace-pre-line text-stone-800 text-xs sm:text-sm">
                        {bookAiResponse}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Sacred Books Section */}
        <div className="pt-12 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-cinzel text-[#E17726] font-bold uppercase tracking-wider">
                Discover More Sacred Wisdom
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-0.5">
                Complementary Sacred Literature
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedBooks.map((relBook) => (
              <div
                key={relBook.id}
                onClick={() => {
                  playPageTurnSound();
                  onSelectBook(relBook.id);
                }}
                className="group cursor-pointer p-4 rounded-3xl bg-white border border-stone-200 hover:border-[#E17726]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-22 rounded-md bg-stone-900 overflow-hidden flex-shrink-0 shadow-md">
                    {relBook.coverImage ? (
                      <img
                        src={relBook.coverImage}
                        alt={relBook.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-amber-400">
                        <BookOpen className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-cinzel font-bold text-[#E17726] uppercase tracking-wider block">
                      {relBook.category}
                    </span>
                    <h4 className="font-serif font-bold text-stone-900 text-sm group-hover:text-[#E17726] transition-colors line-clamp-1 mt-0.5">
                      {relBook.title}
                    </h4>
                    <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
                      {relBook.author}
                    </p>
                    <span className="font-bold text-stone-900 text-xs mt-2 block">
                      {formatUsd(relBook.price)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Full View Interactive 3D Flipbook Modal (just like 3D BG in Hero) */}
      <AnimatePresence>
        {isFullViewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-stone-950/95 backdrop-blur-2xl flex flex-col items-center justify-between p-3 sm:p-6 overflow-y-auto"
          >
            <div className="relative w-full max-w-5xl space-y-4 my-auto flex flex-col items-center">
              {/* Top Modal Header */}
              <div className="w-full flex items-center justify-between border-b border-amber-500/20 pb-3 px-2 sm:px-4">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-amber-900/90 text-amber-100 flex items-center justify-center font-bold border border-amber-400/50 shadow-md">
                    <BookOpen className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base sm:text-xl text-amber-100">
                      {book.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-amber-300/80 font-cinzel tracking-wider">
                      PAGE {Math.min(excerptIndex + 1, TOTAL_EXCERPT_PAGES)} OF {TOTAL_EXCERPT_PAGES} • 3D FULL VIEW
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsFullViewOpen(false)}
                  className="p-2 rounded-full bg-stone-900/90 hover:bg-amber-900 text-amber-200 border border-amber-500/40 transition-colors shadow-lg cursor-pointer"
                  title="Close Full View"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Large 3D Book in Full View Container */}
              <div className="my-2 py-4 flex items-center justify-center w-full min-h-[380px] sm:min-h-[480px]">
                <div className="w-[320px] sm:w-[580px] md:w-[720px] lg:w-[840px] h-[350px] sm:h-[450px] perspective-1200 transform-style-3d relative flex items-center justify-center pointer-events-auto select-none my-auto">
                  {/* Left Book Base */}
                  <div
                    onClick={handlePrevExcerpt}
                    className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-l-2xl border-l-2 border-y-2 border-amber-800/80 shadow-[-12px_16px_32px_rgba(0,0,0,0.65),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95] overflow-hidden pointer-events-auto cursor-pointer"
                    title="Click left page to flip back"
                  >
                    <div className="absolute inset-2 bg-gradient-to-br from-[#fdfbf3] via-[#f7f2de] to-[#eedfb8] rounded-l-xl border border-amber-300/80 p-3 sm:p-5 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                      <div className="absolute top-0 bottom-0 right-0 w-6 bg-gradient-to-l from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />
                      <span className="absolute top-3 left-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                      <span className="absolute bottom-3 left-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                      <div className="absolute inset-3 border border-amber-300/40 rounded-l-lg pointer-events-none" />
                    </div>
                  </div>

                  {/* Right Book Base */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-r-2xl border-r-2 border-y-2 border-amber-800/80 shadow-[12px_16px_32px_rgba(0,0,0,0.65),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95] overflow-hidden">
                    <div className="absolute inset-2 bg-gradient-to-br from-[#fffef8] via-[#fbf7ea] to-[#f5ebd8] rounded-r-xl border border-amber-300/80 p-3 sm:p-5 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                      <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />
                      <span className="absolute top-3 right-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                      <span className="absolute bottom-3 right-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                      <div className="absolute inset-3 border border-amber-300/40 rounded-r-lg pointer-events-none" />
                    </div>
                  </div>

                  {/* Flipping Leaves (Blank on Both Sides) */}
                  {excerptLeaves.map((_, index) => {
                    const isTurnedToLeft = index < excerptIndex;
                    const isActiveOnRight = index === excerptIndex;
                    const pageZIndex = isTurnedToLeft ? 20 + index : 100 - index;

                    return (
                      <motion.div
                        key={index}
                        initial={false}
                        animate={{
                          rotateY: isTurnedToLeft ? -180 : 0,
                        }}
                        transition={{
                          duration: 0.65,
                          ease: [0.22, 0.8, 0.25, 1],
                        }}
                        style={{
                          transformOrigin: 'left center',
                          transformStyle: 'preserve-3d',
                          position: 'absolute',
                          left: '50%',
                          top: '10px',
                          bottom: '10px',
                          width: 'calc(50% - 10px)',
                          zIndex: pageZIndex,
                        }}
                        className="pointer-events-auto"
                      >
                        {/* Front Leaf (Right Page - Blank) */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(0deg)',
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isActiveOnRight) {
                              handleNextExcerpt();
                            }
                          }}
                          className="absolute inset-0 bg-gradient-to-br from-[#fffdf5] via-[#fbf7ea] to-[#f4ead5] rounded-r-xl border border-amber-300/90 shadow-[4px_8px_20px_rgba(0,0,0,0.4)] cursor-pointer select-none overflow-hidden"
                        >
                          <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-stone-950/30 via-amber-950/15 to-transparent pointer-events-none" />
                          <span className="absolute top-3 left-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <span className="absolute top-3 right-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <span className="absolute bottom-3 left-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <span className="absolute bottom-3 right-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <div className="absolute inset-3 border border-amber-300/40 rounded-r-lg pointer-events-none" />
                        </div>

                        {/* Back Leaf (Left Turned Page - Blank) */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePrevExcerpt();
                          }}
                          className="absolute inset-0 bg-gradient-to-br from-[#fbf8ee] via-[#f5eed6] to-[#ebe0c0] rounded-l-xl border border-amber-300/90 shadow-[-4px_8px_20px_rgba(0,0,0,0.4)] cursor-pointer select-none overflow-hidden"
                        >
                          <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-stone-950/30 via-amber-950/15 to-transparent pointer-events-none" />
                          <span className="absolute top-3 left-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <span className="absolute top-3 right-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <span className="absolute bottom-3 left-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <span className="absolute bottom-3 right-4 text-xs text-amber-700/40 select-none pointer-events-none font-serif">✧</span>
                          <div className="absolute inset-3 border border-amber-300/40 rounded-l-lg pointer-events-none" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Modal Navigation Bar */}
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-amber-500/20 px-4 text-xs text-amber-200">
                <button
                  onClick={handlePrevExcerpt}
                  disabled={excerptIndex === 0}
                  className={`px-4 py-2 rounded-full border text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    excerptIndex === 0
                      ? 'opacity-30 border-stone-700 text-stone-500 cursor-not-allowed'
                      : 'border-amber-400 bg-amber-900/60 text-amber-200 hover:bg-amber-800'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>PREVIOUS PAGE</span>
                </button>

                {/* Page Indicator Dots */}
                <div className="flex items-center space-x-1.5">
                  {excerptLeaves.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playPageTurnSound();
                        setExcerptIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === excerptIndex
                          ? 'bg-amber-400 w-5'
                          : 'bg-stone-700 hover:bg-amber-600/70 w-2'
                      }`}
                      title={`Page ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextExcerpt}
                  disabled={excerptIndex >= TOTAL_EXCERPT_PAGES - 1}
                  className={`px-4 py-2 rounded-full border text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    excerptIndex >= TOTAL_EXCERPT_PAGES - 1
                      ? 'opacity-30 border-stone-700 text-stone-500 cursor-not-allowed'
                      : 'border-amber-400 bg-amber-900/60 text-amber-200 hover:bg-amber-800'
                  }`}
                >
                  <span>NEXT PAGE</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Give Rating Modal */}
      <GiveRatingModal
        isOpen={ratingModalOpen}
        onClose={() => setRatingModalOpen(false)}
        book={book}
        onReviewSubmitted={refreshReviews}
      />

      {/* All Reviews Popup Modal (Triggered by "See More Reviews" button) */}
      <AnimatePresence>
        {allReviewsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[88vh] font-avenir"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-5 sm:p-6 bg-gradient-to-r from-amber-50/90 via-orange-50/40 to-stone-50 border-b border-stone-200/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-serif text-2xl font-bold text-amber-950">{ratingStats.rating}</span>
                    <div className="flex items-center text-amber-500 space-x-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-stone-900 mt-0.5">
                    Devotee Reviews ({ratingStats.reviewsCount.toLocaleString()})
                  </h3>
                  <p className="text-xs text-stone-500 truncate max-w-md">{book.title}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playPageTurnSound();
                    setAllReviewsModalOpen(false);
                  }}
                  className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                  title="Close Reviews Popup"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Reviews Scrollable Body: All reviews listed continuously one after another */}
              <div className="flex-1 overflow-y-auto divide-y divide-stone-200/80 p-1">
                {(() => {
                  // Fetch all reviews for this book to display continuously
                  const allReviewsData = getReviewsForPage(
                    book.id,
                    0,
                    Math.min(ratingStats.reviewsCount, 100), // Render full list of devotee reviews
                    ratingStats.reviewsCount
                  );

                  return allReviewsData.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 sm:p-5 space-y-2 hover:bg-amber-50/20 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-7 h-7 rounded-full bg-amber-100 text-[#E17726] font-bold text-xs flex items-center justify-center border border-amber-300/50">
                            {rev.userName.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-bold text-stone-900 text-sm sm:text-[15px]">{rev.userName}</span>
                        </div>
                        <div className="flex items-center text-amber-500 space-x-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating ? 'fill-amber-500 text-amber-500' : 'fill-stone-200 text-stone-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-stone-700 leading-relaxed text-sm sm:text-[15px]">
                        "{rev.feedback}"
                      </p>
                      <span className="text-xs text-stone-400 font-medium block text-right">{rev.date}</span>
                    </div>
                  ));
                })()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Product Image Lightbox Modal (matching Flipkart/Amazon product full screen view) */}
      <AnimatePresence>
        {isFullscreenImageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[99999] bg-white flex flex-col justify-between select-none"
            onClick={() => setIsFullscreenImageOpen(false)}
          >
            {/* Top Bar: Close button on the top-left, Wishlist Heart button on top-right */}
            <div
              className="w-full flex items-center justify-between p-4 sm:p-6 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button (✕) */}
              <button
                type="button"
                onClick={() => setIsFullscreenImageOpen(false)}
                className="p-2 sm:p-2.5 rounded-full hover:bg-stone-100 text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
                title="Close full screen (Esc)"
                aria-label="Close"
              >
                <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
              </button>

              {/* Title & Wishlist Button */}
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-semibold text-stone-500 hidden sm:inline">
                  {GALLERY_LABELS[activeImageIndex] || `Photo ${activeImageIndex + 1}`} ({activeImageIndex + 1}/{galleryImages.length})
                </span>

                <button
                  type="button"
                  onClick={(e) => handleToggleWishlist(e)}
                  className={`p-2.5 sm:p-3 rounded-full border transition-all cursor-pointer shadow-xs ${
                    isWishlisted
                      ? 'bg-rose-50 border-rose-300 text-rose-500 shadow-sm'
                      : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-600 hover:text-stone-900'
                  }`}
                  title={isWishlisted ? 'Saved in Sacred Library' : 'Save to Sacred Library'}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
              </div>
            </div>

            {/* Center Area: Full Screen Image with Left / Right Navigation Buttons */}
            <div
              className="relative w-full flex-1 flex items-center justify-center overflow-hidden px-4 sm:px-16"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Arrow Navigation Button */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevImage}
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-stone-50 border border-stone-200 shadow-lg hover:shadow-xl text-stone-800 flex items-center justify-center transition-all z-40 cursor-pointer hover:scale-105 active:scale-95"
                  title="Previous photo (Left Arrow)"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}

              {/* Centered High-Resolution Product Image */}
              <div className="w-full h-full flex items-center justify-center p-2 sm:p-6">
                <motion.img
                  key={currentImage}
                  src={currentImage}
                  alt={book.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="max-h-[75vh] max-w-[85vw] w-auto h-auto object-contain select-none shadow-2xl rounded-xl pointer-events-auto"
                />
              </div>

              {/* Right Arrow Navigation Button */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextImage}
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-stone-50 border border-stone-200 shadow-lg hover:shadow-xl text-stone-800 flex items-center justify-center transition-all z-40 cursor-pointer hover:scale-105 active:scale-95"
                  title="Next photo (Right Arrow)"
                  aria-label="Next"
                >
                  <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}
            </div>

            {/* Bottom Dots Indicator Strip (matching Image 2) */}
            <div
              className="w-full pb-6 pt-2 flex flex-col items-center gap-3 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryImages.length > 1 && (
                <div className="flex items-center gap-2">
                  {galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        playPageTurnSound();
                        setActiveImageIndex(idx);
                      }}
                      className={`transition-all rounded-full cursor-pointer ${
                        activeImageIndex === idx
                          ? 'w-6 h-2 bg-[#E17726]'
                          : 'w-2 h-2 bg-stone-300 hover:bg-stone-400'
                      }`}
                      aria-label={`Photo ${idx + 1}`}
                      title={`Photo ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
