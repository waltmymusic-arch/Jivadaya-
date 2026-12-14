import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BOOKS_DATA } from '../data/books';
import { Book } from '../types';
import {
  ShoppingBag,
  Eye,
  Star,
  BookOpen,
  Search,
  Heart,
  Sparkles,
  Check,
  ChevronDown,
  ArrowUpDown,
  ArrowRight,
  Filter,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Sliders,
  Globe,
  Bookmark,
  User,
  Building2
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { getBookRatingStats } from '../utils/reviewsManager';
import { cartAnimationManager } from '../utils/cartAnimationManager';
import { getStoredBooks, BOOKS_CHANGED_EVENT } from '../utils/booksManager';
import { useContent } from '../utils/siteContent';
import { GiveRatingModal } from './GiveRatingModal';
import { BookCardImageSlider } from './BookCardImageSlider';

interface FeaturedBooksProps {
  onOpenBookDetail: (bookId: string) => void;
  onAddToCart: (book: Book, dedicationName?: string, origin?: React.MouseEvent | any) => void;
  onBuyNow?: (book: Book, origin?: React.MouseEvent | any) => void;
  currency: string;
  isHomePage?: boolean;
  initialCategory?: string;
  onNavigateToStore?: (category?: string) => void;
  customBooks?: Book[];
}

type SortOption = 'featured' | 'bestsellers' | 'rating' | 'price-high' | 'price-low' | 'alphabetical';
export type LanguageFilter = 'all' | 'english' | 'hindi' | 'sanskrit' | 'tamil' | 'bengali' | 'gujarati' | 'marathi' | 'telugu';
export type BookTypeFilter = 'all' | 'small' | 'medium' | 'big' | 'maha-big';

export interface LanguageOption {
  id: LanguageFilter;
  label: string;
  native: string;
}

export interface BookTypeOption {
  id: BookTypeFilter;
  label: string;
  description: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'all', label: 'All Languages', native: 'All' },
  { id: 'english', label: 'English', native: 'English' },
  { id: 'hindi', label: 'Hindi', native: 'हिन्दी' },
  { id: 'sanskrit', label: 'Sanskrit', native: 'संस्कृत' },
  { id: 'tamil', label: 'Tamil', native: 'தமிழ்' },
  { id: 'bengali', label: 'Bengali', native: 'বাংলা' },
  { id: 'gujarati', label: 'Gujarati', native: 'ગુજરાતી' },
  { id: 'marathi', label: 'Marathi', native: 'मराठी' },
  { id: 'telugu', label: 'Telugu', native: 'తెలుగు' },
];

export const BOOK_TYPE_OPTIONS: BookTypeOption[] = [
  { id: 'all', label: 'All Book Types', description: 'All sizes' },
  { id: 'small', label: 'Small Book', description: '< 150 pages' },
  { id: 'medium', label: 'Medium Book', description: '150 – 350 pages' },
  { id: 'big', label: 'Big Book', description: '350 – 650 pages' },
  { id: 'maha-big', label: 'Maha Big Book', description: '650+ pages / Epics' },
];

export const getBookType = (book: Book): 'small' | 'medium' | 'big' | 'maha-big' => {
  if (book.bookType) return book.bookType;
  if (book.pages >= 650) return 'maha-big';
  if (book.pages >= 350) return 'big';
  if (book.pages >= 150) return 'medium';
  return 'small';
};

export const bookMatchesBookType = (book: Book, filter: BookTypeFilter): boolean => {
  if (filter === 'all') return true;
  return getBookType(book) === filter;
};

export const bookSupportsLanguage = (book: Book, langId: LanguageFilter): boolean => {
  if (langId === 'all') return true;
  if (book.languages && book.languages.length > 0) {
    return book.languages.map((l) => l.toLowerCase()).includes(langId.toLowerCase());
  }
  const langLower = (book.language || '').toLowerCase();
  const tagsLower = (book.tags || []).map((t) => t.toLowerCase());

  if (langId === 'english') {
    return true; // All editions have English access/translation
  }
  if (langId === 'sanskrit') {
    return (
      langLower.includes('sanskrit') ||
      tagsLower.includes('sanskrit') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'upanishads-gateway-to-light',
        'nectar-of-devotion',
        'sri-isopanisad',
        'narada-bhakti-sutra',
        'brahma-samhita',
        'sri-brahma-samhita',
        'mukunda-mala-stotra',
        'jaiva-dharma',
        'jaiva-dharma-vedic-soul',
        'ramayana-the-eternal-epic',
        'ramayana-illustrated-epic',
        'the-nectar-of-instruction',
        'nectar-of-instruction',
        'light-of-the-upanishads',
        'peace-formula-and-raja-vidya',
      ].includes(book.id)
    );
  }
  if (langId === 'hindi') {
    return (
      langLower.includes('hindi') ||
      tagsLower.includes('hindi') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'science-of-self-realization',
        'compassion-to-all-living-beings',
        'mindful-meditation-and-mantra',
        'tales-of-wisdom-for-children',
        'krishna-the-supreme-personality',
        'ramayana-the-eternal-epic',
        'ramayana-illustrated-epic',
        'the-higher-taste-cookbook',
        'ahimsa-the-higher-taste',
        'beyond-birth-and-death',
        'the-perfection-of-yoga',
        'perfection-of-yoga',
        'dhruva-and-prahlada-tales',
        'stories-of-dhruva-and-prahlada',
        'light-of-the-upanishads',
        'nectar-of-devotion',
        'sri-isopanisad',
        'raja-vidya-king-of-knowledge',
        'peace-formula-and-raja-vidya',
        'teachings-of-queen-kunti',
        'teachings-of-lord-kapila',
        'life-comes-from-life',
        'easy-journey-to-other-planets',
        'chaitanya-charitamrita-adi-lila',
        'narada-bhakti-sutra',
        'eco-dharma-sacred-earth',
        'nectar-of-instruction',
        'sri-brahma-samhita',
        'mukunda-mala-stotra',
        'jaiva-dharma-vedic-soul',
      ].includes(book.id)
    );
  }
  if (langId === 'tamil') {
    return (
      langLower.includes('tamil') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'science-of-self-realization',
        'krishna-the-supreme-personality',
        'ramayana-the-eternal-epic',
        'ramayana-illustrated-epic',
        'mindful-meditation-and-mantra',
        'tales-of-wisdom-for-children',
        'beyond-birth-and-death',
        'the-perfection-of-yoga',
        'perfection-of-yoga',
        'sri-isopanisad',
        'dhruva-and-prahlada-tales',
        'stories-of-dhruva-and-prahlada',
        'raja-vidya-king-of-knowledge',
        'peace-formula-and-raja-vidya',
        'mukunda-mala-stotra',
        'nectar-of-instruction',
      ].includes(book.id)
    );
  }
  if (langId === 'bengali') {
    return (
      langLower.includes('bengali') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'sri-chaitanya-charitamrita-adi',
        'chaitanya-charitamrita-adi-lila',
        'jaiva-dharma',
        'jaiva-dharma-vedic-soul',
        'krishna-the-supreme-personality',
        'nectar-of-devotion',
        'ramayana-the-eternal-epic',
        'ramayana-illustrated-epic',
        'brahma-samhita',
        'sri-brahma-samhita',
        'tales-of-wisdom-for-children',
        'beyond-birth-and-death',
        'teachings-of-queen-kunti',
        'nectar-of-instruction',
      ].includes(book.id)
    );
  }
  if (langId === 'gujarati') {
    return (
      langLower.includes('gujarati') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'science-of-self-realization',
        'compassion-to-all-living-beings',
        'the-higher-taste-cookbook',
        'ahimsa-the-higher-taste',
        'beyond-birth-and-death',
        'krishna-the-supreme-personality',
        'the-perfection-of-yoga',
        'perfection-of-yoga',
        'tales-of-wisdom-for-children',
        'sri-isopanisad',
        'teachings-of-lord-kapila',
        'peace-formula-and-raja-vidya',
        'stories-of-dhruva-and-prahlada',
      ].includes(book.id)
    );
  }
  if (langId === 'marathi') {
    return (
      langLower.includes('marathi') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'science-of-self-realization',
        'compassion-to-all-living-beings',
        'the-higher-taste-cookbook',
        'ahimsa-the-higher-taste',
        'beyond-birth-and-death',
        'the-perfection-of-yoga',
        'perfection-of-yoga',
        'tales-of-wisdom-for-children',
        'ramayana-the-eternal-epic',
        'ramayana-illustrated-epic',
        'life-comes-from-life',
        'teachings-of-queen-kunti',
      ].includes(book.id)
    );
  }
  if (langId === 'telugu') {
    return (
      langLower.includes('telugu') ||
      [
        'gita-as-it-is',
        'srimad-bhagavatam-vol1',
        'krishna-the-supreme-personality',
        'ramayana-the-eternal-epic',
        'ramayana-illustrated-epic',
        'mindful-meditation-and-mantra',
        'the-perfection-of-yoga',
        'perfection-of-yoga',
        'beyond-birth-and-death',
        'dhruva-and-prahlada-tales',
        'stories-of-dhruva-and-prahlada',
        'raja-vidya-king-of-knowledge',
        'peace-formula-and-raja-vidya',
        'light-of-the-upanishads',
        'nectar-of-instruction',
      ].includes(book.id)
    );
  }
  return false;
};

