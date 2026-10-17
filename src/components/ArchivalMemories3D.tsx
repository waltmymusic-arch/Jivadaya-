import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Maximize2,
  BookOpen,
  Calendar,
  MapPin,
  X,
  Volume2,
  ShoppingBag,
  History,
} from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { BOOKS_DATA } from '../data/books';
import { Book } from '../types';

export interface ArchivalMemoryItem {
  id: string;
  year: string;
  location: string;
  title: string;
  category: 'All' | 'Rare Manuscripts' | 'Historic Publications' | 'Global Sankirtan' | 'Divine Leela';
  imageUrl: string;
  summary: string;
  historicalNote: string;
  relatedBookId?: string;
  audioSnippetText?: string;
}

const ARCHIVAL_MEMORIES: ArchivalMemoryItem[] = [
  {
    id: 'jaladuta-journal-1965',
    year: '1965',
    location: 'Atlantic Ocean / Boston Harbor',
    title: 'The Jaladuta Transatlantic Diary',
    category: 'Historic Publications',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000',
    summary: 'The handwritten logbook written aboard the cargo freighter Jaladuta during a turbulent 36-day ocean crossing from Calcutta to Boston.',
    historicalNote: 'Carrying only forty rupees and a wooden crate containing 200 copies of the first three volumes of Srimad-Bhagavatam, this journey marked the historic arrival of Vedic wisdom to the Western hemisphere.',
    relatedBookId: 'srimad-bhagavatam-vol1',
    audioSnippetText: '"O Lord, I do not know why You have brought me here. But I know You have some plan..." — Boston Harbor Prayer, Sept 17, 1965',
  },
  {
    id: 'gita-manuscript-1966',
    year: '1966',
    location: '26 Second Ave, New York',
    title: 'First Typed Manuscript of Bhagavad Gita As It Is',
    category: 'Rare Manuscripts',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000',
    summary: 'Original typewritten pages produced on a mechanical Remington typewriter in a modest Manhattan storefront.',
    historicalNote: 'Every verse was dictated with meticulous Sanskrit transliteration and comprehensive purports. This raw manuscript was subsequently preserved by original disciples and transformed into the world’s most widely read Gita edition.',
    relatedBookId: 'gita-as-it-is',
    audioSnippetText: 'Original 1966 audio dictation transcript of Chapter 2, Verse 47.',
  },
  {
    id: 'vrindavan-palm-leaf',
    year: '16th Century Archive',
    location: 'Radha Damodara Temple, Vrindavan',
    title: 'Ancient Palm-Leaf Bhagavata Manuscripts',
    category: 'Rare Manuscripts',
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=1000',
    summary: 'Hand-etched palm-leaf folios containing commentaries by the Six Goswamis of Vrindavan.',
    historicalNote: 'Preserved under ancient herbal lacquers, these manuscripts served as the primary authoritative reference texts for verifying original Sanskrit verses and purports.',
    relatedBookId: 'srimad-bhagavatam-vol1',
    audioSnippetText: 'Ancient Sanskrit chhandas recitation from Bhagavata Purana Canto 1.',
  },
  {
    id: 'japan-press-1970',
    year: '1970',
    location: 'Tokyo, Japan',
    title: 'The Historic Dai Nippon First Printing',
    category: 'Historic Publications',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=1000',
    summary: 'High-speed Japanese offset lithography presses producing the inaugural hardcover color-plate editions.',
    historicalNote: 'Marked the first mass production of full-color illustrated spiritual literature in East Asia, delivering over 500,000 hardcover volumes to libraries and universities globally.',
    relatedBookId: 'gita-as-it-is',
    audioSnippetText: 'Archival recording of the 1970 Tokyo press dedication ceremony.',
  },
  {
    id: 'jiva-daya-treatise-1973',
    year: '1973',
    location: 'Juhu Beach, Bombay',
    title: 'Jiva Daya: Compassion to All Beings Treatise',
    category: 'Divine Leela',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
    summary: 'Archival documents detailing the foundational thesis on animal welfare, ahimsa, and universal vegetarian relief.',
    historicalNote: 'Drafted to establish permanent goshalas and free distribution centers, emphasizing that spiritual illumination is inseparable from active mercy toward every living soul.',
    relatedBookId: 'compassion-to-all-living-beings',
    audioSnippetText: 'Transcript on universal love for all living entities, Bombay 1973.',
  },
  {
    id: 'paris-sankirtan-1974',
    year: '1974',
    location: 'Paris & London Presses',
    title: 'Science of Self-Realization European Edition',
    category: 'Global Sankirtan',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1000',
    summary: 'Rare photographs of European sankirtan book distribution marathons across 15 capitals.',
    historicalNote: 'In 1974 alone, over two million pocket-sized spiritual treatises were distributed in French, German, and English across universities, public squares, and cultural centers.',
    relatedBookId: 'science-of-self-realization',
    audioSnippetText: 'Archival street sankirtan audio clip from Paris, June 1974.',
  },
  {
    id: 'mayapur-sprint-1975',
    year: '1975',
    location: 'Mayapur Dham, West Bengal',
    title: '17-Volume Chaitanya Charitamrita Sprint',
    category: 'Rare Manuscripts',
    imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=1000',
    summary: 'The publishing feat where 17 complete volumes were translated, edited, illustrated, and printed in just 2 months.',
    historicalNote: 'Typeset and color-proofed around the clock by dedicated scholars, establishing a world record in sacred classical literature publishing.',
    relatedBookId: 'gita-as-it-is',
    audioSnippetText: 'Reflections on the completion of the 17-volume monumental series.',
  },
  {
    id: 'pune-nvcc-2012',
    year: '2012',
    location: 'NVCC Temple, Pune',
    title: 'A Divine Glimpse: Sri Sri Radha Vrindavanchandra',
    category: 'Divine Leela',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    summary: 'The grand inauguration of ISKCON NVCC Pune and the Jivadaya Wisdom Foundation.',
    historicalNote: 'Providing daily darshan, prasadam, and Vedic education to over 50,000 pilgrims weekly, serving as the central hub for Jivadaya literature distribution in Maharashtra.',
    relatedBookId: 'gita-as-it-is',
    audioSnippetText: 'Prasadam prayer and temple bell bells recording from ISKCON Pune.',
  },
  {
    id: 'vyasa-puja-130th',
    year: '2026',
    location: 'Jivadaya Global Outreach',
    title: '130th Srila Prabhupada Vyasa-Puja Homage',
    category: 'Global Sankirtan',
    imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=1000',
    summary: 'The grand homage initiative offering millions of distributed books as a collective gift of devotion.',
    historicalNote: 'Empowering thousands of volunteers to distribute Bhagavad-Gita, Srimad-Bhagavatam, and spiritual treatises in schools, colleges, and libraries worldwide.',
    relatedBookId: 'srimad-bhagavatam-vol1',
    audioSnippetText: '"Books are the basis; Preaching is the essence; Utility is the principle; Purity is the force."',
  },
];

