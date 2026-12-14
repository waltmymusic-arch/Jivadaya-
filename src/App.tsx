'use client';

import React, { useState, useEffect, useRef } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryTimeline } from './components/StoryTimeline';
import { MissionSection } from './components/MissionSection';
import { GrayReelSection } from './components/GrayReelSection';
import { LusionReelSection } from './components/LusionReelSection';
import { BookJourney } from './components/BookJourney';
import { ImpactSection } from './components/ImpactSection';
import { TrevorBooksSection } from './components/TrevorBooksSection';
import { TrevorNoahQuoteSection } from './components/TrevorNoahQuoteSection';
import { FeaturedBooks } from './components/FeaturedBooks';
import { HelloAssoHero } from './components/HelloAssoHero';
import { LetsWatchVideoSection } from './components/LetsWatchVideoSection';
import { LetsWatchBooksTear } from './components/LetsWatchBooksTear';
import { TrevorNoah3DBooks } from './components/TrevorNoah3DBooks';
import { TrevorNoahEpisodesCounter } from './components/TrevorNoahEpisodesCounter';
import { TrevorNoahPaperTear } from './components/TrevorNoahPaperTear';
import { EmmausJourney } from './components/EmmausJourney';
import { AboutTeaser } from './components/AboutTeaser';import { MandeloSelectedWork } from './components/MandeloSelectedWork';
import { MandeloMethodology } from './components/MandeloMethodology';
import { OurPlaybook } from './components/OurPlaybook';
import { MeetOurTeam } from './components/MeetOurTeam';
import { JoyRushBenefits } from './components/JoyRushBenefits';
import { JoyRushReviews } from './components/JoyRushReviews';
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
import { OurServicesPage } from './components/OurServicesPage';
import { VolunteerDonate } from './components/VolunteerDonate';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsSection } from './components/NewsSection';
import { TeamSection } from './components/TeamSection';
import { SevaOpportunitiesSection } from './components/SevaOpportunitiesSection';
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
import { loadSiteContent } from './utils/siteContent';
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
  const cartHydrated = useRef(false);

  // Keep the cart across page reloads (restored once on load, saved on every change)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('jivadaya_cart_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCartItems(parsed);
      }
    } catch {}
    cartHydrated.current = true;
  }, []);
  useEffect(() => {
    if (!cartHydrated.current) return;
    try {
      localStorage.setItem('jivadaya_cart_v1', JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);
  const [highlightedBookId, setHighlightedBookId] = useState<string | null>(null);
  const highlightTimerRef = useRef<NodeJS.Timeout | null>(null);
  const autoCloseCartTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Content managed from the admin console (falls back to the built-in data)
  useEffect(() => {
    loadSiteContent();
  }, []);

  // Smooth scrolling: lerp-based Lenis on desktop pointers only; touch devices and
  // screens under 1025px keep native scrolling. ScrollTrigger follows the native
  // scroll position, so Lenis runs on its own frame loop (autoRaf).
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (window.innerWidth < 1025 || isTouch) return;

    const lenis = new Lenis({
      smoothWheel: true,
      wheelMultiplier: 0.8,
      lerp: 0.08,
      allowNestedScroll: true,
      autoRaf: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    (window as any).__lenis = lenis;

    return () => {
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, []);

  // Forwarded mouse wheel scrolling from embedded iframes (Lusion Reel, Trevor Books, etc.)
  useEffect(() => {
    const handleIframeWheel = (e: MessageEvent) => {
      if (!e.data || e.data.type !== 'IFRAME_WHEEL') return;
      const deltaY = e.data.deltaY || 0;
      const deltaX = e.data.deltaX || 0;
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        const currentTarget = typeof lenis.targetScroll === 'number' ? lenis.targetScroll : (lenis.scroll || window.scrollY);
        lenis.scrollTo(currentTarget + deltaY, {
          programmatic: false,
          lerp: lenis.options?.lerp || 0.08,
        });
      } else {
        window.scrollBy({ top: deltaY, left: deltaX, behavior: 'auto' });
      }
    };

    window.addEventListener('message', handleIframeWheel);
    return () => {
      window.removeEventListener('message', handleIframeWheel);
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
    // Hard lock the page behind a drawer/modal (works with or without Lenis, on touch too)
    const html = document.documentElement;
    const body = document.body;
    if (isModalOpen) {
      const sbw = window.innerWidth - html.clientWidth;
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      if (sbw > 0) body.style.paddingRight = `${sbw}px`;
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.paddingRight = '';
    }
    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.paddingRight = '';
    };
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
      if (hash === 'support' || hash === 'donate') {
        window.open('https://donate.jivadaya.org/', '_blank', 'noopener,noreferrer');
        window.history.replaceState(null, '', ' ');
        return;
      }
      if (hash) {
        setActiveSection(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'support' || sectionId === 'donate') {
      window.open('https://donate.jivadaya.org/', '_blank', 'noopener,noreferrer');
      return;
    }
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

  // After a successful order: remove only the books that were bought; items saved for later stay
  const handleOrderPlaced = (bookIds: string[]) => {
    const bought = new Set(bookIds);
    setCartItems((prev) => prev.filter((item) => !bought.has(item.book.id)));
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
          window.open('https://donate.jivadaya.org/', '_blank', 'noopener,noreferrer');
        }}
      />

      {/* Main Page Sections Routing */}
      <main className="">
        {/* 1. HOME PAGE — HelloAsso Hero Section, Trevor Noah 3D Books Showcase, Paper Tear Transition & Blank Black Section */}
        {(activeSection === 'home' || activeSection === 'hero') && (
          <div className="w-full">
            <HelloAssoHero />
            <LetsWatchVideoSection />
            <LetsWatchBooksTear />
            <TrevorNoah3DBooks
              onNavigateToStore={() => {
                setActiveSection('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            {/* "120 Episodes and counting" Section directly between 3D Books and Paper Tear */}
            <TrevorNoahEpisodesCounter />
            {/* Emmaus-inspired experience: "Le parcours d'un don" -> "Tout commence par un geste", directly above the paper tear */}
            <EmmausJourney />
            {/* Original Trevor Noah Paper-Tearing Transition directly below 120 Episodes */}
            <TrevorNoahPaperTear />
            {/* Mandelo Selected Work & Methodology revealed directly behind the tearing paper */}
            <MandeloSelectedWork />
            <MandeloMethodology />
            {/* OUR PLAYBOOK (Love and Money reference) directly below The Mandelo Methodology */}
            <OurPlaybook />
            {/* Short About Us teaser, directly above "Where function meets fun"; Know More opens the existing About Us page */}
            <AboutTeaser onKnowMore={() => handleNavigate('about-us')} />
            {/* Meet our team: pinned horizontal card carousel directly below About Us */}
            <MeetOurTeam />
            {/* Joy Rush (drinkjoyrush.com) sections, directly connected to each other */}
            <JoyRushBenefits />
            <JoyRushReviews />
          </div>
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
        {activeSection === 'bookings' && (
          <BookingsSection />
        )}

        {(activeSection === 'services' || activeSection === 'our-services') && (
          <OurServicesPage onNavigate={handleNavigate} />
        )}

        {/* 6. ABOUT US / ORGANISATION PAGE (ONLY Gray Reel Section as requested) */}
        {(activeSection === 'organisation' || activeSection === 'about' || activeSection === 'about-us') && (
          <GrayReelSection />
        )}

        {/* 7. JOIN US PAGE (Seva Opportunities Section ABOVE Meet Our Team Section) */}
        {(activeSection === 'join-us' || activeSection === 'team') && (
          <>
            <SevaOpportunitiesSection />
            <TeamSection />
          </>
        )}

        {/* 7. BLOG PAGE */}
        {(activeSection === 'blog' || activeSection === 'news' || activeSection === 'wisdom-words' || activeSection === 'wisdom') && (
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

        {/* 9. FAQ / VOLUNTEER PAGE */}
        {(activeSection === 'volunteer' || activeSection === 'faq') && (
          <FAQSection />
        )}

        {/* 10. DEDICATED CONTACT US PAGE */}
        {activeSection === 'contact' && (
          <ContactSection />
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
            onOrderPlaced={handleOrderPlaced}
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
        onOpenDonateModal={() => {
          window.open('https://donate.jivadaya.org/', '_blank', 'noopener,noreferrer');
        }}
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
        onBrowse={() => {
          setCartOpen(false);
          handleNavigate('shop');
        }}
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
