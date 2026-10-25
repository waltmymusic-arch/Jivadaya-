import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, ShoppingBag, Heart, Menu, X, BookOpen, Volume2, VolumeX, 
  Bookmark, Shield, Bot, Sparkles, ChevronDown, Phone, Mail, MapPin,
  Calendar, Award, Users, FileText, ArrowRight, Compass, GraduationCap, Flame, Check
} from 'lucide-react';
import { playPageTurnSound, toggleAmbientSound, isAmbientOn } from '../utils/sound';
import { cartAnimationManager } from '../utils/cartAnimationManager';
import { Book } from '../types';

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

interface SubMenuItem {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  targetId: string;
  bookId?: string;
  courseCategory?: string;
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
  onOpenAdminPanel,
  onOpenVedicAi,
  onOpenBookDetail,
  onSelectCourseCategory,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTemporarilyVisible, setIsTemporarilyVisible] = useState(false);
  const lastScrollYRef = React.useRef(0);
  const tempVisibleTimerRef = React.useRef<NodeJS.Timeout | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ambientActive, setAmbientActive] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownLeaveTimerRef = React.useRef<NodeJS.Timeout | null>(null);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);
  const [isCartRevealed, setIsCartRevealed] = useState(false);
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
    const handleWishlistUpdate = () => {
      syncWishlistCount();
    };
    window.addEventListener('jivadaya_wishlist_updated', handleWishlistUpdate);
    return () => window.removeEventListener('jivadaya_wishlist_updated', handleWishlistUpdate);
  }, []);

  // Sync cart reveal with cartCount & totalCartItems
  useEffect(() => {
    if (cartCount > 0 || totalCartItems > 0) {
      setIsCartRevealed(true);
    }
  }, [cartCount, totalCartItems]);

  useEffect(() => {
    const unsubPrep = cartAnimationManager.onPreparing(() => {
      // Temporarily reveal header so cart icon is visible to receive the flying book
      setIsTemporarilyVisible(true);
      if (tempVisibleTimerRef.current) {
        clearTimeout(tempVisibleTimerRef.current);
      }
    });

    const unsubLibPrep = cartAnimationManager.onLibraryPreparing(() => {
      // Temporarily reveal header so library heart icon is visible to receive the flying book
      setIsTemporarilyVisible(true);
      if (tempVisibleTimerRef.current) {
        clearTimeout(tempVisibleTimerRef.current);
      }
    });

    const unsubImpact = cartAnimationManager.onImpact(({ book }) => {
      setIsCartRevealed(true);
      setIsCartBouncing(true);
      setIsTemporarilyVisible(true);
      setCartToastMessage(`Added "${book.title.slice(0, 18)}..."`);

      setTimeout(() => {
        setIsCartBouncing(false);
      }, 700);

      // When animation is done, allow header to retract if user is scrolled down
      if (tempVisibleTimerRef.current) {
        clearTimeout(tempVisibleTimerRef.current);
      }
      tempVisibleTimerRef.current = setTimeout(() => {
        setIsTemporarilyVisible(false);
      }, 2500);

      setTimeout(() => {
        setCartToastMessage(null);
      }, 2600);
    });

    const unsubLibImpact = cartAnimationManager.onLibraryImpact(({ book }) => {
      syncWishlistCount();
      setIsLibraryBouncing(true);
      setIsTemporarilyVisible(true);
      setLibraryToastMessage(`Saved "${book.title.slice(0, 18)}..."`);

      setTimeout(() => {
        setIsLibraryBouncing(false);
      }, 700);

      if (tempVisibleTimerRef.current) {
        clearTimeout(tempVisibleTimerRef.current);
      }
      tempVisibleTimerRef.current = setTimeout(() => {
        setIsTemporarilyVisible(false);
      }, 2500);

      setTimeout(() => {
        setLibraryToastMessage(null);
      }, 2600);
    });

    return () => {
      unsubPrep();
      unsubLibPrep();
      unsubImpact();
      unsubLibImpact();
      if (tempVisibleTimerRef.current) {
        clearTimeout(tempVisibleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      // Top of page: always show header
      if (currentScrollY <= 50) {
        setIsVisible(true);
      } else {
        // Scrolling up -> show header
        if (currentScrollY < lastScrollYRef.current - 6) {
          setIsVisible(true);
        }
        // Scrolling down -> hide header
        else if (currentScrollY > lastScrollYRef.current + 6) {
          setIsVisible(false);
        }
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };
    if (activeDropdown) {
      window.addEventListener('click', handleClickOutside);
    }
    return () => window.removeEventListener('click', handleClickOutside);
  }, [activeDropdown]);

  // Dropdown menus definition
  const subMenus: Record<string, SubMenuItem[]> = {
    organisation: [
      { title: 'About Us & Mission', desc: 'ISKCON Pune initiative, services & sacred timeline', icon: Compass, targetId: 'organisation' },
      { title: 'Meet Our Team', desc: 'Scholars, distributors & digital sevaks', icon: Users, targetId: 'team' }
    ]
  };

  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'shop', label: 'SHOP' },
    { id: 'courses', label: 'COURSES' },
    { id: 'events', label: 'EVENTS' },
    { id: 'bookings', label: 'BOOKINGS' },
    { id: 'organisation', label: 'ORGANISATION', hasDropdown: true },
    { id: 'blog', label: 'BLOG' },
    { id: 'support', label: 'SUPPORT' },
  ];

  const handleSubItemClick = (sub: SubMenuItem) => {
    playPageTurnSound();
    if (sub.bookId) {
      onNavigate('shop');
      if (onOpenBookDetail) {
        onOpenBookDetail(sub.bookId);
      }
    } else {
      if (sub.courseCategory && onSelectCourseCategory) {
        onSelectCourseCategory(sub.courseCategory);
      }
      handleNavClick(sub.targetId);
    }
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleNavClick = (id: string) => {
    playPageTurnSound();
    onNavigate(id);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleAudioToggle = () => {
    const nextState = toggleAmbientSound();
    setAmbientActive(nextState);
  };

  const isHeaderShown = isVisible || isTemporarilyVisible || mobileMenuOpen;

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('jivadaya_navbar_visibility', { detail: { isVisible: isHeaderShown } })
    );
  }, [isHeaderShown]);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{
        y: isHeaderShown ? 0 : -100,
        opacity: isHeaderShown ? 1 : 0
      }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
    >


      {/* 2. MAIN NAV BAR CONTAINER - SILKY SMOOTH 120FPS GPU TRANSITION FROM FLOATING PILL TO FULL CORNERS */}
      <div className={`w-full pointer-events-auto transition-all duration-500 ${isScrolled ? 'px-0' : 'px-2 sm:px-4'}`}>
        <div
          className={`mx-auto w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[max-width,border-radius,padding,margin,background-color,box-shadow] ${
            isScrolled
              ? 'max-w-full rounded-none mt-0 py-2 sm:py-2.5 px-4 sm:px-6 lg:px-8 border-b-2 border-x-0 border-t-0 border-[#E17726]/30 bg-[#FFFDFB]/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(46,31,20,0.12)]'
              : 'max-w-[1400px] mt-2 sm:mt-3 rounded-full py-1.5 sm:py-2 px-3 sm:px-5 border-2 border-[#E17726]/30 bg-[#FFFDFB]/92 backdrop-blur-md shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between flex-nowrap w-full space-x-1 sm:space-x-2">
            
            {/* BRAND LOGO LEFT */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-2 sm:space-x-3 group focus:outline-none text-left flex-shrink-0 cursor-pointer"
              title="JIVADAYA - ISKCON PUNE"
            >
              <div className="relative flex items-center">
                <img
                  src="/images/jivadaya-iskcon-logo.png"
                  alt="Jivadaya ISKCON Logo"
                  className="h-8 sm:h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Exact Brand Typography from reference image: JIVADAYA + ISKCON PUNE */}
              <div className="flex flex-col justify-center leading-none">
                <div className="flex items-baseline font-black tracking-wider text-base sm:text-lg md:text-xl font-heading select-none">
                  {/* First 4 letters "JIVA" in vibrant gold/amber outline style */}
                  <span
                    className="text-[#E58000] drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
                    style={{
                      WebkitTextStroke: '0.6px #4A2E12',
                      paintOrder: 'stroke fill'
                    }}
                  >
                    JIVA
                  </span>
                  {/* Next 4 letters "DAYA" in lime-green outline style */}
                  <span
                    className="text-[#96D84C] drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
                    style={{
                      WebkitTextStroke: '0.6px #2A4A12',
                      paintOrder: 'stroke fill'
                    }}
                  >
                    DAYA
                  </span>
                </div>
                {/* ISKCON PUNE in crisp serif uppercase underneath */}
                <div className="font-serif font-black tracking-[0.22em] text-[10px] sm:text-[11px] md:text-[12px] text-[#1C1917] mt-0.5 select-none whitespace-nowrap">
                  ISKCON PUNE
                </div>
              </div>
            </button>

            {/* NAVIGATION LINKS CENTER (DESKTOP) - CLEAN, UNCLUTTERED, NO HEAVY BOXES */}
            <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 flex-shrink-0 mx-auto">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                const hasSubMenu = link.hasDropdown && subMenus[link.id];

                return (
                  <div
                    key={link.id}
                    className="relative flex-shrink-0"
                    onMouseEnter={() => {
                      if (dropdownLeaveTimerRef.current) {
                        clearTimeout(dropdownLeaveTimerRef.current);
                        dropdownLeaveTimerRef.current = null;
                      }
                      if (hasSubMenu) {
                        setActiveDropdown(link.id);
                      } else {
                        setActiveDropdown(null);
                      }
                    }}
                    onMouseLeave={() => {
                      if (dropdownLeaveTimerRef.current) {
                        clearTimeout(dropdownLeaveTimerRef.current);
                      }
                      dropdownLeaveTimerRef.current = setTimeout(() => {
                        setActiveDropdown(null);
                      }, 180);
                    }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (hasSubMenu) {
                          playPageTurnSound();
                          setActiveDropdown((prev) => (prev === link.id ? null : link.id));
                        } else {
                          handleNavClick(link.id);
                        }
                      }}
                      className={`group relative px-2.5 sm:px-3 xl:px-3.5 py-1.5 sm:py-2 text-xs xl:text-sm font-black tracking-wide rounded-full transition-all duration-300 flex items-center space-x-1 whitespace-nowrap flex-shrink-0 font-cinzel uppercase cursor-pointer ${
                        isActive || activeDropdown === link.id
                          ? 'bg-gradient-to-r from-[#E17726] to-[#d66518] text-white shadow-md'
                          : 'text-black hover:text-white bg-transparent'
                      }`}
                    >
                      {/* Lusion Liquid Orange Hover Expansion Effect */}
                      <span
                        className={`absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                          isActive || activeDropdown === link.id ? 'hidden' : 'block'
                        }`}
                      />

                      {/* Nav Link Label with Full Visibility */}
                      <span
                        className={`relative z-10 font-black transition-colors duration-200 ${
                          isActive || activeDropdown === link.id ? 'text-white' : 'text-black group-hover:text-white'
                        }`}
                      >
                        {link.label}
                      </span>

                      {hasSubMenu && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 relative z-10 transition-all duration-300 ${
                            isActive || activeDropdown === link.id
                              ? 'text-white'
                              : 'text-black group-hover:text-white'
                          } ${activeDropdown === link.id ? 'rotate-180' : ''}`}
                        />
                      )}
                    </button>

                    {/* ANIMATED DROPDOWN MENU CARD */}
                    <AnimatePresence>
                      {hasSubMenu && activeDropdown === link.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className={`absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 pointer-events-auto ${
                            link.id === 'shop' ? 'w-80 sm:w-96' : 'w-72'
                          }`}
                          onMouseEnter={() => {
                            if (dropdownLeaveTimerRef.current) {
                              clearTimeout(dropdownLeaveTimerRef.current);
                              dropdownLeaveTimerRef.current = null;
                            }
                          }}
                          onMouseLeave={() => {
                            if (dropdownLeaveTimerRef.current) {
                              clearTimeout(dropdownLeaveTimerRef.current);
                            }
                            dropdownLeaveTimerRef.current = setTimeout(() => {
                              setActiveDropdown(null);
                            }, 180);
                          }}
                        >
                          <div className="bg-[#FFFDFB] rounded-2xl p-2.5 border-2 border-[#E17726]/30 shadow-2xl space-y-1 backdrop-blur-2xl max-h-[420px] overflow-y-auto">
                            <div className="px-2.5 py-1 text-[10px] font-cinzel font-bold text-[#E17726] uppercase tracking-wider border-b border-stone-200/80 pb-1.5 mb-1 flex items-center justify-between sticky top-0 bg-[#FFFDFB] z-10">
                              <span>{link.label} Options</span>
                              <Sparkles className="w-3 h-3 text-[#E17726]" />
                            </div>

                            {subMenus[link.id].map((sub, sIdx) => {
                              const SubIcon = sub.icon;
                              return (
                                <button
                                  key={sIdx}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSubItemClick(sub);
                                  }}
                                  className="w-full text-left p-2 rounded-xl hover:bg-[#FFF2E5] transition-colors flex items-start space-x-2.5 group/sub cursor-pointer"
                                >
                                  <div className="w-7 h-7 rounded-lg bg-[#E17726]/10 text-[#E17726] group-hover/sub:bg-[#E17726] group-hover/sub:text-white transition-colors flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <SubIcon className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs font-bold text-[#4A2E1B] group-hover/sub:text-[#E17726] transition-colors flex items-center justify-between">
                                      <span className="truncate pr-1">{sub.title}</span>
                                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/sub:opacity-100 group-hover/sub:translate-x-0 transition-all text-[#E17726] flex-shrink-0" />
                                    </div>
                                    <p className="text-[10px] text-stone-600 line-clamp-1 leading-snug">
                                      {sub.desc}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* ACTION BUTTONS RIGHT - SECURE FLEXBOX CONTAINMENT INSIDE BAR */}
            <div className="flex items-center space-x-1 sm:space-x-1.5 flex-shrink-0 my-auto">

              {/* Admin Panel Button (Backend / Add & Manage Products) - Requested in red circle */}
              {onOpenAdminPanel && (
                <button
                  onClick={() => {
                    playPageTurnSound();
                    onOpenAdminPanel();
                  }}
                  className="group relative overflow-hidden p-1.5 sm:p-2 rounded-full bg-[#F4ECE3] text-[#6E3F1F] border border-[#E8D8C8] transition-all duration-300 flex items-center justify-center flex-shrink-0 hover:text-white"
                  title="Admin Backend / Add & Manage Products"
                  aria-label="Open Admin Panel"
                >
                  <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                  </div>
                  <Shield className="w-4 h-4 relative z-10 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                </button>
              )}

              {/* Search Button */}
              <button
                onClick={() => {
                  playPageTurnSound();
                  onOpenSearch();
                }}
                className="group relative overflow-hidden p-1.5 sm:p-2 rounded-full bg-[#F4ECE3] text-[#6E3F1F] border border-[#E8D8C8] transition-all duration-300 flex items-center justify-center flex-shrink-0 hover:text-white"
                title="Search Library & Manuscripts"
              >
                <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                </div>
                <Search className="w-4 h-4 relative z-10 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
              </button>

              {/* Saved Library Drawer Button - Heart Icon with Flying Impact Absorption */}
              {onOpenLibraryDrawer && (
                <div id="navbar-library-container" className="relative flex items-center">
                  {/* Glowing Absorbing Rose Beacon Aura when receiving a book */}
                  {isLibraryBouncing && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0.95 }}
                      animate={{ scale: 2.0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full bg-rose-500 pointer-events-none"
                    />
                  )}

                  <motion.button
                    id="navbar-library-button"
                    animate={{
                      scale: isLibraryBouncing ? [1, 1.35, 0.9, 1.15, 1] : 1,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.175, 0.885, 0.32, 1.275]
                    }}
                    onClick={() => {
                      playPageTurnSound();
                      onOpenLibraryDrawer();
                    }}
                    className={`group relative overflow-visible p-1.5 sm:p-2 rounded-full transition-all duration-300 flex-shrink-0 flex items-center justify-center cursor-pointer ${
                      isLibraryBouncing
                        ? 'bg-rose-600 text-white shadow-[0_0_22px_rgba(225,29,72,0.8)] ring-2 ring-rose-300'
                        : libraryCount > 0
                        ? 'bg-[#FFF2E5] text-[#E17726] border border-[#E17726]/40 hover:bg-rose-500 hover:text-white'
                        : 'bg-[#F4ECE3] text-[#6E3F1F] border border-[#E8D8C8] hover:text-white'
                    }`}
                    title="My Sacred Library & Saved Items"
                  >
                    {/* Strictly contained circular hover gradient mask */}
                    <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-rose-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                    </div>
                    <Heart className={`w-4 h-4 relative z-10 transition-all duration-300 ${
                      isLibraryBouncing
                        ? 'fill-white text-white scale-110'
                        : libraryCount > 0
                        ? 'fill-[#E17726] text-[#E17726] group-hover:fill-white group-hover:text-white group-hover:scale-110'
                        : 'group-hover:text-white group-hover:scale-110'
                    }`} />
                    
                    {/* Library Counter Badge */}
                    <AnimatePresence>
                      {libraryCount > 0 && (
                        <motion.span
                          key={libraryCount}
                          initial={{ scale: 0.2 }}
                          animate={{ scale: isLibraryBouncing ? [1, 1.4, 1] : 1 }}
                          exit={{ scale: 0 }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className="absolute -top-1 -right-1 z-20 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-mono font-extrabold flex items-center justify-center shadow-md border border-white"
                        >
                          {libraryCount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {/* Temporary Floating Toast Tooltip next to Library Button */}
                  <AnimatePresence>
                    {libraryToastMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-2 z-50 pointer-events-none whitespace-nowrap"
                      >
                        <div className="px-3 py-1.5 rounded-xl bg-stone-950/95 text-rose-300 text-xs font-semibold shadow-2xl border border-rose-500/50 flex items-center space-x-1.5 backdrop-blur-md">
                          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
                          <span>{libraryToastMessage}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Shopping Cart Button - Hidden when cart is empty, reveals only when items are added to cart */}
              <AnimatePresence>
                {(cartCount > 0 || totalCartItems > 0 || isCartBouncing) && (
                  <motion.div
                    id="navbar-cart-container"
                    initial={{ opacity: 0, scale: 0.6, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 'auto' }}
                    exit={{ opacity: 0, scale: 0.6, width: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="relative flex items-center overflow-visible"
                  >
                    {/* Glowing Absorbing Beacon Aura when receiving an item */}
                    {isCartBouncing && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0.9 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-[#E17726] pointer-events-none"
                      />
                    )}

                    <motion.button
                      id="navbar-cart-button"
                      animate={{
                        scale: isCartBouncing ? [1, 1.3, 0.92, 1.12, 1] : 1,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.175, 0.885, 0.32, 1.275]
                      }}
                      onClick={() => {
                        playPageTurnSound();
                        onOpenCart();
                      }}
                      className={`group relative overflow-visible p-1.5 sm:p-2 rounded-full transition-all duration-300 flex-shrink-0 flex items-center justify-center cursor-pointer ${
                        isCartBouncing
                          ? 'bg-[#E17726] text-white shadow-[0_0_20px_rgba(225,119,38,0.7)] ring-2 ring-amber-300'
                          : 'bg-[#FFF2E5] text-[#E17726] border border-[#E17726]/40 hover:text-white'
                      }`}
                      title={cartCount > 0 ? `View Shopping Cart (${cartCount} selected)` : `View Shopping Cart (${totalCartItems} saved)`}
                    >
                      {/* Strictly contained circular hover gradient mask */}
                      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                      </div>
                      <ShoppingBag className={`w-4 h-4 relative z-10 transition-all duration-300 ${
                        isCartBouncing ? 'text-white scale-110' : 'group-hover:text-white group-hover:scale-110'
                      }`} />
                      
                      {/* Cart Counter Badge */}
                      <AnimatePresence>
                        {(cartCount > 0 || totalCartItems > 0) && (
                          <motion.span
                            key={cartCount > 0 ? `active-${cartCount}` : `saved-${totalCartItems}`}
                            initial={{ scale: 0.2 }}
                            animate={{ scale: isCartBouncing ? [1, 1.35, 1] : 1 }}
                            exit={{ scale: 0 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            className={`absolute -top-1 -right-1 z-20 min-w-[18px] h-[18px] px-1 rounded-full text-white text-[10px] font-mono font-extrabold flex items-center justify-center shadow-md border border-white ${
                              cartCount > 0 ? 'bg-[#E17726]' : 'bg-stone-600'
                            }`}
                            title={cartCount > 0 ? `${cartCount} active items selected` : `${totalCartItems} saved in cart`}
                          >
                            {cartCount > 0 ? cartCount : totalCartItems}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>

                    {/* Temporary Floating Toast Tooltip next to Cart Button */}
                    <AnimatePresence>
                      {cartToastMessage && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full right-0 mt-2 z-50 pointer-events-none whitespace-nowrap"
                        >
                          <div className="bg-[#2E1F14] text-amber-200 text-[11px] font-serif font-medium px-3 py-1.5 rounded-xl shadow-2xl border border-amber-500/50 flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            <span>{cartToastMessage}</span>
                            <Sparkles className="w-3 h-3 text-amber-400" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* DONATE CTA - STRICTLY CONTAINED INSIDE BAR */}
              <button
                onClick={() => {
                  playPageTurnSound();
                  onOpenDonateModal();
                }}
                className="group relative overflow-hidden rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 bg-[#F4ECE3] border border-[#E8D8C8] group-hover:border-[#E17726] text-[#6E3F1F] text-[10px] sm:text-xs font-extrabold tracking-wider flex items-center space-x-1 sm:space-x-1.5 shadow-sm active:scale-[0.98] transition-all duration-300 whitespace-nowrap focus:outline-none flex-shrink-0 my-auto"
              >
                {/* Lusion Orange Wave Expansion */}
                <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover:scale-y-110 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                
                {/* Shimmer Light Ray */}
                <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none z-10" />
                
                <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#E17726] text-[#E17726] group-hover:fill-white group-hover:text-white group-hover:scale-125 transition-all duration-300 flex-shrink-0 relative z-10" />
                
                {/* Lusion Text Roll inside Donate Button */}
                <div className="relative z-10 overflow-hidden h-4 flex items-center justify-center">
                  <span className="inline-block transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[130%] group-hover:opacity-0 text-[#6E3F1F]">
                    DONATE
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center font-extrabold text-white transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-[130%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    DONATE
                  </span>
                </div>
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 sm:p-2 rounded-full bg-[#F4ECE3] text-[#6E3F1F] border border-[#E8D8C8] hover:bg-[#E17726] hover:text-white transition-colors flex-shrink-0"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU SLIDE-DOWN DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-20 z-40 px-4 pt-2 pointer-events-auto"
          >
            <div className="bg-[#FFFDFB] rounded-3xl border-2 border-[#E17726]/30 shadow-2xl p-6 space-y-4 max-h-[80vh] overflow-y-auto backdrop-blur-2xl text-[#2E1F14]">
              
              {/* Quick Search inside Mobile Drawer */}
              <div
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl bg-[#FFF2E5] border border-[#E17726]/30 text-xs font-medium text-stone-700 cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#E17726]" />
                <span>Search books, courses, events...</span>
              </div>

              {/* Admin Panel Link inside Mobile Drawer */}
              {onOpenAdminPanel && (
                <div
                  onClick={() => {
                    setMobileMenuOpen(false);
                    playPageTurnSound();
                    onOpenAdminPanel();
                  }}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#F4ECE3] border border-[#E8D8C8] text-xs font-bold text-[#6E3F1F] cursor-pointer hover:bg-[#E17726] hover:text-white transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-[#E17726]" />
                    <span>Admin Panel & Backend Catalog</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E17726]/10 text-[#8F4410]">
                    Manage
                  </span>
                </div>
              )}

              {/* Mobile Links */}
              <div className="space-y-1.5 pt-2">
                {navLinks.map((link) => {
                  const hasSub = link.hasDropdown && subMenus[link.id];
                  const isExpanded = expandedMobileCategory === link.id;

                  return (
                    <div key={link.id} className="border-b border-stone-200/60 pb-1">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            if (hasSub) {
                              setExpandedMobileCategory(isExpanded ? null : link.id);
                            } else {
                              handleNavClick(link.id);
                            }
                          }}
                          className={`flex-1 text-left py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black tracking-wider transition-colors flex items-center justify-between font-cinzel uppercase ${
                            activeSection === link.id
                              ? 'bg-[#E17726]/15 text-[#E17726]'
                              : 'text-black hover:bg-[#FFF2E5]'
                          }`}
                        >
                          <span>{link.label}</span>
                          {hasSub && (
                            <ChevronDown className={`w-4 h-4 transition-transform text-[#E17726] ${isExpanded ? 'rotate-180' : ''}`} />
                          )}
                        </button>
                      </div>

                      {/* Expanded Mobile Sub-Menu */}
                      {hasSub && isExpanded && (
                        <div className="pl-3 pr-2 py-2 space-y-2 bg-[#FFF2E5]/80 border border-[#E17726]/30 rounded-xl my-1">
                          {subMenus[link.id].map((sub, sIdx) => {
                            const SubIcon = sub.icon;
                            return (
                              <button
                                key={sIdx}
                                onClick={() => handleSubItemClick(sub)}
                                className="w-full text-left p-2 rounded-lg bg-white/90 hover:bg-white transition-colors flex items-start space-x-2.5 shadow-sm"
                              >
                                <div className="w-6 h-6 rounded-md bg-[#E17726]/10 text-[#E17726] flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <SubIcon className="w-3.5 h-3.5" />
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-[#2E1F14]">{sub.title}</div>
                                  <div className="text-[10px] text-stone-600 line-clamp-1">{sub.desc}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mobile Drawer Action Bar */}
              <div className="pt-4 border-t border-stone-200 space-y-2">
                {onOpenVedicAi && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenVedicAi();
                    }}
                    className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-full bg-[#E17726]/10 text-[#E17726] border border-[#E17726]/30 text-xs font-bold"
                  >
                    <Bot className="w-4 h-4" />
                    <span>ASK VEDIC AI ASSISTANT</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDonateModal();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-full bg-gradient-to-r from-[#E17726] to-[#2E1F14] text-white text-xs font-bold tracking-wider shadow-lg"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>DONATE TO JIVADAYA</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

