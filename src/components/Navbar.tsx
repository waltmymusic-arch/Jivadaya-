import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, ShoppingBag, Heart, Volume2, VolumeX, Menu, X 
} from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound, toggleAmbientSound, isAmbientOn } from '../utils/sound';
import { cartAnimationManager } from '../utils/cartAnimationManager';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  cartCount: number;
  totalCartItems?: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenDonateModal: () => void;
  onOpenLibraryDrawer?: () => void;
  onOpenAdminPanel?: () => void;
  onOpenVedicAi?: () => void;
  onOpenBookDetail?: (bookId: string) => void;
  onSelectCourseCategory?: (category: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  badge?: string;
  desc?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  cartCount,
  totalCartItems = 0,
  onOpenCart,
  onOpenSearch,
  onOpenDonateModal,
  onOpenLibraryDrawer,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ambientActive, setAmbientActive] = useState(false);

  // Cart & Wishlist animation states
  const [isCartBouncing, setIsCartBouncing] = useState(false);
  const [cartToastMessage, setCartToastMessage] = useState<string | null>(null);
  const [libraryCount, setLibraryCount] = useState<number>(0);
  const [isLibraryBouncing, setIsLibraryBouncing] = useState(false);
  const [libraryToastMessage, setLibraryToastMessage] = useState<string | null>(null);

  // Sync wishlist count
  const syncWishlistCount = () => {
    try {
      const stored = localStorage.getItem('jivadaya_wishlist');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setLibraryCount(parsed.length);
        }
      } else {
        setLibraryCount(0);
      }
    } catch (e) {
      setLibraryCount(0);
    }
  };

  useEffect(() => {
    syncWishlistCount();
    const handleWishlistUpdate = () => syncWishlistCount();
    window.addEventListener('jivadaya_wishlist_updated', handleWishlistUpdate);
    return () => window.removeEventListener('jivadaya_wishlist_updated', handleWishlistUpdate);
  }, []);

  // Flying Book Animation Listeners for Cart and Library
  useEffect(() => {
    const unsubImpact = cartAnimationManager.onImpact(({ book }) => {
      setIsCartBouncing(true);
      setCartToastMessage(`Added "${book.title.slice(0, 16)}..."`);
      setTimeout(() => setIsCartBouncing(false), 700);
      setTimeout(() => setCartToastMessage(null), 2500);
    });

    const unsubLibImpact = cartAnimationManager.onLibraryImpact(({ book }) => {
      syncWishlistCount();
      setIsLibraryBouncing(true);
      setLibraryToastMessage(`Saved "${book.title.slice(0, 16)}..."`);
      setTimeout(() => setIsLibraryBouncing(false), 700);
      setTimeout(() => setLibraryToastMessage(null), 2500);
    });

    return () => {
      unsubImpact();
      unsubLibImpact();
    };
  }, []);

  // Scroll detection: transition from small floating pill at top to full-width cream header when scrolled
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY || (window as any).__lenis?.scroll || 0;
      setIsScrolled(currentScrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Also connect to Lenis smooth scroll if available
    const checkLenis = setInterval(() => {
      const lenis = (window as any).__lenis;
      if (lenis) {
        lenis.on('scroll', (e: any) => {
          const scrollPos = e.scroll ?? window.scrollY ?? 0;
          setIsScrolled(scrollPos > 50);
        });
        clearInterval(checkLenis);
      }
    }, 200);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(checkLenis);
    };
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (id: string) => {
    playPageTurnSound();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const handleAmbientClick = () => {
    const nextState = toggleAmbientSound();
    setAmbientActive(nextState);
  };

  // Complete authentic Jivadaya header navigation in a clean row
  const navMenuItems = [
    { id: 'home', label: 'HOME' },
    { id: 'shop', label: 'SHOP' },
    { id: 'courses', label: 'COURSES', long: 'Courses & Academy' },
    { id: 'events', label: 'EVENTS', long: 'Global Events' },
    { id: 'bookings', label: 'BOOKINGS', long: 'Bookings & Seva' },
    { id: 'organisation', label: 'ORGANISATION', long: 'Organisation & Mission' },
    { id: 'blog', label: 'BLOG', long: 'Articles & Blog' },
    { id: 'support', label: 'DONATE', long: 'Support & Donate' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const totalItems = totalCartItems || cartCount;

  return (
    <>
      {/* =========================================================================
          DYNAMIC MORPHING HEADER: SMALL FLOATING PILL AT TOP -> FULL-WIDTH CREAM ON SCROLL
          ========================================================================= */}
      <div className="fixed top-0 left-0 right-0 z-[1000] pointer-events-none w-full">
        <header
          className={`jd-nav-bar pointer-events-auto flex items-center justify-between ${
            isScrolled ? '' : 'is-top'
          }`}
        >
          {/* Logo on Left */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer text-left focus:outline-none shrink-0"
            aria-label="Go to Home"
          >
            <div className="relative flex items-center shrink-0">
              <img
                src="/images/jivadaya-iskcon-logo.png"
                alt="Jivadaya ISKCON Logo"
                className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                  isScrolled ? 'h-8 sm:h-9 md:h-10' : 'h-7 sm:h-8'
                }`}
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-bold leading-tight tracking-tight text-[#2C1A12] group-hover:text-amber-800 transition-all ${
                isScrolled ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
              }`}>
                Jivadaya
              </span>
              <span className={`font-sans font-bold tracking-[0.2em] uppercase text-[#d97706] transition-all ${
                isScrolled ? 'text-[9px]' : 'text-[8px]'
              }`}>
                ISKCON PUNE NVCC
              </span>
            </div>
          </button>

          {/* Center: All Header Navigation Links in a Single Horizontal Row (Desktop) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2.5 mx-auto px-1 flex-1 justify-center">
            {navMenuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`group relative rounded-full transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] flex items-center whitespace-nowrap shrink-0 font-cinzel uppercase cursor-pointer select-none font-bold xl:font-black tracking-wider ${
                    isScrolled
                      ? 'px-2.5 xl:px-3.5 py-1.5 text-[11px] xl:text-[13px] 2xl:text-sm'
                      : 'px-1.5 xl:px-2.5 py-1 text-[10px] xl:text-[11.5px] 2xl:text-[12.5px]'
                  } ${
                    isActive
                      ? 'bg-gradient-to-r from-[#E17726] to-[#d66518] text-white shadow-md'
                      : 'text-black hover:text-[#E17726] bg-transparent'
                  }`}
                  title={item.long || item.label}
                >
                  {/* Lusion Liquid Orange Hover Expansion Effect */}
                  <span
                    className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                      isActive ? 'hidden' : 'block'
                    }`}
                  />
                  <span className={`relative z-10 ${isActive ? 'text-white' : 'group-hover:text-white transition-colors duration-200'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Ambient Sound Audio Toggle */}
            <button
              type="button"
              onClick={handleAmbientClick}
              className={`max-[419px]:hidden! rounded-full bg-white/90 hover:bg-amber-100/70 text-stone-700 flex items-center justify-center transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] shadow-xs cursor-pointer focus:outline-none ${
                isScrolled ? 'w-9 h-9' : 'w-7.5 h-7.5 sm:w-8 sm:h-8'
              }`}
              title={ambientActive ? 'Mute sacred ambient sound' : 'Play sacred temple ambience'}
              aria-label="Toggle ambient sound"
            >
              {ambientActive ? (
                <Volume2 className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-amber-700 animate-pulse`} />
              ) : (
                <VolumeX className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-stone-500`} />
              )}
            </button>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => {
                playSingingBowlSound();
                onOpenSearch();
              }}
              className={`rounded-full bg-white/90 hover:bg-amber-100/70 text-stone-700 flex items-center justify-center transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] shadow-xs cursor-pointer focus:outline-none ${
                isScrolled ? 'w-9 h-9' : 'w-7.5 h-7.5 sm:w-8 sm:h-8'
              }`}
              title="Search sacred books & wisdom"
              aria-label="Open search dialog"
            >
              <Search className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-stone-700`} />
            </button>

            {/* Wishlist / Library Drawer Button */}
            {onOpenLibraryDrawer && (
              <button
                id="header-library-icon"
                type="button"
                onClick={() => {
                  playPageTurnSound();
                  onOpenLibraryDrawer();
                }}
                className={`rounded-full bg-white/90 hover:bg-amber-100/70 text-stone-700 flex items-center justify-center relative transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] shadow-xs cursor-pointer focus:outline-none ${
                  isScrolled ? 'w-9 h-9' : 'w-7.5 h-7.5 sm:w-8 sm:h-8'
                } ${
                  isLibraryBouncing ? 'scale-125 bg-amber-200' : ''
                }`}
                title="Sacred Library Wishlist"
                aria-label="Open Library Drawer"
              >
                <Heart className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} ${libraryCount > 0 ? 'text-rose-600 fill-rose-600' : 'text-stone-700'}`} />
                {libraryCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
                    {libraryCount}
                  </span>
                )}
              </button>
            )}

            {/* Cart Drawer Trigger */}
            <button
              id="header-cart-icon"
              type="button"
              onClick={() => {
                playSingingBowlSound();
                onOpenCart();
              }}
              className={`rounded-full bg-white/90 hover:bg-amber-100/70 text-stone-700 flex items-center justify-center relative transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] shadow-xs cursor-pointer focus:outline-none ${
                isScrolled ? 'w-9 h-9' : 'w-7.5 h-7.5 sm:w-8 sm:h-8'
              } ${
                isCartBouncing ? 'scale-125 bg-amber-200' : ''
              }`}
              title="View Sacred Cart"
              aria-label="Open Cart Drawer"
            >
              <ShoppingBag className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-stone-700`} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#ff7200] text-white text-[9px] font-bold flex items-center justify-center shadow-xs animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Navigation Toggle (Phones & Tablets < lg only) */}
            <button
              type="button"
              onClick={() => {
                playPageTurnSound();
                setMobileMenuOpen(prev => !prev);
              }}
              className={`lg:hidden rounded-full bg-white/90 hover:bg-amber-100/70 text-stone-700 flex items-center justify-center transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] shadow-xs cursor-pointer focus:outline-none ${
                isScrolled ? 'w-9 h-9' : 'w-7.5 h-7.5 sm:w-8 sm:h-8'
              }`}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileMenuOpen ? (
                <X className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-stone-800`} />
              ) : (
                <Menu className={`${isScrolled ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-stone-800`} />
              )}
            </button>
          </div>
        </header>

        {/* Flying Book Impact Toast Message */}
        {(cartToastMessage || libraryToastMessage) && (
          <div className="flex justify-center mt-[5.25rem] pointer-events-none">
            <div className="px-4 py-1.5 rounded-full bg-stone-900 text-amber-200 text-xs font-semibold shadow-lg animate-fade-in border border-amber-400/30">
              {cartToastMessage || libraryToastMessage}
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          COMPACT MOBILE NAVIGATION DRAWER (FOR PHONES & TABLETS)
          ========================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-[990] lg:hidden bg-[#FAF7F2]/98 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-stone-200/80 max-h-[calc(100vh-6rem)] overflow-y-auto"
          >
            <div className="flex flex-col space-y-1">
              {navMenuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-serif text-left transition-colors ${
                      isActive
                        ? 'bg-[#C85600]/10 text-[#C85600] font-bold'
                        : 'text-[#2C1A12] hover:bg-black/5 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#C85600]' : 'bg-transparent'}`} />
                      <span>{item.long || item.label}</span>
                    </div>
                    <span className="text-xs text-stone-400">›</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