const MIN_PRICE_LIMIT = 5;
const MAX_PRICE_LIMIT = 35;

export const FeaturedBooks: React.FC<FeaturedBooksProps> = ({
  onOpenBookDetail,
  onAddToCart,
  onBuyNow,
  currency,
  isHomePage = false,
  initialCategory = 'All',
  onNavigateToStore,
  customBooks,
}) => {
  // Live catalog synchronized with Admin Panel storage
  const [liveCatalog, setLiveCatalog] = useState<Book[]>(() => {
    return customBooks && customBooks.length > 0
      ? customBooks
      : typeof window !== 'undefined'
      ? getStoredBooks()
      : BOOKS_DATA;
  });

  // Book IDs with horizontal / landscape ("slanting") cover artwork that do not fit the vertical standing carousel
  const SLANTING_LANDSCAPE_BOOK_IDS = new Set([
    'easy-journey-to-other-planets',
    'narada-bhakti-sutra',
    'peace-formula-and-raja-vidya',
    'eco-dharma-sacred-earth',
    'mukunda-mala-stotra',
  ]);

  // Continuous moving books marquee (Right to Left, matching gopalkrishnagoswami.com/books)
  // Only standing (vertical portrait) books are included; all horizontal/slanting books are excluded
  const baseMarqueeBooks = useMemo(() => {
    return (liveCatalog || BOOKS_DATA).filter(
      (b) => Boolean(b.coverImage) && !SLANTING_LANDSCAPE_BOOK_IDS.has(b.id)
    );
  }, [liveCatalog]);

  const MARQUEE_QUANTITY = 40;
  const MARQUEE_DURATION = 65; // seconds, matching gopalkrishnagoswami.com/books

  const marqueeItems = useMemo(() => {
    if (!baseMarqueeBooks.length) return [];
    const items: (Book & { marqueeKey: string; pos: number; animDelay: string })[] = [];
    for (let i = 0; i < MARQUEE_QUANTITY; i++) {
      const book = baseMarqueeBooks[i % baseMarqueeBooks.length];
      const delay = `${((MARQUEE_DURATION / MARQUEE_QUANTITY) * i - MARQUEE_DURATION).toFixed(4)}s`;
      items.push({
        ...book,
        marqueeKey: `marquee-gkg-${book.id}-${i}`,
        pos: i + 1,
        animDelay: delay,
      });
    }
    return items;
  }, [baseMarqueeBooks]);

  useEffect(() => {
    if (customBooks && customBooks.length > 0) {
      setLiveCatalog(customBooks);
      return;
    }
    const syncBooks = () => {
      setLiveCatalog(getStoredBooks());
    };
    syncBooks();
    window.addEventListener(BOOKS_CHANGED_EVENT, syncBooks);
    return () => window.removeEventListener(BOOKS_CHANGED_EVENT, syncBooks);
  }, [customBooks]);

  // Category state
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Search & AI states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [aiQuery, setAiQuery] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  // Sorting state (kept as it is)
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  // Shop Sidebar Filter states (Jivadaya Interactive Price Range Slider)
  const [priceRange, setPriceRange] = useState<[number, number]>([MIN_PRICE_LIMIT, MAX_PRICE_LIMIT]);
  const [selectedLanguages, setSelectedLanguages] = useState<LanguageFilter[]>([]);
  const [selectedBookTypes, setSelectedBookTypes] = useState<BookTypeFilter[]>([]);
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [authorDropdownOpen, setAuthorDropdownOpen] = useState<boolean>(false);
  const [authorSearchQuery, setAuthorSearchQuery] = useState<string>('');
  const [selectedPublishers, setSelectedPublishers] = useState<string[]>([]);
  const [publisherDropdownOpen, setPublisherDropdownOpen] = useState<boolean>(false);
  const [publisherSearchQuery, setPublisherSearchQuery] = useState<string>('');
  const [onlyBestsellers, setOnlyBestsellers] = useState<boolean>(false);
  const [onlyWithPdf, setOnlyWithPdf] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Independent sidebar wheel scroll isolation:
  // When hovering anywhere on the sidebar, only the sidebar filters scroll internally (never scrolls window or books)
  const sidebarAsideRef = useRef<HTMLElement>(null);
  const sidebarScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const asideEl = sidebarAsideRef.current;
    const scrollEl = sidebarScrollRef.current;
    if (!asideEl || !scrollEl) return;

    const handleWheel = (e: WheelEvent) => {
      // Scroll sidebar content internally with 1:1 wheel delta
      scrollEl.scrollTop += e.deltaY;
      // Prevent wheel event from bubbling to window so products page never moves while hovering on sidebar
      e.preventDefault();
      e.stopPropagation();
    };

    asideEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => asideEl.removeEventListener('wheel', handleWheel);
  }, []);

  // Pagination state (5 rows × 3 books = 15 books per page)
  const BOOKS_PER_PAGE = 15;
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Wishlist & Reviews Modal
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [ratingModalBook, setRatingModalBook] = useState<Book | null>(null);
  const [, setRatingsVersion] = useState<number>(0);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const authorDropdownRef = useRef<HTMLDivElement>(null);
  const publisherDropdownRef = useRef<HTMLDivElement>(null);

  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  // Sync with navbar visibility and scroll direction
  useEffect(() => {
    const handleNavVisibility = (e: Event) => {
      const customEvent = e as CustomEvent<{ isVisible?: boolean }>;
      if (customEvent.detail && typeof customEvent.detail.isVisible === 'boolean') {
        setIsHeaderVisible(customEvent.detail.isVisible);
      }
    };

    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 50) {
        setIsHeaderVisible(true);
      } else {
        if (currentScrollY < lastScrollY - 6) {
          setIsHeaderVisible(true);
        } else if (currentScrollY > lastScrollY + 6) {
          setIsHeaderVisible(false);
        }
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('jivadaya_navbar_visibility', handleNavVisibility);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('jivadaya_navbar_visibility', handleNavVisibility);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Listen to reviews updates
  useEffect(() => {
    const handleUpdate = () => {
      setRatingsVersion((v) => v + 1);
    };
    window.addEventListener('jivadaya_reviews_updated', handleUpdate);
    return () => window.removeEventListener('jivadaya_reviews_updated', handleUpdate);
  }, []);

  // Close sort dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setSortDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close author dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (authorDropdownRef.current && !authorDropdownRef.current.contains(event.target as Node)) {
        setAuthorDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close publisher dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (publisherDropdownRef.current && !publisherDropdownRef.current.contains(event.target as Node)) {
        setPublisherDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Load wishlist from localStorage & sync with external updates
  useEffect(() => {
    const syncWishlist = () => {
      try {
        const stored = localStorage.getItem('jivadaya_wishlist');
        if (stored) setWishlistIds(JSON.parse(stored));
      } catch (e) {}
    };

    syncWishlist();
    window.addEventListener('jivadaya_wishlist_updated', syncWishlist);
    return () => window.removeEventListener('jivadaya_wishlist_updated', syncWishlist);
  }, []);

  // Reset page to 1 whenever any filter or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, sortBy, priceRange, selectedLanguages, selectedBookTypes, selectedAuthors, selectedPublishers, onlyBestsellers, onlyWithPdf]);

  const toggleWishlist = (bookId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playPageTurnSound();
    let updated: string[];
    const isAdding = !wishlistIds.includes(bookId);

    if (!isAdding) {
      updated = wishlistIds.filter((id) => id !== bookId);
    } else {
      updated = [...wishlistIds, bookId];
      const targetBook = booksWithDynamicStats.find((b) => b.id === bookId) || liveCatalog.find((b) => b.id === bookId);
      if (targetBook) {
        cartAnimationManager.triggerFlyToLibrary(targetBook, e);
      }
    }
    setWishlistIds(updated);
    try {
      localStorage.setItem('jivadaya_wishlist', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('jivadaya_wishlist_updated'));
    } catch (e) {}
  };

  const handleAiSeek = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    playSingingBowlSound();
    setAiLoading(true);
    setAiResponse(null);

    try {
      const res = await fetch('/api/wisdom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `Recommend books or explain wisdom for: ${aiQuery}`,
          context: 'Sacred Literature Bookstore Search',
        }),
      });
      const data = await res.json();
      setAiResponse(data.answer || 'Eternal light guides every sincere seeker of wisdom.');
      setSearchQuery(aiQuery);
    } catch (err) {
      setAiResponse('Wisdom shines in the quiet mind. Try exploring our ancient classics below.');
    } finally {
      setAiLoading(false);
    }
  };

  // category tabs: managed in the admin (Book categories), with the built-in list as fallback
  const remoteCategories = useContent<any>('categories', []);
  const categories = [
    'All',
    ...(remoteCategories.length
      ? remoteCategories.map((c: any) => String(c.name))
      : ['Ancient Classics', 'Philosophy', 'Compassion & Veganism', 'Meditation', 'Children & Youth']),
  ];

  const sortOptions: { id: SortOption; label: string }[] = [
    { id: 'featured', label: 'Featured' },
    { id: 'bestsellers', label: 'Bestsellers' },
    { id: 'rating', label: 'Highest Reader Rating' },
    { id: 'price-high', label: 'Price: High to Low' },
    { id: 'price-low', label: 'Price: Low to High' },
    { id: 'alphabetical', label: 'Alphabetical (A-Z)' },
  ];

  const collections = [
    { title: 'Bhagavad Gita Series', count: '10+ Editions', category: 'Ancient Classics', bg: 'from-amber-950 to-stone-900' },
    { title: 'Srimad Bhagavatam', count: '12 Cantos', category: 'Ancient Classics', bg: 'from-stone-900 to-amber-900' },
    { title: 'Beginner Collection', count: 'Essential Philosophy', category: 'Philosophy', bg: 'from-amber-900 to-yellow-950' },
    { title: 'Children & Youth', count: 'Illustrated Parables', category: 'Children & Youth', bg: 'from-amber-800 to-amber-950' },
  ];

  // Process books with dynamic rating stats
  const booksWithDynamicStats = liveCatalog.map((b) => {
    const stats = getBookRatingStats(b.id, b.rating, b.reviewsCount);
    return {
      ...b,
      rating: stats.rating,
      reviewsCount: stats.reviewsCount,
    };
  });

  // Calculate live count per category
  const categoryCounts = categories.reduce((acc, cat) => {
    if (cat === 'All') {
      acc[cat] = booksWithDynamicStats.length;
    } else {
      acc[cat] = booksWithDynamicStats.filter((b) => b.category === cat).length;
    }
    return acc;
  }, {} as Record<string, number>);

  // Calculate live count per language
  const languageCounts = LANGUAGE_OPTIONS.reduce((acc, lang) => {
    if (lang.id === 'all') {
      acc[lang.id] = booksWithDynamicStats.length;
    } else {
      acc[lang.id] = booksWithDynamicStats.filter((b) => bookSupportsLanguage(b, lang.id)).length;
    }
    return acc;
  }, {} as Record<string, number>);

  // Calculate live count per book type (Small, Medium, Big, Maha Big)
  const bookTypeCounts = BOOK_TYPE_OPTIONS.reduce((acc, type) => {
    if (type.id === 'all') {
      acc[type.id] = booksWithDynamicStats.length;
    } else {
      acc[type.id] = booksWithDynamicStats.filter((b) => bookMatchesBookType(b, type.id)).length;
    }
    return acc;
  }, {} as Record<string, number>);

  // Helper to determine accurate publisher for any book
  const getBookPublisher = (book: Book): string => {
    if (book.publisher) return book.publisher;
    if (
      book.id === 'compassion-to-all-living-beings' ||
      book.id === 'science-of-self-realization' ||
      book.id === 'ahimsa-the-higher-taste' ||
      book.id === 'eco-dharma-sacred-earth'
    ) {
      return 'Jivadaya Publications';
    }
    if (book.id === 'tales-of-wisdom-for-children' || book.id === 'stories-of-dhruva-and-prahlada') {
      return 'Bhakti Kids International';
    }
    if (book.id === 'mindful-meditation-and-mantra') {
      return 'Sacred Sound Foundation';
    }
    if (book.id === 'light-of-the-upanishads') {
      return 'Oxford Indology Press';
    }
    if (book.id === 'ramayana-illustrated-epic') {
      return 'Gita Press Gorakhpur';
    }
    if (book.id === 'life-comes-from-life') {
      return 'Bhaktivedanta Institute';
    }
    return 'The Bhaktivedanta Book Trust (BBT)';
  };

  // Calculate live authors list and count per author
  const authorsData = useMemo(() => {
    const counts: Record<string, number> = {};
    booksWithDynamicStats.forEach((b) => {
      if (b.author) {
        counts[b.author] = (counts[b.author] || 0) + 1;
      }
    });
    const unique = Object.keys(counts).sort((a, b) => {
      if (a.includes('Prabhupada')) return -1;
      if (b.includes('Prabhupada')) return 1;
      return a.localeCompare(b);
    });
    return {
      allCount: booksWithDynamicStats.length,
      authors: unique,
      counts,
    };
  }, [booksWithDynamicStats]);

  // Calculate live publishers list and count per publisher
  const publishersData = useMemo(() => {
    const counts: Record<string, number> = {};
    booksWithDynamicStats.forEach((b) => {
      const pub = getBookPublisher(b);
      counts[pub] = (counts[pub] || 0) + 1;
    });
    const unique = Object.keys(counts).sort((a, b) => {
      if (a.includes('Bhaktivedanta Book Trust')) return -1;
      if (b.includes('Bhaktivedanta Book Trust')) return 1;
      return a.localeCompare(b);
    });
    return {
      allCount: booksWithDynamicStats.length,
      publishers: unique,
      counts,
    };
  }, [booksWithDynamicStats]);

  // Check if custom price range is applied
  const isPriceFiltered = priceRange[0] > MIN_PRICE_LIMIT || priceRange[1] < MAX_PRICE_LIMIT;

  // Count active filters (for badge and reset)
  const activeFiltersCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (isPriceFiltered ? 1 : 0) +
    (selectedLanguages.length > 0 ? selectedLanguages.length : 0) +
    (selectedBookTypes.length > 0 ? selectedBookTypes.length : 0) +
    (selectedAuthors.length > 0 ? selectedAuthors.length : 0) +
    (selectedPublishers.length > 0 ? selectedPublishers.length : 0) +
    (onlyBestsellers ? 1 : 0) +
    (onlyWithPdf ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetAllFilters = () => {
    playPageTurnSound();
    setSelectedCategory('All');
    setPriceRange([MIN_PRICE_LIMIT, MAX_PRICE_LIMIT]);
    setSelectedLanguages([]);
    setSelectedBookTypes([]);
    setSelectedAuthors([]);
    setAuthorSearchQuery('');
    setSelectedPublishers([]);
    setPublisherSearchQuery('');
    setOnlyBestsellers(false);
    setOnlyWithPdf(false);
    setSearchQuery('');
    setCurrentPage(1);
  };

  // Comprehensive Filtering Logic
  let filtered = booksWithDynamicStats.filter((b) => {
    // Category match
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;

    // Search query match (comprehensive across title, author, tags, subtitle, description, ISBN)
    const matchesSearch =
      !searchQuery.trim() ||
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (b.subtitle && b.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (b.description && b.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (b.isbn && b.isbn.toLowerCase().includes(searchQuery.toLowerCase()));

    // Price range match (exact numeric boundaries)
    const matchesPrice = !isPriceFiltered || (b.price >= priceRange[0] && b.price <= priceRange[1]);

    // Language / Edition multi-select match (if any selected, book must support at least one of the selected languages)
    const matchesLanguage =
      selectedLanguages.length === 0 ||
      selectedLanguages.some((langId) => bookSupportsLanguage(b, langId));

    // Book Type multi-select match (Small, Medium, Big, Maha Big)
    const matchesBookType =
      selectedBookTypes.length === 0 ||
      selectedBookTypes.some((typeId) => bookMatchesBookType(b, typeId));

    // Author multi-select match
    const matchesAuthor =
      selectedAuthors.length === 0 ||
      selectedAuthors.includes(b.author);

    // Publisher multi-select match
    const matchesPublisher =
      selectedPublishers.length === 0 ||
      selectedPublishers.includes(getBookPublisher(b));

    // Bestseller toggle match
    const matchesBestseller = !onlyBestsellers || b.bestseller;

    // PDF toggle match
    const matchesPdf = !onlyWithPdf || b.downloadablePdf;

    return matchesCategory && matchesSearch && matchesPrice && matchesLanguage && matchesBookType && matchesAuthor && matchesPublisher && matchesBestseller && matchesPdf;
  });

  // Sorting Logic (Preserved exactly as is)
  if (sortBy === 'bestsellers') {
    filtered.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'alphabetical') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'featured') {
    filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  // Pagination calculation (5 rows × 3 columns = 15 books per page)
  const totalBooks = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalBooks / BOOKS_PER_PAGE));
  const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
  const paginatedBooks = isHomePage
    ? filtered.slice(0, 8)
    : filtered.slice(startIndex, startIndex + BOOKS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    playPageTurnSound();
    setCurrentPage(page);
    const targetElement = document.getElementById('catalog-search-bar') || document.getElementById('shop-catalog-top') || document.getElementById('store-grid');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Reusable Sidebar Filter Content (for Desktop and Mobile Drawer)
  const renderSidebarFilters = () => (
    <div className="space-y-6">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200">
        <div className="flex items-center space-x-2.5">
          <Filter className="w-5 h-5 text-[#E17726]" />
          <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2E1F14]">Filter By</h3>
          {activeFiltersCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#E17726] text-white text-xs font-bold">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={resetAllFilters}
            className="text-xs sm:text-sm font-semibold text-[#E17726] hover:text-amber-800 flex items-center space-x-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* 1. Language Filter Section (Multi-Select Checkboxes) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs sm:text-sm font-cinzel font-bold text-stone-900 uppercase tracking-wider flex items-center space-x-1.5">
            <Globe className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Languages</span>
            {selectedLanguages.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#E17726] text-white text-[10px] font-bold font-sans">
                {selectedLanguages.length}
              </span>
            )}
          </h4>
          {selectedLanguages.length > 0 && (
            <button
              onClick={() => {
                playPageTurnSound();
                setSelectedLanguages([]);
              }}
              className="text-xs text-[#E17726] hover:text-amber-800 font-bold hover:underline cursor-pointer font-outfit"
            >
              Clear
            </button>
          )}
        </div>

        <div className="space-y-0.5 select-none">
          {LANGUAGE_OPTIONS.map((lang) => {
            const isAllOption = lang.id === 'all';
            const isSelected = isAllOption
              ? selectedLanguages.length === 0
              : selectedLanguages.includes(lang.id);
            const count = languageCounts[lang.id] || 0;

            const handleToggleLanguage = () => {
              playPageTurnSound();
              if (isAllOption) {
                // Clicking 'All' resets multi-selection
                setSelectedLanguages([]);
              } else {
                setSelectedLanguages((prev) => {
                  if (prev.includes(lang.id)) {
                    return prev.filter((id) => id !== lang.id);
                  } else {
                    return [...prev, lang.id];
                  }
                });
              }
              setCurrentPage(1);
            };

            return (
              <button
                key={lang.id}
                type="button"
                onClick={handleToggleLanguage}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all text-left cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white font-bold shadow-xs'
                    : 'text-stone-700 hover:bg-amber-50/70 hover:text-[#E17726]'
                }`}
              >
                <div className="flex items-center space-x-2 truncate">
                  {/* Multi-select square checkbox */}
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'border-white bg-white text-[#E17726]'
                        : 'border-stone-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className={`w-3 h-3 stroke-[3] transition-transform ${isSelected ? 'scale-100' : 'scale-0'}`} />
                  </div>
                  <span className="truncate">{lang.label}</span>
                  {!isAllOption && (
                    <span
                      className={`text-[11px] font-normal shrink-0 ${
                        isSelected ? 'text-amber-100' : 'text-stone-400'
                      }`}
                    >
                      ({lang.native})
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-semibold shrink-0 ml-1.5 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Book Type Filter Section (Multi-Select Checkboxes) */}
      <div className="space-y-2 pt-2.5 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <h4 className="text-xs sm:text-sm font-cinzel font-bold text-stone-900 uppercase tracking-wider flex items-center space-x-1.5">
            <Bookmark className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Book Type</span>
            {selectedBookTypes.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#E17726] text-white text-[10px] font-bold font-sans">
                {selectedBookTypes.length}
              </span>
            )}
          </h4>
          {selectedBookTypes.length > 0 && (
            <button
              onClick={() => {
                playPageTurnSound();
                setSelectedBookTypes([]);
              }}
              className="text-xs text-[#E17726] hover:text-amber-800 font-bold hover:underline cursor-pointer font-outfit"
            >
              Clear
            </button>
          )}
        </div>

        <div className="space-y-0.5 select-none">
          {BOOK_TYPE_OPTIONS.map((type) => {
            const isAllOption = type.id === 'all';
            const isSelected = isAllOption
              ? selectedBookTypes.length === 0
              : selectedBookTypes.includes(type.id);
            const count = bookTypeCounts[type.id] || 0;

            const handleToggleBookType = () => {
              playPageTurnSound();
              if (isAllOption) {
                setSelectedBookTypes([]);
              } else {
                setSelectedBookTypes((prev) => {
                  if (prev.includes(type.id)) {
                    return prev.filter((id) => id !== type.id);
                  } else {
                    return [...prev, type.id];
                  }
                });
              }
              setCurrentPage(1);
            };

            return (
              <button
                key={type.id}
                type="button"
                onClick={handleToggleBookType}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all text-left cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white font-bold shadow-xs'
                    : 'text-stone-700 hover:bg-amber-50/70 hover:text-[#E17726]'
                }`}
              >
                <div className="flex items-center space-x-2 truncate">
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'border-white bg-white text-[#E17726]'
                        : 'border-stone-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className={`w-3 h-3 stroke-[3] transition-transform ${isSelected ? 'scale-100' : 'scale-0'}`} />
                  </div>
                  <span className="truncate">{type.label}</span>
                  {!isAllOption && (
                    <span
                      className={`text-[11px] font-normal shrink-0 ${
                        isSelected ? 'text-amber-100' : 'text-stone-400'
                      }`}
                    >
                      ({type.description})
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-semibold shrink-0 ml-1.5 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Author Filter Section (Dropdown / Collapsible) */}
      <div className="space-y-2 pt-2.5 border-t border-stone-100" ref={authorDropdownRef}>
        <div className="flex items-center justify-between">
          <h4 className="text-xs sm:text-sm font-cinzel font-bold text-stone-900 uppercase tracking-wider flex items-center space-x-1.5">
            <User className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Author</span>
            {selectedAuthors.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#E17726] text-white text-[10px] font-bold font-sans">
                {selectedAuthors.length}
              </span>
            )}
          </h4>
          {selectedAuthors.length > 0 && (
            <button
              onClick={() => {
                playPageTurnSound();
                setSelectedAuthors([]);
                setCurrentPage(1);
              }}
              className="text-xs text-[#E17726] hover:text-amber-800 font-bold hover:underline cursor-pointer font-outfit"
            >
              Clear
            </button>
          )}
        </div>

        {/* Dropdown Toggle Trigger Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setAuthorDropdownOpen(!authorDropdownOpen)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium font-outfit transition-all text-left cursor-pointer ${
              authorDropdownOpen
                ? 'border-[#E17726] bg-amber-50/60 ring-2 ring-[#E17726]/20'
                : selectedAuthors.length > 0
                ? 'border-[#E17726] bg-amber-50/40 text-stone-900 font-bold'
                : 'border-stone-200 bg-stone-50/80 text-stone-700 hover:bg-stone-100 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center space-x-2 truncate">
              <User className={`w-4 h-4 shrink-0 ${selectedAuthors.length > 0 ? 'text-[#E17726]' : 'text-stone-400'}`} />
              <span className="truncate">
                {selectedAuthors.length === 0
                  ? 'All Authors / Sages'
                  : selectedAuthors.length === 1
                  ? selectedAuthors[0]
                  : `${selectedAuthors.length} Authors Selected`}
              </span>
            </div>
            <div className="flex items-center space-x-1.5 shrink-0 ml-2">
              <span className="text-xs px-2 py-0.5 rounded-md bg-stone-200/70 text-stone-600 font-semibold font-outfit tabular-nums">
                {selectedAuthors.length === 0
                  ? authorsData.allCount
                  : selectedAuthors.reduce((acc, a) => acc + (authorsData.counts[a] || 0), 0)}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-200 ${
                  authorDropdownOpen ? 'rotate-180 text-[#E17726]' : ''
                }`}
              />
            </div>
          </button>

          {/* Collapsible / Dropdown Content List */}
          <AnimatePresence>
            {authorDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.98 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="mt-2 p-2 bg-white rounded-xl border border-stone-200 shadow-md space-y-1.5 z-30"
              >
                {/* Search input for authors */}
                <div className="relative mb-1">
                  <Search className="w-3 h-3 text-stone-400 absolute left-2.5 top-2.5 pointer-events-none" />
                  <input
                    type="text"
                    value={authorSearchQuery}
                    onChange={(e) => setAuthorSearchQuery(e.target.value)}
                    placeholder="Search author..."
                    className="w-full pl-7 pr-6 py-1.5 text-[11px] rounded-lg bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#E17726] text-stone-800 placeholder-stone-400"
                  />
                  {authorSearchQuery && (
                    <button
                      onClick={() => setAuthorSearchQuery('')}
                      className="absolute right-2 top-2 text-stone-400 hover:text-stone-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Author Options List */}
                <div className="max-h-52 overflow-y-auto space-y-1 pr-1 select-none custom-scrollbar">
                  {/* All Authors Option */}
                  {(!authorSearchQuery.trim() || 'all authors'.includes(authorSearchQuery.toLowerCase())) && (
                    <button
                      key="all-authors"
                      type="button"
                      onClick={() => {
                        playPageTurnSound();
                        setSelectedAuthors([]);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer ${
                        selectedAuthors.length === 0
                          ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white font-bold shadow-2xs'
                          : 'text-stone-700 hover:bg-amber-50 hover:text-[#E17726]'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            selectedAuthors.length === 0
                              ? 'border-white bg-white text-[#E17726]'
                              : 'border-stone-300 bg-white text-transparent'
                          }`}
                        >
                          <Check className={`w-3 h-3 stroke-[3] transition-transform ${selectedAuthors.length === 0 ? 'scale-100' : 'scale-0'}`} />
                        </div>
                        <span className="truncate">All Authors</span>
                      </div>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold shrink-0 ml-1.5 ${
                          selectedAuthors.length === 0 ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                        }`}
                      >
                        {authorsData.allCount}
                      </span>
                    </button>
                  )}

                  {/* Filtered authors */}
                  {authorsData.authors
                    .filter((author) =>
                      !authorSearchQuery.trim() || author.toLowerCase().includes(authorSearchQuery.toLowerCase())
                    )
                    .map((author) => {
                      const isSelected = selectedAuthors.includes(author);
                      const count = authorsData.counts[author] || 0;
                      return (
                        <button
                          key={author}
                          type="button"
                          onClick={() => {
                            playPageTurnSound();
                            setSelectedAuthors((prev) =>
                              prev.includes(author)
                                ? prev.filter((a) => a !== author)
                                : [...prev, author]
                            );
                            setCurrentPage(1);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white font-bold shadow-2xs'
                              : 'text-stone-700 hover:bg-amber-50 hover:text-[#E17726]'
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <div
                              className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'border-white bg-white text-[#E17726]'
                                  : 'border-stone-300 bg-white text-transparent'
                              }`}
                            >
                              <Check className={`w-3 h-3 stroke-[3] transition-transform ${isSelected ? 'scale-100' : 'scale-0'}`} />
                            </div>
                            <span className="truncate" title={author}>{author}</span>
                          </div>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold shrink-0 ml-1.5 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 4. Publisher Filter Section (Dropdown / Collapsible) */}
      <div className="space-y-2 pt-2.5 border-t border-stone-100" ref={publisherDropdownRef}>
        <div className="flex items-center justify-between">
          <h4 className="text-xs sm:text-sm font-cinzel font-bold text-stone-900 uppercase tracking-wider flex items-center space-x-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#E17726]" />
            <span>Publisher</span>
            {selectedPublishers.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#E17726] text-white text-[10px] font-bold font-sans">
                {selectedPublishers.length}
              </span>
            )}
          </h4>
          {selectedPublishers.length > 0 && (
            <button
              onClick={() => {
                playPageTurnSound();
                setSelectedPublishers([]);
                setCurrentPage(1);
              }}
              className="text-xs text-[#E17726] hover:text-amber-800 font-bold hover:underline cursor-pointer font-outfit"
            >
              Clear
            </button>
          )}
        </div>

        {/* Dropdown Toggle Trigger Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setPublisherDropdownOpen(!publisherDropdownOpen)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium font-outfit transition-all text-left cursor-pointer ${
              publisherDropdownOpen
                ? 'border-[#E17726] bg-amber-50/60 ring-2 ring-[#E17726]/20'
                : selectedPublishers.length > 0
                ? 'border-[#E17726] bg-amber-50/40 text-stone-900 font-bold'
                : 'border-stone-200 bg-stone-50/80 text-stone-700 hover:bg-stone-100 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center space-x-2 truncate">
              <Building2 className={`w-4 h-4 shrink-0 ${selectedPublishers.length > 0 ? 'text-[#E17726]' : 'text-stone-400'}`} />
              <span className="truncate">
                {selectedPublishers.length === 0
                  ? 'All Publishers / Houses'
                  : selectedPublishers.length === 1
                  ? selectedPublishers[0]
                  : `${selectedPublishers.length} Publishers Selected`}
              </span>
            </div>
            <div className="flex items-center space-x-1.5 shrink-0 ml-2">
              <span className="text-xs px-2 py-0.5 rounded-md bg-stone-200/70 text-stone-600 font-semibold font-outfit tabular-nums">
                {selectedPublishers.length === 0
                  ? publishersData.allCount
                  : selectedPublishers.reduce((acc, p) => acc + (publishersData.counts[p] || 0), 0)}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-200 ${
                  publisherDropdownOpen ? 'rotate-180 text-[#E17726]' : ''
                }`}
              />
            </div>
          </button>

          {/* Collapsible / Dropdown Content List */}
          <AnimatePresence>
            {publisherDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.98 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="mt-2 p-2 bg-white rounded-xl border border-stone-200 shadow-md space-y-1.5 z-30"
              >
                {/* Search input for publishers */}
                <div className="relative mb-1">
                  <Search className="w-3 h-3 text-stone-400 absolute left-2.5 top-2.5 pointer-events-none" />
                  <input
                    type="text"
                    value={publisherSearchQuery}
                    onChange={(e) => setPublisherSearchQuery(e.target.value)}
                    placeholder="Search publisher..."
                    className="w-full pl-7 pr-6 py-1.5 text-[11px] rounded-lg bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#E17726] text-stone-800 placeholder-stone-400"
                  />
                  {publisherSearchQuery && (
                    <button
                      onClick={() => setPublisherSearchQuery('')}
                      className="absolute right-2 top-2 text-stone-400 hover:text-stone-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Publisher Options List */}
                <div className="max-h-52 overflow-y-auto space-y-1 pr-1 select-none custom-scrollbar">
                  {/* All Publishers Option */}
                  {(!publisherSearchQuery.trim() || 'all publishers'.includes(publisherSearchQuery.toLowerCase())) && (
                    <button
                      key="all-publishers"
                      type="button"
                      onClick={() => {
                        playPageTurnSound();
                        setSelectedPublishers([]);
                        setCurrentPage(1);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer ${
                        selectedPublishers.length === 0
                          ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white font-bold shadow-2xs'
                          : 'text-stone-700 hover:bg-amber-50 hover:text-[#E17726]'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            selectedPublishers.length === 0
                              ? 'border-white bg-white text-[#E17726]'
                              : 'border-stone-300 bg-white text-transparent'
                          }`}
                        >
                          <Check className={`w-3 h-3 stroke-[3] transition-transform ${selectedPublishers.length === 0 ? 'scale-100' : 'scale-0'}`} />
                        </div>
                        <span className="truncate">All Publishers</span>
                      </div>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold shrink-0 ml-1.5 ${
                          selectedPublishers.length === 0 ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                        }`}
                      >
                        {publishersData.allCount}
                      </span>
                    </button>
                  )}

                  {/* Filtered publishers */}
                  {publishersData.publishers
                    .filter((publisher) =>
                      !publisherSearchQuery.trim() || publisher.toLowerCase().includes(publisherSearchQuery.toLowerCase())
                    )
                    .map((publisher) => {
                      const isSelected = selectedPublishers.includes(publisher);
                      const count = publishersData.counts[publisher] || 0;
                      return (
                        <button
                          key={publisher}
                          type="button"
                          onClick={() => {
                            playPageTurnSound();
                            setSelectedPublishers((prev) =>
                              prev.includes(publisher)
                                ? prev.filter((p) => p !== publisher)
                                : [...prev, publisher]
                            );
                            setCurrentPage(1);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white font-bold shadow-2xs'
                              : 'text-stone-700 hover:bg-amber-50 hover:text-[#E17726]'
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <div
                              className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'border-white bg-white text-[#E17726]'
                                  : 'border-stone-300 bg-white text-transparent'
                              }`}
                            >
                              <Check className={`w-3 h-3 stroke-[3] transition-transform ${isSelected ? 'scale-100' : 'scale-0'}`} />
                            </div>
                            <span className="truncate" title={publisher}>{publisher}</span>
                          </div>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold shrink-0 ml-1.5 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 5. Filter by Price Range Line (Jivadaya Style Slider) */}
      <div className="space-y-2 pt-2.5 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <h4 className="text-xs sm:text-sm font-cinzel font-bold text-stone-900 uppercase tracking-wider">
            Filter by price
          </h4>
          {isPriceFiltered && (
            <button
              onClick={() => {
                playPageTurnSound();
                setPriceRange([MIN_PRICE_LIMIT, MAX_PRICE_LIMIT]);
              }}
              className="text-xs text-[#E17726] hover:text-amber-800 font-bold hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        {/* Dual Slider Interactive Line */}
        <div className="relative pt-2 pb-1 px-1">
          <div className="relative h-5 flex items-center">
            {/* Background Line Track */}
            <div className="absolute w-full h-1.5 bg-stone-200 rounded-full" />

            {/* Active Range Highlight Line */}
            <div
              className="absolute h-1.5 bg-gradient-to-r from-[#E17726] to-amber-600 rounded-full"
              style={{
                left: `${((priceRange[0] - MIN_PRICE_LIMIT) / (MAX_PRICE_LIMIT - MIN_PRICE_LIMIT)) * 100}%`,
                right: `${100 - ((priceRange[1] - MIN_PRICE_LIMIT) / (MAX_PRICE_LIMIT - MIN_PRICE_LIMIT)) * 100}%`,
              }}
            />

            {/* Min Price Slider Input */}
            <input
              type="range"
              min={MIN_PRICE_LIMIT}
              max={MAX_PRICE_LIMIT}
              step={1}
              value={priceRange[0]}
              onChange={(e) => {
                const val = Math.min(Number(e.target.value), priceRange[1] - 1);
                setPriceRange([val, priceRange[1]]);
              }}
              className="jivadaya-range-input absolute w-full h-5 z-20"
              aria-label="Minimum price"
            />

            {/* Max Price Slider Input */}
            <input
              type="range"
              min={MIN_PRICE_LIMIT}
              max={MAX_PRICE_LIMIT}
              step={1}
              value={priceRange[1]}
              onChange={(e) => {
                const val = Math.max(Number(e.target.value), priceRange[0] + 1);
                setPriceRange([priceRange[0], val]);
              }}
              className="jivadaya-range-input absolute w-full h-5 z-20"
              aria-label="Maximum price"
            />
          </div>
        </div>

        {/* Jivadaya Footer: Filter Button + Price: ₹X — ₹Y */}
        <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
          <button
            type="button"
            onClick={() => {
              playPageTurnSound();
              setCurrentPage(1);
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#E17726] hover:bg-[#c86218] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-2xs cursor-pointer font-outfit"
          >
            Filter
          </button>
          <div className="text-xs sm:text-sm font-semibold text-stone-700 tracking-tight font-outfit">
            <span className="text-stone-400 font-normal mr-1">Price:</span>
            <span className="font-bold text-[#2E1F14] tabular-nums">
              {formatCurrency(priceRange[0], currency)}
            </span>
            <span className="mx-1 text-stone-400">—</span>
            <span className="font-bold text-[#2E1F14] tabular-nums">
              {formatCurrency(priceRange[1], currency)}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Special Badges / Toggles */}
      <div className="space-y-1.5 pt-2.5 border-t border-stone-100">
        <h4 className="text-xs sm:text-sm font-cinzel font-bold text-stone-900 uppercase tracking-wider">
          Special Filters
        </h4>
        
        {/* Bestsellers only */}
        <label className="flex items-center justify-between py-1.5 px-2 rounded-xl hover:bg-stone-50 cursor-pointer select-none">
          <span className="text-xs sm:text-sm text-stone-700 font-medium font-outfit">Bestsellers Only</span>
          <input
            type="checkbox"
            checked={onlyBestsellers}
            onChange={(e) => {
              playPageTurnSound();
              setOnlyBestsellers(e.target.checked);
            }}
            className="w-4 h-4 text-[#E17726] rounded border-stone-300 focus:ring-[#E17726] cursor-pointer accent-[#E17726]"
          />
        </label>

        {/* Free PDF Available */}
        <label className="flex items-center justify-between py-1.5 px-2 rounded-xl hover:bg-stone-50 cursor-pointer select-none">
          <span className="text-xs sm:text-sm text-stone-700 font-medium font-outfit">Free PDF / Digital Sample</span>
          <input
            type="checkbox"
            checked={onlyWithPdf}
            onChange={(e) => {
              playPageTurnSound();
              setOnlyWithPdf(e.target.checked);
            }}
            className="w-4 h-4 text-[#E17726] rounded border-stone-300 focus:ring-[#E17726] cursor-pointer accent-[#E17726]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <section id="store-grid" className={`${isHomePage ? 'py-20' : 'pt-20 sm:pt-24 pb-20'} bg-[#FFFDFB] text-stone-900 relative`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* 1. HOME PAGE HEADER & TOP COLLECTIONS */}
        {/* ========================================================================= */}
        {isHomePage && (
          <>
            <div className="text-center max-w-4xl mx-auto py-2">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-[#2E1F14] tracking-tight leading-none"
              >
                Top <span className="bg-gradient-to-r from-[#E17726] via-[#D06010] to-[#8C3A00] bg-clip-text text-transparent italic font-serif">Categories</span>
              </motion.h2>
              <div className="flex items-center justify-center space-x-3 pt-4">
                <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#E17726]/60"></span>
                <span className="text-[#E17726] text-base sm:text-lg">✦</span>
                <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#E17726]/60"></span>
              </div>
            </div>

            {/* Featured Collection Cards Row */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {collections.map((col) => (
                <div
                  key={col.title}
                  onClick={() => {
                    playPageTurnSound();
                    setSelectedCategory(col.category);
                    if (onNavigateToStore) {
                      onNavigateToStore(col.category);
                    }
                  }}
                  className={`p-6 rounded-3xl bg-gradient-to-br ${col.bg} text-amber-100 border border-amber-500/30 shadow-xl cursor-pointer hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden`}
                >
                  <div className="space-y-2 z-10">
                    <span className="text-[10px] font-cinzel tracking-widest text-amber-300 uppercase font-bold">
                      {col.count}
                    </span>
                    <h3 className="font-serif text-xl font-bold leading-tight group-hover:text-amber-200">
                      {col.title}
                    </h3>
                  </div>

                  <div className="pt-6 flex items-center justify-between text-xs font-medium text-amber-300 z-10">
                    <span>Browse Collection</span>
                    <Sparkles className="w-4 h-4 group-hover:rotate-45 transition-transform text-amber-400" />
                  </div>
                </div>
              ))}
            </div>

            {/* Sub-header for Sacred Bookstore Catalog on Home Page */}
            <div className="mt-20 text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-cinzel font-extrabold uppercase tracking-widest text-[#E17726]">
                ✦ Authentic Vedic Literature ✦
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E1F14]">
                Featured Sacred Classics
              </h3>
              <p className="text-sm text-stone-600">
                Explore popular transcendental works with full translations, purport commentaries, and archival quality binding.
              </p>
            </div>
          </>
        )}

        {/* ========================================================================= */}
        {/* 2. DEDICATED STORE / SHOP PAGE HEADER */}
        {/* ========================================================================= */}
        {!isHomePage && (
          <div
            id="shop-catalog-top"
            className="text-center min-h-[calc(100vh-6.5rem)] flex flex-col justify-center py-6 sm:py-8 space-y-4 sm:space-y-6"
          >
            {/* Main Attractive Title & Narrative (Comfortable reading width) */}
            <div className="max-w-5xl mx-auto space-y-3 sm:space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-[#2E1F14] tracking-tight leading-tight"
              >
                Sacred Literature Store
              </motion.h1>

              {/* Symmetrical Ornamental Golden Divider */}
              <div className="flex items-center justify-center space-x-3 py-0.5">
                <span className="h-[1.5px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#E17726]/40 to-[#E17726]"></span>
                <span className="text-[#E17726] text-xs sm:text-sm tracking-widest font-serif">✦ ॐ ✦</span>
                <span className="h-[1.5px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#E17726]/40 to-[#E17726]"></span>
              </div>

              {/* Compact Narrative */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-xs sm:text-sm md:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed font-medium"
              >
                Explore authentic Vedic scriptures and timeless wisdom classics with original Sanskrit verses, English transliterations, and authorized commentaries.
              </motion.p>
            </div>

            {/* Continuous Moving Books Reel (Expanded across content width with soft feathered vignette) */}
            <div className="w-full mx-auto relative">
              {/* Left Feathered Optical Vignette Curtain */}
              <div
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-32 md:w-44 lg:w-56 z-20"
                style={{
                  background:
                    'linear-gradient(to right, #FFFDFB 0%, rgba(255, 253, 251, 0.95) 20%, rgba(255, 253, 251, 0.7) 45%, rgba(255, 253, 251, 0.25) 75%, transparent 100%)',
                }}
              />

              {/* Right Feathered Optical Vignette Curtain */}
              <div
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-32 md:w-44 lg:w-56 z-20"
                style={{
                  background:
                    'linear-gradient(to left, #FFFDFB 0%, rgba(255, 253, 251, 0.95) 20%, rgba(255, 253, 251, 0.7) 45%, rgba(255, 253, 251, 0.25) 75%, transparent 100%)',
                }}
              />

              <div className="books-marquee-wrapper select-none">
                <div
                  className="gkg-books-slider"
                  style={
                    {
                      '--width': '145px',
                      '--height': '210px',
                      '--quantity': MARQUEE_QUANTITY,
                    } as React.CSSProperties
                  }
                >
                  <div className="list">
                    {marqueeItems.map((b) => (
                      <div
                        key={b.marqueeKey}
                        role="button"
                        tabIndex={0}
                        aria-label={`View details for ${b.title}`}
                        onClick={() => {
                          playPageTurnSound();
                          onOpenBookDetail(b.id);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playPageTurnSound();
                            onOpenBookDetail(b.id);
                          }
                        }}
                        className="item"
                        style={
                          {
                            '--position': b.pos,
                            animationDelay: b.animDelay,
                          } as React.CSSProperties
                        }
                        title={`Click to explore ${b.title}`}
                      >
                        <div className="book-marquee-card">
                          <img
                            src={b.coverImage}
                            alt={b.title}
                            loading="lazy"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. SEARCH & AI WISDOM SEEK BAR (TWO SEARCH TABS) */}
        {/* ========================================================================= */}
        <div id="catalog-search-bar" className="mt-8 sm:mt-12 bg-white p-4 sm:p-5 rounded-3xl border border-stone-200 shadow-md space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Standard Catalog Search Bar */}
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, or keyword..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-stone-100/90 border border-stone-200 text-sm sm:text-base text-stone-900 placeholder-stone-500 font-medium font-avenir focus:outline-none focus:ring-2 focus:ring-[#E17726]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* AI Wisdom Guide Search Bar */}
            <form onSubmit={handleAiSeek} className="relative w-full flex items-center">
              <div className="relative flex-1">
                <Sparkles className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#E17726]" />
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="Ask the AI Wisdom Guide (e.g. 'Books for managing anxiety', 'What is Karma?')..."
                  className="w-full pl-11 pr-24 py-3 rounded-2xl bg-gradient-to-r from-amber-50/90 to-orange-50/90 border border-amber-300/80 text-sm sm:text-base text-stone-900 placeholder-stone-500 font-medium font-avenir focus:outline-none focus:ring-2 focus:ring-[#E17726]"
                />
                <button
                  type="submit"
                  disabled={aiLoading || !aiQuery.trim()}
                  className="absolute right-1.5 top-1/2 transform -translate-y-1/2 px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-[#E17726] to-amber-600 hover:from-[#c86218] hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center space-x-1.5 disabled:opacity-50 cursor-pointer font-avenir"
                >
                  <span>{aiLoading ? 'Seeking...' : 'Seek'}</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. CATEGORY TABS (CENTER-ALIGNED BELOW TWO SEARCH BARS) */}
        {/* ========================================================================= */}
        <div className="mt-5 flex flex-col items-center justify-center space-y-3">
          <div className="w-full flex items-center justify-center">
            <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 sm:gap-2.5 p-1.5 bg-stone-100/90 backdrop-blur-xs rounded-2xl sm:rounded-full border border-stone-200 shadow-xs max-w-full px-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      playPageTurnSound();
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-bold font-cinzel uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-2 cursor-pointer select-none ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white shadow-md scale-100'
                        : 'text-stone-800 hover:text-[#E17726] hover:bg-white/80'
                    }`}
                  >
                    <span className="font-cinzel">{cat}</span>
                    <span
                      className={`text-[11px] sm:text-xs px-2 py-0.5 rounded-full font-bold font-cinzel tabular-nums ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-stone-200/90 text-stone-700'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Wisdom Guide Answer Banner */}
        {aiResponse && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-5 rounded-3xl bg-amber-50 border border-amber-300 text-stone-900 text-xs font-serif leading-relaxed relative space-y-2 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-cinzel text-[#E17726] font-bold text-xs uppercase tracking-widest flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#E17726]" />
                <span>AI Wisdom Guide Recommendation</span>
              </span>
              <button
                onClick={() => setAiResponse(null)}
                className="text-stone-400 hover:text-stone-700 font-bold text-sm px-2 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-stone-800 text-sm whitespace-pre-line leading-relaxed">
              {aiResponse}
            </p>
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* 4. MAIN LAYOUT: SIDEBAR FILTER (SHOP ONLY) + PRODUCT GRID */}
        {/* ========================================================================= */}
        <div className={`mt-8 ${!isHomePage ? 'flex flex-col lg:flex-row gap-8 items-start' : ''}`}>
          
          {/* ------------------------------------------------------------- */}
          {/* A. LEFT SIDEBAR FILTER (ONLY ON SHOP PAGE, !isHomePage) */}
          {/* ------------------------------------------------------------- */}
          {!isHomePage && (
            <>
              {/* Desktop Sidebar Filter (Extended till end/down with Independent Hover Scroll) */}
              <aside
                ref={sidebarAsideRef}
                className="hidden lg:block w-72 xl:w-80 flex-shrink-0 sticky top-20 z-20 self-start h-[calc(100vh-6rem)]"
              >
                <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm h-full flex flex-col">
                  <div
                    ref={sidebarScrollRef}
                    className="overflow-y-auto overscroll-contain pr-1.5 custom-filter-scrollbar space-y-6 flex-1"
                  >
                    {renderSidebarFilters()}
                  </div>
                </div>
              </aside>

              {/* Mobile Filter Drawer / Modal */}
              <AnimatePresence>
                {mobileFilterOpen && (
                  <div className="fixed inset-0 z-50 lg:hidden flex">
                    {/* Backdrop */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setMobileFilterOpen(false)}
                      className="fixed inset-0 bg-black/60 backdrop-blur-xs"
                    />

                    {/* Drawer Content */}
                    <motion.div
                      initial={{ x: '-100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '-100%' }}
                      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                      className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl z-10 flex flex-col"
                    >
                      <div className="p-4 border-b border-stone-200 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Sliders className="w-5 h-5 text-[#E17726]" />
                          <h3 className="font-serif font-bold text-lg text-[#2E1F14]">Filters</h3>
                        </div>
                        <button
                          onClick={() => setMobileFilterOpen(false)}
                          className="p-2 rounded-full hover:bg-stone-100 text-stone-500"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto p-5">
                        {renderSidebarFilters()}
                      </div>

                      <div className="p-4 border-t border-stone-200 bg-stone-50 flex items-center space-x-3">
                        <button
                          onClick={() => setMobileFilterOpen(false)}
                          className="w-full py-3 rounded-full bg-[#E17726] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-amber-700 transition-colors"
                        >
                          Show {filtered.length} Results
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* ------------------------------------------------------------- */}
          {/* B. RIGHT PRODUCT SECTION (PRODUCTS + SORT + PAGINATION) */}
          {/* ------------------------------------------------------------- */}
          <div className="flex-1 min-w-0 w-full">
            
            {/* Top Bar: Results Count, Mobile Filter Button, & Sorting Option (Kept as is) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
              
              {/* Left: Result Count & Active Filter Chips */}
              <div className="flex items-center space-x-3 flex-wrap gap-y-2">
                {!isHomePage && (
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      setMobileFilterOpen(true);
                    }}
                    className="lg:hidden px-3.5 py-2 rounded-full bg-[#F4ECE3] border border-[#E8D8C8] text-[#6E3F1F] text-xs font-bold flex items-center space-x-2 hover:border-[#E17726] transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#E17726]" />
                    <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
                  </button>
                )}

                <div className="text-xs text-stone-600 font-medium">
                  {filtered.length === 0 ? (
                    <span>0 sacred works found</span>
                  ) : isHomePage ? (
                    <span>
                      Showing <strong className="text-stone-900">{paginatedBooks.length}</strong> featured books
                    </span>
                  ) : (
                    <span>
                      Showing <strong className="text-stone-900">{startIndex + 1}–{Math.min(startIndex + BOOKS_PER_PAGE, totalBooks)}</strong> of <strong className="text-stone-900">{totalBooks}</strong> books
                    </span>
                  )}
                </div>

                {/* Active Category Tag */}
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100 text-[#E17726] text-[11px] font-bold">
                    <span>{selectedCategory}</span>
                    <button
                      onClick={() => setSelectedCategory('All')}
                      className="hover:text-amber-900 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                )}

                {/* Active Language Tags (Multi-Select) */}
                {selectedLanguages.map((langId) => (
                  <span
                    key={langId}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-orange-100 text-[#D06010] text-[11px] font-bold"
                  >
                    <span>Language: {LANGUAGE_OPTIONS.find((l) => l.id === langId)?.label || langId}</span>
                    <button
                      onClick={() => {
                        playPageTurnSound();
                        setSelectedLanguages((prev) => prev.filter((id) => id !== langId));
                        setCurrentPage(1);
                      }}
                      className="hover:text-orange-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}

                {/* Active Book Type Tags (Multi-Select) */}
                {selectedBookTypes.map((typeId) => (
                  <span
                    key={typeId}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100 text-[#B8560B] text-[11px] font-bold"
                  >
                    <span>Type: {BOOK_TYPE_OPTIONS.find((t) => t.id === typeId)?.label || typeId}</span>
                    <button
                      onClick={() => {
                        playPageTurnSound();
                        setSelectedBookTypes((prev) => prev.filter((id) => id !== typeId));
                        setCurrentPage(1);
                      }}
                      className="hover:text-amber-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}

                {/* Active Author Tags (Multi-Select) */}
                {selectedAuthors.map((author) => (
                  <span
                    key={author}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-orange-100 text-[#D06010] text-[11px] font-bold"
                  >
                    <span>Author: {author}</span>
                    <button
                      onClick={() => {
                        playPageTurnSound();
                        setSelectedAuthors((prev) => prev.filter((a) => a !== author));
                        setCurrentPage(1);
                      }}
                      className="hover:text-orange-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}

                {/* Active Publisher Tags (Multi-Select) */}
                {selectedPublishers.map((publisher) => (
                  <span
                    key={publisher}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100 text-[#B8560B] text-[11px] font-bold"
                  >
                    <span>Publisher: {publisher}</span>
                    <button
                      onClick={() => {
                        playPageTurnSound();
                        setSelectedPublishers((prev) => prev.filter((p) => p !== publisher));
                        setCurrentPage(1);
                      }}
                      className="hover:text-amber-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}

                {/* Active Price Tag */}
                {isPriceFiltered && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 text-[11px] font-semibold">
                    <span>
                      Price: {formatCurrency(priceRange[0], currency)} – {formatCurrency(priceRange[1], currency)}
                    </span>
                    <button
                      onClick={() => setPriceRange([MIN_PRICE_LIMIT, MAX_PRICE_LIMIT])}
                      className="hover:text-stone-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                )}

                {/* Active Bestsellers Tag */}
                {onlyBestsellers && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                    <span>★ Bestsellers Only</span>
                    <button
                      onClick={() => setOnlyBestsellers(false)}
                      className="hover:text-amber-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                )}

                {/* Active PDF Tag */}
                {onlyWithPdf && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                    <span>Free PDF Download</span>
                    <button
                      onClick={() => setOnlyWithPdf(false)}
                      className="hover:text-amber-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                )}

                {/* Active Search Query Tag */}
                {searchQuery.trim() && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-stone-200/80 text-stone-800 text-[11px] font-semibold">
                    <span>Search: "{searchQuery}"</span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="hover:text-stone-950 ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>

              {/* Right: Sort by Dropdown Menu (Kept as is with exact options and design) */}
              <div className="relative flex items-center justify-end" ref={sortDropdownRef}>
                <button
                  type="button"
                  onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                  className="px-4 py-2 rounded-full bg-stone-50 border border-stone-300/80 text-stone-800 text-xs font-semibold hover:border-[#E17726] hover:bg-amber-50/50 transition-all flex items-center space-x-2 shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E17726]/30"
                >
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#E17726]" />
                  <span>
                    Sort by: <span className="font-bold text-[#2E1F14]">{sortOptions.find(o => o.id === sortBy)?.label || 'Featured'}</span>
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-200 ${sortDropdownOpen ? 'rotate-180 text-[#E17726]' : ''}`} />
                </button>

                {/* Floating Dropdown List */}
                <AnimatePresence>
                  {sortDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl border border-stone-200/90 shadow-2xl py-1.5 z-50 overflow-hidden"
                    >
                      <div className="px-3.5 py-1.5 border-b border-stone-100 text-[10px] font-cinzel font-bold text-stone-400 uppercase tracking-wider">
                        Sort Options
                      </div>
                      <div className="py-1">
                        {sortOptions.map((opt) => {
                          const isSelected = sortBy === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                playPageTurnSound();
                                setSortBy(opt.id);
                                setSortDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2.5 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-amber-50/80 text-[#E17726] font-bold'
                                  : 'text-stone-700 hover:bg-stone-50 hover:text-stone-950'
                              }`}
                            >
                              <span>{opt.label}</span>
                              {isSelected && <Check className="w-4 h-4 text-[#E17726]" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* C. BOOKS GRID (STRICTLY 3 BOOKS PER ROW) */}
            {/* ------------------------------------------------------------- */}
            {paginatedBooks.length === 0 ? (
              <div className="text-center py-16 bg-stone-50 rounded-3xl mt-6 border border-stone-200">
                <BookOpen className="w-12 h-12 text-stone-400 mx-auto mb-3" />
                <h4 className="text-lg font-serif font-bold text-stone-800">No books found matching your filters</h4>
                <p className="text-xs text-stone-500 mt-1">Try relaxing some of the filter criteria or searching for different terms.</p>
                <button
                  onClick={resetAllFilters}
                  className="mt-4 px-5 py-2 rounded-full bg-[#E17726] text-white text-xs font-bold shadow-md hover:bg-orange-700 transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {paginatedBooks.map((book, idx) => {
                  const isWishlisted = wishlistIds.includes(book.id);

                  return (
                    <motion.div
                      key={book.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                      onClick={() => onOpenBookDetail(book.id)}
                      className="group cursor-pointer rounded-2xl bg-white/95 border-2 border-[#E17726]/20 hover:border-[#E17726]/60 p-5 flex flex-col justify-between h-full relative overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-sm"
                    >
                      {/* Diagonal "Special Offer" Corner Ribbon */}
                      <div className="absolute -top-1 -left-1 w-40 h-40 overflow-hidden pointer-events-none z-30">
                        <div className="absolute top-8 -left-10 w-48 text-center py-1.5 -rotate-45 bg-gradient-to-r from-red-700 via-rose-600 to-red-600 text-white font-extrabold text-[11px] sm:text-xs uppercase tracking-wider shadow-[0_4px_14px_rgba(220,38,38,0.55)] border-y border-red-300/40 select-none">
                          <span className="drop-shadow-sm flex items-center justify-center space-x-1.5 font-outfit font-black">
                            <span className="text-[10px] text-amber-200">★</span>
                            <span>Special Offer</span>
                            <span className="text-[10px] text-amber-200">★</span>
                          </span>
                        </div>
                      </div>

                      {/* Ambient hover warm glow behind card */}
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-[#E17726]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {/* Wishlist Button */}
                      <button
                        onClick={(e) => toggleWishlist(book.id, e)}
                        className={`absolute top-7 right-7 z-30 p-2.5 rounded-full backdrop-blur-md border transition-transform ${
                          isWishlisted
                            ? 'bg-rose-600 text-white border-rose-500 shadow-md scale-110'
                            : 'bg-white/95 text-[#E17726] border-[#E17726]/35 hover:bg-[#E17726] hover:text-white hover:scale-110 shadow-sm'
                        }`}
                        title={isWishlisted ? 'Saved in Library' : 'Save to Library'}
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white text-white' : ''}`} />
                      </button>

                      {/* Multi-Image Hover Sliding Visual with Auto-Play, Scrub & Indicator Dashes */}
                      <div className="relative z-10">
                        <BookCardImageSlider book={book} onOpenDetail={onOpenBookDetail} />
                      </div>

                      {/* Book Title & Author directly below book image */}
                      <div className="mt-3.5 space-y-1 relative z-10">
                        <h3 className="font-della text-base sm:text-lg font-bold text-[#2E1F14] group-hover:text-[#E17726] transition-colors line-clamp-2 leading-snug tracking-normal">
                          {book.title}
                        </h3>

                        <p className="text-xs text-stone-600 font-medium truncate">
                          {book.author}
                        </p>

                        {/* Rating directly below Author */}
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playPageTurnSound();
                              setRatingModalBook(book);
                            }}
                            className="group/rating flex items-center space-x-1.5 text-amber-600 text-xs font-bold hover:text-amber-800 transition-colors cursor-pointer text-left"
                            title="Click to view reviews or give your rating & feedback"
                          >
                            <div className="flex items-center space-x-1">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 group-hover/rating:scale-110 transition-transform" />
                              <span className="font-outfit font-semibold">{book.rating}</span>
                              <span className="text-stone-400 font-normal font-outfit">({book.reviewsCount})</span>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Bottom Pricing & Actions */}
                      <div className="mt-3.5 space-y-2.5 relative z-10">
                        {/* Price with Original Price on Left and Discount Badge on Far Right */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-baseline space-x-2">
                            <span className="font-abril text-xl sm:text-2xl font-normal text-stone-900 tracking-tight tabular-nums">
                              {formatCurrency(book.price, currency)}
                            </span>
                            <span className="font-outfit text-xs sm:text-sm text-stone-400 line-through font-medium tabular-nums">
                              {formatCurrency(book.price * 1.3333, currency)}
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wide border border-emerald-600/40 text-emerald-700 bg-emerald-50 whitespace-nowrap shadow-2xs">
                            25% Off
                          </span>
                        </div>

                        {/* Buy Now & Add to Cart Buttons */}
                        <div className="pt-2 border-t border-stone-200/70 grid grid-cols-2 gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onBuyNow) {
                                onBuyNow(book, e);
                              } else {
                                onOpenBookDetail(book.id);
                              }
                            }}
                            className="w-full py-2 rounded-full bg-amber-500/10 hover:bg-[#E17726] border border-[#E17726]/30 hover:border-[#E17726] text-[#E17726] hover:text-white font-bold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer text-center shadow-2xs hover:shadow-xs active:scale-[0.98]"
                          >
                            Buy Now
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              playSingingBowlSound();
                              onAddToCart(book, undefined, e);
                            }}
                            className="group/cart relative overflow-hidden w-full py-2 rounded-full bg-[#F4ECE3] border border-[#E8D8C8] group-hover/cart:border-[#E17726] text-[#6E3F1F] text-xs font-extrabold tracking-wider transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-sm active:scale-[0.98] focus:outline-none cursor-pointer"
                          >
                            {/* Lusion Orange Wave Expansion */}
                            <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#E17726] via-amber-500 to-[#d66518] scale-y-0 group-hover/cart:scale-y-110 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]" />

                            <ShoppingBag className="w-3.5 h-3.5 text-[#E17726] group-hover/cart:text-white group-hover/cart:scale-110 transition-all duration-300 flex-shrink-0 relative z-10" />

                            {/* Lusion Dual Text Rolling Effect */}
                            <div className="relative z-10 overflow-hidden h-4 flex items-center justify-center">
                              <span className="inline-block transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/cart:-translate-y-[130%] group-hover/cart:opacity-0 text-[#6E3F1F]">
                                Add To Cart
                              </span>
                              <span className="absolute inset-0 flex items-center justify-center font-extrabold text-white transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-[130%] opacity-0 group-hover/cart:translate-y-0 group-hover/cart:opacity-100">
                                Add To Cart
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* D. PAGINATION FOOTER (5 ROWS ONLY ON PAGE 1, NEXT FOR MORE) */}
            {/* ------------------------------------------------------------- */}
            {!isHomePage && totalPages > 1 && (
              <div className="mt-12 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Page Indicator */}
                <div className="text-xs text-stone-500 font-medium">
                  Page <strong className="text-stone-900 font-bold">{currentPage}</strong> of <strong className="text-stone-900 font-bold">{totalPages}</strong>
                </div>

                {/* Pagination Number Controls */}
                <div className="flex items-center space-x-2">
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                      currentPage === 1
                        ? 'opacity-40 cursor-not-allowed text-stone-400 bg-stone-100'
                        : 'bg-white border border-stone-300/80 text-stone-800 hover:border-[#E17726] hover:bg-amber-50/50 shadow-2xs cursor-pointer'
                    }`}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  {/* Page Numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                    const isActive = pageNum === currentPage;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white shadow-md scale-105'
                            : 'bg-white border border-stone-300/80 text-stone-700 hover:border-[#E17726] hover:bg-amber-50/50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                      currentPage === totalPages
                        ? 'opacity-40 cursor-not-allowed text-stone-400 bg-stone-100'
                        : 'bg-gradient-to-r from-[#E17726] to-amber-600 text-white shadow-md hover:from-amber-600 hover:to-orange-700 hover:scale-105 cursor-pointer'
                    }`}
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* View All In Store CTA Button when on Home Page */}
            {isHomePage && onNavigateToStore && (
              <div className="mt-14 text-center">
                <button
                  onClick={() => {
                    playPageTurnSound();
                    onNavigateToStore();
                  }}
                  className="inline-flex items-center space-x-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#E17726] via-orange-600 to-[#2E1F14] text-white font-bold text-sm tracking-wider uppercase shadow-xl hover:shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <span>Explore Complete Sacred Literature Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Give Rating Modal */}
      <GiveRatingModal
        isOpen={!!ratingModalBook}
        onClose={() => setRatingModalBook(null)}
        book={ratingModalBook}
      />
    </section>
  );
};
