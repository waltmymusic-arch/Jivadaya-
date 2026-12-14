'use client';

import React, { useState, useId, useRef } from 'react';
import { submitForm } from '../utils/submitForm';
import { createPortal } from 'react-dom';

interface ArticleItem {
  id: string;
  category: 'orders' | 'books' | 'community' | 'general';
  title: string;
  summary: string;
  content: string;
  readTime: string;
}

const KNOWLEDGEBASE_ARTICLES: ArticleItem[] = [
  {
    id: 'kb-order-tracking',
    category: 'orders',
    title: 'How do I track my book dispatch and delivery?',
    summary: 'Dispatch timeline, courier tracking via Blue Dart / India Post, and real-time updates.',
    content:
      'All sacred scriptures and literature ordered from Jivadaya are prepared with utmost care and dispatched within 24 to 48 hours directly from Sri Sri Radha Kunjabihari Temple, ISKCON NVCC Pune. Once dispatched, an automated SMS and email containing your direct tracking AWB link is sent. Standard transit takes 2-4 business days across India.',
    readTime: '2 min read',
  },
  {
    id: 'kb-authentic-editions',
    category: 'books',
    title: 'Are the translations authorized by Srila Prabhupada?',
    summary: 'Authenticity of original Sanskrit verses, word-for-word transliterations, and purports.',
    content:
      'Yes, absolutely. All books distributed through Jivadaya are original, authorized publications of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada and the Bhaktivedanta Book Trust (BBT). Each volume features the original Devanagari text, Roman transliteration, word-for-word synonyms, translation, and elaborate purports.',
    readTime: '3 min read',
  },
  {
    id: 'kb-bulk-distribution',
    category: 'books',
    title: 'How can I request bulk literature for Book Marathon distribution?',
    summary: 'Special bulk rates, corporate gifting, and sponsored distribution to schools and libraries.',
    content:
      'For festival marathons (such as Gita Jayanti and Bhadra Purnima), educational institutions, and corporate gifts, Jivadaya offers special subsidized seva rates. You can select "Bulk Seva Order" during checkout or submit a ticket to our Marathon Distribution Seva Desk.',
    readTime: '3 min read',
  },
  {
    id: 'kb-damaged-returns',
    category: 'orders',
    title: 'What is the return and replacement policy for damaged books?',
    summary: 'Complimentary replacements for transit damages or defective bindings.',
    content:
      'We treat sacred literature with sacred reverence. If your shipment arrives damaged or has manufacturing binding defects, please submit a replacement request within 7 business days of delivery. We will promptly dispatch a brand new copy with complimentary shipping.',
    readTime: '2 min read',
  },
  {
    id: 'kb-digital-access',
    category: 'books',
    title: 'How do I access digital e-books and audiobooks?',
    summary: 'Instant digital downloads in PDF, EPUB, and high-fidelity audio streams.',
    content:
      'Digital scriptures and audiobooks become instantly available in your Jivadaya account under "My Sacred Library" upon order completion. You can stream lectures and audiobooks online or download encrypted EPUB/PDF files to read offline on your phone, tablet, or Kindle.',
    readTime: '2 min read',
  },
  {
    id: 'kb-tax-exemption',
    category: 'general',
    title: 'How do I receive an 80G tax exemption receipt for donations?',
    summary: 'Official ISKCON NVCC 80G receipts for all charitable seva contributions.',
    content:
      'All donations made towards free book distribution, Annadana (food relief), and temple seva are eligible for 50% tax exemption under Section 80G of the Indian Income Tax Act. Receipts are generated automatically with 10BE compliance and emailed to your registered address within 48 hours.',
    readTime: '2 min read',
  },
  {
    id: 'kb-community-study',
    category: 'community',
    title: 'How can I join daily Bhagavad Gita study circles & satsangs?',
    summary: 'Weekly online forums, youth programs, and in-person temple satsang groups.',
    content:
      'Jivadaya hosts free interactive study circles guided by experienced resident devotees from ISKCON NVCC Pune. Circles cover daily sloka recitations, philosophical Q&A, and practical lifestyle discussions. Everyone is welcome to participate regardless of prior background.',
    readTime: '4 min read',
  },
];