const CATEGORIES = ['All', 'Rare Manuscripts', 'Historic Publications', 'Global Sankirtan', 'Divine Leela'] as const;

interface ArchivalMemories3DProps {
  onSelectBook?: (bookId: string) => void;
  onAddToCart?: (book: Book) => void;
}

export const ArchivalMemories3D: React.FC<ArchivalMemories3DProps> = ({
  onSelectBook,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [inspectModalItem, setInspectModalItem] = useState<ArchivalMemoryItem | null>(null);

  // Filtered items
  const items = selectedCategory === 'All'
    ? ARCHIVAL_MEMORIES
    : ARCHIVAL_MEMORIES.filter((item) => item.category === selectedCategory);

  // Reset index if category changes
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  // Auto-play timer with smooth medium rotation speed
  useEffect(() => {
    if (!isPlaying || inspectModalItem !== null) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying, items.length, inspectModalItem]);

  const handleNext = () => {
    playPageTurnSound();
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    playPageTurnSound();
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <section className="py-24 bg-[#F8F5EE] border-y border-[#E8DFC8]/60 text-stone-900 relative overflow-hidden">
      {/* Delicate subtle texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#e17726_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03] pointer-events-none" />

      {/* Decorative Golden Arch Lattice Top Edge */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D96B27]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E17726]/10 border border-[#E17726]/30 text-[#8F4410] text-xs font-cinzel tracking-widest uppercase font-bold">
            <History className="w-3.5 h-3.5 text-[#D96B27]" />
            <span>3D Interactive Memory Archive</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E1F14] tracking-tight">
            Archival Leela & Rare Manuscripts
          </h2>
          <p className="font-cursive text-2xl sm:text-3xl text-[#C85A17] pt-1">
            Historical Artifacts & Manuscripts Preserved in Sacred Time
          </p>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          {/* Category Filter Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    playSingingBowlSound();
                    setSelectedCategory(cat);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 flex items-center space-x-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-[#E17726] to-[#2E1F14] text-white font-bold shadow-md scale-105'
                      : 'bg-white text-stone-700 border border-stone-300 hover:border-[#E17726] hover:text-[#E17726]'
                  }`}
                >
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Circular Ring Stage */}
        <div className="mt-10 relative min-h-[520px] sm:min-h-[580px] flex items-center justify-center perspective-[1200px] overflow-hidden py-10 select-none">
          {/* Soft Ambient Ground Floor Glow */}
          <div className="absolute top-[68%] w-[800px] sm:w-[1100px] h-[200px] rounded-[100%] bg-gradient-to-b from-[#E17726]/15 via-amber-200/20 to-transparent blur-3xl pointer-events-none" />

          <div className="relative w-full max-w-7xl h-[420px] sm:h-[460px] flex items-center justify-center transform-style-3d px-4">
            {items.map((item, index) => {
              const total = items.length;
              // Calculate circular angle in degrees & radians around 360deg cylinder
              let angleDeg = ((index - activeIndex) * (360 / total)) % 360;
              if (angleDeg > 180) angleDeg -= 360;
              if (angleDeg < -180) angleDeg += 360;

              const angleRad = (angleDeg * Math.PI) / 180;
              
              // Dynamic 3D Circle Radius
              const radius = window.innerWidth < 640 ? 280 : 480;
              
              const translateX = radius * Math.sin(angleRad);
              const translateZ = radius * (Math.cos(angleRad) - 1);
              const rotateY = angleDeg;
              
              const isActive = index === activeIndex;
              // Calculate depth opacity & scale based on cosine position on 3D circle
              const cosVal = Math.cos(angleRad);
              const isVisible = cosVal > -0.75;
              if (!isVisible) return null;

              const opacity = isActive
                ? 1
                : Math.max(0.45, Math.min(1, (cosVal + 0.85) / 1.7));
              const scale = isActive ? 1.05 : Math.max(0.7, 0.76 + cosVal * 0.24);
              const zIndex = Math.round((cosVal + 1.2) * 50);

              return (
                <motion.div
                  key={item.id}
                  onClick={() => {
                    playSingingBowlSound();
                    if (isActive && item.relatedBookId && onSelectBook) {
                      onSelectBook(item.relatedBookId);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateY,
                    rotateX: 0,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  style={{ transformStyle: 'preserve-3d', zIndex: zIndex }}
                  className={`group absolute w-[270px] sm:w-[320px] h-[360px] sm:h-[410px] rounded-2xl cursor-pointer select-none overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'ring-2 ring-[#E17726] shadow-xl bg-white border-2 border-[#E17726]/60'
                      : 'bg-white border border-[#E17726]/30 shadow-lg hover:border-[#E17726]'
                  }`}
                >
                  {/* Card Background Image with Depth Gradient */}
                  <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />

                    {/* Year & Location Tag */}
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-white/95 border border-[#E17726]/40 backdrop-blur-md text-[#2E1F14] text-[11px] font-mono font-bold shadow-sm">
                      <Calendar className="w-3 h-3 text-[#E17726]" />
                      <span>{item.year}</span>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-[#2E1F14]/90 border border-amber-600/30 backdrop-blur-md text-white text-[10px] font-semibold">
                      {item.category}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between h-[160px] sm:h-[170px] relative bg-white">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-1 text-stone-600 text-xs font-medium">
                        <MapPin className="w-3 h-3 text-[#E17726] flex-shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#2E1F14] line-clamp-1 group-hover:text-[#E17726] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-xs text-stone-700 line-clamp-2 font-normal leading-snug">
                        {item.summary}
                      </p>
                    </div>

                    {/* Active Card Quick Action Bar */}
                    <div className="pt-2 flex items-center justify-between border-t border-stone-200 gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playSingingBowlSound();
                          setInspectModalItem(item);
                        }}
                        className="inline-flex items-center space-x-1 text-xs font-bold text-[#2E1F14] hover:text-[#E17726] transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#E17726]" />
                        <span>Inspect</span>
                      </button>

                      {item.relatedBookId && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            playPageTurnSound();
                            if (onSelectBook) onSelectBook(item.relatedBookId!);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#E17726] to-[#2E1F14] text-white text-xs font-bold shadow-md flex items-center space-x-1.5 transition-all transform active:scale-95"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Buy Now</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Navigation Controls Bar */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-xl bg-white hover:bg-stone-100 text-[#2E1F14] border border-[#E17726]/30 transition-all active:scale-95 shadow-md flex items-center space-x-1"
            title="Previous Archival Card"
          >
            <ChevronLeft className="w-5 h-5 text-[#E17726]" />
            <span className="text-xs font-bold pr-1">Prev</span>
          </button>

          <button
            onClick={handleNext}
            className="p-2.5 rounded-xl bg-white hover:bg-stone-100 text-[#2E1F14] border border-[#E17726]/30 transition-all active:scale-95 shadow-md flex items-center space-x-1"
            title="Next Archival Card"
          >
            <span className="text-xs font-bold pl-1">Next</span>
            <ChevronRight className="w-5 h-5 text-[#E17726]" />
          </button>
        </div>

        {/* Bottom Thumbnail Selector Bar */}
        <div className="mt-6 flex items-center justify-center space-x-2 overflow-x-auto py-2">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                onClick={() => {
                  playPageTurnSound();
                  setActiveIndex(idx);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-10 bg-gradient-to-r from-[#E17726] to-[#2E1F14] shadow-md'
                    : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                }`}
                title={item.title}
              />
            );
          })}
        </div>
      </div>

      {/* Archival Memory High-Resolution Inspector Modal */}
      <AnimatePresence>
        {inspectModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl bg-[#fffdfa] rounded-3xl border-2 border-[#E17726]/40 overflow-hidden shadow-2xl text-stone-900 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header Bar */}
              <div className="p-4 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-lg bg-[#E17726]/10 text-[#E17726] border border-[#E17726]/30">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-serif tracking-widest text-[#E17726] font-bold">Archival Document Record</span>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-[#2E1F14]">{inspectModalItem.title}</h3>
                  </div>
                </div>

                <button
                  onClick={() => setInspectModalItem(null)}
                  className="p-2 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content Scrollable Area */}
              <div className="p-6 overflow-y-auto space-y-6">
                {/* Full Banner Image */}
                <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#E17726]/30 shadow-md">
                  <img
                    src={inspectModalItem.imageUrl}
                    alt={inspectModalItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-white/90 border border-[#E17726]/50 text-[#2E1F14] text-xs font-mono font-bold shadow-sm">
                      <Calendar className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>{inspectModalItem.year}</span>
                    </div>

                    <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-white/90 border border-stone-300 text-[#2E1F14] text-xs font-semibold shadow-sm">
                      <MapPin className="w-3.5 h-3.5 text-[#E17726]" />
                      <span>{inspectModalItem.location}</span>
                    </div>
                  </div>
                </div>

                {/* Detailed Historical Notes */}
                <div className="space-y-3 bg-[#fdf8f0] p-5 rounded-2xl border border-[#E17726]/30">
                  <h4 className="text-sm font-serif font-bold text-[#E17726] uppercase tracking-wider flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-[#E17726]" />
                    <span>Historical Record & Context</span>
                  </h4>
                  <p className="text-sm sm:text-base text-stone-800 font-normal leading-relaxed">
                    {inspectModalItem.historicalNote}
                  </p>
                </div>

                {/* Audio Memoir Quote Snippet */}
                {inspectModalItem.audioSnippetText && (
                  <div className="p-4 rounded-xl bg-[#fff6ec] border border-[#E17726]/30 flex items-start space-x-3">
                    <Volume2 className="w-5 h-5 text-[#E17726] flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-[#2E1F14] italic font-serif font-medium">
                      {inspectModalItem.audioSnippetText}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer Actions */}
              <div className="p-4 sm:p-6 border-t border-stone-200 bg-stone-50 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-stone-600">
                  Category: <span className="text-[#E17726] font-bold">{inspectModalItem.category}</span>
                </p>

                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    onClick={() => setInspectModalItem(null)}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold transition-colors"
                  >
                    Close
                  </button>

                  {inspectModalItem.relatedBookId && (
                    <button
                      onClick={() => {
                        const bookId = inspectModalItem.relatedBookId;
                        setInspectModalItem(null);
                        if (onSelectBook && bookId) {
                          onSelectBook(bookId);
                        }
                      }}
                      className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-gradient-to-r from-[#E17726] to-[#2E1F14] text-white font-bold text-xs hover:shadow-lg flex items-center justify-center space-x-1.5 transition-all"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>View Book in Store</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
