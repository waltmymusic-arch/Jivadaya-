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

interface NavSubItem {
  id: string;
  label: string;
  target: string;
}

interface NavMenuItem {
  id: string;
  label: string;
  long?: string;
  href?: string;
  subItems?: NavSubItem[];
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

  // Header dropdown menus state (for Organisation, Blog, etc.)
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleDropdownMouseEnter = (id: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setOpenDropdownId(id);
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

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

  const handleLinkClick = (id: string, href?: string) => {
    playPageTurnSound();
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (id === 'donate' || id === 'support') {
      window.open('https://donate.jivadaya.org/', '_blank', 'noopener,noreferrer');
      return;
    }
    if (id === 'organisation' || id === 'blog') {
      // Headers with subheaders are non-clickable for navigation
      return;
    }
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const handleAmbientClick = () => {
    const nextState = toggleAmbientSound();
    setAmbientActive(nextState);
  };

  // Complete authentic Jivadaya header navigation in a clean row
  const navMenuItems: NavMenuItem[] = [
    { id: 'home', label: 'HOME' },
    { id: 'shop', label: 'SHOP' },
    { id: 'courses', label: 'COURSES', long: 'Courses & Academy' },
    { id: 'events', label: 'EVENTS', long: 'Global Events' },
    { id: 'bookings', label: 'BOOKINGS', long: 'Bookings & Seva' },
    {
      id: 'organisation',
      label: 'ORGANISATION',
      long: 'Organisation & Mission',
      subItems: [
        { id: 'about-us', label: 'About us', target: 'about-us' },
        { id: 'our-services', label: 'Our Services', target: 'our-services' },
        { id: 'join-us', label: 'Join Us', target: 'join-us' },
      ],
    },
    {
      id: 'blog',
      label: 'BLOG',
      long: 'Articles & Blog',
      subItems: [
        { id: 'news', label: 'News', target: 'news' },
        { id: 'wisdom-words', label: 'Wisdom Words', target: 'wisdom-words' },
      ],
    },
    {
      id: 'donate',
      label: 'DONATE',
      long: 'Donate to Jivadaya',
      href: 'https://donate.jivadaya.org/',
    },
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
          <nav className="hidden lg:flex items-center gap-0 xl:gap-1 2xl:gap-2 mx-auto px-1 flex-1 justify-center">
            {navMenuItems.map((item) => {
              const hasSub = !!(item.subItems && item.subItems.length > 0);
              const isSubActive = hasSub && item.subItems!.some((s) => activeSection === s.target);
              const isActive = hasSub ? isSubActive : activeSection === item.id;

              if (hasSub) {
                const isDropdownOpen = openDropdownId === item.id;
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleDropdownMouseEnter(item.id)}
                    onMouseLeave={handleDropdownMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        // Non-clickable header: only toggles dropdown open/close without page navigation
                        setOpenDropdownId((prev) => (prev === item.id ? null : item.id));
                      }}
                      className={`group relative rounded-full transition-all duration-[450ms] ease-[cubic-bezier(0.7,0,0.2,1)] flex items-center gap-1 xl:gap-1.5 whitespace-nowrap shrink-0 font-cinzel uppercase cursor-pointer select-none font-bold xl:font-black tracking-wider ${
                        isScrolled
                          ? 'px-2.5 xl:px-3.5 py-1.5 text-[11px] xl:text-[13px] 2xl:text-sm'
                          : 'px-1.5 xl:px-2.5 py-1 text-[10px] xl:text-[11.5px] 2xl:text-[12.5px]'
                      } ${
                        isActive
                          ? 'bg-gradient-to-r from-[#E17726] to-[#d66518] text-white shadow-md'
                          : 'text-black hover:text-[#E17726] bg-transparent'
                      }`}
                      title={item.long || item.label}
                      aria-haspopup="true"
                      aria-expanded={isDropdownOpen}
                    >
                      {/* Lusion Liquid Orange Hover Expansion Effect */}
                      <span
                        className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                          isActive ? 'hidden' : 'block'
                        }`}
                      />
                      <span className={`relative z-10 flex items-center gap-1 xl:gap-1.5 ${isActive ? 'text-white' : 'group-hover:text-white transition-colors duration-200'}`}>
                        <span>{item.label}</span>
                        <svg
                          className={`w-2.5 h-2 transition-transform duration-200 ${
                            isDropdownOpen ? 'rotate-180' : ''
                          } ${isActive ? 'text-white fill-current' : 'text-[#E17726] group-hover:text-white fill-current'}`}
                          viewBox="0 0 10 6"
                        >
                          <path d="M0 0l5 6 5-6z" />
                        </svg>
                      </span>
                    </button>

                    {/* Dropdown Menu Card */}
                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-[1050]"
                        >
                          <div className="bg-white/98 backdrop-blur-md rounded-2xl shadow-xl shadow-stone-900/10 border border-stone-200/90 py-2 px-1.5 min-w-[165px] flex flex-col gap-0.5">
                            {item.subItems!.map((sub) => (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleLinkClick(sub.target);
                                  setOpenDropdownId(null);
                                }}
                                className="w-full text-left px-3.5 py-2.5 rounded-xl text-[14px] sm:text-[15px] font-sans font-medium text-stone-800 hover:text-[#E17726] hover:bg-amber-50/70 transition-colors duration-150 cursor-pointer block whitespace-nowrap"
                              >
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (item.href) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playPageTurnSound()}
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
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id, item.href)}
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
                const hasSub = !!(item.subItems && item.subItems.length > 0);
                const isSubActive = hasSub && item.subItems!.some((s) => activeSection === s.target);
                const isActive = activeSection === item.id || isSubActive;

                return (
                  <div key={item.id} className="flex flex-col">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          playPageTurnSound();
                          setMobileMenuOpen(false);
                        }}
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
                        <span className="text-xs text-stone-400">↗</span>
                      </a>
                    ) : hasSub ? (
                      <div
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-serif text-left select-none ${
                          isActive
                            ? 'bg-[#C85600]/10 text-[#C85600] font-bold'
                            : 'text-[#2C1A12] font-semibold'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#C85600]' : 'bg-transparent'}`} />
                          <span className="font-cinzel text-xs tracking-wider uppercase font-bold text-stone-800">{item.label}</span>
                        </div>
                        <span className="text-xs text-stone-400">▾</span>
                      </div>
                    ) : (
                      <button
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
                    )}

                    {/* Subheaders if present */}
                    {hasSub && (
                      <div className="ml-5 pl-2.5 py-1 flex flex-col space-y-1 border-l-2 border-stone-200/80 my-0.5">
                        {item.subItems!.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => handleLinkClick(sub.target)}
                            className="text-left px-3 py-1.5 rounded-lg text-xs font-sans font-medium text-stone-600 hover:text-[#E17726] hover:bg-black/5 transition-colors"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
