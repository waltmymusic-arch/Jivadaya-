import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Search,
  Plus,
  Download,
  Trash2,
  Edit,
  Check,
  Sparkles,
  DollarSign,
  TrendingUp,
  Award,
  Globe,
  Database,
  Lock,
  Moon,
  Sun,
  RefreshCw,
  Eye,
  Sliders,
  Bell,
  Filter,
  CheckCircle,
  AlertCircle,
  Copy,
  Star,
  Tag,
  BookMarked,
  Layers,
  Heart,
  RotateCcw,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  LogOut,
  User,
  ShoppingBag,
  Package,
  ShoppingCart,
  Users as UsersIcon,
  FileText,
  Settings as SettingsIcon,
  HelpCircle,
  LayoutGrid,
  BarChart3,
  BarChart2,
  LineChart,
  Calendar,
  Compass,
  ArrowUpRight,
  Image as ImageIcon,
  Mail,
  Send,
  Printer,
  ShieldCheck,
  Server,
  Zap,
  Info
} from 'lucide-react';
import { Book, EventItem, NewsArticle, OrderRecord, DonationRecord, VolunteerRecord, AdminUser, AuditLog, BookSizeCategory } from '../types';
import { BOOKS_DATA } from '../data/books';
import { EVENTS_DATA } from '../data/events';
import { NEWS_DATA } from '../data/news';
import {
  INITIAL_ORDERS,
  INITIAL_DONATIONS,
  INITIAL_VOLUNTEERS,
  INITIAL_USERS,
  INITIAL_AUDIT_LOGS,
} from '../data/adminData';
import {
  MAHO_DASHBOARD_DATA,
  STORE_VIEW_MULTIPLIERS,
  INITIAL_MAHO_CUSTOMERS,
  MAHO_CUSTOMER_GROUPS,
  MAHO_ONLINE_CUSTOMERS,
  INITIAL_MAHO_COUPONS,
  INITIAL_CATALOG_RULES,
  INITIAL_INVOICES,
  INITIAL_SHIPMENTS,
  INITIAL_REVIEWS,
  MahoCustomer,
  MahoCoupon
} from '../data/mahoAdminData';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import {
  getStoredBooks,
  addBook as storeAddBook,
  updateBook as storeUpdateBook,
  deleteBook as storeDeleteBook,
  resetBooksToDefault,
  BOOKS_CHANGED_EVENT,
} from '../utils/booksManager';
import {
  getStoredEvents,
  addEvent as storeAddEvent,
  updateEvent as storeUpdateEvent,
  deleteEvent as storeDeleteEvent,
  resetEventsToDefault,
  EVENTS_CHANGED_EVENT,
} from '../utils/eventsManager';
import {
  getStoredNews,
  addArticle as storeAddArticle,
  updateArticle as storeUpdateArticle,
  deleteArticle as storeDeleteArticle,
  resetNewsToDefault,
  NEWS_CHANGED_EVENT,
} from '../utils/newsManager';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currency: string;
}

// Maho Logo SVG Component (Exact Maho Mark)
const MahoLogoSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 242 237"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1075.34-395.845c5.796 0 10.492 4.654 10.492 10.392v109.133c0 64.867-53.088 117.45-118.571 117.45H854.981c-5.796 0-10.496-4.654-10.496-10.396v-115.717c0-61.225 50.113-110.863 111.929-110.863h118.925zm-111.229 40.954c-42.454 0-76.871 34.088-76.871 76.142s34.417 76.138 76.871 76.138 76.871-34.088 76.871-76.138-34.417-76.142-76.871-76.142z"
      transform="translate(-844.242 396.422)"
    />
  </svg>
);

