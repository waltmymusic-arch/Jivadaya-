'use client';

import React, { useState, useEffect, useRef } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryTimeline } from './components/StoryTimeline';
import { MissionSection } from './components/MissionSection';
import { BookJourney } from './components/BookJourney';
import { ImpactSection } from './components/ImpactSection';
import { InteractiveShelf } from './components/InteractiveShelf';
import { TopCategories } from './components/TopCategories';
import { ArchivalMemories3D } from './components/ArchivalMemories3D';
import { FeaturedBooks } from './components/FeaturedBooks';
import { OrnateDivider } from './components/OrnateDivider';
import { BookDetailModal } from './components/BookDetailModal';
import { BookDetailPage } from './components/BookDetailPage';
import { BlogPostPage } from './components/BlogPostPage';
import { CheckoutPage } from './components/CheckoutPage';
import { UserLibraryDrawer } from './components/UserLibraryDrawer';
import { EventsSection } from './components/EventsSection';
import { CoursesSection } from './components/CoursesSection';
import { BookingsSection } from './components/BookingsSection';
import { ServicesSection } from './components/ServicesSection';
import { VolunteerDonate } from './components/VolunteerDonate';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsSection } from './components/NewsSection';
import { TeamSection } from './components/TeamSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { CTASection } from './components/CTASection';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { VedicAiModal } from './components/VedicAiModal';
import { FlyingBookCartOverlay } from './components/FlyingBookCartOverlay';
import { cartAnimationManager } from './utils/cartAnimationManager';
import { Bot, Sparkles } from 'lucide-react';