const POPULAR_TAGS = [
  { label: 'Order Tracking', query: 'track' },
  { label: 'Authentic Editions', query: 'prabhupada' },
  { label: 'Bulk Marathon Seva', query: 'bulk' },
  { label: 'Returns & Damage', query: 'damaged' },
  { label: '80G Tax Receipts', query: 'tax' },
  { label: 'Study Circles', query: 'study' },
];

export interface KnowledgebaseSectionProps {
  onScrollToContact?: () => void;
}

export const KnowledgebaseSection: React.FC<KnowledgebaseSectionProps> = ({
  onScrollToContact,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);
  const [isArticlesModalOpen, setIsArticlesModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Ticket form state
  const [ticketName, setTicketName] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Order & Dispatch');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  // Floating cursor pill state for search banner
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isSearchHovered, setIsSearchHovered] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCursorActive, setIsCursorActive] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const searchInputId = useId();

  // Filtered articles
  const filteredArticles = searchQuery.trim()
    ? KNOWLEDGEBASE_ARTICLES.filter(
        (art) =>
          art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          art.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleCopy = (text: string, key: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2000);
    } catch (e) {
      // fallback
    }
  };

  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName || !ticketEmail || !ticketMessage) return;
    const res = await submitForm('ticket', { name: ticketName, email: ticketEmail, subject: ticketSubject, message: ticketMessage });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setIsTicketModalOpen(false);
      setTicketName('');
      setTicketEmail('');
      setTicketSubject('');
      setTicketMessage('');
    }, 2800);
  };

  return (
    <section className="SliceContact Slice pt-20 sm:pt-28 lg:pt-32 pb-8 sm:pb-12">
      <div className="wrapper-1290">
        {/* 1. ANIMATED LOGO / TITLE: CUSTOMER CARE */}
        <div className="SliceContact-logoWrap">
          <div className="AnimatedLogo flex items-baseline tracking-tight select-none pb-2">
            {'CUSTOMER CARE'.split('').map((ch, idx) => (
              <span
                key={idx}
                className="letter-inner inline-block font-serif font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[105px] text-stone-900 leading-none select-none transition-transform hover:-translate-y-1 duration-200"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </div>
        </div>

        {/* 2. GRID CONTENT: MATCHING PELLMELL 2-COLUMN LUXURY EDITORIAL LAYOUT */}
        <div className="SliceContact-content">
          {/* Left Column: Big Headline & Interactive Search Bar */}
          <div className="SliceContact-text space-y-8">
            <div>
              <h2
                className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl text-stone-900 leading-[1.12] tracking-tight"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                How can we assist
                <br />
                your sacred journey?
              </h2>
              <p className="mt-4 text-stone-600 text-base sm:text-lg leading-relaxed font-sans max-w-md">
                Search authentic scriptures documentation, connect with devotees, or open a direct seva
                ticket with our Pune temple literature desk.
              </p>
            </div>

            {/* Quick Topic Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs uppercase tracking-wider text-[#8c7364] font-semibold mr-1 font-sans">
                Topics:
              </span>
              {POPULAR_TAGS.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => setSearchQuery(tag.query)}
                  className={`text-xs px-3 py-1 rounded-full border transition-all duration-200 font-sans ${
                    searchQuery.toLowerCase() === tag.query.toLowerCase()
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* Live Search Results Overlay */}
            {searchQuery.trim().length > 0 && (
              <div className="bg-[#FAF9F6] rounded-2xl border border-stone-200 p-5 divide-y divide-stone-200/80 shadow-lg animate-fadeIn">
                <div className="flex items-center justify-between pb-3 text-xs text-[#8c7364] font-bold uppercase tracking-wider font-sans">
                  <span>Matching Guides ({filteredArticles.length})</span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-stone-500 hover:text-stone-900 transition"
                  >
                    Clear ✕
                  </button>
                </div>

                {filteredArticles.length > 0 ? (
                  <div className="pt-2 space-y-3 max-h-72 overflow-y-auto pr-1">
                    {filteredArticles.map((art) => (
                      <div
                        key={art.id}
                        onClick={() => setSelectedArticle(art)}
                        className="p-3 rounded-xl hover:bg-white cursor-pointer transition flex items-start justify-between gap-3 group border border-transparent hover:border-stone-200"
                      >
                        <div>
                          <h4 className="text-sm font-semibold text-stone-900 group-hover:text-amber-800 transition font-serif">
                            {art.title}
                          </h4>
                          <p className="text-xs text-stone-600 mt-1 line-clamp-2 font-sans">{art.summary}</p>
                        </div>
                        <span className="text-[11px] text-stone-500 whitespace-nowrap bg-stone-200/70 px-2 py-0.5 rounded font-sans mt-0.5">
                          {art.readTime}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center">
                    <p className="text-sm text-stone-600 font-sans">
                      No articles match &quot;{searchQuery}&quot;.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsTicketModalOpen(true)}
                      className="mt-3 text-xs font-semibold text-stone-900 underline hover:text-amber-800 transition font-sans"
                    >
                      Can&apos;t find an answer? Raise a support ticket →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Columns: Structured Help Items Matching Contact Section */}
          <div className="SliceContact-contact">
            {/* Column 1: Articles & Sacred Knowledge Guides */}
            <div className="SliceContact-contactCol">
              {/* Item 1 */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Order & Dispatch</span>
                <div className="SliceContact-contactName">Tracking & Courier Timeline</div>
                <button
                  type="button"
                  className="ContactEmail"
                  onClick={() => {
                    const art = KNOWLEDGEBASE_ARTICLES.find((a) => a.id === 'kb-order-tracking');
                    if (art) setSelectedArticle(art);
                  }}
                  title="Read order tracking guide"
                >
                  <span className="pl-square" />
                  <span className="text --email">Blue Dart / India Post Guide</span>
                  <span className="text --copy">Read</span>
                </button>
              </div>

              {/* Item 2 */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Authentic Editions</span>
                <div className="SliceContact-contactName">Srila Prabhupada Purports</div>
                <button
                  type="button"
                  className="ContactEmail"
                  onClick={() => {
                    const art = KNOWLEDGEBASE_ARTICLES.find((a) => a.id === 'kb-authentic-editions');
                    if (art) setSelectedArticle(art);
                  }}
                  title="Read authentication guide"
                >
                  <span className="pl-square" />
                  <span className="text --email">BBT Sanskrit Synonyms</span>
                  <span className="text --copy">Read</span>
                </button>
              </div>

              {/* Item 3 */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Tax Exemption</span>
                <div className="SliceContact-contactName">Section 80G & 10BE Receipts</div>
                <button
                  type="button"
                  className="ContactEmail"
                  onClick={() => {
                    const art = KNOWLEDGEBASE_ARTICLES.find((a) => a.id === 'kb-tax-exemption');
                    if (art) setSelectedArticle(art);
                  }}
                  title="Read tax exemption guide"
                >
                  <span className="pl-square" />
                  <span className="text --email">50% Tax Exemption Guide</span>
                  <span className="text --copy">Read</span>
                </button>
              </div>

              {/* Item 4: Browse all */}
              <div className="SliceContact-contactItem pt-1">
                <button
                  type="button"
                  onClick={() => setIsArticlesModalOpen(true)}
                  className="text-sm font-semibold text-stone-900 hover:text-amber-800 transition flex items-center gap-1.5 font-sans"
                >
                  <span>View All Knowledgebase Guides</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Column 2: Direct Assistance & Seva Desk */}
            <div className="SliceContact-contactCol">
              {/* Item 1: Raise a Support Ticket */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Dedicated Helpdesk</span>
                <div className="SliceContact-contactName">Raise a Support Ticket</div>
                <button
                  type="button"
                  className="ContactEmail"
                  onClick={() => setIsTicketModalOpen(true)}
                  title="Submit a seva support ticket"
                >
                  <span className="pl-square" />
                  <span className="text --email">Open Support Ticket ↗</span>
                  <span className="text --copy">Open</span>
                </button>
              </div>

              {/* Item 2: Community Forum */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Devotee Satsang</span>
                <div className="SliceContact-contactName">Bhagavad Gita Study Forum</div>
                <button
                  type="button"
                  className="ContactEmail"
                  onClick={() => setIsCommunityModalOpen(true)}
                  title="Join community study circles"
                >
                  <span className="pl-square" />
                  <span className="text --email">Join Daily Study Forum ↗</span>
                  <span className="text --copy">Join</span>
                </button>
              </div>

              {/* Item 3: Damaged Literature Replacement */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Reverence Policy</span>
                <div className="SliceContact-contactName">Complimentary Replacement</div>
                <button
                  type="button"
                  className="ContactEmail"
                  onClick={() => {
                    setTicketCategory('Book Replacement');
                    setIsTicketModalOpen(true);
                  }}
                  title="Request book replacement"
                >
                  <span className="pl-square" />
                  <span className="text --email">7-Day Transit Replacement ↗</span>
                  <span className="text --copy">Request</span>
                </button>
              </div>

              {/* Item 4: Direct Phone / WhatsApp Helpline */}
              <div className="SliceContact-contactItem">
                <span className="SliceContact-addressesItemTitle">Urgent Seva Helpline</span>
                <button
                  type="button"
                  className={`ContactEmail ${copiedKey === 'kb-phone' ? '--copied' : ''}`}
                  onClick={() => handleCopy('+91 84118 45000', 'kb-phone')}
                  title="Click to copy phone number"
                >
                  <span className="pl-square" />
                  <span className="text --email">+91 84118 45000</span>
                  <span className="text --copy">Copied!</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. PELLMELL SIGNATURE INTERACTIVE SEARCH BANNER (Matches Newsletter Banner) */}
        <div
          className={`ContactNewsletter mt-12 sm:mt-16 ${
            isSearchHovered || isSearchFocused || searchQuery.length > 0 ? '--is-hover' : ''
          }`}
          onMouseEnter={() => setIsSearchHovered(true)}
          onMouseLeave={() => {
            setIsSearchHovered(false);
            setIsCursorActive(false);
          }}
          onMouseMove={(e) => {
            setCursorPos({ x: e.clientX, y: e.clientY });
            setIsCursorActive(true);
          }}
          onClick={() => {
            searchInputRef.current?.focus();
          }}
        >
          {/* Custom Floating Cursor Pill (■ Search topic) */}
          {isCursorActive && isSearchHovered && !searchQuery.length && typeof document !== 'undefined' && createPortal(
            <div
              className="ContactNewsletter-cursor"
              style={{
                left: `${cursorPos.x}px`,
                top: `${cursorPos.y}px`,
              }}
            >
              <span className="ContactNewsletter-cursorDot" />
              <span className="ContactNewsletter-cursorText">Search topics</span>
            </div>,
            document.body
          )}

          <div className="ContactNewsletter-inner">
            <div className="ContactNewsletter-titleWrap">
              <h3 className="ContactNewsletter-title">Search Knowledgebase</h3>
            </div>

            <div className="ContactNewsletter-subtitleWrap">
              <p className="ContactNewsletter-subtitle">
                Instant answers for book tracking, authentic purports, marathon distribution & receipts
              </p>
            </div>

            <form
              className="ContactNewsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  setIsArticlesModalOpen(true);
                }
              }}
            >
              <div className="ContactNewsletter-inputWrap">
                <input
                  ref={searchInputRef}
                  id={searchInputId}
                  type="text"
                  name="knowledgebase-search"
                  className="ContactNewsletter-input"
                  placeholder="Type any question or topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>

              <button
                type="submit"
                className="ContactNewsletter-formButton"
                title="Search Articles"
                aria-label="Search Articles"
              >
                <svg
                  className="ContactNewsletter-formButtonArrow"
                  viewBox="0 0 83 84"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M70.0723 62.5425V18.52H82.0723V83.0513H17.2031V71.0513H61.6113L0.0976562 9.39307L8.59375 0.918457L70.0723 62.5425Z" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* 4. SEAMLESS REFINED DIVIDER TO DIRECT CONTACT */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-stone-200/60 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-100 text-stone-600 text-xs font-semibold uppercase tracking-wider font-sans">
            <span>✦ Direct Temple Inquiries & Studio Locations Below ✦</span>
          </div>
        </div>
      </div>

      {/* ARTICLE READER MODAL (Styled to match Pellmell aesthetic) */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl relative max-h-[85vh] overflow-y-auto border border-stone-100">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition font-sans text-sm"
              aria-label="Close article modal"
            >
              ✕
            </button>
            <div className="inline-block px-3 py-1 rounded-full bg-stone-100 text-[#8c7364] text-xs font-semibold uppercase tracking-wider mb-4 font-sans">
              {selectedArticle.category} • {selectedArticle.readTime}
            </div>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-stone-900 mb-5 leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {selectedArticle.title}
            </h2>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed whitespace-pre-line font-sans">
              {selectedArticle.content}
            </p>
            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-400 font-sans">Jivadaya Customer Care Verified Guide</span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition font-sans"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ALL ARTICLES BROWSE MODAL (Styled to match Pellmell aesthetic) */}
      {isArticlesModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl relative max-h-[85vh] flex flex-col border border-stone-100">
            <div className="flex items-center justify-between pb-5 border-b border-stone-100">
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-bold font-serif text-stone-900"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Documentation & Knowledgebase
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1 font-sans">
                  Browse all guides, delivery protocols and seva policies
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsArticlesModalOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition font-sans text-sm"
                aria-label="Close articles browser"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-3.5 overflow-y-auto pr-2 flex-grow">
              {KNOWLEDGEBASE_ARTICLES.map((art) => (
                <div
                  key={art.id}
                  onClick={() => {
                    setIsArticlesModalOpen(false);
                    setSelectedArticle(art);
                  }}
                  className="p-5 rounded-2xl border border-stone-200/70 hover:border-stone-900 hover:bg-stone-50/70 cursor-pointer transition group"
                >
                  <div className="flex items-center justify-between text-xs text-stone-400 mb-1.5 font-sans">
                    <span className="uppercase font-bold tracking-wider text-[#8c7364]">{art.category}</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h4
                    className="text-lg font-semibold text-stone-900 group-hover:text-stone-900 mb-1 font-serif"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {art.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">{art.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COMMUNITY FORUM MODAL (Styled to match Pellmell aesthetic) */}
      {isCommunityModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl relative max-h-[85vh] overflow-y-auto border border-stone-100">
            <button
              type="button"
              onClick={() => setIsCommunityModalOpen(false)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition font-sans text-sm"
              aria-label="Close community modal"
            >
              ✕
            </button>
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider text-[#8c7364] font-bold font-sans">
                Devotee Satsang Forum
              </span>
              <h3
                className="text-2xl sm:text-3xl font-bold font-serif text-stone-900 mt-1"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Bhagavad Gita Study Circles
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1 font-sans">
                Ask questions, share realizations, and study with resident Pune devotees
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80">
                <span className="text-[10px] uppercase font-bold text-stone-800 bg-stone-200/70 px-2.5 py-0.5 rounded font-sans">
                  Active Study Group
                </span>
                <h4
                  className="text-base sm:text-lg font-semibold text-stone-900 mt-2 font-serif"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Best order to study Srila Prabhupada&apos;s small books before Bhagavad Gita?
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 mt-1.5 font-sans leading-relaxed">
                  14 replies • Latest guidance by Sevak Govinda Das (Pune NVCC Literature Desk)
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80">
                <span className="text-[10px] uppercase font-bold text-stone-800 bg-stone-200/70 px-2.5 py-0.5 rounded font-sans">
                  Festival Seva
                </span>
                <h4
                  className="text-base sm:text-lg font-semibold text-stone-900 mt-2 font-serif"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Joining the upcoming Gita Marathon distribution drive in Maharashtra
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 mt-1.5 font-sans leading-relaxed">
                  28 replies • Coordinator: Jivadaya Volunteer Desk
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setIsCommunityModalOpen(false);
                  setIsTicketModalOpen(true);
                }}
                className="text-xs text-stone-900 font-bold hover:underline font-sans"
              >
                Post a new query or question →
              </button>
              <button
                type="button"
                onClick={() => setIsCommunityModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition font-sans"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RAISE A TICKET MODAL (Styled to match Pellmell aesthetic) */}
      {isTicketModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-stone-100">
            <button
              type="button"
              onClick={() => setIsTicketModalOpen(false)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition font-sans text-sm"
              aria-label="Close ticket modal"
            >
              ✕
            </button>

            {ticketSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-900 text-white flex items-center justify-center mx-auto text-2xl font-bold font-sans">
                  ✓
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-bold font-serif text-stone-900"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Ticket Submitted Successfully
                </h3>
                <p className="text-sm text-stone-600 max-w-sm mx-auto font-sans leading-relaxed">
                  Ticket reference <strong>#JD-{Math.floor(10000 + Math.random() * 90000)}</strong> has been
                  created. Our seva support team will reach out to <strong>{ticketEmail}</strong> within 24 hours.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="text-xs uppercase tracking-wider text-[#8c7364] font-bold font-sans">
                    Customer Care Seva Desk
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-bold font-serif text-stone-900 mt-1"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    Raise a Support Ticket
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 mt-1 font-sans">
                    Submit your query directly to our sacred literature desk
                  </p>
                </div>

                <form onSubmit={handleTicketSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#8c7364] mb-1.5 font-sans">
                      Category
                    </label>
                    <select
                      value={ticketCategory}
                      onChange={(e) => setTicketCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm focus:outline-none focus:border-stone-900 bg-[#FAF9F6] font-sans"
                    >
                      <option value="Order & Dispatch">Order &amp; Dispatch Tracking</option>
                      <option value="Book Replacement">Damaged Book / Replacement</option>
                      <option value="Bulk Marathon Seva">Bulk Marathon Distribution</option>
                      <option value="80G Tax Receipt">80G Donation Receipt</option>
                      <option value="Philosophical Query">Spiritual / Philosophy Query</option>
                      <option value="Other">Other Inquiry</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#8c7364] mb-1.5 font-sans">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={ticketName}
                        onChange={(e) => setTicketName(e.target.value)}
                        placeholder="e.g. Parth Deshmukh"
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm focus:outline-none focus:border-stone-900 bg-[#FAF9F6] font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#8c7364] mb-1.5 font-sans">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={ticketEmail}
                        onChange={(e) => setTicketEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm focus:outline-none focus:border-stone-900 bg-[#FAF9F6] font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#8c7364] mb-1.5 font-sans">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      placeholder="Brief summary of your question or issue"
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm focus:outline-none focus:border-stone-900 bg-[#FAF9F6] font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#8c7364] mb-1.5 font-sans">
                      Message / Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="Please provide details, order number (if applicable), and how we can best assist you..."
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm focus:outline-none focus:border-stone-900 bg-[#FAF9F6] font-sans leading-relaxed"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm transition-all duration-200 shadow-sm font-sans"
                    >
                      Submit Ticket
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
