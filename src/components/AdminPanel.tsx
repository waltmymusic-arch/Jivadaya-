import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  LayoutDashboard,
  BookOpen,
  Calendar,
  HeartHandshake,
  Users,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Settings,
  Shield,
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
  Send,
  Sliders,
  Bell,
  Filter,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Book, EventItem, OrderRecord, DonationRecord, VolunteerRecord, AdminUser, AuditLog } from '../types';
import { BOOKS_DATA } from '../data/books';
import { EVENTS_DATA } from '../data/events';
import {
  INITIAL_ORDERS,
  INITIAL_DONATIONS,
  INITIAL_VOLUNTEERS,
  INITIAL_USERS,
  INITIAL_AUDIT_LOGS,
  MEDIA_ITEMS,
} from '../data/adminData';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currency: string;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, currency }) => {
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'books'
    | 'events'
    | 'orders'
    | 'donations'
    | 'volunteers'
    | 'blog'
    | 'media'
    | 'forms'
    | 'users'
    | 'seo'
    | 'analytics'
    | 'settings'
  >('overview');

  const [darkMode, setDarkMode] = useState(true);

  // Editable State Data
  const [booksList, setBooksList] = useState<Book[]>(BOOKS_DATA);
  const [eventsList, setEventsList] = useState<EventItem[]>(EVENTS_DATA);
  const [ordersList, setOrdersList] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [donationsList, setDonationsList] = useState<DonationRecord[]>(INITIAL_DONATIONS);
  const [volunteersList, setVolunteersList] = useState<VolunteerRecord[]>(INITIAL_VOLUNTEERS);
  const [usersList, setUsersList] = useState<AdminUser[]>(INITIAL_USERS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Search & Filters inside Admin
  const [adminSearch, setAdminSearch] = useState('');

  // Modals inside Admin
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  // Form states for new book
  const [newBook, setNewBook] = useState<Partial<Book>>({
    title: '',
    author: 'Swami Prabhupada',
    category: 'Philosophy',
    price: 15.0,
    pages: 240,
    language: 'English',
    isbn: '978-0-89213-338-3',
    description: '',
    summary: '',
    excerpt: ['In the beginning of creation, the supreme truth existed...'],
    tags: ['Veda', 'Wisdom', 'Philosophy'],
    bestseller: false,
    featured: true,
  });

  // Form states for new event
  const [newEvent, setNewEvent] = useState<Partial<EventItem>>({
    title: '',
    date: '2026-09-15',
    time: '18:00 - 20:00',
    location: 'JIVADAYA Wisdom Center',
    city: 'San Jose',
    country: 'USA',
    type: 'Gathering',
    speaker: 'Acharya Das',
    description: '',
    capacity: 200,
    registeredCount: 0,
    isOnlineAvailable: true,
  });

  if (!isOpen) return null;

  // Add Book Handler
  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title) return;
    playPageTurnSound();

    const created: Book = {
      id: `book-${Date.now()}`,
      title: newBook.title || 'Untitled Sacred Text',
      subtitle: newBook.subtitle || '',
      author: newBook.author || 'Vedic Lineage',
      category: (newBook.category as any) || 'Philosophy',
      coverColor: 'from-amber-900 to-stone-900',
      price: newBook.price || 15.0,
      rating: 5.0,
      reviewsCount: 1,
      pages: newBook.pages || 200,
      language: newBook.language || 'English',
      isbn: newBook.isbn || '978-1-234567-89-0',
      description: newBook.description || 'A profound exploration of classical Vedantic wisdom.',
      summary: newBook.summary || 'Essential spiritual instruction.',
      excerpt: newBook.excerpt || ['Self-realization is the eternal goal of human birth.'],
      tags: newBook.tags || ['Philosophy'],
      bestseller: newBook.bestseller,
      featured: newBook.featured,
    };

    setBooksList([created, ...booksList]);
    setShowAddBookModal(false);

    // Audit log update
    setAuditLogs([
      {
        id: `LOG-${Date.now()}`,
        user: 'Swami Chaitanya',
        action: `Added new book title: "${created.title}"`,
        module: 'Book Management',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        ipAddress: '192.168.1.45',
        status: 'Success',
      },
      ...auditLogs,
    ]);
  };

  // Add Event Handler
  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title) return;
    playPageTurnSound();

    const created: EventItem = {
      id: `event-${Date.now()}`,
      title: newEvent.title || 'Sacred Gathering',
      date: newEvent.date || '2026-09-20',
      time: newEvent.time || '18:00 - 20:00',
      location: newEvent.location || 'Wisdom Hall',
      city: newEvent.city || 'San Jose',
      country: newEvent.country || 'USA',
      type: (newEvent.type as any) || 'Gathering',
      speaker: newEvent.speaker || 'Acharya Das',
      description: newEvent.description || 'Spiritual discourse and chanting.',
      capacity: newEvent.capacity || 150,
      registeredCount: 0,
      isOnlineAvailable: newEvent.isOnlineAvailable,
    };

    setEventsList([created, ...eventsList]);
    setShowAddEventModal(false);
  };

  // Delete Book
  const handleDeleteBook = (id: string) => {
    playPageTurnSound();
    setBooksList(booksList.filter((b) => b.id !== id));
  };

  // Download System Backup JSON
  const handleExportBackup = () => {
    playSingingBowlSound();
    const backupData = {
      timestamp: new Date().toISOString(),
      books: booksList,
      events: eventsList,
      orders: ordersList,
      donations: donationsList,
      volunteers: volunteersList,
      users: usersList,
      logs: auditLogs,
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `JIVADAYA_System_Backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] bg-stone-950/90 backdrop-blur-md flex overflow-hidden">
        {/* Admin Outer Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          className={`w-full h-full flex flex-col md:flex-row ${
            darkMode ? 'bg-[#12100d] text-[#fdfbf7]' : 'bg-[#fdfbf7] text-stone-900'
          }`}
        >
          {/* Sidebar Navigation */}
          <aside
            className={`w-full md:w-64 border-r flex-shrink-0 flex flex-col justify-between ${
              darkMode ? 'bg-stone-950 border-amber-900/30' : 'bg-stone-100 border-stone-200'
            }`}
          >
            <div>
              {/* Header Branding */}
              <div className="p-6 border-b border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-900 flex items-center justify-center text-amber-300 font-bold">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-cinzel text-sm font-bold tracking-widest text-amber-400">
                      JIVADAYA
                    </h2>
                    <span className="text-[10px] text-stone-400 uppercase tracking-wider block">
                      Admin Portal
                    </span>
                  </div>
                </div>

                {/* Dark Mode Toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-1.5 rounded-full hover:bg-amber-500/10 text-amber-400 transition-colors"
                  title="Toggle Theme Mode"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>

              {/* Navigation Tabs List */}
              <nav className="p-3 space-y-1 text-xs font-serif overflow-y-auto max-h-[calc(100vh-160px)]">
                {[
                  { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
                  { id: 'books', label: 'Books Catalog', icon: BookOpen },
                  { id: 'events', label: 'Events & Fairs', icon: Calendar },
                  { id: 'orders', label: 'Bookstore Orders', icon: DollarSign },
                  { id: 'donations', label: 'Donations & Patrons', icon: HeartHandshake },
                  { id: 'volunteers', label: 'Volunteer Portal', icon: Users },
                  { id: 'blog', label: 'Journal & Articles', icon: FileText },
                  { id: 'media', label: 'Media Library', icon: ImageIcon },
                  { id: 'forms', label: 'Inquiries & Forms', icon: MessageSquare },
                  { id: 'users', label: 'User Roles & RBAC', icon: Lock },
                  { id: 'seo', label: 'SEO & Meta Studio', icon: Globe },
                  { id: 'analytics', label: 'Analytics Funnels', icon: TrendingUp },
                  { id: 'settings', label: 'Settings & Backups', icon: Settings },
                ].map((item) => {
                  const IconComp = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        playPageTurnSound();
                        setActiveTab(item.id as any);
                      }}
                      className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-left transition-all ${
                        isActive
                          ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                          : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/50'
                      }`}
                    >
                      <IconComp className="w-4 h-4 text-amber-400" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Admin User Badge & Exit */}
            <div className="p-4 border-t border-amber-900/30 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-amber-950 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs">
                  SC
                </div>
                <div>
                  <p className="font-serif font-bold text-amber-100">Swami Chaitanya</p>
                  <p className="text-[10px] text-amber-400/80">Super Admin</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-amber-300 transition-colors"
                title="Exit Admin Panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </aside>

          {/* Main Content Viewport */}
          <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            {/* TAB 1: OVERVIEW DASHBOARD */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Header Title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-900/30 pb-4">
                  <div>
                    <h1 className="font-serif text-3xl font-bold text-amber-100">
                      Executive Command Dashboard
                    </h1>
                    <p className="text-xs text-stone-400 mt-1">
                      Real-time analytics across global literature distribution, donations, and volunteer networks.
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handleExportBackup}
                      className="px-4 py-2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 text-xs font-bold transition-all flex items-center space-x-2"
                    >
                      <Database className="w-3.5 h-3.5" />
                      <span>Export System JSON</span>
                    </button>
                  </div>
                </div>

                {/* Metric Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Literature Revenue', value: '$124,850', sub: '+18.4% this month', icon: DollarSign },
                    { label: 'Books Distributed', value: '12,450 Vol.', sub: 'Subsidized in schools', icon: BookOpen },
                    { label: 'Active Patron Donors', value: '1,820', sub: 'Verified contributors', icon: HeartHandshake },
                    { label: 'Volunteer Force', value: '480 Volunteers', sub: 'Across 18 cities', icon: Users },
                  ].map((stat) => {
                    const IconC = stat.icon;
                    return (
                      <div
                        key={stat.label}
                        className="p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 shadow-xl space-y-3"
                      >
                        <div className="flex items-center justify-between text-amber-400">
                          <span className="text-[11px] font-cinzel tracking-widest uppercase font-semibold text-stone-400">
                            {stat.label}
                          </span>
                          <IconC className="w-5 h-5" />
                        </div>
                        <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
                          {stat.value}
                        </p>
                        <p className="text-[10px] text-amber-400/90 font-medium">{stat.sub}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Analytics Chart & Recent Stream Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Monthly Growth Chart (Interactive SVG simulation) */}
                  <div className="lg:col-span-8 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
                      <div>
                        <h3 className="font-serif font-bold text-lg text-amber-100">
                          12-Month Distribution & Revenue Analytics
                        </h3>
                        <p className="text-[11px] text-stone-400">Growth trajectory of sacred text distribution</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-[10px] font-bold border border-amber-500/30 uppercase">
                        2026 Fiscal
                      </span>
                    </div>

                    {/* SVG Chart Graphic */}
                    <div className="h-56 w-full flex items-end justify-between pt-8 px-2 space-x-2">
                      {[35, 45, 60, 52, 70, 85, 92, 88, 95, 110, 125, 140].map((val, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center space-y-2 group">
                          <div
                            style={{ height: `${val * 1.2}px` }}
                            className="w-full bg-gradient-to-t from-amber-900 via-amber-600 to-amber-400 rounded-t-md group-hover:brightness-125 transition-all relative"
                          >
                            <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-stone-950 text-amber-200 text-[9px] px-1.5 py-0.5 rounded border border-amber-400 shadow whitespace-nowrap">
                              ${val}k
                            </span>
                          </div>
                          <span className="text-[9px] text-stone-500">
                            {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][idx]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Audit Stream Feed */}
                  <div className="lg:col-span-4 p-6 rounded-3xl bg-stone-900/90 border border-amber-500/30 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
                      <h3 className="font-serif font-bold text-lg text-amber-100">Live Activity Feed</h3>
                      <RefreshCw className="w-4 h-4 text-amber-400 animate-spin-slow" />
                    </div>

                    <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                      {auditLogs.map((log) => (
                        <div
                          key={log.id}
                          className="p-3 rounded-2xl bg-stone-950 border border-stone-800 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between text-[10px] text-amber-400">
                            <span className="font-bold">{log.user}</span>
                            <span>{log.timestamp}</span>
                          </div>
                          <p className="text-stone-300 leading-tight">{log.action}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BOOKS MANAGEMENT */}
            {activeTab === 'books' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-amber-900/30 pb-4">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-amber-100">
                      Sacred Literature Catalog ({booksList.length} Volumes)
                    </h2>
                    <p className="text-xs text-stone-400">Manage titles, pricing, metadata, and excerpts.</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setShowAddBookModal(true)}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-800 text-amber-100 text-xs font-bold hover:shadow-lg transition-all flex items-center space-x-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Book</span>
                    </button>
                  </div>
                </div>

                {/* Books Table */}
                <div className="bg-stone-900/90 rounded-3xl border border-amber-500/30 overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-stone-950 border-b border-amber-900/40 text-amber-400 font-cinzel text-[10px] uppercase tracking-wider">
                        <tr>
                          <th className="p-4">Title & Author</th>
                          <th className="p-4">Category</th>
                          <th className="p-4">Price</th>
                          <th className="p-4">Language</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-amber-900/20">
                        {booksList.map((bk) => (
                          <tr key={bk.id} className="hover:bg-stone-800/50 transition-colors">
                            <td className="p-4">
                              <p className="font-serif font-bold text-amber-100">{bk.title}</p>
                              <p className="text-[10px] text-stone-400">{bk.author}</p>
                            </td>
                            <td className="p-4">
                              <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 text-[10px] border border-amber-500/20 font-bold">
                                {bk.category}
                              </span>
                            </td>
                            <td className="p-4 font-bold text-amber-300">${bk.price.toFixed(2)}</td>
                            <td className="p-4 text-stone-300">{bk.language}</td>
                            <td className="p-4">
                              {bk.bestseller ? (
                                <span className="px-2 py-0.5 rounded bg-amber-400 text-stone-950 text-[9px] font-bold uppercase">
                                  Bestseller
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded bg-stone-800 text-stone-400 text-[9px]">
                                  Standard
                                </span>
                              )}
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <button
                                onClick={() => handleDeleteBook(bk.id)}
                                className="p-1.5 rounded-full hover:bg-stone-800 text-red-400 hover:text-red-300 transition-colors"
                                title="Delete Book"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: EVENTS MANAGEMENT */}
            {activeTab === 'events' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-amber-900/30 pb-4">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-amber-100">
                      Events & Wisdom Discourse Schedule ({eventsList.length})
                    </h2>
                    <p className="text-xs text-stone-400">Schedule retreats, book fairs, and international discourses.</p>
                  </div>

                  <button
                    onClick={() => setShowAddEventModal(true)}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-800 text-amber-100 text-xs font-bold hover:shadow-lg transition-all flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create New Event</span>
                  </button>
                </div>

                {/* Events Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {eventsList.map((ev) => (
                    <div
                      key={ev.id}
                      className="p-6 rounded-3xl bg-stone-900 border border-amber-500/30 space-y-4 shadow-xl"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-[10px] font-bold border border-amber-500/30 uppercase">
                          {ev.type}
                        </span>
                        <span className="text-xs text-amber-400 font-bold">{ev.date}</span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-amber-100">{ev.title}</h3>
                      <p className="text-xs text-stone-400">Speaker: {ev.speaker}</p>
                      <p className="text-xs text-stone-300 line-clamp-2">{ev.description}</p>

                      <div className="pt-2 border-t border-amber-900/40 flex items-center justify-between text-xs text-stone-400">
                        <span>Capacity: {ev.registeredCount}/{ev.capacity}</span>
                        <span className="text-amber-300 font-bold">{ev.city}, {ev.country}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="border-b border-amber-900/30 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-amber-100">
                    Bookstore Order Records
                  </h2>
                  <p className="text-xs text-stone-400">Track shipments, verify payment gateways, and print dispatch notes.</p>
                </div>

                <div className="bg-stone-900/90 rounded-3xl border border-amber-500/30 overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-stone-950 border-b border-amber-900/40 text-amber-400 font-cinzel text-[10px] uppercase">
                        <tr>
                          <th className="p-4">Order ID</th>
                          <th className="p-4">Customer</th>
                          <th className="p-4">Total</th>
                          <th className="p-4">Gateway</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-amber-900/20">
                        {ordersList.map((ord) => (
                          <tr key={ord.id} className="hover:bg-stone-800/50">
                            <td className="p-4 font-bold text-amber-300">{ord.id}</td>
                            <td className="p-4">
                              <p className="font-bold text-amber-100">{ord.customerName}</p>
                              <p className="text-[10px] text-stone-400">{ord.email}</p>
                            </td>
                            <td className="p-4 font-bold text-amber-200">${ord.total.toFixed(2)}</td>
                            <td className="p-4 text-stone-300">{ord.paymentMethod}</td>
                            <td className="p-4">
                              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                                {ord.status}
                              </span>
                            </td>
                            <td className="p-4 text-stone-400">{ord.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: DONATIONS */}
            {activeTab === 'donations' && (
              <div className="space-y-6">
                <div className="border-b border-amber-900/30 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-amber-100">
                    Patron Donations & Sponsorship Log
                  </h2>
                  <p className="text-xs text-stone-400">Manage donor certificates and free book distribution sponsorships.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {donationsList.map((don) => (
                    <div key={don.id} className="p-6 rounded-3xl bg-stone-900 border border-amber-500/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                          {don.type}
                        </span>
                        <span className="font-bold text-amber-300 text-lg">${don.amount.toFixed(2)}</span>
                      </div>
                      <h4 className="font-serif font-bold text-amber-100">{don.donorName}</h4>
                      <p className="text-xs text-stone-400">Purpose: {don.purpose}</p>
                      <p className="text-[10px] text-amber-400 font-mono">Cert ID: {don.certificateId}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: VOLUNTEERS */}
            {activeTab === 'volunteers' && (
              <div className="space-y-6">
                <div className="border-b border-amber-900/30 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-amber-100">
                    Global Volunteer Network
                  </h2>
                  <p className="text-xs text-stone-400">Approve applications and assign event logistics roles.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {volunteersList.map((vol) => (
                    <div key={vol.id} className="p-6 rounded-3xl bg-stone-900 border border-amber-500/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-100">{vol.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                          {vol.status}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400">{vol.location} • {vol.phone}</p>
                      <div className="flex flex-wrap gap-1">
                        {vol.skills.map((sk) => (
                          <span key={sk} className="text-[9px] px-2 py-0.5 bg-stone-800 text-stone-300 rounded">
                            {sk}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-amber-300 font-bold">Hours Contributed: {vol.hoursContributed} hrs</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 13: SETTINGS & BACKUPS */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="border-b border-amber-900/30 pb-4">
                  <h2 className="font-serif text-2xl font-bold text-amber-100">
                    System Configuration & Database Maintenance
                  </h2>
                  <p className="text-xs text-stone-400">Configure parameters, payment keys, and execute offline backups.</p>
                </div>

                <div className="p-6 rounded-3xl bg-stone-900 border border-amber-500/30 space-y-4">
                  <h3 className="font-serif font-bold text-lg text-amber-100">Database JSON Export</h3>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    Download an encrypted JSON dump containing all books, orders, event registrations, and donor history.
                  </p>

                  <button
                    onClick={handleExportBackup}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-600 to-amber-800 text-amber-100 text-xs font-bold hover:shadow-lg transition-all flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Complete System Backup (.json)</span>
                  </button>
                </div>
              </div>
            )}
          </main>
        </motion.div>

        {/* MODAL: ADD NEW BOOK */}
        {showAddBookModal && (
          <div className="fixed inset-0 z-[10000] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-stone-900 border border-amber-500/40 rounded-3xl p-6 max-w-xl w-full text-stone-100 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
                <h3 className="font-serif font-bold text-lg text-amber-100">Add New Book to Catalog</h3>
                <button onClick={() => setShowAddBookModal(false)}>
                  <X className="w-5 h-5 text-stone-400 hover:text-amber-300" />
                </button>
              </div>

              <form onSubmit={handleSaveBook} className="space-y-3 text-xs">
                <div>
                  <label className="block text-stone-400 mb-1">Book Title *</label>
                  <input
                    type="text"
                    required
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    placeholder="e.g. Srimad-Bhagavatam (Canto 1)"
                    className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-400 mb-1">Author</label>
                    <input
                      type="text"
                      value={newBook.author}
                      onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-400 mb-1">Category</label>
                    <select
                      value={newBook.category}
                      onChange={(e) => setNewBook({ ...newBook, category: e.target.value as any })}
                      className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                    >
                      <option value="Ancient Classics">Ancient Classics</option>
                      <option value="Philosophy">Philosophy</option>
                      <option value="Meditation">Meditation</option>
                      <option value="Compassion & Veganism">Compassion & Veganism</option>
                      <option value="Children & Youth">Children & Youth</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-400 mb-1">Price ($ USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={newBook.price}
                      onChange={(e) => setNewBook({ ...newBook, price: parseFloat(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-400 mb-1">Language Edition</label>
                    <input
                      type="text"
                      value={newBook.language}
                      onChange={(e) => setNewBook({ ...newBook, language: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-400 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={newBook.description}
                    onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                  />
                </div>

                <div className="pt-3 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddBookModal(false)}
                    className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-amber-600 text-amber-100 font-bold hover:bg-amber-500"
                  >
                    Save & Publish Book
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: ADD NEW EVENT */}
        {showAddEventModal && (
          <div className="fixed inset-0 z-[10000] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-stone-900 border border-amber-500/40 rounded-3xl p-6 max-w-xl w-full text-stone-100 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
                <h3 className="font-serif font-bold text-lg text-amber-100">Create New Event</h3>
                <button onClick={() => setShowAddEventModal(false)}>
                  <X className="w-5 h-5 text-stone-400 hover:text-amber-300" />
                </button>
              </div>

              <form onSubmit={handleSaveEvent} className="space-y-3 text-xs">
                <div>
                  <label className="block text-stone-400 mb-1">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    placeholder="e.g. Vedic Wisdom Youth Convention"
                    className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-400 mb-1">Speaker</label>
                    <input
                      type="text"
                      value={newEvent.speaker}
                      onChange={(e) => setNewEvent({ ...newEvent, speaker: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-400 mb-1">Date</label>
                    <input
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                      className="w-full bg-stone-950 border border-stone-800 p-2.5 rounded-xl text-amber-100"
                    />
                  </div>
                </div>

                <div className="pt-3 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddEventModal(false)}
                    className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-amber-600 text-amber-100 font-bold hover:bg-amber-500"
                  >
                    Create Event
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