import { Book, CartItem, NewsArticle } from './types';
import { BOOKS_DATA } from './data/books';
import { getStoredBooks } from './utils/booksManager';
import { NEWS_DATA } from './data/news';
import { playSingingBowlSound } from './utils/sound';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [currency, setCurrency] = useState('INR');
  const [storeCategory, setStoreCategory] = useState('All');
  const [courseCategory, setCourseCategory] = useState('All');

  // Modal & Drawer states
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [vedicAiOpen, setVedicAiOpen] = useState(false);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [highlightedBookId, setHighlightedBookId] = useState<string | null>(null);
  const highlightTimerRef = useRef<NodeJS.Timeout | null>(null);
  const autoCloseCartTimerRef = useRef<NodeJS.Timeout | null>(null);

  // -----------------------------------------------------------------
  // Exact Noho Kinetic Smooth Scrolling Engine (extracted from noho.bundle.min.js)
  // -----------------------------------------------------------------
  useEffect(() => {
    // Exact settings from Noho's production bundle:
    // duration: 3, smoothWheel: true, syncTouch: true, syncTouchLerp: 0.075, allowNestedScroll: true
    const lenis = new Lenis({
      duration: 3,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.075,
      gestureOrientation: 'vertical',
      allowNestedScroll: true,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    (window as any).__lenis = lenis;

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, []);

  // Pause Lenis when modal/drawer is open to prevent background scrolling
  useEffect(() => {
    const isModalOpen = cartOpen || searchOpen || libraryOpen || adminOpen || vedicAiOpen;
    const lenis = (window as any).__lenis;
    if (lenis) {
      if (isModalOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
  }, [cartOpen, searchOpen, libraryOpen, adminOpen, vedicAiOpen]);

  const scrollToTop = () => {
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Page view navigation & URL hash sync
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash) {
        setActiveSection(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', sectionId === 'home' ? '/' : `#${sectionId}`);
    }
    scrollToTop();
  };

  // Cart operations with 3D flying book animation (ONLY for Add to Cart)
  const handleAddToCart = (
    book: Book,
    dedicationName?: string,
    origin?: { x: number; y: number } | MouseEvent | React.MouseEvent,
    quantityToAdd: number = 1
  ) => {
    // 1. Immediately slide out the Cart Drawer sidebar
    setCartOpen(true);

    // 2. Trigger the flying book animation (targets the cart circle at the top of the drawer/header)
    requestAnimationFrame(() => {
      cartAnimationManager.triggerFly(book, origin);
    });

    // 3. Highlight the book row in the cart - keep it prominently glowing while the book enters the circle,
    // and delay fading out so the user sees the book land first, then sees the highlighted card for a bit, then it fades.
    setHighlightedBookId(book.id);
    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedBookId(null);
    }, 2800);

    // 4. Auto-dismiss the cart drawer at 4.4s (allowing the card highlight to completely fade out before closing)
    if (autoCloseCartTimerRef.current) {
      clearTimeout(autoCloseCartTimerRef.current);
    }
    autoCloseCartTimerRef.current = setTimeout(() => {
      setCartOpen(false);
    }, 4400);

    // 5. Add book to cart state (all added items are ticked/selected by default)
    setCartItems((prev) => {
      const existing = prev.find((item) => item.book.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.book.id === book.id
            ? {
                ...item,
                quantity: item.quantity + quantityToAdd,
                dedicationName: dedicationName || item.dedicationName,
                selected: true,
              }
            : item
        );
      }
      return [...prev, { book, quantity: quantityToAdd, dedicationName, selected: true }];
    });
  };

  const handleUpdateQuantity = (bookId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.book.id === bookId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (bookId: string) => {
    setCartItems((prev) => prev.filter((item) => item.book.id !== bookId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Toggle selection for an individual item (unchecking keeps it saved in cart, excluding it from active subtotal)
  const handleToggleSelectItem = (bookId: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.book.id === bookId
          ? { ...item, selected: item.selected === false ? true : false }
          : item
      )
    );
  };

  // Toggle select all / deselect all
  const handleToggleSelectAll = (select: boolean) => {
    setCartItems((prev) =>
      prev.map((item) => ({ ...item, selected: select }))
    );
  };

  // Direct Buy Now: Adds to checkout list WITHOUT flying cart animation, and goes immediately to checkout
  const handleBuyNow = (
    book: Book,
    dedicationNameOrOrigin?: string | { x: number; y: number } | MouseEvent | React.MouseEvent,
    _origin?: { x: number; y: number } | MouseEvent | React.MouseEvent,
    quantityToAdd: number = 1
  ) => {
    const dedication = typeof dedicationNameOrOrigin === 'string' ? dedicationNameOrOrigin : undefined;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.book.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.book.id === book.id
            ? {
                ...item,
                quantity: item.quantity + quantityToAdd,
                dedicationName: dedication || item.dedicationName,
                selected: true,
              }
            : item
        );
      }
      return [...prev, { book, quantity: quantityToAdd, dedicationName: dedication, selected: true }];
    });

    setActiveSection('checkout');
    scrollToTop();
  };

  const handleOpenBookDetail = (bookId: string) => {
    const allBooks = typeof window !== 'undefined' ? getStoredBooks() : BOOKS_DATA;
    const book = allBooks.find((b) => b.id === bookId) || BOOKS_DATA.find((b) => b.id === bookId);
    if (book) {
      setSelectedBook(book);
      setActiveSection('book-detail');
      scrollToTop();
    }
  };

  const handleOpenArticle = (article: NewsArticle) => {
    setSelectedArticle(article);
    setActiveSection('blog-detail');
    scrollToTop();
  };

  return (
    <div className="min-h-screen bg-[#fffdfa] text-stone-900 selection:bg-orange-500/20 selection:text-orange-950 font-sans relative">
      {/* Loading Screen Animation */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {/* Custom Particle Trail Cursor */}
      <CustomCursor />

      {/* Primary Header Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={cartItems.filter((item) => item.selected !== false).reduce((acc, item) => acc + item.quantity, 0)}
        totalCartItems={cartItems.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLibraryDrawer={() => setLibraryOpen(true)}
        onOpenAdminPanel={() => setAdminOpen(true)}
        onOpenVedicAi={() => setVedicAiOpen(true)}
        onOpenBookDetail={handleOpenBookDetail}
        onSelectCourseCategory={(category) => {
          setCourseCategory(category);
        }}
        onOpenDonateModal={() => {
          handleNavigate('support');
        }}
      />

      {/* Main Page Sections Routing */}
      <main className="">
        {/* 1. HOME PAGE */}
        {(activeSection === 'home' || activeSection === 'hero') && (
          <>
            <Hero
              onNavigate={handleNavigate}
              onOpenBookDetail={handleOpenBookDetail}
              onOpenDonateModal={() => handleNavigate('support')}
            />
            <MissionSection onNavigateToStore={() => handleNavigate('shop')} />
            <InteractiveShelf
              onSelectBook={handleOpenBookDetail}
              onAddToCart={handleAddToCart}
            />
            <TopCategories
              onNavigateToStore={(category) => {
                if (category) setStoreCategory(category);
                handleNavigate('shop');
              }}
            />
            <BookJourney />
            <ArchivalMemories3D
              onSelectBook={handleOpenBookDetail}
              onAddToCart={handleAddToCart}
            />
            <ImpactSection />
            <CTASection
              onOpenDonateModal={() => handleNavigate('support')}
              onNavigateToStore={() => handleNavigate('shop')}
              onScrollToSection={handleNavigate}
            />
            <NewsSection
              onOpenArticle={handleOpenArticle}
              onNavigateToStore={() => handleNavigate('shop')}
            />
            <TeamSection />
            <TestimonialsSection />
          </>
        )}

        {/* 2. SHOP / BOOKSTORE PAGE */}
        {(activeSection === 'shop' || activeSection === 'store') && (
          <section id="store">
            <FeaturedBooks
              onOpenBookDetail={handleOpenBookDetail}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              currency={currency}
              isHomePage={false}
              initialCategory={storeCategory}
            />
          </section>
        )}

        {/* 3. COURSES PAGE */}
        {activeSection === 'courses' && (
          <CoursesSection
            onOpenVedicAi={() => setVedicAiOpen(true)}
            initialCategory={courseCategory}
          />
        )}

        {/* 4. EVENTS PAGE */}
        {activeSection === 'events' && (
          <EventsSection />
        )}

        {/* 5. BOOKINGS PAGE */}
        {(activeSection === 'bookings' || activeSection === 'services') && (
          <BookingsSection />
        )}

        {/* 6. ORGANISATION PAGE */}
        {(activeSection === 'organisation' || activeSection === 'mission' || activeSection === 'journey' || activeSection === 'impact') && (
          <>
            <MissionSection onNavigateToStore={() => handleNavigate('shop')} />
            <StoryTimeline />
            <ImpactSection />
          </>
        )}

        {/* 6B. DEDICATED MEET OUR TEAM PAGE */}
        {activeSection === 'team' && (
          <div className="pt-8 sm:pt-12 min-h-[70vh]">
            <TeamSection />
          </div>
        )}

        {/* 7. BLOG PAGE */}
        {(activeSection === 'blog' || activeSection === 'news') && (
          <NewsSection onOpenArticle={handleOpenArticle} />
        )}

        {/* 8. DEDICATED BLOG POST DETAIL PAGE */}
        {activeSection === 'blog-detail' && (
          <BlogPostPage
            article={selectedArticle || NEWS_DATA[0]}
            onBack={() => handleNavigate('home')}
            onSelectArticle={handleOpenArticle}
          />
        )}

        {/* 9. SUPPORT PAGE */}
        {(activeSection === 'support' || activeSection === 'volunteer' || activeSection === 'contact' || activeSection === 'faq') && (
          <>
            <VolunteerDonate currency={currency} />
            <ContactSection />
            <FAQSection />
          </>
        )}

        {/* 10. DEDICATED BOOK DETAIL PAGE */}
        {activeSection === 'book-detail' && (
          <BookDetailPage
            book={selectedBook || BOOKS_DATA[0]}
            onBack={() => handleNavigate('shop')}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectBook={handleOpenBookDetail}
            currency={currency}
          />
        )}

        {/* 11. DEDICATED CHECKOUT PAGE */}
        {activeSection === 'checkout' && (
          <CheckoutPage
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onToggleSelectItem={handleToggleSelectItem}
            onToggleSelectAll={handleToggleSelectAll}
            onClearCart={handleClearCart}
            currency={currency}
            onChangeCurrency={setCurrency}
            onBackToShop={() => handleNavigate('shop')}
            onOpenBookDetail={handleOpenBookDetail}
          />
        )}
      </main>

      {/* Comprehensive Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenDonateModal={() => handleNavigate('volunteer')}
        onOpenAdminPanel={() => setAdminOpen(true)}
      />

      {/* Modals & Drawers */}
      {/* Dedicated page is used instead of popup modal */}

      <UserLibraryDrawer
        isOpen={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        onOpenBookDetail={handleOpenBookDetail}
        currency={currency}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onToggleSelectItem={handleToggleSelectItem}
        onToggleSelectAll={handleToggleSelectAll}
        currency={currency}
        onChangeCurrency={setCurrency}
        onClearCart={handleClearCart}
        onNavigateToCheckout={() => handleNavigate('checkout')}
        highlightedBookId={highlightedBookId}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectBook={handleOpenBookDetail}
        onNavigateToSection={handleNavigate}
      />

      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        currency={currency}
      />

      <VedicAiModal
        isOpen={vedicAiOpen}
        onClose={() => setVedicAiOpen(false)}
        onSelectBook={handleOpenBookDetail}
      />

      {/* 3D Flying Book to Header Cart Animation Overlay */}
      <FlyingBookCartOverlay />

      {/* Floating Ask Vedic AI Action Button */}
      <button
        onClick={() => {
          playSingingBowlSound();
          setVedicAiOpen(true);
        }}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-rose-800 text-white font-bold text-xs uppercase tracking-wider shadow-2xl border border-amber-300/50 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2 group shadow-orange-900/40"
      >
        <div className="w-6 h-6 rounded-full bg-[#181210] flex items-center justify-center border border-amber-400/40">
          <Bot className="w-3.5 h-3.5 text-amber-300 animate-pulse group-hover:rotate-12 transition-transform" />
        </div>
        <span>Ask Vedic AI</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
      </button>
    </div>
  );
}