const ALL_LANGUAGES_LIST = [
  { id: 'english', label: 'English', native: 'English' },
  { id: 'hindi', label: 'Hindi', native: 'हिन्दी' },
  { id: 'sanskrit', label: 'Sanskrit', native: 'संस्कृतम्' },
  { id: 'tamil', label: 'Tamil', native: 'தமிழ்' },
  { id: 'bengali', label: 'Bengali', native: 'বাংলা' },
  { id: 'gujarati', label: 'Gujarati', native: 'ગુજરાતી' },
  { id: 'marathi', label: 'Marathi', native: 'मराठी' },
  { id: 'telugu', label: 'Telugu', native: 'తెలుగు' },
  { id: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { id: 'spanish', label: 'Spanish', native: 'Español' },
];

const PRESET_COVERS = [
  { name: 'Bhagavad Gita As It Is', url: '/assets/images/gita_cover_fullbleed_1786379657871.jpg' },
  { name: 'Srimad Bhagavatam', url: '/assets/images/srimad_bhagavatam_cover_1786877364274.jpg' },
  { name: 'Science of Self-Realization', url: '/assets/images/science_self_realization_cover_1786877383118.jpg' },
  { name: 'Jivadaya Compassion', url: '/assets/images/jivadaya_compassion_cover_1786877401628.jpg' },
  { name: 'Mantra Meditation', url: '/assets/images/mantra_meditation_cover_1786877493494.jpg' },
  { name: 'Sri Isopanisad', url: '/assets/images/sri_isopanisad_cover_1786877511725.jpg' },
  { name: 'Nectar of Devotion', url: '/assets/images/nectar_devotion_cover_1786877457921.jpg' },
  { name: 'Krishna Book', url: '/assets/images/krishna_book_cover_1786877418328.jpg' },
  { name: 'Ramayana', url: '/assets/images/ramayana_book_cover_1786877439811.jpg' },
  { name: 'Chaitanya Charitamrita', url: '/assets/images/chaitanya_charitamrita_cover_1786877476641.jpg' },
  { name: 'Children Wisdom Tales', url: '/assets/images/children_wisdom_tales_cover_1786877566887.jpg' },
  { name: 'Upanishads Light', url: '/assets/images/upanishads_light_cover_1786877530328.jpg' },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, currency }) => {
  // Navigation State
  const [currentMenu, setCurrentMenu] = useState<
    'dashboard' | 'sales' | 'catalog' | 'events' | 'blog' | 'customers' | 'promotions' | 'reports'
  >('dashboard');

  const [currentSubMenu, setCurrentSubMenu] = useState<string>('Dashboard');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Maho native Light/Dark theme (defaults to dark graphite as per Maho spec)
  const [darkMode, setDarkMode] = useState(true);

  // Store View Switcher & Filters
  const storeView = 'Jivadaya Store';
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '1m' | 'ytd' | '2y'>('7d');
  const [chartMetric, setChartMetric] = useState<'orders' | 'amounts'>('amounts');
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');
  const [hoveredChartIndex, setHoveredChartIndex] = useState<number | null>(null);
  const [dashboardBottomTab, setDashboardBottomTab] = useState<'bestsellers' | 'views' | 'new_customers' | 'customers'>('bestsellers');

  // Floating Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 3200);
  };

  // Editable Books Catalog (synced with booksManager)
  const [booksList, setBooksList] = useState<Book[]>(() => {
    return typeof window !== 'undefined' ? getStoredBooks() : BOOKS_DATA;
  });

  // Events State (synced with eventsManager)
  const [eventsList, setEventsList] = useState<EventItem[]>(() => {
    return typeof window !== 'undefined' ? getStoredEvents() : EVENTS_DATA;
  });
  const [eventSearch, setEventSearch] = useState('');
  const [eventTypeFilter, setEventTypeFilter] = useState('All');
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const initialEventState: Partial<EventItem> = {
    title: '',
    date: '2026-10-15',
    time: '10:00 AM - 05:00 PM IST',
    location: '',
    city: 'New Delhi',
    country: 'India',
    type: 'Book Fair',
    speaker: 'H.H. Bhakti Charu Swami & Scholars',
    description: '',
    capacity: 500,
    registeredCount: 0,
    isOnlineAvailable: true,
  };
  const [eventFormData, setEventFormData] = useState<Partial<EventItem>>(initialEventState);

  // Blog Articles State (synced with newsManager)
  const [articlesList, setArticlesList] = useState<NewsArticle[]>(() => {
    return typeof window !== 'undefined' ? getStoredNews() : NEWS_DATA;
  });
  const [articleSearch, setArticleSearch] = useState('');
  const [articleCategoryFilter, setArticleCategoryFilter] = useState('All');
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const initialArticleState: Partial<NewsArticle> & { tagsInput?: string; contentInput?: string } = {
    title: '',
    category: 'Spiritual Transformation',
    date: 'August 15, 2026',
    readTime: '5 min read',
    author: 'Jivadaya Seva Team',
    summary: '',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Bhagavad Gita', 'Healing', 'Spiritual Awakening'],
    tagsInput: 'Bhagavad Gita, Healing, Spiritual Awakening',
    content: ['A transformative realization begins when one encounters divine literature.'],
    contentInput: 'A transformative realization begins when one encounters divine literature.',
  };
  const [articleFormData, setArticleFormData] = useState(initialArticleState);

  // Category Management State
  const DEFAULT_CATEGORIES = [
    {
      id: 1,
      name: 'Root Catalog',
      urlKey: 'root-catalog',
      description: 'Master catalog containing all sacred Vedic publications, literature, and authorized commentaries.',
      isActive: true,
    },
    {
      id: 4,
      name: 'Ancient Classics',
      urlKey: 'ancient-classics',
      description: 'Foundational Sanskrit commentaries, purports, and epics including the Bhagavad Gita As It Is and Srimad-Bhagavatam.',
      isActive: true,
    },
    {
      id: 5,
      name: 'Philosophy',
      urlKey: 'philosophy',
      description: 'In-depth philosophical treatises analyzing consciousness, ontology, karma, and transcendental science.',
      isActive: true,
    },
    {
      id: 6,
      name: 'Karma & Yoga',
      urlKey: 'karma-yoga',
      description: 'Sacred path of action, reincarnation, bhakti yoga principles, and daily spiritual discipline.',
      isActive: true,
    },
    {
      id: 7,
      name: 'Meditation',
      urlKey: 'meditation',
      description: 'The art of sacred sound vibration, mantra japa meditation techniques, and inner tranquility.',
      isActive: true,
    },
    {
      id: 8,
      name: 'Children & Youth',
      urlKey: 'children-youth',
      description: 'Inspiring illustrated Vedic stories, morality tales, and cultural adventures for young minds.',
      isActive: true,
    },
    {
      id: 9,
      name: 'Compassion & Veganism',
      urlKey: 'compassion-veganism',
      description: 'Ethical living, vegetarian higher taste recipes, and universal compassion to all living beings.',
      isActive: true,
    },
  ];

  const [categoriesList, setCategoriesList] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('jivadaya_admin_categories_v1');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_CATEGORIES;
  });

  const [selectedCategoryName, setSelectedCategoryName] = useState<string>('Ancient Classics');
  const [categoryFormData, setCategoryFormData] = useState({
    id: 4,
    name: 'Ancient Classics',
    urlKey: 'ancient-classics',
    description: 'Foundational Sanskrit commentaries, purports, and epics including the Bhagavad Gita As It Is and Srimad-Bhagavatam.',
    isActive: true,
  });

  const handleSelectCategory = (cat: typeof DEFAULT_CATEGORIES[0]) => {
    playPageTurnSound();
    setSelectedCategoryName(cat.name);
    setCategoryFormData({ ...cat });
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryFormData.name?.trim()) {
      alert('Category name is required.');
      return;
    }
    playSingingBowlSound();
    const updated = categoriesList.map((c: any) =>
      c.id === categoryFormData.id
        ? {
            ...c,
            name: categoryFormData.name.trim(),
            urlKey: categoryFormData.urlKey.trim() || categoryFormData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: categoryFormData.description.trim(),
            isActive: categoryFormData.isActive,
          }
        : c
    );
    setCategoriesList(updated);
    setSelectedCategoryName(categoryFormData.name.trim());
    if (typeof window !== 'undefined') {
      localStorage.setItem('jivadaya_admin_categories_v1', JSON.stringify(updated));
    }
    showToast(`Category "${categoryFormData.name}" updated successfully.`);
  };

  // Sales Orders & Invoices State
  const [ordersList, setOrdersList] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrderForView, setSelectedOrderForView] = useState<OrderRecord | null>(null);

  // Customers State
  const [customersList, setCustomersList] = useState<MahoCustomer[]>(INITIAL_MAHO_CUSTOMERS);
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerGroupFilter, setCustomerGroupFilter] = useState('All');
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [newCustomerForm, setNewCustomerForm] = useState({
    name: '',
    email: '',
    group: 'General' as 'General' | 'Wholesale' | 'Life Patron' | 'Student',
    phone: '',
    location: '',
  });

  // Promotions State
  const [couponsList, setCouponsList] = useState<MahoCoupon[]>(INITIAL_MAHO_COUPONS);
  const [showAddCouponModal, setShowAddCouponModal] = useState(false);
  const [newCouponForm, setNewCouponForm] = useState({
    name: '',
    code: '',
    discount: '20%',
    uses: 0,
    maxUses: 500,
    startDate: '2026-08-01',
    endDate: '2026-12-31',
  });

  // Catalog Table Filters & Search
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [massAction, setMassAction] = useState('delete');

  // Modals inside Admin
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [modalFormTab, setModalFormTab] = useState<'general' | 'prices' | 'meta' | 'images' | 'inventory' | 'categories' | 'languages'>('general');

  // Product Form state for New / Editing Book with ALL attributes
  const initialBookState: Partial<Book> & {
    sku?: string;
    originalPrice?: number;
    specialOffer?: boolean;
    tagsInput?: string;
    excerptsInput?: string;
  } = {
    title: '',
    subtitle: '',
    author: 'A.C. Bhaktivedanta Swami Prabhupada',
    publisher: 'The Bhaktivedanta Book Trust',
    category: 'Ancient Classics',
    bookType: 'big',
    coverImage: PRESET_COVERS[0].url,
    coverColor: 'from-amber-900 via-amber-800 to-amber-950',
    price: 18.0,
    originalPrice: 24.0,
    rating: 4.95,
    reviewsCount: 1420,
    pages: 924,
    language: 'English',
    languages: ['English', 'Hindi', 'Sanskrit'],
    isbn: '978-0892131341',
    description: 'The largest-selling edition of the Bhagavad Gita in the world. Complete with original Sanskrit text, Roman transliteration, word-for-word English equivalents, translation, and elaborate purports.',
    summary: 'The Bhagavad-gita is universally acknowledged as the jewel of India’s spiritual wisdom.',
    tags: ['Gita', 'Self-Realization', 'Sanskrit', 'Yoga', 'Karma'],
    tagsInput: 'Gita, Self-Realization, Sanskrit, Yoga, Karma',
    excerpt: [
      'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action.',
      'For the soul there is neither birth nor death at any time.',
    ],
    excerptsInput:
      'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action.\nFor the soul there is neither birth nor death at any time.',
    bestseller: true,
    featured: true,
    specialOffer: true,
    outOfStock: false,
    downloadablePdf: true,
    audioSampleUrl: '',
    images: [],
    sku: 'BG-ITA-001',
  };

  const [formData, setFormData] = useState(initialBookState);

  // Sync books, events & news with storage events
  useEffect(() => {
    const handleSyncBooks = () => setBooksList(getStoredBooks());
    const handleSyncEvents = () => setEventsList(getStoredEvents());
    const handleSyncNews = () => setArticlesList(getStoredNews());

    window.addEventListener(BOOKS_CHANGED_EVENT, handleSyncBooks);
    window.addEventListener(EVENTS_CHANGED_EVENT, handleSyncEvents);
    window.addEventListener(NEWS_CHANGED_EVENT, handleSyncNews);

    return () => {
      window.removeEventListener(BOOKS_CHANGED_EVENT, handleSyncBooks);
      window.removeEventListener(EVENTS_CHANGED_EVENT, handleSyncEvents);
      window.removeEventListener(NEWS_CHANGED_EVENT, handleSyncNews);
    };
  }, []);

  if (!isOpen) return null;

  // Dynamic Dashboard calculations based on range & storeView multiplier
  const activeDashboardData = MAHO_DASHBOARD_DATA[timeRange] || MAHO_DASHBOARD_DATA['7d'];
  const scopeFactor = STORE_VIEW_MULTIPLIERS[storeView] || 1.0;

  const dynamicLifetimeSales = Math.round(activeDashboardData.metrics.lifetimeSales * scopeFactor);
  const dynamicAvgOrder = (activeDashboardData.metrics.avgOrder * (0.95 + 0.05 * scopeFactor)).toFixed(2);
  const dynamicTotalOrders = Math.round(activeDashboardData.metrics.totalOrders * scopeFactor);
  const dynamicActiveCustomers = Math.round(activeDashboardData.metrics.activeCustomers * scopeFactor);

  // Scaled chart points
  const dynamicChartPoints = activeDashboardData.chartPoints.map((pt) => ({
    ...pt,
    orders: Math.max(1, Math.round(pt.orders * scopeFactor)),
    amount: Math.round(pt.amount * scopeFactor),
  }));

  const maxChartOrder = Math.max(...dynamicChartPoints.map((p) => p.orders), 10);
  const maxChartAmount = Math.max(...dynamicChartPoints.map((p) => p.amount), 500);

  // Aggregated Period Statistics for Professional Chart
  const totalPeriodAmount = dynamicChartPoints.reduce((sum, p) => sum + p.amount, 0);
  const totalPeriodOrders = dynamicChartPoints.reduce((sum, p) => sum + p.orders, 0);
  const currentChartTotal = chartMetric === 'amounts' ? totalPeriodAmount : totalPeriodOrders;

  const currentMetricData = dynamicChartPoints.map((pt, idx) => ({
    ...pt,
    value: chartMetric === 'amounts' ? pt.amount : pt.orders,
    idx,
  }));

  const rawMax = Math.max(...currentMetricData.map((p) => p.value), 10);
  const getCalibratedMax = (val: number) => {
    if (val <= 10) return 10;
    if (val <= 50) return Math.ceil(val / 10) * 10;
    if (val <= 100) return Math.ceil(val / 20) * 20;
    if (val <= 500) return Math.ceil(val / 50) * 50;
    if (val <= 1000) return Math.ceil(val / 100) * 100;
    if (val <= 5000) return Math.ceil(val / 500) * 500;
    if (val <= 15000) return Math.ceil(val / 1000) * 1000;
    return Math.ceil(val / 5000) * 5000;
  };
  const calibratedMax = getCalibratedMax(rawMax);

  const peakPoint = currentMetricData.reduce(
    (max, p) => (p.value > max.value ? p : max),
    currentMetricData[0] || { label: '-', value: 0, amount: 0, orders: 0 }
  );
  const avgPeriodValue = Math.round(currentChartTotal / Math.max(1, currentMetricData.length));

  // Open modal in "Add" mode
  const handleOpenAddModal = () => {
    setEditingBookId(null);
    setFormData(initialBookState);
    setModalFormTab('general');
    setShowProductModal(true);
  };

  // Open modal in "Edit" mode
  const handleOpenEditModal = (book: Book) => {
    setEditingBookId(book.id);
    setFormData({
      ...book,
      originalPrice: book.price ? Math.round(book.price * 1.33) : undefined,
      specialOffer: true,
      tagsInput: (book.tags || []).join(', '),
      excerptsInput: (book.excerpt || []).join('\n'),
      sku: (book as any).sku || `SKU-${book.id.toUpperCase().substring(0, 8)}`,
    });
    setModalFormTab('general');
    setShowProductModal(true);
  };

  // Direct one-click Toggle Enabled / Disabled for a product
  const handleToggleProductStatus = (book: Book) => {
    playPageTurnSound();
    const newOutOfStock = !book.outOfStock;
    const updatedBook: Book = {
      ...book,
      outOfStock: newOutOfStock,
    };
    const updatedCatalog = storeUpdateBook(updatedBook);
    setBooksList(updatedCatalog);
    showToast(
      newOutOfStock
        ? `"${book.title}" is now Disabled.`
        : `"${book.title}" is now Enabled.`
    );
  };

  // Save Book
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title?.trim()) {
      alert('Please enter a product title.');
      return;
    }
    playSingingBowlSound();

    const parsedTags = formData.tagsInput
      ? formData.tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
      : formData.tags || ['Philosophy'];

    const parsedExcerpts = formData.excerptsInput
      ? formData.excerptsInput.split('\n').map((e) => e.trim()).filter(Boolean)
      : formData.excerpt || ['Divine truth transcends mundane perception.'];

    let resolvedBookType: BookSizeCategory = formData.bookType || 'big';
    const pagesNum = Number(formData.pages) || 200;
    if (!formData.bookType) {
      if (pagesNum >= 650) resolvedBookType = 'maha-big';
      else if (pagesNum >= 350) resolvedBookType = 'big';
      else if (pagesNum >= 150) resolvedBookType = 'medium';
      else resolvedBookType = 'small';
    }

    const bookToSave: Book = {
      id: editingBookId || `book-${Date.now()}`,
      title: formData.title.trim(),
      subtitle: formData.subtitle?.trim() || '',
      author: formData.author?.trim() || 'A.C. Bhaktivedanta Swami Prabhupada',
      publisher: formData.publisher?.trim() || 'The Bhaktivedanta Book Trust',
      category: (formData.category as any) || 'Ancient Classics',
      bookType: resolvedBookType,
      coverColor: formData.coverColor || 'from-amber-900 to-stone-900',
      coverImage: formData.coverImage?.trim() || PRESET_COVERS[0].url,
      images: formData.images && formData.images.length > 0 ? formData.images : [formData.coverImage || PRESET_COVERS[0].url],
      price: Number(formData.price) || 15.0,
      rating: Number(formData.rating) || 4.95,
      reviewsCount: Number(formData.reviewsCount) || 100,
      pages: pagesNum,
      language: formData.language || 'English',
      languages: formData.languages && formData.languages.length > 0 ? formData.languages : ['English'],
      isbn: formData.isbn?.trim() || '978-0892131341',
      description: formData.description?.trim() || 'A profound exploration of classical Vedantic wisdom.',
      summary: formData.summary?.trim() || 'Essential spiritual instruction for self-realization.',
      excerpt: parsedExcerpts,
      tags: parsedTags,
      bestseller: formData.bestseller ?? false,
      featured: formData.featured ?? true,
      outOfStock: formData.outOfStock ?? false,
      downloadablePdf: formData.downloadablePdf ?? true,
      audioSampleUrl: formData.audioSampleUrl?.trim() || '',
    };

    let updatedCatalog: Book[];
    if (editingBookId) {
      updatedCatalog = storeUpdateBook(bookToSave);
      showToast(`Updated "${bookToSave.title}" successfully.`);
    } else {
      updatedCatalog = storeAddBook(bookToSave);
      showToast(`Added new product "${bookToSave.title}" to catalog.`);
    }

    setBooksList(updatedCatalog);
    setShowProductModal(false);
  };

  // Delete Book
  const handleDeleteBook = (id: string) => {
    if (confirm('Are you sure you want to delete this product from Maho Catalog?')) {
      playPageTurnSound();
      const updated = storeDeleteBook(id);
      setBooksList(updated);
      showToast('Product removed from catalog.');
    }
  };

  // Mass action execution
  const handleExecuteMassAction = () => {
    if (selectedIds.length === 0) {
      alert('Please select items first.');
      return;
    }
    if (massAction === 'delete') {
      if (confirm(`Delete ${selectedIds.length} selected products?`)) {
        let updated = booksList;
        selectedIds.forEach((id) => {
          updated = storeDeleteBook(id);
        });
        setBooksList(updated);
        setSelectedIds([]);
        showToast(`Deleted ${selectedIds.length} products.`);
      }
    }
  };

  // Reset to default
  const handleResetCatalog = () => {
    if (confirm('Reset catalog to factory 27 default products?')) {
      playSingingBowlSound();
      const defaults = resetBooksToDefault();
      setBooksList(defaults);
      setSelectedIds([]);
      showToast('Catalog restored to default 27 sacred publications.');
    }
  };

  // Open modal in "Add Event" mode
  const handleOpenAddEvent = () => {
    setEditingEventId(null);
    setEventFormData(initialEventState);
    setShowEventModal(true);
  };

  // Open modal in "Edit Event" mode
  const handleOpenEditEvent = (evt: EventItem) => {
    setEditingEventId(evt.id);
    setEventFormData(evt);
    setShowEventModal(true);
  };

  // Save Event
  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventFormData.title?.trim() || !eventFormData.location?.trim()) {
      alert('Please provide event title and location.');
      return;
    }
    playSingingBowlSound();

    const eventToSave: EventItem = {
      id: editingEventId || `event-${Date.now()}`,
      title: eventFormData.title.trim(),
      date: eventFormData.date || '2026-10-15',
      time: eventFormData.time || '10:00 AM - 05:00 PM IST',
      location: eventFormData.location.trim(),
      city: eventFormData.city?.trim() || 'New Delhi',
      country: eventFormData.country?.trim() || 'India',
      type: eventFormData.type || 'Book Fair',
      speaker: eventFormData.speaker?.trim() || 'Scholars & Monks',
      description: eventFormData.description?.trim() || 'A sacred spiritual gathering and discourse.',
      capacity: Number(eventFormData.capacity) || 500,
      registeredCount: Number(eventFormData.registeredCount) || 0,
      isOnlineAvailable: eventFormData.isOnlineAvailable ?? true,
    };

    let updatedEvents: EventItem[];
    if (editingEventId) {
      updatedEvents = storeUpdateEvent(eventToSave);
      showToast(`Updated event: "${eventToSave.title}"`);
    } else {
      updatedEvents = storeAddEvent(eventToSave);
      showToast(`Added new event: "${eventToSave.title}"`);
    }
    setEventsList(updatedEvents);
    setShowEventModal(false);
  };

  // Delete Event
  const handleDeleteEvent = (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      playPageTurnSound();
      const updated = storeDeleteEvent(id);
      setEventsList(updated);
      showToast('Event removed.');
    }
  };

  // Reset Events
  const handleResetEvents = () => {
    if (confirm('Reset events to default calendar?')) {
      playSingingBowlSound();
      const defaults = resetEventsToDefault();
      setEventsList(defaults);
      showToast('Events reset to default.');
    }
  };

  // Open modal in "Add Article" mode
  const handleOpenAddArticle = () => {
    setEditingArticleId(null);
    setArticleFormData(initialArticleState);
    setShowArticleModal(true);
  };

  // Open modal in "Edit Article" mode
  const handleOpenEditArticle = (art: NewsArticle) => {
    setEditingArticleId(art.id);
    setArticleFormData({
      ...art,
      tagsInput: art.tags.join(', '),
      contentInput: art.content.join('\n\n'),
    });
    setShowArticleModal(true);
  };

  // Save Article
  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleFormData.title?.trim() || !articleFormData.summary?.trim()) {
      alert('Please provide article title and summary.');
      return;
    }
    playSingingBowlSound();

    const parsedTags = articleFormData.tagsInput
      ? articleFormData.tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
      : articleFormData.tags || ['Wisdom'];

    const parsedContent = articleFormData.contentInput
      ? articleFormData.contentInput.split('\n\n').map((c) => c.trim()).filter(Boolean)
      : articleFormData.content || ['Transcendental realization begins with sacred wisdom.'];

    const articleToSave: NewsArticle = {
      id: editingArticleId || `news-${Date.now()}`,
      title: articleFormData.title.trim(),
      category: articleFormData.category || 'Spiritual Transformation',
      date: articleFormData.date || 'August 2026',
      readTime: articleFormData.readTime || '5 min read',
      author: articleFormData.author?.trim() || 'Jivadaya Editorial Team',
      summary: articleFormData.summary.trim(),
      image: articleFormData.image?.trim() || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
      tags: parsedTags,
      content: parsedContent,
    };

    let updatedArticles: NewsArticle[];
    if (editingArticleId) {
      updatedArticles = storeUpdateArticle(articleToSave);
      showToast(`Updated blog article: "${articleToSave.title}"`);
    } else {
      updatedArticles = storeAddArticle(articleToSave);
      showToast(`Published blog article: "${articleToSave.title}"`);
    }
    setArticlesList(updatedArticles);
    setShowArticleModal(false);
  };

  // Delete Article
  const handleDeleteArticle = (id: string) => {
    if (confirm('Are you sure you want to delete this blog article?')) {
      playPageTurnSound();
      const updated = storeDeleteArticle(id);
      setArticlesList(updated);
      showToast('Article removed.');
    }
  };

  // Reset Articles
  const handleResetArticles = () => {
    if (confirm('Reset blog articles to default?')) {
      playSingingBowlSound();
      const defaults = resetNewsToDefault();
      setArticlesList(defaults);
      showToast('Blog articles reset to default.');
    }
  };

  // =========================================================================
  // EXPORT ENGINE (EXCEL & CSV COMPATIBLE WITH UTF-8 BOM & XML FORMATTING)
  // =========================================================================
  const exportTableToCSV = (filename: string, headers: string[], rows: (string | number)[][]) => {
    playPageTurnSound();
    const csvContent =
      '\uFEFF' +
      [
        headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(','),
        ...rows.map((row) =>
          row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
        ),
      ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded CSV: ${filename}`);
  };

  const exportTableToExcel = (
    filename: string,
    sheetName: string,
    headers: string[],
    rows: (string | number)[][]
  ) => {
    playPageTurnSound();
    const tableHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta http-equiv="content-type" content="application/vnd.ms-excel; charset=UTF-8">
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>${sheetName}</x:Name>
                <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
          th { background-color: #2E1F14; color: #ffffff; font-weight: bold; padding: 10px; border: 1px solid #999999; font-family: sans-serif; font-size: 13px; }
          td { padding: 8px; border: 1px solid #e0e0e0; font-family: sans-serif; font-size: 12px; }
        </style>
      </head>
      <body>
        <table>
          <thead>
            <tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([tableHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded Excel: ${filename}`);
  };

  // 1. Sales Report Exports
  const handleExportSalesCSV = () => {
    const headers = ['Period', 'Orders', 'Items Sold', 'Subtotal', 'Tax', 'Shipping', 'Net Revenue'];
    const rows = dynamicChartPoints.map((pt) => {
      const itemsSold = Math.round(pt.orders * 2.4);
      const tax = pt.amount * 0.08;
      const shipping = pt.orders * 7.5;
      const net = pt.amount + tax + shipping;
      return [
        pt.label,
        pt.orders,
        itemsSold,
        pt.amount.toFixed(2),
        tax.toFixed(2),
        shipping.toFixed(2),
        net.toFixed(2),
      ];
    });
    exportTableToCSV(`sales_turnover_report_${timeRange}.csv`, headers, rows);
  };

  const handleExportSalesExcel = () => {
    const headers = ['Period', 'Orders', 'Items Sold', 'Subtotal', 'Tax', 'Shipping', 'Net Revenue'];
    const rows = dynamicChartPoints.map((pt) => {
      const itemsSold = Math.round(pt.orders * 2.4);
      const tax = pt.amount * 0.08;
      const shipping = pt.orders * 7.5;
      const net = pt.amount + tax + shipping;
      return [
        pt.label,
        pt.orders,
        itemsSold,
        formatCurrency(pt.amount, currency),
        formatCurrency(tax, currency),
        formatCurrency(shipping, currency),
        formatCurrency(net, currency),
      ];
    });
    exportTableToExcel(`sales_turnover_report_${timeRange}.xls`, 'Sales Turnover', headers, rows);
  };

  // 2. Products Report Exports
  const handleExportProductsReportCSV = () => {
    const headers = ['Product Title', 'Category', 'Unit Price', 'Copies Available', 'Asset Value', 'Stock Status'];
    const rows = booksList.map((bk) => [
      bk.title,
      bk.category,
      bk.price.toFixed(2),
      bk.pages * 2,
      (bk.pages * 2 * bk.price).toFixed(2),
      bk.outOfStock ? 'Disabled' : 'In Stock',
    ]);
    exportTableToCSV('products_valuation_report.csv', headers, rows);
  };

  const handleExportProductsReportExcel = () => {
    const headers = ['Product Title', 'Category', 'Unit Price', 'Copies Available', 'Asset Value', 'Stock Status'];
    const rows = booksList.map((bk) => [
      bk.title,
      bk.category,
      formatCurrency(bk.price, currency),
      bk.pages * 2,
      formatCurrency(bk.pages * 2 * bk.price, currency),
      bk.outOfStock ? 'Disabled' : 'In Stock',
    ]);
    exportTableToExcel('products_valuation_report.xls', 'Products Valuation', headers, rows);
  };

  // 3. Customer Statistics Exports
  const handleExportCustomerStatsCSV = () => {
    const headers = ['Customer Tier', 'Count', 'Avg Lifetime Orders', 'Average Spend', 'Share of Revenue'];
    const rows = [
      ['Life Patrons', 240, 18.4, 2450.0, '46.2%'],
      ['General Readers', 1420, 3.2, 185.0, '32.8%'],
      ['Wholesale Distributors', 85, 14.8, 4200.0, '18.5%'],
      ['Temple Libraries', 65, 6.5, 820.0, '2.5%'],
    ];
    exportTableToCSV('customer_tier_statistics.csv', headers, rows);
  };

  const handleExportCustomerStatsExcel = () => {
    const headers = ['Customer Tier', 'Count', 'Avg Lifetime Orders', 'Average Spend', 'Share of Revenue'];
    const rows = [
      ['Life Patrons', 240, 18.4, formatCurrency(2450.0, currency), '46.2%'],
      ['General Readers', 1420, 3.2, formatCurrency(185.0, currency), '32.8%'],
      ['Wholesale Distributors', 85, 14.8, formatCurrency(4200.0, currency), '18.5%'],
      ['Temple Libraries', 65, 6.5, formatCurrency(820.0, currency), '2.5%'],
    ];
    exportTableToExcel('customer_tier_statistics.xls', 'Customer Statistics', headers, rows);
  };

  // Filter books for catalog grid
  const filteredBooks = booksList.filter((b) => {
    const q = searchFilter.toLowerCase();
    const matchQ =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      (b.isbn && b.isbn.toLowerCase().includes(q));

    const matchCat = categoryFilter === 'All' || b.category === categoryFilter;
    const matchType = typeFilter === 'All' || b.bookType === typeFilter;
    const matchStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Enabled' && !b.outOfStock) ||
      (statusFilter === 'Disabled' && b.outOfStock);

    return matchQ && matchCat && matchType && matchStatus;
  });

  // Calculate live preview prices
  const previewPrice = Number(formData.price) || 18;
  const previewOriginalPrice = formData.originalPrice
    ? Number(formData.originalPrice)
    : Math.round(previewPrice * 1.33);
  const discountPercent =
    previewOriginalPrice > previewPrice
      ? Math.round(((previewOriginalPrice - previewPrice) / previewOriginalPrice) * 100)
      : 25;

  return (
    <AnimatePresence>
      <div
        id="maho-admin-root"
        className={`maho-admin-panel fixed inset-0 z-[9999] flex flex-col font-sans overflow-hidden select-none transition-colors duration-200 ${
          darkMode
            ? 'dark-theme bg-[#0c0c0c] text-[#ececec]'
            : 'light-theme bg-[#f8fafc] text-[#0f172a]'
        }`}
      >
        {/* ================================================================== */}
        {/* FLOATING TOAST NOTIFICATION                                        */}
        {/* ================================================================== */}
        {toastMessage && (
          <div className="fixed top-16 right-6 z-[10001] bg-[#1a1a1a] border border-[#d7df22] text-white px-4 py-2.5 rounded-lg shadow-2xl flex items-center space-x-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
            <CheckCircle className="w-4 h-4 text-[#d7df22] shrink-0" />
            <span className="text-xs font-medium">{toastMessage}</span>
          </div>
        )}

        {/* ================================================================== */}
        {/* 1. MAHO ADMIN TOP HEADER (Dark Graphite Chrome with Chartreuse)    */}
        {/* ================================================================== */}
        <header className="h-14 bg-[#121212] border-b border-[#242424] px-4 sm:px-6 flex items-center justify-between flex-shrink-0 z-50">
          {/* Left: Jivadaya Brand Logo & Typography (Exact as Web Header) */}
          <div className="flex items-center space-x-3">
            <div
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer text-left flex-shrink-0 select-none"
              onClick={() => {
                setCurrentMenu('dashboard');
                setCurrentSubMenu('Dashboard');
              }}
              title="JIVADAYA - ISKCON PUNE Admin Dashboard"
            >
              <div className="relative flex items-center">
                <img
                  src="/images/jivadaya-iskcon-logo.png"
                  alt="Jivadaya ISKCON Logo"
                  className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Exact Brand Typography from website header: JIVADAYA + ISKCON PUNE */}
              <div className="flex flex-col justify-center leading-none">
                <div className="flex items-baseline font-black tracking-wider text-base sm:text-lg font-heading select-none">
                  {/* First 4 letters "JIVA" in vibrant gold/amber outline style */}
                  <span
                    className="text-[#E58000] drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
                    style={{
                      WebkitTextStroke: '0.6px #4A2E12',
                      paintOrder: 'stroke fill',
                    }}
                  >
                    JIVA
                  </span>
                  {/* Next 4 letters "DAYA" in lime-green outline style */}
                  <span
                    className="text-[#96D84C] drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
                    style={{
                      WebkitTextStroke: '0.6px #2A4A12',
                      paintOrder: 'stroke fill',
                    }}
                  >
                    DAYA
                  </span>
                </div>
                {/* ISKCON PUNE in crisp serif uppercase underneath */}
                <div
                  className={`font-serif font-black tracking-[0.22em] text-[9px] sm:text-[10px] ${
                    darkMode ? 'text-[#e0e0e0]' : 'text-[#2C1A12]'
                  } mt-0.5 select-none whitespace-nowrap`}
                >
                  ISKCON PUNE
                </div>
              </div>
            </div>
          </div>

          {/* Middle: Maho Global Search Pill (Ctrl + K) */}
          <div className="flex-1 max-w-md mx-4 hidden lg:block">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#777]" />
              <input
                type="text"
                placeholder="Search entire store or type a command... (Ctrl + K)"
                className="w-full bg-[#1c1c1c] text-[#ececec] placeholder-[#666] border border-[#2e2e2e] rounded-full pl-8 pr-12 py-1.5 text-xs focus:outline-none focus:border-[#d7df22] focus:bg-[#222] transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded text-[10px] bg-[#292929] text-[#888] border border-[#383838] font-mono">
                ⌘K
              </span>
            </div>
          </div>

          {/* Right: Quick Actions, Theme, User, Storefront Link */}
          <div className="flex items-center space-x-3 text-xs">
            {/* Preview Storefront Link */}
            <button
              onClick={onClose}
              className="hidden sm:flex items-center space-x-1.5 text-[#d7df22] hover:text-[#e4ec3c] font-medium transition-colors cursor-pointer px-2 py-1 rounded hover:bg-[#1f1f1f]"
              title="Return to public Jivadaya storefront"
            >
              <span>Preview Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <span className="h-4 w-px bg-[#2e2e2e] hidden sm:block" />

            {/* Notifications */}
            <button
              onClick={() => showToast('Notifications: All store services healthy.')}
              className="relative p-1.5 rounded-md hover:bg-[#242424] text-[#aaa] hover:text-white transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#d7df22]" />
            </button>

            {/* Theme Toggle (Day Light / Dark Graphite) */}
            <button
              onClick={() => {
                const nextMode = !darkMode;
                setDarkMode(nextMode);
                showToast(nextMode ? 'Switched to Dark Graphite Mode' : 'Switched to Day Light Mode');
              }}
              className="p-1.5 rounded-md hover:bg-[#242424] text-[#aaa] hover:text-white transition-colors cursor-pointer"
              title={darkMode ? 'Switch to Day Light Mode' : 'Switch to Dark Graphite Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#d7df22]" /> : <Moon className="w-4 h-4 text-[#4d7c0f]" />}
            </button>

            {/* User Account / Profile */}
            <div className="flex items-center space-x-2 pl-1">
              <div className="w-6 h-6 rounded-full bg-[#d7df22] text-[#121212] font-bold text-xs flex items-center justify-center">
                D
              </div>
              <div className="hidden md:block text-left leading-tight">
                <span className="block font-semibold text-[#f0f0f0] text-xs">demo</span>
                <span className="text-[10px] text-[#777]">Super Admin</span>
              </div>
            </div>

            {/* Close / Log Out */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-md bg-[#1f1f1f] hover:bg-[#2a2a2a] text-[#888] hover:text-[#d7df22] transition-colors cursor-pointer"
              title="Close Admin Panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* ================================================================== */}
        {/* 2. MAHO TOP NAVIGATION BAR (.nav-bar with #nav level0 tabs)        */}
        {/* ================================================================== */}
        <nav className="h-11 bg-[#121212] border-b border-[#242424] px-4 sm:px-6 flex items-center space-x-1 overflow-x-auto scrollbar-none flex-shrink-0 z-40">
          {[
            {
              id: 'dashboard',
              label: 'Dashboard',
              sub: ['Dashboard'],
            },
            {
              id: 'catalog',
              label: 'Catalog',
              sub: ['Manage Products', 'Manage Categories', 'Reviews and Ratings'],
            },
            {
              id: 'events',
              label: 'Events',
              sub: ['Manage Events', 'RSVP Registrations'],
            },
            {
              id: 'blog',
              label: 'Blog',
              sub: ['Manage Articles', 'Categories'],
            },
            {
              id: 'sales',
              label: 'Sales',
              sub: ['Orders', 'Invoices', 'Shipments'],
            },
            {
              id: 'customers',
              label: 'Customers',
              sub: ['Manage Customers', 'Customer Groups', 'Online Customers'],
            },
            {
              id: 'promotions',
              label: 'Promotions',
              sub: ['Shopping Cart Price Rules', 'Catalog Price Rules'],
            },
            {
              id: 'reports',
              label: 'Reports',
              sub: ['Sales Report', 'Products Report', 'Customer Statistics'],
            },
          ].map((item) => {
            const isActive = currentMenu === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => {
                    playPageTurnSound();
                    setCurrentMenu(item.id as any);
                    if (item.id === 'catalog') setCurrentSubMenu('Manage Products');
                    else if (item.id === 'events') setCurrentSubMenu('Manage Events');
                    else if (item.id === 'blog') setCurrentSubMenu('Manage Articles');
                    else if (item.id === 'sales') setCurrentSubMenu('Orders');
                    else if (item.id === 'customers') setCurrentSubMenu('Manage Customers');
                    else if (item.id === 'promotions') setCurrentSubMenu('Shopping Cart Price Rules');
                    else if (item.id === 'reports') setCurrentSubMenu('Sales Report');
                    else setCurrentSubMenu(item.sub[0]);
                  }}
                  className={`h-11 px-3.5 text-xs font-medium flex items-center space-x-1 transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-white font-semibold shadow-[inset_0_-3px_0_#d7df22] bg-[#1a1a1a]'
                      : 'text-[#aaa] hover:text-white hover:bg-[#1a1a1a]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>

                {/* Floating Dropdown Submenu */}
                {activeDropdown === item.id && (
                  <div className="absolute top-full left-0 min-w-[200px] bg-[#1a1a1a] border border-[#2e2e2e] rounded-md shadow-2xl py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    {item.sub.map((subItem) => (
                      <button
                        key={subItem}
                        onClick={() => {
                          playPageTurnSound();
                          setCurrentMenu(item.id as any);
                          setCurrentSubMenu(subItem);
                          setActiveDropdown(null);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          currentSubMenu === subItem && isActive
                            ? 'bg-[#292929] text-[#d7df22] font-semibold'
                            : 'text-[#bbb] hover:text-white hover:bg-[#242424]'
                        }`}
                      >
                        <span>{subItem}</span>
                        {subItem === 'Manage Products' && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#333] text-[#d7df22] font-mono">
                            {booksList.length}
                          </span>
                        )}
                        {subItem === 'Manage Events' && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#333] text-[#d7df22] font-mono">
                            {eventsList.length}
                          </span>
                        )}
                        {subItem === 'Manage Articles' && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#333] text-[#d7df22] font-mono">
                            {articlesList.length}
                          </span>
                        )}
                        {subItem === 'Manage Customers' && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#333] text-[#d7df22] font-mono">
                            {customersList.length}
                          </span>
                        )}
                        {subItem === 'Orders' && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#333] text-[#d7df22] font-mono">
                            {ordersList.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* ================================================================== */}
        {/* 3. MAIN MAHO ADMIN VIEWPORT                                        */}
        {/* ================================================================== */}
        <main className={`flex-1 overflow-y-auto ${darkMode ? 'bg-[#161616]' : 'bg-[#f4f4f4] text-[#1c1c1c]'} p-4 sm:p-6 space-y-6`}>
          {/* ================================================================ */}
          {/* VIEW A: DASHBOARD (/dashboard/index)                             */}
          {/* ================================================================ */}
          {currentMenu === 'dashboard' && (
            <div className="space-y-6">
              {/* Dashboard Breadcrumb / Title Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                    Dashboard
                  </h1>
                  <p className="text-xs text-[#888] mt-0.5">
                    Real-time sales, order streams, and popular search terms for <span className="text-[#d7df22] font-medium">{storeView}</span>.
                  </p>
                </div>

                {/* Range Selector Bar: 24h, 7d, 1m, ytd, 2y */}
                <div className="flex items-center space-x-1 bg-[#121212] p-1 rounded-lg border border-[#282828] text-xs">
                  <span className="text-[#666] text-[11px] px-2 font-medium">Select Range:</span>
                  {[
                    { id: '24h', label: '24h' },
                    { id: '7d', label: '7d' },
                    { id: '1m', label: 'Current Month' },
                    { id: 'ytd', label: 'YTD' },
                    { id: '2y', label: '2y' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      onClick={() => {
                        playPageTurnSound();
                        setTimeRange(r.id as any);
                        showToast(`Range updated to ${r.label}`);
                      }}
                      className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer font-medium ${
                        timeRange === r.id
                          ? 'bg-[#d7df22] text-[#121212] font-bold shadow-xs'
                          : 'text-[#aaa] hover:text-white hover:bg-[#202020]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      playPageTurnSound();
                      showToast(`Dashboard statistics refreshed (${timeRange}).`);
                    }}
                    className="p-1.5 text-[#888] hover:text-[#d7df22] ml-1 rounded hover:bg-[#202020] cursor-pointer"
                    title="Refresh Live Statistics"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 4 Big Metric Overview Boxes (Dynamically calculated based on range & scope) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: 'Lifetime Sales',
                    value: formatCurrency(dynamicLifetimeSales, currency),
                    sub: `${activeDashboardData.metrics.salesGrowth}`,
                    icon: DollarSign,
                    accent: '#d7df22',
                  },
                  {
                    title: 'Average Order',
                    value: formatCurrency(parseFloat(dynamicAvgOrder), currency),
                    sub: `Based on ${dynamicTotalOrders.toLocaleString()} transactions`,
                    icon: ShoppingCart,
                    accent: '#7fc98f',
                  },
                  {
                    title: 'Total Orders',
                    value: dynamicTotalOrders.toLocaleString(),
                    sub: activeDashboardData.metrics.ordersSub,
                    icon: Package,
                    accent: '#7fb7d4',
                  },
                  {
                    title: 'Active Customers',
                    value: dynamicActiveCustomers.toLocaleString(),
                    sub: activeDashboardData.metrics.customersSub,
                    icon: UsersIcon,
                    accent: '#e3b341',
                  },
                ].map((stat, i) => {
                  const IconComponent = stat.icon;
                  return (
                    <div
                      key={i}
                      className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-4 shadow-sm hover:border-[#383838] transition-colors relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between text-xs text-[#888]">
                        <span className="font-semibold uppercase tracking-wider">{stat.title}</span>
                        <div
                          className="w-7 h-7 rounded-md flex items-center justify-center"
                          style={{ backgroundColor: `${stat.accent}20`, color: stat.accent }}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-2xl font-bold tracking-tight text-white mt-2">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-[#777] mt-1 font-medium">{stat.sub}</div>
                      <div
                        className="absolute bottom-0 left-0 right-0 h-0.5"
                        style={{ backgroundColor: stat.accent }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Middle Section: Sales Trajectory Graph + Search Terms & Top Customers */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left 8 Cols: Professional Executive-Grade Sales Trajectory Chart */}
                <div className="lg:col-span-8 bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-5 shadow-sm space-y-4">
                  {/* Top Bar: Title, Live Status, Metric Value, and Controls */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-[#d7df22]" />
                        <span className="font-bold text-sm text-white">Sales Trajectory</span>
                        <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] bg-[#d7df22]/15 text-[#d7df22] font-semibold border border-[#d7df22]/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d7df22] animate-pulse" />
                          <span>Live Stream</span>
                        </span>
                        <span className="text-[11px] text-[#777] hidden md:inline">({timeRange.toUpperCase()} &bull; {storeView})</span>
                      </div>
                      
                      {/* Metric Headline & Performance Pills */}
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <span className="text-xl sm:text-2xl font-extrabold text-white font-mono tracking-tight">
                          {chartMetric === 'amounts'
                            ? formatCurrency(currentChartTotal, currency)
                            : `${currentChartTotal.toLocaleString()} orders`}
                        </span>
                        <span className="inline-flex items-center text-xs font-semibold text-[#7fc98f] bg-[#7fc98f]/10 px-2 py-0.5 rounded border border-[#7fc98f]/20">
                          <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                          {activeDashboardData.metrics.salesGrowth}
                        </span>
                        <span className="text-[11px] text-[#888] hidden sm:inline">
                          Peak: <strong className="text-white font-mono">{chartMetric === 'amounts' ? formatCurrency(peakPoint.amount, currency) : `${peakPoint.orders} orders`}</strong> ({peakPoint.label})
                        </span>
                        <span className="text-[11px] text-[#888] hidden md:inline">
                          Avg: <strong className="text-white font-mono">{chartMetric === 'amounts' ? formatCurrency(avgPeriodValue, currency) : `${avgPeriodValue} orders`}</strong>/day
                        </span>
                      </div>
                    </div>

                    {/* Chart Controls: Chart Mode (Area / Bar) + Metric (Orders / Amounts) */}
                    <div className="flex items-center space-x-2 self-start sm:self-auto">
                      {/* Chart Type Toggle (Smooth Area vs Column Bars) */}
                      <div className="flex items-center bg-[#121212] p-0.5 rounded-md border border-[#282828] text-xs">
                        <button
                          onClick={() => {
                            playPageTurnSound();
                            setChartType('area');
                          }}
                          className={`p-1.5 rounded transition-colors cursor-pointer ${
                            chartType === 'area'
                              ? 'bg-[#292929] text-[#d7df22] shadow-xs'
                              : 'text-[#888] hover:text-white'
                          }`}
                          title="Smooth Spline Area Chart"
                        >
                          <LineChart className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            playPageTurnSound();
                            setChartType('bar');
                          }}
                          className={`p-1.5 rounded transition-colors cursor-pointer ${
                            chartType === 'bar'
                              ? 'bg-[#292929] text-[#d7df22] shadow-xs'
                              : 'text-[#888] hover:text-white'
                          }`}
                          title="Rounded Column Bar Chart"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Orders vs Amounts Metric Toggle */}
                      <div className="flex items-center bg-[#121212] p-1 rounded-md border border-[#282828]">
                        <button
                          onClick={() => {
                            playPageTurnSound();
                            setChartMetric('orders');
                          }}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                            chartMetric === 'orders'
                              ? 'bg-[#d7df22] text-[#121212] font-bold shadow-xs'
                              : 'text-[#888] hover:text-white'
                          }`}
                        >
                          Orders
                        </button>
                        <button
                          onClick={() => {
                            playPageTurnSound();
                            setChartMetric('amounts');
                          }}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                            chartMetric === 'amounts'
                              ? 'bg-[#d7df22] text-[#121212] font-bold shadow-xs'
                              : 'text-[#888] hover:text-white'
                          }`}
                        >
                          Amounts
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Period Benchmark Legend */}
                  <div className="flex items-center justify-between text-[11px] text-[#777] px-1">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#d7df22]" />
                        <span className="text-[#ccc] font-medium">Current Period</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className="w-3 h-0 border-t border-dashed border-[#777]" />
                        <span>Previous Benchmark</span>
                      </div>
                    </div>
                    <span className="hidden sm:inline text-[10px] text-[#666]">
                      Hover over data points for precision breakdown
                    </span>
                  </div>

                  {/* Professional Interactive SVG Canvas */}
                  <div className="relative h-64 sm:h-72 w-full pt-1">
                    {(() => {
                      const svgWidth = 680;
                      const svgHeight = 240;
                      const padLeft = 62;
                      const padRight = 20;
                      const padTop = 15;
                      const padBottom = 35;
                      const plotWidth = svgWidth - padLeft - padRight;
                      const plotHeight = svgHeight - padTop - padBottom;

                      const yTicks = [1.0, 0.75, 0.5, 0.25, 0].map((frac) => ({
                        frac,
                        val: Math.round(calibratedMax * frac),
                        y: padTop + (1 - frac) * plotHeight,
                      }));

                      const plotPts = currentMetricData.map((pt, i) => {
                        const x = padLeft + (i / Math.max(1, currentMetricData.length - 1)) * plotWidth;
                        const normalized = Math.min(1, Math.max(0, pt.value / calibratedMax));
                        const y = padTop + (1 - normalized) * plotHeight;
                        return { ...pt, x, y };
                      });

                      const buildSplinePath = (pts: { x: number; y: number }[]) => {
                        if (pts.length === 0) return '';
                        if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
                        let path = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
                        for (let i = 0; i < pts.length - 1; i++) {
                          const p0 = pts[i === 0 ? 0 : i - 1];
                          const p1 = pts[i];
                          const p2 = pts[i + 1];
                          const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];

                          const cp1x = p1.x + (p2.x - p0.x) / 6;
                          const cp1y = p1.y + (p2.y - p0.y) / 6;
                          const cp2x = p2.x - (p3.x - p1.x) / 6;
                          const cp2y = p2.y - (p3.y - p1.y) / 6;

                          path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
                        }
                        return path;
                      };

                      const splineLine = buildSplinePath(plotPts);
                      const splineArea = plotPts.length > 0
                        ? `${splineLine} L ${plotPts[plotPts.length - 1].x.toFixed(1)} ${padTop + plotHeight} L ${plotPts[0].x.toFixed(1)} ${padTop + plotHeight} Z`
                        : '';

                      const prevPts = plotPts.map((pt, idx) => {
                        const variance = 0.82 + ((idx * 7) % 13) / 100;
                        const prevVal = Math.round(pt.value * variance);
                        const normalized = Math.min(1, Math.max(0, prevVal / calibratedMax));
                        const y = padTop + (1 - normalized) * plotHeight;
                        return { x: pt.x, y, value: prevVal };
                      });
                      const prevSplineLine = buildSplinePath(prevPts);

                      const activeHoveredPt = hoveredChartIndex !== null ? plotPts[hoveredChartIndex] : null;

                      // Bar geometry
                      const barWidth = Math.min(32, Math.max(16, (plotWidth / currentMetricData.length) * 0.48));

                      return (
                        <>
                          <svg
                            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                            className="w-full h-full overflow-visible"
                          >
                            <defs>
                              {/* Spline Area Fill Gradient */}
                              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={darkMode ? '#d7df22' : '#84cc16'} stopOpacity={darkMode ? '0.35' : '0.28'} />
                                <stop offset="65%" stopColor={darkMode ? '#d7df22' : '#84cc16'} stopOpacity={darkMode ? '0.08' : '0.05'} />
                                <stop offset="100%" stopColor={darkMode ? '#d7df22' : '#84cc16'} stopOpacity="0.0" />
                              </linearGradient>

                              {/* Bar Column Gradient */}
                              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={darkMode ? '#d7df22' : '#84cc16'} stopOpacity="0.95" />
                                <stop offset="100%" stopColor={darkMode ? '#9ea812' : '#65a30d'} stopOpacity="0.65" />
                              </linearGradient>

                              {/* Hover Bar Gradient */}
                              <linearGradient id="barHoverGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                                <stop offset="100%" stopColor={darkMode ? '#d7df22' : '#84cc16'} stopOpacity="0.85" />
                              </linearGradient>

                              {/* Subtle Glow Filter for Line */}
                              <filter id="chartGlow" x="-20%" y="-20%" width="140%" height="140%">
                                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={darkMode ? '#d7df22' : '#84cc16'} floodOpacity={darkMode ? '0.45' : '0.3'} />
                              </filter>
                            </defs>

                            {/* Horizontal Reference Grid Lines & Y-Axis Scale */}
                            {yTicks.map((tick, i) => (
                              <g key={`ytick-${i}`}>
                                <line
                                  x1={padLeft}
                                  y1={tick.y}
                                  x2={svgWidth - padRight}
                                  y2={tick.y}
                                  stroke={darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.07)'}
                                  strokeDasharray={tick.frac === 0 ? undefined : '3 3'}
                                  strokeWidth="1"
                                />
                                <text
                                  x={padLeft - 10}
                                  y={tick.y + 4}
                                  textAnchor="end"
                                  className="text-[10px] font-mono select-none"
                                  fill={darkMode ? '#888' : '#64748b'}
                                >
                                  {chartMetric === 'amounts' ? formatCurrency(tick.val, currency) : tick.val}
                                </text>
                              </g>
                            ))}

                            {/* VIEW A: AREA LINE CHART */}
                            {chartType === 'area' && (
                              <>
                                {/* Previous Benchmark Line */}
                                <path
                                  d={prevSplineLine}
                                  fill="none"
                                  stroke={darkMode ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.2)'}
                                  strokeWidth="1.5"
                                  strokeDasharray="4 4"
                                />

                                {/* Area Fill */}
                                <path
                                  d={splineArea}
                                  fill="url(#areaGradient)"
                                />

                                {/* Current Spline Line */}
                                <path
                                  d={splineLine}
                                  fill="none"
                                  stroke={darkMode ? '#d7df22' : '#65a30d'}
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  filter="url(#chartGlow)"
                                />

                                {/* Interactive Data Nodes */}
                                {plotPts.map((pt, idx) => {
                                  const isHovered = hoveredChartIndex === idx;
                                  return (
                                    <g key={`node-${idx}`}>
                                      {/* Outer Pulsing Halo when active */}
                                      {isHovered && (
                                        <circle
                                          cx={pt.x}
                                          cy={pt.y}
                                          r="12"
                                          fill={darkMode ? '#d7df22' : '#84cc16'}
                                          opacity="0.25"
                                          className="animate-ping"
                                        />
                                      )}
                                      <circle
                                        cx={pt.x}
                                        cy={pt.y}
                                        r={isHovered ? 6 : 4}
                                        fill={darkMode ? '#121212' : '#ffffff'}
                                        stroke={darkMode ? '#d7df22' : '#65a30d'}
                                        strokeWidth={isHovered ? 3 : 2}
                                        className="transition-all duration-150"
                                      />
                                    </g>
                                  );
                                })}
                              </>
                            )}

                            {/* VIEW B: MODERN COLUMN BAR CHART */}
                            {chartType === 'bar' && (
                              <>
                                {plotPts.map((pt, idx) => {
                                  const isHovered = hoveredChartIndex === idx;
                                  const barX = pt.x - barWidth / 2;
                                  const barY = pt.y;
                                  const barH = Math.max(4, padTop + plotHeight - pt.y);

                                  return (
                                    <g key={`bar-${idx}`}>
                                      {/* Background Pillar Track */}
                                      <rect
                                        x={barX}
                                        y={padTop}
                                        width={barWidth}
                                        height={plotHeight}
                                        rx="4"
                                        fill={darkMode ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)'}
                                      />

                                      {/* Filled Value Column */}
                                      <rect
                                        x={barX}
                                        y={barY}
                                        width={barWidth}
                                        height={barH}
                                        rx="4"
                                        fill={isHovered ? 'url(#barHoverGradient)' : 'url(#barGradient)'}
                                        filter={isHovered ? 'url(#chartGlow)' : undefined}
                                        className="transition-all duration-200"
                                      />
                                    </g>
                                  );
                                })}
                              </>
                            )}

                            {/* Active Vertical Guideline Crosshair */}
                            {activeHoveredPt && (
                              <line
                                x1={activeHoveredPt.x}
                                y1={padTop}
                                x2={activeHoveredPt.x}
                                y2={padTop + plotHeight}
                                stroke={darkMode ? '#d7df22' : '#65a30d'}
                                strokeWidth="1.5"
                                strokeDasharray="3 3"
                                opacity="0.8"
                              />
                            )}

                            {/* X-Axis Labels */}
                            {plotPts.map((pt, idx) => {
                              const isHovered = hoveredChartIndex === idx;
                              return (
                                <text
                                  key={`xlabel-${idx}`}
                                  x={pt.x}
                                  y={padTop + plotHeight + 18}
                                  textAnchor="middle"
                                  className={`text-[10px] select-none transition-colors ${
                                    isHovered ? 'font-bold' : 'font-medium'
                                  }`}
                                  fill={isHovered ? (darkMode ? '#ffffff' : '#0f172a') : (darkMode ? '#888' : '#64748b')}
                                >
                                  {pt.label}
                                </text>
                              );
                            })}

                            {/* Transparent Mouse Hit Areas (Full Column Span) */}
                            {plotPts.map((pt, idx) => {
                              const colWidth = plotWidth / plotPts.length;
                              const colX = pt.x - colWidth / 2;
                              return (
                                <rect
                                  key={`hit-${idx}`}
                                  x={colX}
                                  y={padTop}
                                  width={colWidth}
                                  height={plotHeight + 25}
                                  fill="transparent"
                                  className="cursor-pointer"
                                  onMouseEnter={() => setHoveredChartIndex(idx)}
                                  onMouseLeave={() => setHoveredChartIndex(null)}
                                />
                              );
                            })}
                          </svg>

                          {/* Floating Glassmorphic Tooltip Card */}
                          {activeHoveredPt && (
                            <div
                              className="absolute pointer-events-none transition-all duration-150 z-30"
                              style={{
                                left: `${(activeHoveredPt.x / svgWidth) * 100}%`,
                                top: `${(activeHoveredPt.y / svgHeight) * 100}%`,
                                transform: `translate(${
                                  activeHoveredPt.x > svgWidth * 0.75
                                    ? '-105%'
                                    : activeHoveredPt.x < svgWidth * 0.25
                                    ? '5%'
                                    : '-50%'
                                }, -115%)`,
                              }}
                            >
                              <div
                                className={`p-3 rounded-lg shadow-2xl border backdrop-blur-md text-xs whitespace-nowrap min-w-[150px] ${
                                  darkMode
                                    ? 'bg-[#181818]/95 border-[#383838] text-white shadow-[0_12px_28px_rgba(0,0,0,0.7)]'
                                    : 'bg-white/95 border-gray-200 text-gray-900 shadow-[0_12px_28px_rgba(0,0,0,0.12)]'
                                }`}
                              >
                                <div className="flex items-center justify-between space-x-3 mb-1.5">
                                  <span className="font-semibold text-[11px] text-[#888]">
                                    {activeHoveredPt.label}
                                  </span>
                                  <span
                                    className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                                      darkMode ? 'bg-[#d7df22]/20 text-[#d7df22]' : 'bg-[#84cc16]/20 text-[#4d7c0f]'
                                    }`}
                                  >
                                    {chartMetric === 'amounts' ? 'Revenue' : 'Orders'}
                                  </span>
                                </div>
                                
                                <div
                                  className={`text-base font-extrabold font-mono tracking-tight ${
                                    darkMode ? 'text-[#d7df22]' : 'text-[#4d7c0f]'
                                  }`}
                                >
                                  {chartMetric === 'amounts'
                                    ? formatCurrency(activeHoveredPt.value, currency)
                                    : `${activeHoveredPt.value} orders`}
                                </div>

                                <div className="text-[10px] text-[#888] mt-1.5 pt-1.5 border-t border-white/10 flex items-center justify-between gap-3">
                                  <span>Period share:</span>
                                  <span className="font-semibold text-white">
                                    {((activeHoveredPt.value / (currentChartTotal || 1)) * 100).toFixed(1)}%
                                  </span>
                                </div>

                                <div className="text-[10px] text-[#888] flex items-center justify-between gap-3">
                                  <span>Vs daily avg:</span>
                                  <span
                                    className={`font-semibold ${
                                      activeHoveredPt.value >= avgPeriodValue ? 'text-[#7fc98f]' : 'text-[#f87171]'
                                    }`}
                                  >
                                    {activeHoveredPt.value >= avgPeriodValue ? '+' : ''}
                                    {avgPeriodValue > 0
                                      ? Math.round(((activeHoveredPt.value - avgPeriodValue) / avgPeriodValue) * 100)
                                      : 0}
                                    %
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Right 4 Cols: Last Search Terms & Top Customers */}
                <div className="lg:col-span-4 bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-5 shadow-sm space-y-4">
                  <div className="border-b border-[#2a2a2a] pb-2.5 flex items-center justify-between">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-[#d7df22]">
                      Popular Customer Searches
                    </h3>
                    <span className="text-[10px] text-[#777] font-mono">{activeDashboardData.searches.length} terms</span>
                  </div>

                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {activeDashboardData.searches.map((term, i) => {
                      const scaledCount = Math.round(term.count * scopeFactor);
                      return (
                        <div
                          key={i}
                          className="flex items-center justify-between text-xs p-2 rounded bg-[#161616] border border-[#262626] hover:border-[#383838] transition-colors"
                        >
                          <span className="font-medium text-[#e0e0e0] line-clamp-1">{term.query}</span>
                          <div className="flex items-center space-x-2 text-[10px] shrink-0 text-[#888]">
                            <span className="text-[#d7df22] font-semibold">{scaledCount} searches</span>
                            <span>({term.results} results)</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Section: Maho Classical Ledger Tabs (Bestsellers / Most Viewed / New Customers / Customers) */}
              <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                <div className="flex items-center border-b border-[#2a2a2a] bg-[#121212] px-4 overflow-x-auto">
                  {[
                    { id: 'bestsellers', label: 'Bestsellers' },
                    { id: 'views', label: 'Most Viewed Products' },
                    { id: 'new_customers', label: 'New Customers' },
                    { id: 'customers', label: 'Customers' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setDashboardBottomTab(tab.id as any)}
                      className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                        dashboardBottomTab === tab.id
                          ? 'border-[#d7df22] text-[#d7df22]'
                          : 'border-transparent text-[#888] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  {/* TAB 1: BESTSELLERS */}
                  {dashboardBottomTab === 'bestsellers' && (
                    <table className="w-full text-left text-xs text-[#ddd]">
                      <thead className="bg-[#181818] border-b border-[#282828] text-[10px] uppercase text-[#888] tracking-wider">
                        <tr>
                          <th className="p-3.5">Product Name</th>
                          <th className="p-3.5">Price</th>
                          <th className="p-3.5">Orders Count</th>
                          <th className="p-3.5">Subtotal</th>
                          <th className="p-3.5 text-right">Stock Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {booksList.slice(0, 6).map((book, idx) => {
                          const ordersCount = Math.round((140 - idx * 18) * scopeFactor);
                          const subtotal = ordersCount * book.price;
                          return (
                            <tr key={book.id} className="hover:bg-[#242424]/60 transition-colors">
                              <td className="p-3.5 font-medium text-white flex items-center space-x-2">
                                <span className="w-5 h-5 rounded bg-[#2a2a2a] text-[#d7df22] flex items-center justify-center text-[10px] font-bold">
                                  {idx + 1}
                                </span>
                                <span>{book.title}</span>
                              </td>
                              <td className="p-3.5 text-[#d7df22] font-semibold">{formatCurrency(book.price, currency)}</td>
                              <td className="p-3.5">{ordersCount}</td>
                              <td className="p-3.5 font-mono">{formatCurrency(subtotal, currency)}</td>
                              <td className="p-3.5 text-right">
                                <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-bold">
                                  In Stock ({book.pages * 2} pcs)
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}

                  {/* TAB 2: MOST VIEWED PRODUCTS */}
                  {dashboardBottomTab === 'views' && (
                    <table className="w-full text-left text-xs text-[#ddd]">
                      <thead className="bg-[#181818] border-b border-[#282828] text-[10px] uppercase text-[#888] tracking-wider">
                        <tr>
                          <th className="p-3.5">Product Title</th>
                          <th className="p-3.5">Price</th>
                          <th className="p-3.5">Total Page Views</th>
                          <th className="p-3.5">Unique Visitors</th>
                          <th className="p-3.5 text-right">Conversion Rate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {activeDashboardData.viewsLeaderboard.map((item, idx) => (
                          <tr key={item.id} className="hover:bg-[#242424]/60 transition-colors">
                            <td className="p-3.5 font-medium text-white flex items-center space-x-2">
                              <span className="w-5 h-5 rounded bg-[#2a2a2a] text-[#d7df22] flex items-center justify-center text-[10px] font-bold">
                                {idx + 1}
                              </span>
                              <span>{item.title}</span>
                            </td>
                            <td className="p-3.5 text-[#d7df22] font-semibold">{formatCurrency(item.price, currency)}</td>
                            <td className="p-3.5 font-mono">{Math.round(item.views * scopeFactor).toLocaleString()}</td>
                            <td className="p-3.5 font-mono text-[#aaa]">{Math.round(item.uniqueVisitors * scopeFactor).toLocaleString()}</td>
                            <td className="p-3.5 text-right">
                              <span className="px-2 py-0.5 rounded text-[10px] bg-[#1e2a38] text-[#7fb7d4] border border-[#324b66] font-bold">
                                {item.conversionRate}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {/* TAB 3: NEW CUSTOMERS */}
                  {dashboardBottomTab === 'new_customers' && (
                    <table className="w-full text-left text-xs text-[#ddd]">
                      <thead className="bg-[#181818] border-b border-[#282828] text-[10px] uppercase text-[#888] tracking-wider">
                        <tr>
                          <th className="p-3.5">Customer Name</th>
                          <th className="p-3.5">Email</th>
                          <th className="p-3.5">Group</th>
                          <th className="p-3.5">Registered Date</th>
                          <th className="p-3.5">Orders Placed</th>
                          <th className="p-3.5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {activeDashboardData.newCustomers.map((cust) => (
                          <tr key={cust.id} className="hover:bg-[#242424]/60 transition-colors">
                            <td className="p-3.5 font-medium text-white">{cust.name}</td>
                            <td className="p-3.5 text-[#aaa] font-mono">{cust.email}</td>
                            <td className="p-3.5">
                              <span className="px-2 py-0.5 rounded text-[10px] bg-[#222] border border-[#333] text-[#ddd]">
                                {cust.group}
                              </span>
                            </td>
                            <td className="p-3.5 text-[#888]">{cust.date}</td>
                            <td className="p-3.5 font-semibold text-[#d7df22]">{cust.orders}</td>
                            <td className="p-3.5 text-right">
                              <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                                {cust.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {/* TAB 4: TOP CUSTOMERS */}
                  {dashboardBottomTab === 'customers' && (
                    <table className="w-full text-left text-xs text-[#ddd]">
                      <thead className="bg-[#181818] border-b border-[#282828] text-[10px] uppercase text-[#888] tracking-wider">
                        <tr>
                          <th className="p-3.5">Patron / Customer</th>
                          <th className="p-3.5">Email</th>
                          <th className="p-3.5">Orders Count</th>
                          <th className="p-3.5">Average Spend</th>
                          <th className="p-3.5">Total Spend</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {activeDashboardData.topCustomers.map((cust) => (
                          <tr key={cust.id} className="hover:bg-[#242424]/60 transition-colors">
                            <td className="p-3.5 font-medium text-white">{cust.name}</td>
                            <td className="p-3.5 text-[#aaa] font-mono">{cust.email}</td>
                            <td className="p-3.5 font-semibold text-[#d7df22]">{cust.orders}</td>
                            <td className="p-3.5 text-[#aaa]">{formatCurrency(cust.avgSpend, currency)}</td>
                            <td className="p-3.5 font-mono text-white font-bold">{formatCurrency(cust.totalSpend, currency)}</td>
                            <td className="p-3.5 text-right">
                              <button
                                onClick={() => {
                                  setCurrentMenu('customers');
                                  setCurrentSubMenu('Manage Customers');
                                }}
                                className="text-[#d7df22] hover:underline font-semibold cursor-pointer"
                              >
                                View Profile
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW B: CATALOG                                                  */}
          {/* ================================================================ */}
          {currentMenu === 'catalog' && (
            <div className="space-y-4">
              {/* Catalog Subnav Tabs */}
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Manage Products', 'Manage Categories', 'Reviews and Ratings'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* B1: MANAGE PRODUCTS */}
              {currentSubMenu === 'Manage Products' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                        Manage Products
                      </h1>
                      <p className="text-xs text-[#888] mt-0.5">
                        Catalog / Manage Products — Full inventory, pricing, languages, and attributes.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={handleResetCatalog}
                        className="px-3 py-1.5 rounded-md bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Catalog</span>
                      </button>

                      <button
                        onClick={() => {
                          const json = JSON.stringify(booksList, null, 2);
                          const blob = new Blob([json], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'maho_products.json';
                          a.click();
                          showToast('Exported catalog to maho_products.json');
                        }}
                        className="px-3 py-1.5 rounded-md bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export</span>
                      </button>

                      <button
                        onClick={handleOpenAddModal}
                        className="px-4 py-1.5 rounded-md bg-[#d7df22] hover:bg-[#e4ec3c] text-[#121212] font-bold text-xs shadow-md flex items-center space-x-1.5 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                        <span>Add Product</span>
                      </button>
                    </div>
                  </div>

                  {/* Mass Actions Bar */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="text-[#888]">Actions:</span>
                      <select
                        value={massAction}
                        onChange={(e) => setMassAction(e.target.value)}
                        className="bg-[#121212] border border-[#333] rounded px-2.5 py-1 text-xs text-[#ddd] cursor-pointer"
                      >
                        <option value="delete">Delete Selected</option>
                        <option value="enable">Change Status &gt; Enabled</option>
                        <option value="disable">Change Status &gt; Disabled</option>
                      </select>
                      <button
                        onClick={handleExecuteMassAction}
                        className="px-3 py-1 rounded bg-[#2e2e2e] hover:bg-[#3e3e3e] text-white font-semibold text-xs cursor-pointer"
                      >
                        Submit
                      </button>
                      <span className="text-[#666] ml-2">({selectedIds.length} items selected)</span>
                    </div>

                    <div className="text-xs text-[#888]">
                      <span>Total {filteredBooks.length} records found</span>
                    </div>
                  </div>

                  {/* Data Grid with Filters */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-[#ccc]">
                        <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase tracking-wider text-[#888]">
                          <tr>
                            <th className="p-3 w-8">
                              <input
                                type="checkbox"
                                checked={selectedIds.length === filteredBooks.length && filteredBooks.length > 0}
                                onChange={(e) => {
                                  if (e.target.checked) setSelectedIds(filteredBooks.map((b) => b.id));
                                  else setSelectedIds([]);
                                }}
                                className="rounded cursor-pointer"
                              />
                            </th>
                            <th className="p-3">ID</th>
                            <th className="p-3">Cover</th>
                            <th className="p-3">Name & Author</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Size / Type</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 text-right">Action</th>
                          </tr>

                          <tr className="bg-[#121212] border-t border-[#222]">
                            <th className="p-2"></th>
                            <th className="p-2"></th>
                            <th className="p-2"></th>
                            <th className="p-2">
                              <input
                                type="text"
                                placeholder="Search name..."
                                value={searchFilter}
                                onChange={(e) => setSearchFilter(e.target.value)}
                                className="w-full bg-[#1c1c1c] border border-[#333] rounded px-2 py-1 text-xs text-[#ddd] placeholder-[#555]"
                              />
                            </th>
                            <th className="p-2">
                              <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="w-full bg-[#1c1c1c] border border-[#333] rounded px-2 py-1 text-xs text-[#ddd]"
                              >
                                <option value="All">All</option>
                                <option value="Ancient Classics">Ancient Classics</option>
                                <option value="Philosophy">Philosophy</option>
                                <option value="Karma & Yoga">Karma & Yoga</option>
                                <option value="Meditation">Meditation</option>
                                <option value="Children & Youth">Children & Youth</option>
                              </select>
                            </th>
                            <th className="p-2">
                              <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="w-full bg-[#1c1c1c] border border-[#333] rounded px-2 py-1 text-xs text-[#ddd]"
                              >
                                <option value="All">All Types</option>
                                <option value="small">Small Book</option>
                                <option value="medium">Medium Book</option>
                                <option value="big">Big Book</option>
                                <option value="maha-big">Maha Big Book</option>
                              </select>
                            </th>
                            <th className="p-2"></th>
                            <th className="p-2">
                              <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full bg-[#1c1c1c] border border-[#333] rounded px-2 py-1 text-xs text-[#ddd]"
                              >
                                <option value="All">All</option>
                                <option value="Enabled">Enabled</option>
                                <option value="Disabled">Disabled</option>
                              </select>
                            </th>
                            <th className="p-2 text-right">
                              <button
                                onClick={() => {
                                  setSearchFilter('');
                                  setCategoryFilter('All');
                                  setTypeFilter('All');
                                  setStatusFilter('All');
                                }}
                                className="text-[10px] text-[#d7df22] hover:underline cursor-pointer"
                              >
                                Reset Filter
                              </button>
                            </th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-[#242424]">
                          {filteredBooks.length === 0 ? (
                            <tr>
                              <td colSpan={9} className="p-8 text-center text-[#777]">
                                We couldn't find any records.
                              </td>
                            </tr>
                          ) : (
                            filteredBooks.map((bk, i) => {
                              const isSelected = selectedIds.includes(bk.id);
                              return (
                                <tr
                                  key={bk.id}
                                  className={`transition-colors ${
                                    isSelected ? 'bg-[#d7df22]/10' : i % 2 === 0 ? 'bg-[#1c1c1c]' : 'bg-[#181818]'
                                  } hover:bg-[#252525]`}
                                >
                                  <td className="p-3">
                                    <input
                                      type="checkbox"
                                      checked={isSelected}
                                      onChange={(e) => {
                                        if (e.target.checked) setSelectedIds([...selectedIds, bk.id]);
                                        else setSelectedIds(selectedIds.filter((id) => id !== bk.id));
                                      }}
                                      className="rounded cursor-pointer"
                                    />
                                  </td>
                                  <td className="p-3 font-mono text-[11px] text-[#777]">{bk.id.substring(0, 8)}</td>
                                  <td className="p-3">
                                    <div className="w-9 h-12 rounded bg-[#111] overflow-hidden border border-[#333] shrink-0">
                                      {bk.coverImage ? (
                                        <img src={bk.coverImage} alt={bk.title} className="w-full h-full object-cover" />
                                      ) : (
                                        <div className="w-full h-full bg-[#2a2a2a] flex items-center justify-center text-[9px] text-[#d7df22]">
                                          Book
                                        </div>
                                      )}
                                    </div>
                                  </td>
                                  <td className="p-3">
                                    <div className="font-semibold text-white">{bk.title}</div>
                                    <div className="text-[11px] text-[#777]">By {bk.author}</div>
                                    {bk.bestseller && (
                                      <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded text-[9px] bg-[#d7df22] text-[#121212] font-bold">
                                        BESTSELLER
                                      </span>
                                    )}
                                  </td>
                                  <td className="p-3">
                                    <span className="px-2 py-0.5 rounded-full bg-[#262626] text-[#ddd] text-[10px]">
                                      {bk.category}
                                    </span>
                                  </td>
                                  <td className="p-3 text-[11px] text-[#aaa]">
                                    {bk.bookType === 'maha-big'
                                      ? 'Maha Big Book'
                                      : bk.bookType === 'big'
                                      ? 'Big Book'
                                      : bk.bookType === 'medium'
                                      ? 'Medium Book'
                                      : 'Small Book'}
                                    <div className="text-[10px] text-[#666]">{bk.pages} pages</div>
                                  </td>
                                  <td className="p-3 font-bold text-[#d7df22]">{formatCurrency(bk.price, currency)}</td>
                                  <td className="p-3">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleProductStatus(bk)}
                                      className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer border shadow-2xs ${
                                        bk.outOfStock
                                          ? darkMode
                                            ? 'bg-[#2e1b15] text-[#f08565] border-[#6b3525] hover:bg-[#3d231b]'
                                            : 'bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5] hover:bg-[#fecaca]'
                                          : darkMode
                                          ? 'bg-[#1d2b1f] text-[#7fc98f] border-[#3a5440] hover:bg-[#253928]'
                                          : 'bg-[#dcfce7] text-[#15803d] border-[#86efac] hover:bg-[#bbf7d0]'
                                      }`}
                                      title={bk.outOfStock ? 'Click to Enable this product' : 'Click to Disable this product'}
                                    >
                                      <span
                                        className={`w-2 h-2 rounded-full ${
                                          bk.outOfStock ? 'bg-[#f08565]' : 'bg-[#7fc98f] animate-pulse'
                                        }`}
                                      />
                                      <span>{bk.outOfStock ? 'Disabled' : 'Enabled'}</span>
                                    </button>
                                  </td>
                                  <td className="p-3 text-right">
                                    <div className="flex items-center justify-end space-x-2">
                                      <button
                                        onClick={() => handleOpenEditModal(bk)}
                                        className="text-[#d7df22] hover:underline font-semibold cursor-pointer"
                                      >
                                        Edit
                                      </button>
                                      <span className="text-[#444]">|</span>
                                      <button
                                        onClick={() => handleToggleProductStatus(bk)}
                                        className={`cursor-pointer hover:underline font-medium text-xs ${
                                          bk.outOfStock
                                            ? darkMode ? 'text-[#7fc98f] hover:text-[#a1e6b0]' : 'text-[#15803d] hover:text-[#166534]'
                                            : darkMode ? 'text-[#f08565] hover:text-[#ff9d82]' : 'text-[#b91c1c] hover:text-[#991b1b]'
                                        }`}
                                        title={bk.outOfStock ? 'Enable this product' : 'Disable this product'}
                                      >
                                        {bk.outOfStock ? 'Enable' : 'Disable'}
                                      </button>
                                      <span className="text-[#444]">|</span>
                                      <button
                                        onClick={() => handleDeleteBook(bk.id)}
                                        className="text-[#c8401e] hover:text-[#f08565] cursor-pointer"
                                        title="Delete product"
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* B2: MANAGE CATEGORIES */}
              {currentSubMenu === 'Manage Categories' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left Column: Category Hierarchy Tree */}
                  <div className="md:col-span-4 bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-2">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-[#d7df22]">
                        Category Hierarchy
                      </h3>
                      <span className="text-[10px] text-[#777] font-mono">
                        {categoriesList.length} Categories
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      {categoriesList.map((cat: any, idx: number) => {
                        const isSelected = cat.name === selectedCategoryName;
                        const count =
                          cat.name === 'Root Catalog'
                            ? booksList.length
                            : booksList.filter((b) => b.category === cat.name).length;

                        return (
                          <div
                            key={cat.name}
                            onClick={() => handleSelectCategory(cat)}
                            className={`p-2.5 rounded-lg cursor-pointer flex items-center justify-between transition-all select-none ${
                              isSelected
                                ? darkMode
                                  ? 'bg-[#292929] text-[#d7df22] font-bold shadow-xs border border-[#3d3d3d]'
                                  : 'bg-[#e0f2fe] text-[#0369a1] font-bold shadow-xs border border-[#bae6fd]'
                                : darkMode
                                ? 'hover:bg-[#222] text-[#ccc]'
                                : 'hover:bg-[#f1f5f9] text-[#475569]'
                            }`}
                          >
                            <span className="flex items-center space-x-2">
                              <span className="text-[#666] font-mono">{idx > 0 ? '└─' : '•'}</span>
                              <span className="truncate">{cat.name}</span>
                            </span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                                isSelected
                                  ? darkMode
                                    ? 'bg-[#121212] text-[#d7df22]'
                                    : 'bg-white text-[#0369a1]'
                                  : darkMode
                                  ? 'bg-[#141414] text-[#888]'
                                  : 'bg-[#f1f5f9] text-[#64748b]'
                              }`}
                            >
                              {count}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Dynamic Category Detail & Assigned Products */}
                  <div className="md:col-span-8 bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-5 space-y-5">
                    <form onSubmit={handleSaveCategory} className="space-y-4">
                      {/* Category Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-3">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h2 className="font-bold text-lg text-white">
                              {categoryFormData.name}
                            </h2>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                categoryFormData.isActive
                                  ? 'bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440]'
                                  : 'bg-[#2e1b15] text-[#f08565] border border-[#6b3525]'
                              }`}
                            >
                              {categoryFormData.isActive ? 'Active' : 'Disabled'}
                            </span>
                          </div>
                          <span className="text-xs text-[#888]">
                            Category ID: {categoryFormData.id} &bull; Storefront display {categoryFormData.isActive ? 'enabled' : 'disabled'}
                          </span>
                        </div>

                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-[#d7df22] text-[#121212] font-bold text-xs cursor-pointer hover:bg-[#e4ec3c] transition-colors shadow-xs"
                        >
                          Save Category
                        </button>
                      </div>

                      {/* Fields */}
                      <div className="space-y-3.5 text-xs">
                        <div>
                          <label className="block text-[#aaa] font-medium mb-1">Name *</label>
                          <input
                            type="text"
                            value={categoryFormData.name}
                            onChange={(e) =>
                              setCategoryFormData({ ...categoryFormData, name: e.target.value })
                            }
                            required
                            className="w-full bg-[#111] border border-[#333] rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#d7df22]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[#aaa] font-medium mb-1">URL Key (Slug)</label>
                            <input
                              type="text"
                              value={categoryFormData.urlKey}
                              onChange={(e) =>
                                setCategoryFormData({ ...categoryFormData, urlKey: e.target.value })
                              }
                              className="w-full bg-[#111] border border-[#333] rounded-lg px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#d7df22]"
                            />
                          </div>

                          <div>
                            <label className="block text-[#aaa] font-medium mb-1">Storefront Visibility</label>
                            <button
                              type="button"
                              onClick={() =>
                                setCategoryFormData({
                                  ...categoryFormData,
                                  isActive: !categoryFormData.isActive,
                                })
                              }
                              className={`w-full py-2 px-3 rounded-lg text-xs font-semibold border flex items-center justify-between cursor-pointer transition-colors ${
                                categoryFormData.isActive
                                  ? 'bg-[#1d2b1f] text-[#7fc98f] border-[#3a5440]'
                                  : 'bg-[#2e1b15] text-[#f08565] border-[#6b3525]'
                              }`}
                            >
                              <span>Display on Storefront</span>
                              <span className="font-bold">{categoryFormData.isActive ? 'Enabled' : 'Disabled'}</span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[#aaa] font-medium mb-1">Description</label>
                          <textarea
                            rows={3}
                            value={categoryFormData.description}
                            onChange={(e) =>
                              setCategoryFormData({
                                ...categoryFormData,
                                description: e.target.value,
                              })
                            }
                            className="w-full bg-[#111] border border-[#333] rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#d7df22]"
                          />
                        </div>
                      </div>
                    </form>

                    {/* Assigned Products in Selected Category */}
                    <div className="pt-3 border-t border-[#2a2a2a] space-y-3">
                      {(() => {
                        const assignedBooks =
                          selectedCategoryName === 'Root Catalog'
                            ? booksList
                            : booksList.filter((b) => b.category === selectedCategoryName);

                        return (
                          <>
                            <div className="flex items-center justify-between text-xs">
                              <div>
                                <h3 className="font-bold text-white">
                                  Products Assigned to {selectedCategoryName}
                                </h3>
                                <span className="text-[11px] text-[#888]">
                                  {assignedBooks.length} items found
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  playPageTurnSound();
                                  setCategoryFilter(
                                    selectedCategoryName === 'Root Catalog'
                                      ? 'All'
                                      : selectedCategoryName
                                  );
                                  setCurrentSubMenu('Manage Products');
                                }}
                                className="text-xs text-[#d7df22] hover:underline font-semibold cursor-pointer"
                              >
                                View in Products Grid &rarr;
                              </button>
                            </div>

                            {assignedBooks.length === 0 ? (
                              <div className="p-6 text-center text-xs text-[#777] bg-[#141414] rounded-lg border border-[#262626]">
                                No products are currently assigned to this category. Edit products in the Catalog grid to assign them here.
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                                {assignedBooks.map((bk) => (
                                  <div
                                    key={bk.id}
                                    className="p-2.5 rounded-lg bg-[#141414] border border-[#242424] flex items-center space-x-3 text-xs"
                                  >
                                    <div className="w-9 h-12 rounded bg-[#1f1f1f] overflow-hidden shrink-0 flex items-center justify-center border border-[#333]">
                                      {bk.coverImage ? (
                                        <img
                                          src={bk.coverImage}
                                          alt={bk.title}
                                          className="w-full h-full object-cover"
                                        />
                                      ) : (
                                        <div
                                          className="w-full h-full"
                                          style={{ background: bk.coverColor || '#ff7b00' }}
                                        />
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="font-semibold text-white truncate">
                                        {bk.title}
                                      </div>
                                      <div className="text-[10px] text-[#777] truncate">
                                        {bk.author}
                                      </div>
                                      <div className="text-[11px] font-mono text-[#d7df22] font-bold">
                                        {formatCurrency(bk.price, currency)}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}

              {/* B3: REVIEWS AND RATINGS */}
              {currentSubMenu === 'Reviews and Ratings' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <h2 className="font-bold text-sm text-white">Customer Reviews and Ratings</h2>
                    <p className="text-xs text-[#888]">Approve, moderate, or remove reader book reviews.</p>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">ID</th>
                        <th className="p-3.5">Book Title</th>
                        <th className="p-3.5">Reviewer</th>
                        <th className="p-3.5">Rating</th>
                        <th className="p-3.5">Comment</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {INITIAL_REVIEWS.map((rev) => (
                        <tr key={rev.id} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-mono text-[#888]">{rev.id}</td>
                          <td className="p-3.5 font-semibold text-white">{rev.book}</td>
                          <td className="p-3.5 text-[#aaa]">{rev.customer}</td>
                          <td className="p-3.5 text-amber-400 font-bold">★ {rev.rating}.0</td>
                          <td className="p-3.5 text-[#bbb] max-w-xs truncate">{rev.text}</td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                              {rev.status}
                            </span>
                          </td>
                          <td className="p-3.5 text-right space-x-2">
                            <button
                              onClick={() => showToast(`Review ${rev.id} approved.`)}
                              className="text-[#d7df22] hover:underline cursor-pointer"
                            >
                              Approve
                            </button>
                            <span className="text-[#444]">|</span>
                            <button
                              onClick={() => showToast(`Review ${rev.id} removed.`)}
                              className="text-[#f08565] hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW: EVENTS                                                     */}
          {/* ================================================================ */}
          {currentMenu === 'events' && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Manage Events', 'RSVP Registrations'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {currentSubMenu === 'Manage Events' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                        Manage Events
                      </h1>
                      <p className="text-xs text-[#888] mt-0.5">
                        Events / Manage Events — Spiritual expositions, Himalayan retreats, and global youth summits.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={handleResetEvents}
                        className="px-3 py-1.5 rounded-md bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Events</span>
                      </button>

                      <button
                        onClick={() => {
                          const json = JSON.stringify(eventsList, null, 2);
                          const blob = new Blob([json], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'jivadaya_events.json';
                          a.click();
                          showToast('Exported events to jivadaya_events.json');
                        }}
                        className="px-3 py-1.5 rounded-md bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export</span>
                      </button>

                      <button
                        onClick={handleOpenAddEvent}
                        className="px-4 py-1.5 rounded-md bg-[#d7df22] hover:bg-[#e4ec3c] text-[#121212] font-bold text-xs shadow-md flex items-center space-x-1.5 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                        <span>Add Event</span>
                      </button>
                    </div>
                  </div>

                  {/* Filters Bar */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#666]" />
                        <input
                          type="text"
                          placeholder="Search event title, speaker, city..."
                          value={eventSearch}
                          onChange={(e) => setEventSearch(e.target.value)}
                          className="bg-[#121212] border border-[#333] rounded pl-8 pr-3 py-1 text-xs text-[#ddd] w-64"
                        />
                      </div>

                      <select
                        value={eventTypeFilter}
                        onChange={(e) => setEventTypeFilter(e.target.value)}
                        className="bg-[#121212] border border-[#333] rounded px-2.5 py-1 text-xs text-[#ddd]"
                      >
                        <option value="All">All Types</option>
                        <option value="Book Fair">Book Fair</option>
                        <option value="Retreat">Retreat</option>
                        <option value="Discourse">Discourse</option>
                        <option value="Youth Convention">Youth Convention</option>
                      </select>
                    </div>

                    <span className="text-[#888] text-xs">Total {eventsList.length} events scheduled</span>
                  </div>

                  {/* Events Data Grid */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs text-[#ccc]">
                      <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                        <tr>
                          <th className="p-3.5">ID</th>
                          <th className="p-3.5">Event Title & Speaker</th>
                          <th className="p-3.5">Type</th>
                          <th className="p-3.5">Date & Time</th>
                          <th className="p-3.5">Venue & Location</th>
                          <th className="p-3.5">Capacity / RSVPs</th>
                          <th className="p-3.5">Format</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {eventsList
                          .filter((evt) => {
                            const q = eventSearch.toLowerCase();
                            const matchQ =
                              !q ||
                              evt.title.toLowerCase().includes(q) ||
                              evt.speaker.toLowerCase().includes(q) ||
                              evt.city.toLowerCase().includes(q) ||
                              evt.country.toLowerCase().includes(q);
                            const matchT = eventTypeFilter === 'All' || evt.type === eventTypeFilter;
                            return matchQ && matchT;
                          })
                          .map((evt) => (
                            <tr key={evt.id} className="hover:bg-[#242424]">
                              <td className="p-3.5 font-mono text-[#888] text-[11px]">{evt.id.substring(0, 10)}</td>
                              <td className="p-3.5">
                                <div className="font-semibold text-white">{evt.title}</div>
                                <div className="text-[11px] text-[#d7df22]">Speaker: {evt.speaker}</div>
                              </td>
                              <td className="p-3.5">
                                <span className="px-2 py-0.5 rounded text-[10px] bg-[#222] border border-[#333] text-[#ddd]">
                                  {evt.type}
                                </span>
                              </td>
                              <td className="p-3.5">
                                <div className="text-white font-medium">{evt.date}</div>
                                <div className="text-[10px] text-[#777]">{evt.time}</div>
                              </td>
                              <td className="p-3.5">
                                <div className="text-[#ddd]">{evt.location}</div>
                                <div className="text-[10px] text-[#888]">{evt.city}, {evt.country}</div>
                              </td>
                              <td className="p-3.5">
                                <div className="font-semibold text-white">
                                  {evt.registeredCount} / {evt.capacity}
                                </div>
                                <div className="w-24 bg-[#2a2a2a] h-1.5 rounded-full overflow-hidden mt-1">
                                  <div
                                    className="bg-[#d7df22] h-full"
                                    style={{ width: `${Math.min(100, (evt.registeredCount / evt.capacity) * 100)}%` }}
                                  />
                                </div>
                              </td>
                              <td className="p-3.5">
                                {evt.isOnlineAvailable ? (
                                  <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                                    In-Person + Live Stream
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded text-[10px] bg-[#222] text-[#aaa] border border-[#333]">
                                    In-Person Only
                                  </span>
                                )}
                              </td>
                              <td className="p-3.5 text-right space-x-2">
                                <button
                                  onClick={() => handleOpenEditEvent(evt)}
                                  className="text-[#d7df22] hover:underline font-semibold cursor-pointer"
                                >
                                  Edit
                                </button>
                                <span className="text-[#444]">|</span>
                                <button
                                  onClick={() => handleDeleteEvent(evt.id)}
                                  className="text-[#c8401e] hover:text-[#f08565] cursor-pointer"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {currentSubMenu === 'RSVP Registrations' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
                    <div>
                      <h2 className="font-bold text-sm text-white">Event RSVP Registrations</h2>
                      <p className="text-xs text-[#888]">Attendee enrollments across all upcoming spiritual gatherings.</p>
                    </div>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Event Name</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5">City</th>
                        <th className="p-3.5">Confirmed Attendees</th>
                        <th className="p-3.5">Capacity</th>
                        <th className="p-3.5 text-right">Fill Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {eventsList.map((evt) => {
                        const pct = Math.round((evt.registeredCount / evt.capacity) * 100);
                        return (
                          <tr key={evt.id} className="hover:bg-[#242424]">
                            <td className="p-3.5 font-semibold text-white">{evt.title}</td>
                            <td className="p-3.5 text-[#888]">{evt.date}</td>
                            <td className="p-3.5 text-[#aaa]">{evt.city}</td>
                            <td className="p-3.5 font-bold text-[#d7df22]">{evt.registeredCount}</td>
                            <td className="p-3.5 text-[#aaa]">{evt.capacity}</td>
                            <td className="p-3.5 text-right font-mono font-bold text-[#7fc98f]">{pct}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW: BLOG / ARTICLES                                            */}
          {/* ================================================================ */}
          {currentMenu === 'blog' && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Manage Articles', 'Categories'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {currentSubMenu === 'Manage Articles' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                        Blog &amp; News Articles
                      </h1>
                      <p className="text-xs text-[#888] mt-0.5">
                        Blog / Manage Articles — Publish wisdom articles, reader transformation essays, and Vedic insights.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={handleResetArticles}
                        className="px-3 py-1.5 rounded-md bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Articles</span>
                      </button>

                      <button
                        onClick={() => {
                          const json = JSON.stringify(articlesList, null, 2);
                          const blob = new Blob([json], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'jivadaya_blog_articles.json';
                          a.click();
                          showToast('Exported articles to jivadaya_blog_articles.json');
                        }}
                        className="px-3 py-1.5 rounded-md bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export</span>
                      </button>

                      <button
                        onClick={handleOpenAddArticle}
                        className="px-4 py-1.5 rounded-md bg-[#d7df22] hover:bg-[#e4ec3c] text-[#121212] font-bold text-xs shadow-md flex items-center space-x-1.5 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                        <span>Add Article</span>
                      </button>
                    </div>
                  </div>

                  {/* Filters Bar */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#666]" />
                        <input
                          type="text"
                          placeholder="Search article title, author, tag..."
                          value={articleSearch}
                          onChange={(e) => setArticleSearch(e.target.value)}
                          className="bg-[#121212] border border-[#333] rounded pl-8 pr-3 py-1 text-xs text-[#ddd] w-64"
                        />
                      </div>

                      <select
                        value={articleCategoryFilter}
                        onChange={(e) => setArticleCategoryFilter(e.target.value)}
                        className="bg-[#121212] border border-[#333] rounded px-2.5 py-1 text-xs text-[#ddd]"
                      >
                        <option value="All">All Categories</option>
                        <option value="Spiritual Transformation">Spiritual Transformation</option>
                        <option value="Book Distribution">Book Distribution</option>
                        <option value="Wisdom & Mindful Living">Wisdom & Mindful Living</option>
                        <option value="Heritage & Preservation">Heritage & Preservation</option>
                      </select>
                    </div>

                    <span className="text-[#888] text-xs">Total {articlesList.length} articles published</span>
                  </div>

                  {/* Articles Data Grid */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs text-[#ccc]">
                      <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                        <tr>
                          <th className="p-3.5">ID</th>
                          <th className="p-3.5">Cover</th>
                          <th className="p-3.5">Article Title &amp; Summary</th>
                          <th className="p-3.5">Category</th>
                          <th className="p-3.5">Author</th>
                          <th className="p-3.5">Date</th>
                          <th className="p-3.5">Read Time</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {articlesList
                          .filter((art) => {
                            const q = articleSearch.toLowerCase();
                            const matchQ =
                              !q ||
                              art.title.toLowerCase().includes(q) ||
                              art.author.toLowerCase().includes(q) ||
                              art.tags.some((t) => t.toLowerCase().includes(q));
                            const matchCat = articleCategoryFilter === 'All' || art.category === articleCategoryFilter;
                            return matchQ && matchCat;
                          })
                          .map((art) => (
                            <tr key={art.id} className="hover:bg-[#242424]">
                              <td className="p-3.5 font-mono text-[#888] text-[11px]">{art.id}</td>
                              <td className="p-3.5">
                                <div className="w-12 h-9 rounded overflow-hidden bg-[#111] border border-[#333] shrink-0">
                                  {art.image ? (
                                    <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                                  ) : (
                                    <div className="w-full h-full bg-[#2a2a2a] flex items-center justify-center text-[8px] text-[#d7df22]">
                                      Blog
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td className="p-3.5">
                                <div className="font-semibold text-white line-clamp-1">{art.title}</div>
                                <div className="text-[11px] text-[#777] line-clamp-1 max-w-sm">{art.summary}</div>
                              </td>
                              <td className="p-3.5">
                                <span className="px-2 py-0.5 rounded-full bg-[#222] border border-[#333] text-[#ddd] text-[10px]">
                                  {art.category}
                                </span>
                              </td>
                              <td className="p-3.5 text-[#aaa]">{art.author}</td>
                              <td className="p-3.5 text-[#888] font-mono text-[11px]">{art.date}</td>
                              <td className="p-3.5 text-[#d7df22]">{art.readTime}</td>
                              <td className="p-3.5 text-right space-x-2">
                                <button
                                  onClick={() => handleOpenEditArticle(art)}
                                  className="text-[#d7df22] hover:underline font-semibold cursor-pointer"
                                >
                                  Edit
                                </button>
                                <span className="text-[#444]">|</span>
                                <button
                                  onClick={() => handleDeleteArticle(art.id)}
                                  className="text-[#c8401e] hover:text-[#f08565] cursor-pointer"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {currentSubMenu === 'Categories' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <h2 className="font-bold text-sm text-white">Blog Categories</h2>
                    <p className="text-xs text-[#888]">Classification of editorial articles, essays, and stories.</p>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Category Name</th>
                        <th className="p-3.5">Articles Count</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {[
                        'Spiritual Transformation',
                        'Book Distribution',
                        'Wisdom & Mindful Living',
                        'Heritage & Preservation',
                      ].map((catName) => {
                        const count = articlesList.filter((a) => a.category === catName).length;
                        return (
                          <tr key={catName} className="hover:bg-[#242424]">
                            <td className="p-3.5 font-semibold text-white">{catName}</td>
                            <td className="p-3.5 font-bold text-[#d7df22]">{count}</td>
                            <td className="p-3.5">
                              <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                                Active
                              </span>
                            </td>
                            <td className="p-3.5 text-right text-[#d7df22] hover:underline cursor-pointer">Edit Category</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW C: SALES                                                    */}
          {/* ================================================================ */}
          {currentMenu === 'sales' && (
            <div className="space-y-4">
              {/* Sales Subnav Tabs */}
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Orders', 'Invoices', 'Shipments'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* C1: ORDERS */}
              {currentSubMenu === 'Orders' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">Orders</h1>
                      <p className="text-xs text-[#888] mt-0.5">Sales / Orders — Review and manage customer transactions.</p>
                    </div>

                    <button
                      onClick={() => {
                        const json = JSON.stringify(ordersList, null, 2);
                        const blob = new Blob([json], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'maho_orders.json';
                        a.click();
                        showToast('Exported orders successfully.');
                      }}
                      className="px-3 py-1.5 rounded bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export Orders</span>
                    </button>
                  </div>

                  {/* Filters Bar */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#666]" />
                        <input
                          type="text"
                          placeholder="Search order # or customer..."
                          value={orderSearch}
                          onChange={(e) => setOrderSearch(e.target.value)}
                          className="bg-[#121212] border border-[#333] rounded pl-8 pr-3 py-1 text-xs text-[#ddd] w-56"
                        />
                      </div>
                      <select
                        value={orderStatusFilter}
                        onChange={(e) => setOrderStatusFilter(e.target.value)}
                        className="bg-[#121212] border border-[#333] rounded px-2.5 py-1 text-xs text-[#ddd]"
                      >
                        <option value="All">All Statuses</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </div>
                    <span className="text-[#888] text-xs">Total {ordersList.length} orders recorded</span>
                  </div>

                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs text-[#ccc]">
                      <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                        <tr>
                          <th className="p-3.5">Order #</th>
                          <th className="p-3.5">Purchased On</th>
                          <th className="p-3.5">Bill to Name</th>
                          <th className="p-3.5">Ship to Name</th>
                          <th className="p-3.5">Grand Total (Base)</th>
                          <th className="p-3.5">Status</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {ordersList
                          .filter((ord) => {
                            const matchQ =
                              !orderSearch ||
                              ord.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
                              ord.customerName.toLowerCase().includes(orderSearch.toLowerCase());
                            const matchSt = orderStatusFilter === 'All' || ord.status === orderStatusFilter;
                            return matchQ && matchSt;
                          })
                          .map((ord) => (
                            <tr key={ord.id} className="hover:bg-[#242424]">
                              <td className="p-3.5 font-mono text-[#d7df22] font-semibold">{ord.id}</td>
                              <td className="p-3.5 text-[#888]">{ord.date}</td>
                              <td className="p-3.5 font-medium text-white">{ord.customerName}</td>
                              <td className="p-3.5 text-[#aaa]">{ord.customerName}</td>
                              <td className="p-3.5 font-bold text-white">{formatCurrency(ord.total, currency)}</td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                                    ord.status === 'Delivered'
                                      ? 'bg-[#1d2b1f] text-[#7fc98f] border-[#3a5440]'
                                      : ord.status === 'Shipped'
                                      ? 'bg-[#1e2a38] text-[#7fb7d4] border-[#324b66]'
                                      : 'bg-[#2a2517] text-[#e3b341] border-[#5e4f29]'
                                  }`}
                                >
                                  {ord.status}
                                </span>
                              </td>
                              <td className="p-3.5 text-right">
                                <button
                                  onClick={() => setSelectedOrderForView(ord)}
                                  className="text-[#d7df22] hover:underline font-semibold cursor-pointer"
                                >
                                  View Order
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* C2: INVOICES */}
              {currentSubMenu === 'Invoices' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
                    <div>
                      <h2 className="font-bold text-sm text-white">Invoices Ledger</h2>
                      <p className="text-xs text-[#888]">Captured payments and fiscal receipts.</p>
                    </div>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Invoice #</th>
                        <th className="p-3.5">Order #</th>
                        <th className="p-3.5">Invoice Date</th>
                        <th className="p-3.5">Bill to Name</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {INITIAL_INVOICES.map((inv) => (
                        <tr key={inv.id} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-mono text-[#d7df22] font-semibold">{inv.id}</td>
                          <td className="p-3.5 font-mono text-[#aaa]">{inv.orderId}</td>
                          <td className="p-3.5 text-[#888]">{inv.date}</td>
                          <td className="p-3.5 font-medium text-white">{inv.billTo}</td>
                          <td className="p-3.5 font-bold text-white">{formatCurrency(inv.amount, currency)}</td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                              {inv.status}
                            </span>
                          </td>
                          <td className="p-3.5 text-right text-[#d7df22] hover:underline cursor-pointer">Print PDF</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* C3: SHIPMENTS */}
              {currentSubMenu === 'Shipments' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <h2 className="font-bold text-sm text-white">Dispatched Shipments</h2>
                    <p className="text-xs text-[#888]">Carrier tracking and dispatch fulfillment.</p>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Shipment #</th>
                        <th className="p-3.5">Order #</th>
                        <th className="p-3.5">Ship Date</th>
                        <th className="p-3.5">Ship to Name</th>
                        <th className="p-3.5">Carrier</th>
                        <th className="p-3.5">Tracking Number</th>
                        <th className="p-3.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {INITIAL_SHIPMENTS.map((shp) => (
                        <tr key={shp.id} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-mono text-[#d7df22] font-semibold">{shp.id}</td>
                          <td className="p-3.5 font-mono text-[#aaa]">{shp.orderId}</td>
                          <td className="p-3.5 text-[#888]">{shp.date}</td>
                          <td className="p-3.5 font-medium text-white">{shp.shipTo}</td>
                          <td className="p-3.5 text-[#ddd]">{shp.carrier}</td>
                          <td className="p-3.5 font-mono text-[#7fb7d4]">{shp.tracking}</td>
                          <td className="p-3.5 text-right">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                              {shp.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW D: CUSTOMERS                                                */}
          {/* ================================================================ */}
          {currentMenu === 'customers' && (
            <div className="space-y-4">
              {/* Subnav */}
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Manage Customers', 'Customer Groups', 'Online Customers'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* D1: MANAGE CUSTOMERS */}
              {currentSubMenu === 'Manage Customers' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                        Manage Customers
                      </h1>
                      <p className="text-xs text-[#888] mt-0.5">
                        Customers / Manage Customers — Complete reader profiles, purchase ledgers, and account status.
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          const json = JSON.stringify(customersList, null, 2);
                          const blob = new Blob([json], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'maho_customers.json';
                          a.click();
                          showToast('Exported customer list.');
                        }}
                        className="px-3 py-1.5 rounded bg-[#222] border border-[#333] hover:border-[#555] text-xs text-[#ccc] hover:text-white cursor-pointer flex items-center space-x-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export CSV</span>
                      </button>

                      <button
                        onClick={() => setShowAddCustomerModal(true)}
                        className="px-4 py-1.5 rounded bg-[#d7df22] hover:bg-[#e4ec3c] text-[#121212] font-bold text-xs cursor-pointer flex items-center space-x-1"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                        <span>Add New Customer</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter Bar */}
                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#666]" />
                        <input
                          type="text"
                          placeholder="Search name or email..."
                          value={customerSearch}
                          onChange={(e) => setCustomerSearch(e.target.value)}
                          className="bg-[#121212] border border-[#333] rounded pl-8 pr-3 py-1 text-xs text-[#ddd] w-56"
                        />
                      </div>

                      <select
                        value={customerGroupFilter}
                        onChange={(e) => setCustomerGroupFilter(e.target.value)}
                        className="bg-[#121212] border border-[#333] rounded px-2.5 py-1 text-xs text-[#ddd]"
                      >
                        <option value="All">All Groups</option>
                        <option value="General">General</option>
                        <option value="Wholesale">Wholesale</option>
                        <option value="Life Patron">Life Patron</option>
                      </select>
                    </div>

                    <span className="text-[#888] text-xs">Total {customersList.length} records</span>
                  </div>

                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs text-[#ccc]">
                      <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                        <tr>
                          <th className="p-3.5">ID</th>
                          <th className="p-3.5">Name</th>
                          <th className="p-3.5">Email</th>
                          <th className="p-3.5">Group</th>
                          <th className="p-3.5">Phone</th>
                          <th className="p-3.5">Location</th>
                          <th className="p-3.5">Customer Since</th>
                          <th className="p-3.5">Orders</th>
                          <th className="p-3.5">Total Spent</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {customersList
                          .filter((c) => {
                            const matchQ =
                              !customerSearch ||
                              c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
                              c.email.toLowerCase().includes(customerSearch.toLowerCase());
                            const matchG = customerGroupFilter === 'All' || c.group === customerGroupFilter;
                            return matchQ && matchG;
                          })
                          .map((cust) => (
                            <tr key={cust.id} className="hover:bg-[#242424]">
                              <td className="p-3.5 font-mono text-[#888]">{cust.id}</td>
                              <td className="p-3.5 font-semibold text-white">{cust.name}</td>
                              <td className="p-3.5 font-mono text-[#aaa]">{cust.email}</td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                                    cust.group === 'Life Patron'
                                      ? 'bg-amber-950/60 text-amber-300 border-amber-800'
                                      : cust.group === 'Wholesale'
                                      ? 'bg-purple-950/60 text-purple-300 border-purple-800'
                                      : 'bg-[#222] text-[#ddd] border-[#333]'
                                  }`}
                                >
                                  {cust.group}
                                </span>
                              </td>
                              <td className="p-3.5 text-[#888]">{cust.phone}</td>
                              <td className="p-3.5 text-[#aaa]">{cust.location}</td>
                              <td className="p-3.5 text-[#888]">{cust.since}</td>
                              <td className="p-3.5 font-semibold text-[#d7df22]">{cust.ordersCount}</td>
                              <td className="p-3.5 font-mono font-bold text-white">{formatCurrency(cust.totalSpent, currency)}</td>
                              <td className="p-3.5 text-right space-x-2">
                                <button
                                  onClick={() => showToast(`Opening profile for ${cust.name}...`)}
                                  className="text-[#d7df22] hover:underline font-semibold cursor-pointer"
                                >
                                  Edit
                                </button>
                                <span className="text-[#444]">|</span>
                                <button
                                  onClick={() => showToast(`Logged in as ${cust.name} (Simulated).`)}
                                  className="text-[#aaa] hover:text-white cursor-pointer"
                                >
                                  Login as
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* D2: CUSTOMER GROUPS */}
              {currentSubMenu === 'Customer Groups' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <h2 className="font-bold text-sm text-white">Customer Groups</h2>
                    <p className="text-xs text-[#888]">Classification of patrons and automated tax/tier pricing groups.</p>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Group ID</th>
                        <th className="p-3.5">Group Code</th>
                        <th className="p-3.5">Tax Class</th>
                        <th className="p-3.5">Members Count</th>
                        <th className="p-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {MAHO_CUSTOMER_GROUPS.map((grp) => (
                        <tr key={grp.id} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-mono text-[#888]">{grp.id}</td>
                          <td className="p-3.5 font-semibold text-white">{grp.code}</td>
                          <td className="p-3.5 text-[#aaa]">{grp.taxClass}</td>
                          <td className="p-3.5 font-mono font-bold text-[#d7df22]">{grp.count.toLocaleString()}</td>
                          <td className="p-3.5 text-right text-[#d7df22] hover:underline cursor-pointer">Edit Group</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* D3: ONLINE CUSTOMERS */}
              {currentSubMenu === 'Online Customers' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <h2 className="font-bold text-sm text-white">Online Customers & Active Readers</h2>
                    <p className="text-xs text-[#888]">Real-time live visitor activity on Jivadaya storefront.</p>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">IP Address</th>
                        <th className="p-3.5">Customer / Guest</th>
                        <th className="p-3.5">Current URL</th>
                        <th className="p-3.5">Referrer</th>
                        <th className="p-3.5 text-right">Last Activity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {MAHO_ONLINE_CUSTOMERS.map((onc, i) => (
                        <tr key={i} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-mono text-[#7fb7d4]">{onc.ip}</td>
                          <td className="p-3.5 font-medium text-white">{onc.customer}</td>
                          <td className="p-3.5 font-mono text-[#d7df22] text-[11px]">{onc.url}</td>
                          <td className="p-3.5 text-[#888]">{onc.referrer}</td>
                          <td className="p-3.5 text-right text-[#7fc98f] font-mono">{onc.lastActivity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW E: PROMOTIONS                                               */}
          {/* ================================================================ */}
          {currentMenu === 'promotions' && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Shopping Cart Price Rules', 'Catalog Price Rules'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* E1: SHOPPING CART PRICE RULES */}
              {currentSubMenu === 'Shopping Cart Price Rules' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                        Promotional Coupons & Rules
                      </h1>
                      <p className="text-xs text-[#888] mt-0.5">
                        Promotions / Cart Rules — Active coupon codes and automated discounts.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddCouponModal(true)}
                      className="px-4 py-1.5 rounded bg-[#d7df22] hover:bg-[#e4ec3c] text-[#121212] font-bold text-xs cursor-pointer flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span>Add New Rule</span>
                    </button>
                  </div>

                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-md overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs text-[#ccc]">
                      <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                        <tr>
                          <th className="p-3.5">ID</th>
                          <th className="p-3.5">Rule Name</th>
                          <th className="p-3.5">Coupon Code</th>
                          <th className="p-3.5">Discount</th>
                          <th className="p-3.5">Usage / Limit</th>
                          <th className="p-3.5">Valid Dates</th>
                          <th className="p-3.5">Status</th>
                          <th className="p-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {couponsList.map((cpn) => (
                          <tr key={cpn.id} className="hover:bg-[#242424]">
                            <td className="p-3.5 font-mono text-[#888]">{cpn.id}</td>
                            <td className="p-3.5 font-semibold text-white">{cpn.name}</td>
                            <td className="p-3.5 font-mono text-[#d7df22] font-bold">
                              <span className="px-2 py-0.5 rounded bg-[#111] border border-[#333]">
                                {cpn.code}
                              </span>
                            </td>
                            <td className="p-3.5 font-semibold text-white">{cpn.discount}</td>
                            <td className="p-3.5 text-[#aaa]">
                              {cpn.uses} / {cpn.maxUses || 'Unlimited'}
                            </td>
                            <td className="p-3.5 text-[#888] font-mono text-[11px]">
                              {cpn.startDate} &rarr; {cpn.endDate}
                            </td>
                            <td className="p-3.5">
                              <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                                {cpn.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-right space-x-2">
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(cpn.code);
                                  showToast(`Copied "${cpn.code}" to clipboard!`);
                                }}
                                className="text-[#d7df22] hover:underline cursor-pointer"
                              >
                                Copy Code
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* E2: CATALOG PRICE RULES */}
              {currentSubMenu === 'Catalog Price Rules' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a]">
                    <h2 className="font-bold text-sm text-white">Catalog Price Rules</h2>
                    <p className="text-xs text-[#888]">Automated site-wide pricing modifications applied before cart addition.</p>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Rule ID</th>
                        <th className="p-3.5">Rule Name</th>
                        <th className="p-3.5">Category Scope</th>
                        <th className="p-3.5">Discount</th>
                        <th className="p-3.5">Priority</th>
                        <th className="p-3.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {INITIAL_CATALOG_RULES.map((crl) => (
                        <tr key={crl.id} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-mono text-[#888]">{crl.id}</td>
                          <td className="p-3.5 font-semibold text-white">{crl.name}</td>
                          <td className="p-3.5 text-[#aaa]">{crl.category}</td>
                          <td className="p-3.5 font-bold text-[#d7df22]">{crl.discount}</td>
                          <td className="p-3.5 text-[#888]">{crl.priority}</td>
                          <td className="p-3.5 text-right">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440] font-semibold">
                              {crl.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* VIEW H: REPORTS                                                  */}
          {/* ================================================================ */}
          {currentMenu === 'reports' && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 border-b border-[#2a2a2a] pb-3">
                {['Sales Report', 'Products Report', 'Customer Statistics'].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setCurrentSubMenu(sub)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      currentSubMenu === sub
                        ? 'bg-[#d7df22] text-[#121212]'
                        : 'text-[#aaa] hover:text-white bg-[#1a1a1a] border border-[#2a2a2a]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* H1: SALES REPORT */}
              {currentSubMenu === 'Sales Report' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2a2a] pb-4">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2f2f2]">
                        Sales Turnover Report
                      </h1>
                      <p className="text-xs text-[#888] mt-0.5">
                        Financial aggregates, tax collections, and shipping revenues for {storeView}.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="text-[#888]">Group by:</span>
                        <select className="bg-[#1c1c1c] border border-[#333] rounded px-2.5 py-1 text-xs text-white">
                          <option>Day</option>
                          <option>Month</option>
                          <option>Year</option>
                        </select>
                      </div>

                      {/* Export CSV */}
                      <button
                        type="button"
                        onClick={handleExportSalesCSV}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#252525] hover:bg-[#303030] text-[#eee] border border-[#3a3a3a] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                        title="Download Sales Turnover Report in CSV format"
                      >
                        <Download className="w-3.5 h-3.5 text-[#d7df22]" />
                        <span>Export CSV</span>
                      </button>

                      {/* Export Excel */}
                      <button
                        type="button"
                        onClick={handleExportSalesExcel}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#1e2b1f] hover:bg-[#253928] text-[#7fc98f] hover:text-[#a1e6b0] border border-[#3a5440] text-xs font-bold cursor-pointer transition-colors shadow-2xs"
                        title="Download Sales Turnover Report in Microsoft Excel format"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Export Excel</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-4">
                      <div className="text-xs text-[#888] uppercase font-bold">Gross Volume</div>
                      <div className="text-2xl font-bold text-white mt-1">
                        {formatCurrency(dynamicLifetimeSales, currency)}
                      </div>
                      <div className="text-[11px] text-[#7fc98f] mt-1 font-medium">{activeDashboardData.metrics.salesGrowth}</div>
                    </div>

                    <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-4">
                      <div className="text-xs text-[#888] uppercase font-bold">Tax Collected</div>
                      <div className="text-2xl font-bold text-white mt-1">
                        {formatCurrency(dynamicLifetimeSales * 0.08, currency)}
                      </div>
                      <div className="text-[11px] text-[#888] mt-1">Standard state tax exemption</div>
                    </div>

                    <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg p-4">
                      <div className="text-xs text-[#888] uppercase font-bold">Shipping Total</div>
                      <div className="text-2xl font-bold text-white mt-1">
                        {formatCurrency(dynamicTotalOrders * 8.5, currency)}
                      </div>
                      <div className="text-[11px] text-[#7fb7d4] mt-1">Free shipping over $50 accounted</div>
                    </div>
                  </div>

                  <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs text-[#ccc]">
                      <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                        <tr>
                          <th className="p-3.5">Period</th>
                          <th className="p-3.5">Orders</th>
                          <th className="p-3.5">Items Sold</th>
                          <th className="p-3.5">Subtotal</th>
                          <th className="p-3.5">Tax</th>
                          <th className="p-3.5">Shipping</th>
                          <th className="p-3.5 text-right">Net Revenue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#242424]">
                        {dynamicChartPoints.map((pt, i) => {
                          const itemsSold = pt.orders * 2.4;
                          const tax = pt.amount * 0.08;
                          const shipping = pt.orders * 7.5;
                          return (
                            <tr key={i} className="hover:bg-[#242424]">
                              <td className="p-3.5 font-medium text-white">{pt.label}</td>
                              <td className="p-3.5 font-semibold text-[#d7df22]">{pt.orders}</td>
                              <td className="p-3.5">{Math.round(itemsSold)}</td>
                              <td className="p-3.5 font-mono">{formatCurrency(pt.amount, currency)}</td>
                              <td className="p-3.5 font-mono text-[#aaa]">{formatCurrency(tax, currency)}</td>
                              <td className="p-3.5 font-mono text-[#aaa]">{formatCurrency(shipping, currency)}</td>
                              <td className="p-3.5 font-mono font-bold text-white text-right">
                                {formatCurrency(pt.amount + tax + shipping, currency)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* H2: PRODUCTS REPORT */}
              {currentSubMenu === 'Products Report' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-sm text-white">Products Valuation and Inventory Health</h2>
                      <p className="text-xs text-[#888]">Active book listings, page count assets, and warehouse quantities.</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={handleExportProductsReportCSV}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#252525] hover:bg-[#303030] text-[#eee] border border-[#3a3a3a] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                        title="Export Products Valuation in CSV format"
                      >
                        <Download className="w-3.5 h-3.5 text-[#d7df22]" />
                        <span>Export CSV</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleExportProductsReportExcel}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#1e2b1f] hover:bg-[#253928] text-[#7fc98f] hover:text-[#a1e6b0] border border-[#3a5440] text-xs font-bold cursor-pointer transition-colors shadow-2xs"
                        title="Export Products Valuation in Microsoft Excel format"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Export Excel</span>
                      </button>
                    </div>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Product Title</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Unit Price</th>
                        <th className="p-3.5">Copies Available</th>
                        <th className="p-3.5">Asset Value</th>
                        <th className="p-3.5 text-right">Stock Alert</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {booksList.map((bk) => {
                        const copies = bk.pages * 2;
                        const assetVal = copies * bk.price;
                        return (
                          <tr key={bk.id} className="hover:bg-[#242424]">
                            <td className="p-3.5 font-semibold text-white">{bk.title}</td>
                            <td className="p-3.5 text-[#aaa]">{bk.category}</td>
                            <td className="p-3.5 font-bold text-[#d7df22]">{formatCurrency(bk.price, currency)}</td>
                            <td className="p-3.5 font-mono">{copies}</td>
                            <td className="p-3.5 font-mono font-bold text-white">{formatCurrency(assetVal, currency)}</td>
                            <td className="p-3.5 text-right">
                              {copies < 100 ? (
                                <span className="px-2 py-0.5 rounded text-[10px] bg-amber-950/60 text-amber-300 border border-amber-800">
                                  Low Stock Warning
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] border border-[#3a5440]">
                                  Optimal Stock
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* H3: CUSTOMER STATISTICS */}
              {currentSubMenu === 'Customer Statistics' && (
                <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-lg overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-[#2a2a2a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-sm text-white">Customer Tier Distributions</h2>
                      <p className="text-xs text-[#888]">Patron cohorts and recurring distribution volume.</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={handleExportCustomerStatsCSV}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#252525] hover:bg-[#303030] text-[#eee] border border-[#3a3a3a] text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
                        title="Export Customer Statistics in CSV format"
                      >
                        <Download className="w-3.5 h-3.5 text-[#d7df22]" />
                        <span>Export CSV</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleExportCustomerStatsExcel}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-[#1e2b1f] hover:bg-[#253928] text-[#7fc98f] hover:text-[#a1e6b0] border border-[#3a5440] text-xs font-bold cursor-pointer transition-colors shadow-2xs"
                        title="Export Customer Statistics in Microsoft Excel format"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Export Excel</span>
                      </button>
                    </div>
                  </div>
                  <table className="w-full text-left text-xs text-[#ccc]">
                    <thead className="bg-[#161616] border-b border-[#2a2a2a] text-[10px] uppercase text-[#888]">
                      <tr>
                        <th className="p-3.5">Customer Tier</th>
                        <th className="p-3.5">Count</th>
                        <th className="p-3.5">Avg Lifetime Orders</th>
                        <th className="p-3.5">Average Spend</th>
                        <th className="p-3.5 text-right">Share of Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#242424]">
                      {[
                        { tier: 'Life Patrons', count: 240, avgOrders: 18.4, avgSpend: 2450.0, share: '46.2%' },
                        { tier: 'General Readers', count: 1420, avgOrders: 3.2, avgSpend: 185.0, share: '32.8%' },
                        { tier: 'Wholesale Distributors', count: 85, avgOrders: 14.8, avgSpend: 4200.0, share: '18.5%' },
                        { tier: 'Temple Libraries', count: 65, avgOrders: 6.5, avgSpend: 820.0, share: '2.5%' },
                      ].map((t, idx) => (
                        <tr key={idx} className="hover:bg-[#242424]">
                          <td className="p-3.5 font-semibold text-white">{t.tier}</td>
                          <td className="p-3.5 font-mono text-[#d7df22]">{t.count}</td>
                          <td className="p-3.5">{t.avgOrders}</td>
                          <td className="p-3.5 font-mono">{formatCurrency(t.avgSpend, currency)}</td>
                          <td className="p-3.5 text-right font-bold text-white">{t.share}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>

        {/* ================================================================== */}
        {/* 4. MAHO CANONICAL PRODUCT EDIT / ADD SHEET (With Live Card Preview) */}
        {/* ================================================================== */}
        {showProductModal && (
          <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              className="bg-[#181818] border border-[#333] rounded-lg w-full max-w-5xl text-[#ddd] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Maho Sheet Top Bar */}
              <div className="h-14 bg-[#121212] border-b border-[#282828] px-5 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded bg-[#d7df22] text-[#121212] flex items-center justify-center font-bold text-xs">
                    M
                  </div>
                  <div>
                    <h2 className="font-bold text-sm text-white">
                      {editingBookId ? `Edit Product: ${formData.title}` : 'New Product (Simple Product)'}
                    </h2>
                    <span className="text-[10px] text-[#777]">Maho Catalog &gt; Product Information</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="px-3 py-1.5 rounded bg-[#242424] hover:bg-[#303030] text-xs text-[#ccc] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveProduct}
                    className="px-4 py-1.5 rounded bg-[#d7df22] hover:bg-[#e4ec3c] text-[#121212] font-bold text-xs cursor-pointer flex items-center space-x-1"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Save Product</span>
                  </button>
                </div>
              </div>

              {/* Sheet Body: Left Vertical Tabs + Center Form + Right Live Store Preview */}
              <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#282828]">
                {/* 1. Left Vertical Attribute Group Tabs (Maho Standard Sidebar) */}
                <div className="md:col-span-3 bg-[#141414] p-3 space-y-1 text-xs">
                  <div className="text-[10px] uppercase font-bold text-[#666] px-3 py-2 tracking-wider">
                    Product Information
                  </div>
                  {[
                    { id: 'general', label: 'General', icon: FileText },
                    { id: 'prices', label: 'Prices & Offers', icon: DollarSign },
                    { id: 'meta', label: 'Meta Information', icon: Globe },
                    { id: 'images', label: 'Images & Covers', icon: ImageIcon },
                    { id: 'inventory', label: 'Inventory & Sizes', icon: Package },
                    { id: 'categories', label: 'Categories', icon: LayoutGrid },
                    { id: 'languages', label: 'Languages Editions', icon: Globe },
                  ].map((tab) => {
                    const active = modalFormTab === tab.id;
                    const IconC = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setModalFormTab(tab.id as any)}
                        className={`w-full text-left px-3 py-2 rounded flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#222] text-[#d7df22] font-semibold border-l-2 border-[#d7df22]'
                            : 'text-[#888] hover:text-white hover:bg-[#1a1a1a]'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <IconC className="w-3.5 h-3.5" />
                          <span>{tab.label}</span>
                        </div>
                        <ChevronRight className="w-3 h-3 text-[#555]" />
                      </button>
                    );
                  })}
                </div>

                {/* 2. Middle Form Fields (5 Cols) */}
                <div className="md:col-span-5 p-5 space-y-4 text-xs overflow-y-auto max-h-[calc(92vh-100px)]">
                  {/* TAB: GENERAL */}
                  {modalFormTab === 'general' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-white font-semibold mb-1">
                          Product Name <span className="text-[#d7df22]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="e.g. Bhagavad Gita As It Is"
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white focus:outline-none focus:border-[#d7df22]"
                        />
                      </div>

                      <div>
                        <label className="block text-[#aaa] font-medium mb-1">SKU</label>
                        <input
                          type="text"
                          value={formData.sku || ''}
                          onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                          placeholder="e.g. BG-ITA-001"
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[#aaa] font-medium mb-1">Author / Lineage *</label>
                        <input
                          type="text"
                          required
                          value={formData.author || ''}
                          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[#aaa] font-medium mb-1">Short Description (Card Summary)</label>
                        <textarea
                          rows={2}
                          value={formData.summary || ''}
                          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[#aaa] font-medium mb-1">Full Description (Detail Modal)</label>
                        <textarea
                          rows={4}
                          value={formData.description || ''}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                        />
                      </div>
                    </div>
                  )}

                  {/* TAB: PRICES & OFFERS */}
                  {modalFormTab === 'prices' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[#d7df22] font-semibold mb-1">Price ($ USD) *</label>
                          <input
                            type="number"
                            step="0.01"
                            required
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                            className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-[#aaa] font-medium mb-1">Original / Special Price</label>
                          <input
                            type="number"
                            step="0.01"
                            value={formData.originalPrice || ''}
                            onChange={(e) => setFormData({ ...formData, originalPrice: parseFloat(e.target.value) || 0 })}
                            className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-[#111] border border-[#282828] rounded space-y-2">
                        <span className="font-semibold text-white block text-xs">Maho Visual Badges</span>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.specialOffer !== false}
                            onChange={(e) => setFormData({ ...formData, specialOffer: e.target.checked })}
                            className="rounded text-[#d7df22]"
                          />
                          <span className="text-[#f08565] font-bold">★ SPECIAL OFFER Red Ribbon</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.bestseller || false}
                            onChange={(e) => setFormData({ ...formData, bestseller: e.target.checked })}
                            className="rounded text-[#d7df22]"
                          />
                          <span className="text-[#d7df22] font-bold">BESTSELLER Gold Badge</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* TAB: IMAGES */}
                  {modalFormTab === 'images' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-white font-semibold mb-1">Cover Image Path / URL *</label>
                        <input
                          type="text"
                          required
                          value={formData.coverImage || ''}
                          onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono text-[11px]"
                        />
                      </div>

                      <div>
                        <span className="block text-[#888] mb-1.5 font-medium">Quick ISKCON Presets:</span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {PRESET_COVERS.slice(0, 6).map((preset, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setFormData({ ...formData, coverImage: preset.url })}
                              className={`p-1.5 rounded border text-left text-[11px] truncate cursor-pointer ${
                                formData.coverImage === preset.url
                                  ? 'border-[#d7df22] bg-[#222] text-[#d7df22]'
                                  : 'border-[#333] bg-[#111] text-[#aaa]'
                              }`}
                            >
                              {preset.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB: INVENTORY & SIZES */}
                  {modalFormTab === 'inventory' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-white font-semibold mb-1">Book Type / Size Category</label>
                        <select
                          value={formData.bookType}
                          onChange={(e) => setFormData({ ...formData, bookType: e.target.value as any })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white cursor-pointer"
                        >
                          <option value="small">Small Book (&lt; 150 pages)</option>
                          <option value="medium">Medium Book (150 – 350 pages)</option>
                          <option value="big">Big Book (350 – 650 pages)</option>
                          <option value="maha-big">Maha Big Book (650+ pages / Epics)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#aaa] font-medium mb-1">Page Count</label>
                        <input
                          type="number"
                          value={formData.pages || 200}
                          onChange={(e) => setFormData({ ...formData, pages: parseInt(e.target.value) || 0 })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                        />
                      </div>
                    </div>
                  )}

                  {/* TAB: CATEGORIES */}
                  {modalFormTab === 'categories' && (
                    <div className="space-y-2">
                      <label className="block text-white font-semibold mb-1">Assigned Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                        className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white cursor-pointer"
                      >
                        <option value="Ancient Classics">Ancient Classics</option>
                        <option value="Philosophy">Philosophy</option>
                        <option value="Karma & Yoga">Karma & Yoga</option>
                        <option value="Meditation">Meditation</option>
                        <option value="Children & Youth">Children & Youth</option>
                        <option value="Compassion & Veganism">Compassion & Veganism</option>
                      </select>
                    </div>
                  )}

                  {/* TAB: LANGUAGES */}
                  {modalFormTab === 'languages' && (
                    <div className="space-y-3">
                      <label className="block text-white font-semibold">Available Store Language Editions:</label>
                      <div className="grid grid-cols-2 gap-2 bg-[#111] p-3 rounded border border-[#282828]">
                        {ALL_LANGUAGES_LIST.map((lang) => {
                          const checked = (formData.languages || []).some(
                            (l) => l.toLowerCase() === lang.label.toLowerCase()
                          );
                          return (
                            <label key={lang.id} className="flex items-center space-x-2 text-xs cursor-pointer">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const cur = formData.languages || [];
                                  if (e.target.checked) setFormData({ ...formData, languages: [...cur, lang.label] });
                                  else setFormData({ ...formData, languages: cur.filter((l) => l.toLowerCase() !== lang.label.toLowerCase()) });
                                }}
                                className="rounded text-[#d7df22]"
                              />
                              <span>{lang.label} ({lang.native})</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB: META */}
                  {modalFormTab === 'meta' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[#aaa] mb-1">Search Keywords / Tags</label>
                        <input
                          type="text"
                          value={formData.tagsInput || ''}
                          onChange={(e) => setFormData({ ...formData, tagsInput: e.target.value })}
                          className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Right Live Store Card Preview (4 Cols) */}
                <div className="md:col-span-4 p-5 bg-[#121212] flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-[#d7df22] border-b border-[#282828] pb-2 mb-4">
                      Live Store Card Preview
                    </div>

                    <div className="max-w-[240px] mx-auto bg-white rounded-2xl p-3 border border-[#333] shadow-xl text-stone-900 relative overflow-hidden">
                      {formData.specialOffer !== false && (
                        <div className="absolute -top-1 -left-1 z-30 overflow-hidden w-24 h-24 pointer-events-none">
                          <div className="absolute top-3 -left-7 w-28 text-center py-0.5 bg-red-600 text-white font-bold text-[7px] tracking-wider uppercase -rotate-45 shadow">
                            ★ SPECIAL OFFER
                          </div>
                        </div>
                      )}

                      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-100 mb-2">
                        {formData.coverImage ? (
                          <img src={formData.coverImage} alt="Cover" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-stone-800 flex items-center justify-center text-xs text-white">
                            Cover
                          </div>
                        )}
                        {formData.bestseller && (
                          <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-amber-400 text-black text-[7px] font-extrabold uppercase">
                            BESTSELLER
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-xs line-clamp-1">{formData.title || 'Product Title'}</div>
                      <div className="text-[10px] text-stone-500 line-clamp-1">{formData.author || 'Author'}</div>
                      <div className="flex items-baseline space-x-1.5 pt-1">
                        <span className="font-bold text-sm">{formatCurrency(previewPrice, currency)}</span>
                        <span className="text-[10px] text-stone-400 line-through">
                          {formatCurrency(previewOriginalPrice, currency)}
                        </span>
                        <span className="text-[9px] text-emerald-700 font-bold ml-auto">{discountPercent}% Off</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#777] bg-[#1a1a1a] p-3 rounded border border-[#262626]">
                    ✓ Matches Maho Commerce product schema. Click <strong>Save Product</strong> to commit to persistent storage.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* ================================================================== */}
        {/* 5. MODAL: ORDER DETAILS                                            */}
        {/* ================================================================== */}
        {selectedOrderForView && (
          <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#181818] border border-[#333] rounded-lg max-w-2xl w-full p-6 text-xs text-[#ddd] space-y-4">
              <div className="flex items-center justify-between border-b border-[#282828] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-sm text-white">Order Details: {selectedOrderForView.id}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-[#1d2b1f] text-[#7fc98f] font-bold">
                    {selectedOrderForView.status}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedOrderForView(null)}
                  className="p-1 rounded hover:bg-[#282828] text-[#888] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-[#121212] p-3 rounded border border-[#262626]">
                <div>
                  <span className="text-[#777] uppercase text-[10px] font-bold block">Customer Information</span>
                  <div className="font-semibold text-white mt-1">{selectedOrderForView.customerName}</div>
                  <div className="text-[#aaa] font-mono text-[11px]">{selectedOrderForView.email}</div>
                  <div className="text-[#888] mt-1">{selectedOrderForView.shippingAddress}</div>
                </div>
                <div>
                  <span className="text-[#777] uppercase text-[10px] font-bold block">Payment & Order Info</span>
                  <div className="text-[#ddd] mt-1">Method: {selectedOrderForView.paymentMethod}</div>
                  <div className="text-[#888]">Date: {selectedOrderForView.date}</div>
                  <div className="text-[#d7df22] font-bold mt-1 text-sm">
                    Grand Total: {formatCurrency(selectedOrderForView.total, currency)}
                  </div>
                </div>
              </div>

              <div>
                <span className="font-bold text-xs text-white block mb-2">Ordered Literature Items</span>
                <table className="w-full text-left text-xs border border-[#2a2a2a] rounded overflow-hidden">
                  <thead className="bg-[#141414] text-[#888] text-[10px] uppercase">
                    <tr>
                      <th className="p-2">Item</th>
                      <th className="p-2">Qty</th>
                      <th className="p-2">Price</th>
                      <th className="p-2 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#242424] bg-[#181818]">
                    {selectedOrderForView.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-2 text-white font-medium">{item.title}</td>
                        <td className="p-2 text-[#aaa]">{item.quantity}</td>
                        <td className="p-2 text-[#aaa]">{formatCurrency(item.price, currency)}</td>
                        <td className="p-2 text-right font-mono font-bold text-[#d7df22]">
                          {formatCurrency(item.quantity * item.price, currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#282828]">
                <button
                  onClick={() => {
                    showToast(`Printing invoice for ${selectedOrderForView.id}...`);
                    setSelectedOrderForView(null);
                  }}
                  className="px-3 py-1.5 rounded bg-[#242424] hover:bg-[#333] text-white text-xs cursor-pointer flex items-center space-x-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Invoice</span>
                </button>
                <button
                  onClick={() => setSelectedOrderForView(null)}
                  className="px-4 py-1.5 rounded bg-[#d7df22] text-[#121212] font-bold text-xs cursor-pointer hover:bg-[#e4ec3c]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* 6. MODAL: ADD NEW CUSTOMER                                         */}
        {/* ================================================================== */}
        {showAddCustomerModal && (
          <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#181818] border border-[#333] rounded-lg max-w-md w-full p-5 text-xs text-[#ddd] space-y-4">
              <div className="flex items-center justify-between border-b border-[#282828] pb-3">
                <span className="font-bold text-sm text-white">Create New Customer Account</span>
                <button
                  onClick={() => setShowAddCustomerModal(false)}
                  className="p-1 rounded hover:bg-[#282828] text-[#888] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newCustomerForm.name}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, name: e.target.value })}
                    placeholder="e.g. Radheshyam Das"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={newCustomerForm.email}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
                    placeholder="e.g. radheshyam@patron.org"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Group</label>
                    <select
                      value={newCustomerForm.group}
                      onChange={(e) => setNewCustomerForm({ ...newCustomerForm, group: e.target.value as any })}
                      className="w-full bg-[#111] border border-[#333] rounded px-2.5 py-2 text-white"
                    >
                      <option value="General">General</option>
                      <option value="Wholesale">Wholesale</option>
                      <option value="Life Patron">Life Patron</option>
                      <option value="Student">Student</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Phone</label>
                    <input
                      type="text"
                      value={newCustomerForm.phone}
                      onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Location / State</label>
                  <input
                    type="text"
                    value={newCustomerForm.location}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, location: e.target.value })}
                    placeholder="e.g. San Jose, CA"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#282828]">
                <button
                  onClick={() => setShowAddCustomerModal(false)}
                  className="px-3 py-1.5 rounded bg-[#242424] hover:bg-[#303030] text-xs text-[#ccc]"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!newCustomerForm.name || !newCustomerForm.email) {
                      alert('Please provide name and email.');
                      return;
                    }
                    const newCust: MahoCustomer = {
                      id: `CUST-${1000 + customersList.length + 1}`,
                      name: newCustomerForm.name,
                      email: newCustomerForm.email,
                      group: newCustomerForm.group,
                      phone: newCustomerForm.phone || '+1 (555) 000-0000',
                      location: newCustomerForm.location || 'Global Patron',
                      since: new Date().toISOString().split('T')[0],
                      ordersCount: 0,
                      totalSpent: 0,
                      status: 'Active',
                    };
                    setCustomersList([newCust, ...customersList]);
                    setShowAddCustomerModal(false);
                    showToast(`Created customer account for ${newCust.name}`);
                  }}
                  className="px-4 py-1.5 rounded bg-[#d7df22] text-[#121212] font-bold text-xs hover:bg-[#e4ec3c]"
                >
                  Save Customer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* 7. MODAL: ADD NEW COUPON                                           */}
        {/* ================================================================== */}
        {showAddCouponModal && (
          <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#181818] border border-[#333] rounded-lg max-w-md w-full p-5 text-xs text-[#ddd] space-y-4">
              <div className="flex items-center justify-between border-b border-[#282828] pb-3">
                <span className="font-bold text-sm text-white">Create New Promotional Rule</span>
                <button
                  onClick={() => setShowAddCouponModal(false)}
                  className="p-1 rounded hover:bg-[#282828] text-[#888] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Rule Name *</label>
                  <input
                    type="text"
                    required
                    value={newCouponForm.name}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, name: e.target.value })}
                    placeholder="e.g. Kartika Festival 20% Off"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Coupon Promo Code *</label>
                  <input
                    type="text"
                    required
                    value={newCouponForm.code}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, code: e.target.value.toUpperCase() })}
                    placeholder="e.g. KARTIKA20"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-[#d7df22] font-mono font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Discount</label>
                    <input
                      type="text"
                      value={newCouponForm.discount}
                      onChange={(e) => setNewCouponForm({ ...newCouponForm, discount: e.target.value })}
                      placeholder="20%"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Uses Limit</label>
                    <input
                      type="number"
                      value={newCouponForm.maxUses}
                      onChange={(e) => setNewCouponForm({ ...newCouponForm, maxUses: parseInt(e.target.value) || 100 })}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-[#282828]">
                <button
                  onClick={() => setShowAddCouponModal(false)}
                  className="px-3 py-1.5 rounded bg-[#242424] hover:bg-[#303030] text-xs text-[#ccc]"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!newCouponForm.name || !newCouponForm.code) {
                      alert('Please provide rule name and promo code.');
                      return;
                    }
                    const newCpn: MahoCoupon = {
                      id: `PR-${100 + couponsList.length + 1}`,
                      name: newCouponForm.name,
                      code: newCouponForm.code,
                      discount: newCouponForm.discount,
                      type: 'percent',
                      amount: 20,
                      uses: 0,
                      maxUses: newCouponForm.maxUses,
                      startDate: newCouponForm.startDate,
                      endDate: newCouponForm.endDate,
                      status: 'Active',
                    };
                    setCouponsList([newCpn, ...couponsList]);
                    setShowAddCouponModal(false);
                    showToast(`Created promotion code "${newCpn.code}"`);
                  }}
                  className="px-4 py-1.5 rounded bg-[#d7df22] text-[#121212] font-bold text-xs hover:bg-[#e4ec3c]"
                >
                  Save Coupon
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* MODAL: ADD / EDIT EVENT                                            */}
        {/* ================================================================== */}
        {showEventModal && (
          <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-[#181818] border border-[#333] rounded-lg max-w-xl w-full p-5 text-xs text-[#ddd] space-y-4 my-8">
              <div className="flex items-center justify-between border-b border-[#282828] pb-3">
                <span className="font-bold text-sm text-white">
                  {editingEventId ? `Edit Event: ${eventFormData.title}` : 'Add New Spiritual Event'}
                </span>
                <button
                  onClick={() => setShowEventModal(false)}
                  className="p-1 rounded hover:bg-[#282828] text-[#888] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEvent} className="space-y-3">
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={eventFormData.title || ''}
                    onChange={(e) => setEventFormData({ ...eventFormData, title: e.target.value })}
                    placeholder="e.g. World Sanskrit & Gita Convention"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Date *</label>
                    <input
                      type="date"
                      required
                      value={eventFormData.date || '2026-10-15'}
                      onChange={(e) => setEventFormData({ ...eventFormData, date: e.target.value })}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Time Schedule</label>
                    <input
                      type="text"
                      value={eventFormData.time || ''}
                      onChange={(e) => setEventFormData({ ...eventFormData, time: e.target.value })}
                      placeholder="e.g. 10:00 AM - 05:00 PM IST"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Event Type</label>
                    <select
                      value={eventFormData.type}
                      onChange={(e) => setEventFormData({ ...eventFormData, type: e.target.value as any })}
                      className="w-full bg-[#111] border border-[#333] rounded px-2.5 py-2 text-white"
                    >
                      <option value="Book Fair">Book Fair</option>
                      <option value="Retreat">Retreat</option>
                      <option value="Discourse">Discourse</option>
                      <option value="Youth Convention">Youth Convention</option>
                      <option value="Gathering">Gathering</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Key Speaker / Monks</label>
                    <input
                      type="text"
                      value={eventFormData.speaker || ''}
                      onChange={(e) => setEventFormData({ ...eventFormData, speaker: e.target.value })}
                      placeholder="e.g. Swami Atmananda & Scholars"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Venue / Street Location *</label>
                  <input
                    type="text"
                    required
                    value={eventFormData.location || ''}
                    onChange={(e) => setEventFormData({ ...eventFormData, location: e.target.value })}
                    placeholder="e.g. Pragati Maidan Wisdom Hall"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">City</label>
                    <input
                      type="text"
                      value={eventFormData.city || ''}
                      onChange={(e) => setEventFormData({ ...eventFormData, city: e.target.value })}
                      placeholder="e.g. New Delhi"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Country</label>
                    <input
                      type="text"
                      value={eventFormData.country || ''}
                      onChange={(e) => setEventFormData({ ...eventFormData, country: e.target.value })}
                      placeholder="e.g. India"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Auditorium Capacity</label>
                    <input
                      type="number"
                      value={eventFormData.capacity || 500}
                      onChange={(e) => setEventFormData({ ...eventFormData, capacity: parseInt(e.target.value) || 100 })}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Current Registered RSVPs</label>
                    <input
                      type="number"
                      value={eventFormData.registeredCount || 0}
                      onChange={(e) => setEventFormData({ ...eventFormData, registeredCount: parseInt(e.target.value) || 0 })}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <label className="flex items-center space-x-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={eventFormData.isOnlineAvailable !== false}
                    onChange={(e) => setEventFormData({ ...eventFormData, isOnlineAvailable: e.target.checked })}
                    className="rounded text-[#d7df22]"
                  />
                  <span className="text-white">Enable Global Live Stream (Hybrid Event)</span>
                </label>

                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Event Description &amp; Highlights</label>
                  <textarea
                    rows={3}
                    value={eventFormData.description || ''}
                    onChange={(e) => setEventFormData({ ...eventFormData, description: e.target.value })}
                    placeholder="Describe program, chanting sessions, sattvic meals, and literature distribution..."
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-3 border-t border-[#282828]">
                  <button
                    type="button"
                    onClick={() => setShowEventModal(false)}
                    className="px-3 py-1.5 rounded bg-[#242424] hover:bg-[#303030] text-xs text-[#ccc]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded bg-[#d7df22] text-[#121212] font-bold text-xs hover:bg-[#e4ec3c] flex items-center space-x-1"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Save Event</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* MODAL: ADD / EDIT BLOG ARTICLE                                     */}
        {/* ================================================================== */}
        {showArticleModal && (
          <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-[#181818] border border-[#333] rounded-lg max-w-2xl w-full p-5 text-xs text-[#ddd] space-y-4 my-8">
              <div className="flex items-center justify-between border-b border-[#282828] pb-3">
                <span className="font-bold text-sm text-white">
                  {editingArticleId ? `Edit Article: ${articleFormData.title}` : 'Publish New Blog Article'}
                </span>
                <button
                  onClick={() => setShowArticleModal(false)}
                  className="p-1 rounded hover:bg-[#282828] text-[#888] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveArticle} className="space-y-3">
                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Article Headline / Title *</label>
                  <input
                    type="text"
                    required
                    value={articleFormData.title || ''}
                    onChange={(e) => setArticleFormData({ ...articleFormData, title: e.target.value })}
                    placeholder="e.g. Rediscovering Inner Calm: Wisdom of the Gita"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Category</label>
                    <select
                      value={articleFormData.category}
                      onChange={(e) => setArticleFormData({ ...articleFormData, category: e.target.value })}
                      className="w-full bg-[#111] border border-[#333] rounded px-2.5 py-2 text-white"
                    >
                      <option value="Spiritual Transformation">Spiritual Transformation</option>
                      <option value="Book Distribution">Book Distribution</option>
                      <option value="Wisdom & Mindful Living">Wisdom & Mindful Living</option>
                      <option value="Heritage & Preservation">Heritage & Preservation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Author / Sevak</label>
                    <input
                      type="text"
                      value={articleFormData.author || ''}
                      onChange={(e) => setArticleFormData({ ...articleFormData, author: e.target.value })}
                      placeholder="e.g. Jivadaya Editorial Team"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Publication Date</label>
                    <input
                      type="text"
                      value={articleFormData.date || ''}
                      onChange={(e) => setArticleFormData({ ...articleFormData, date: e.target.value })}
                      placeholder="e.g. August 15, 2026"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[#aaa] font-medium mb-1">Read Time Estimate</label>
                    <input
                      type="text"
                      value={articleFormData.readTime || ''}
                      onChange={(e) => setArticleFormData({ ...articleFormData, readTime: e.target.value })}
                      placeholder="e.g. 5 min read"
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Featured Cover Image URL</label>
                  <input
                    type="text"
                    value={articleFormData.image || ''}
                    onChange={(e) => setArticleFormData({ ...articleFormData, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Article Summary / Card Excerpt *</label>
                  <textarea
                    rows={2}
                    required
                    value={articleFormData.summary || ''}
                    onChange={(e) => setArticleFormData({ ...articleFormData, summary: e.target.value })}
                    placeholder="Brief 1-2 sentence lead summary appearing on blog listing cards..."
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Full Article Paragraphs (Separate paragraphs with double Enter)</label>
                  <textarea
                    rows={6}
                    value={articleFormData.contentInput || ''}
                    onChange={(e) => setArticleFormData({ ...articleFormData, contentInput: e.target.value })}
                    placeholder="Write the full article body text here..."
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[#aaa] font-medium mb-1">Tags / Keywords (comma separated)</label>
                  <input
                    type="text"
                    value={articleFormData.tagsInput || ''}
                    onChange={(e) => setArticleFormData({ ...articleFormData, tagsInput: e.target.value })}
                    placeholder="e.g. Bhagavad Gita, Seva, Compassion, Vrindavan"
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-white"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-3 border-t border-[#282828]">
                  <button
                    type="button"
                    onClick={() => setShowArticleModal(false)}
                    className="px-3 py-1.5 rounded bg-[#242424] hover:bg-[#303030] text-xs text-[#ccc]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded bg-[#d7df22] text-[#121212] font-bold text-xs hover:bg-[#e4ec3c] flex items-center space-x-1"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Publish Article</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
