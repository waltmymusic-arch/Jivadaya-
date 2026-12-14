import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Play, ArrowRight, X, Heart, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useBooks } from '../utils/booksManager';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';

const prabhupadaReadingDesk = '/assets/images/prabhupada_reading_desk_v2_1785922880748.jpg';
const prabhupadaVyasasana = '/assets/images/prabhupada_vyasasana_presentation_v2_1785922944669.jpg';
const prabhupadaWritingNight = '/assets/images/prabhupada_writing_night_1785923132466.jpg';
const prabhupadaChantingJapa = '/assets/images/prabhupada_chanting_japa_1785923149911.jpg';
const prabhupadaHoldingGita = '/assets/images/prabhupada_holding_gita_1785923161046.jpg';
const prabhupadaReadingBhagavatam = '/assets/images/prabhupada_reading_bhagavatam_1786376085234.jpg';

const jivadayaEmblem = '/assets/images/jivadaya_emblem_1785915859439.jpg';
const jivadayaCompassion = '/assets/images/jivadaya_compassion_1785915877374.jpg';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenBookDetail: (bookId: string) => void;
  onOpenDonateModal: () => void;
}

export interface BackgroundSlide {
  id: string;
  title: string;
  subtitle: string;
  url: string;
}

interface StatCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  formatNumber?: boolean;
}

const StatCounter: React.FC<StatCounterProps> = ({
  end,
  suffix = '+',
  duration = 2200,
  formatNumber = true,
}) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // easeOutExpo easing function for smooth deceleration
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * end);

      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, end, duration]);

  const displayString = formatNumber ? count.toLocaleString('en-US') : count.toString();

  return (
    <span ref={elementRef}>
      {displayString}{suffix}
    </span>
  );
};

export const HERO_BACKGROUND_SLIDES: BackgroundSlide[] = [
  {
    id: 'slide-1',
    title: 'Srila Prabhupada Reading Scriptures',
    subtitle: 'Studying Color Art Plates in Bhagavad-gita',
    url: prabhupadaReadingDesk,
  },
  {
    id: 'slide-2',
    title: 'Srila Prabhupada on the Vyasasana',
    subtitle: 'Accepting Sacred Book Presentations in Divine Joy',
    url: prabhupadaVyasasana,
  },
  {
    id: 'slide-3',
    title: 'Srila Prabhupada Translating Scriptures',
    subtitle: 'Nighttime Work on Transcendental Commentaries',
    url: prabhupadaWritingNight,
  },
  {
    id: 'slide-4',
    title: 'Srila Prabhupada Chanting Japa',
    subtitle: 'Meditating on the Holy Names under the Banyan Tree',
    url: prabhupadaChantingJapa,
  },
  {
    id: 'slide-5',
    title: 'Srila Prabhupada Holding Bhagavad-gita',
    subtitle: 'Distributing Transcendental Knowledge to All Souls',
    url: prabhupadaHoldingGita,
  },
  {
    id: 'slide-6',
    title: 'Srila Prabhupada Joyfully Reading Srimad-Bhagavatam',
    subtitle: 'Relishing the Transcendental Art & Verses of Krishna',
    url: prabhupadaReadingBhagavatam,
  },
];

export const GITA_10_PAGES = [
  {
    pageNumber: 1,
    chapterVerse: "BG Chapter 3, Verse 2",
    sanskrit: "vyāmiśreṇeva vākyena\nbuddhiṁ mohayasīva me\ntad ekaṁ vada niścitya\nyena śreyo 'ham āpnuyām",
    translation: "My intelligence is bewildered by Your equivocal instructions. Therefore, please tell me decisively what is most beneficial for me."
  },
  {
    pageNumber: 2,
    chapterVerse: "BG Chapter 3, Verse 6",
    sanskrit: "karmendriyāṇi saṁyamya\nya āste manasā smaran\nindriyārthān vimūḍhātmā\nmithyācāraḥ sa ucyate",
    translation: "One who restrains the senses and organs of action, but whose mind dwells on sense objects, certainly deludes himself and is called a pretender."
  },
  {
    pageNumber: 3,
    chapterVerse: "BG Chapter 6, Verse 1",
    sanskrit: "śrī-bhagavān uvāca\nanāśritaḥ karma-phalaṁ\nkāryaṁ karma karoti yaḥ\nsa sannyāsī ca yogī ca\nna niragnir na cākriyaḥ",
    translation: "The Blessed Lord said: One who is unattached to the fruits of his work and who works as he is obligated is in the renounced order of life, and he is the true mystic: not he who lights no fire and performs no work."
  },
  {
    pageNumber: 4,
    chapterVerse: "BG Chapter 6, Verse 6",
    sanskrit: "bandhur ātmātmanas tasya\nyenātmaivātmanā jitaḥ\nanātmanas tu śatrutve\nvartetātmaiva śatru-vat",
    translation: "For him who has conquered the mind, the mind is the best of friends; but for one who has failed to do so, his very mind will be the greatest enemy."
  },
  {
    pageNumber: 5,
    chapterVerse: "BG Chapter 7, Verse 2",
    sanskrit: "jñānaṁ te 'haṁ sa-vijñānam\nidaṁ vakṣyāmy aśeṣataḥ\nyaj jñātvā neha bhūyo 'nyaj\njñātavyam avaśiṣyate",
    translation: "I shall now declare unto you in full this knowledge both phenomenal and noumenal, by knowing which there shall remain nothing further to be known."
  },
  {
    pageNumber: 6,
    chapterVerse: "BG Chapter 7, Verse 9",
    sanskrit: "puṇyo gandhaḥ pṛthivyāṁ ca\ntejaś cāsmi vibhāvasau\njīvanaṁ sarva-bhūteṣu\ntapaś cāsmi tapasviṣu",
    translation: "I am the original fragrance of the earth, and I am the heat in fire. I am the life of all that lives, and I am the penances of all ascetics."
  },
  {
    pageNumber: 7,
    chapterVerse: "BG Chapter 9, Verse 4",
    sanskrit: "mayā tatam idaṁ sarvaṁ\njagad avyakta-mūrtinā\nmat-sthāni sarva-bhūtāni\na cāhaṁ teṣv avasthitaḥ",
    translation: "By Me, in My unmanifested form, this entire universe is pervaded. All beings are in Me, but I am not in them."
  },
  {
    pageNumber: 8,
    chapterVerse: "BG Chapter 9, Verse 6",
    sanskrit: "yathākāśa-sthito nityaṁ\nvāyuḥ sarvatra-go mahān\ntathā sarvāṇi bhūtāni\nmat-sthānīty upadhāraya",
    translation: "As the mighty wind, blowing everywhere, always rests in ethereal space, know that in the same manner all beings rest in Me."
  },
  {
    pageNumber: 9,
    chapterVerse: "BG Chapter 10, Verse 1",
    sanskrit: "śrī-bhagavān uvāca\nbhūya eva mahā-bāho\nśṛṇu me paramaṁ vacaḥ\nyat te 'haṁ prīyamāṇāya\nvakṣyāmi hita-kāmyayā",
    translation: "The Supreme Lord said: My dear friend, mighty-armed Arjuna, listen again to My supreme word, which I shall impart to you for your benefit and which will give you great joy."
  },
  {
    pageNumber: 10,
    chapterVerse: "BG Chapter 10, Verse 7",
    sanskrit: "etāṁ vibhūtiṁ yogaṁ ca\nmama yo vetti tattvataḥ\nso 'vikalpena yogena\nyujyate nātra saṁśayaḥ",
    translation: "He who knows in truth this glory and power of Mine engages in unalloyed devotional service; of this there is no doubt."
  }
];

const pageFlipVariants = {
  enter: (dir: number) => ({
    rotateY: dir > 0 ? 0 : -180,
    opacity: 1,
    zIndex: dir > 0 ? 1 : 20,
    boxShadow: dir > 0 ? '0px 0px 0px rgba(0,0,0,0)' : '-8px 8px 24px rgba(0,0,0,0.3)',
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    zIndex: 10,
    boxShadow: '0px 0px 0px rgba(0,0,0,0)',
  },
  exit: (dir: number) => ({
    rotateY: dir > 0 ? -180 : 0,
    opacity: 1,
    zIndex: dir > 0 ? 20 : 1,
    boxShadow: dir > 0 ? '-10px 10px 30px rgba(0,0,0,0.4)' : '0px 0px 0px rgba(0,0,0,0)',
  }),
};

const modalFlipVariants = {
  enter: (dir: number) => ({
    rotateY: dir > 0 ? 0 : -180,
    opacity: 1,
    zIndex: dir > 0 ? 1 : 20,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    zIndex: 10,
  },
  exit: (dir: number) => ({
    rotateY: dir > 0 ? -180 : 0,
    opacity: 1,
    zIndex: dir > 0 ? 20 : 1,
  }),
};

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  onOpenBookDetail,
  onOpenDonateModal,
}) => {
  const BOOKS_DATA = useBooks();
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isBookClosing, setIsBookClosing] = useState(false);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [readerModalOpen, setReaderModalOpen] = useState(false);
  const [flipDirection, setFlipDirection] = useState<number>(1); // 1 = next, -1 = prev

  // Auto-sliding Background Carousel State
  const [bgSlides] = useState<BackgroundSlide[]>(HERO_BACKGROUND_SLIDES);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Smooth automatic background slide progression every 6.5 seconds
  useEffect(() => {
    if (bgSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % bgSlides.length);
    }, 6500);

    return () => clearInterval(interval);
  }, [bgSlides.length]);

  const featuredGita = BOOKS_DATA[0]; // Bhagavad Gita

  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeBookWithAnimation = () => {
    if (isBookClosing) return;
    setIsBookClosing(true);
    playPageTurnSound();

    if (currentPageIndex > 0) {
      // Step 1: Smoothly flip turned pages back to right stack
      setCurrentPageIndex(0);

      // Step 2: Swing cover shut as turned pages settle
      setTimeout(() => {
        setIsBookOpen(false);
        setTimeout(() => {
          setIsBookClosing(false);
        }, 750);
      }, 150);
    } else {
      // Pages are already on right stack - swing cover shut immediately
      setIsBookOpen(false);
      setTimeout(() => {
        setIsBookClosing(false);
      }, 750);
    }
  };

  const smallBookRef = useRef<HTMLDivElement>(null);

  // Auto-close small 3D book when clicking anywhere outside on the site
  useEffect(() => {
    if (!isBookOpen || readerModalOpen || isBookClosing) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (smallBookRef.current && !smallBookRef.current.contains(event.target as Node)) {
        closeBookWithAnimation();
      }
    };

    window.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('click', handleClickOutside);
    };
  }, [isBookOpen, readerModalOpen, isBookClosing]);

  const handleToggleHeroBook = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isBookClosing) return;

    if (isBookOpen) {
      closeBookWithAnimation();
    } else {
      playPageTurnSound();
      setCurrentPageIndex(0);
      setIsBookOpen(true);
      setIsBookClosing(false);
    }
  };

  const handlePageTap = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isBookClosing) return;
    if (!isBookOpen) {
      handleToggleHeroBook(e);
      return;
    }
    playPageTurnSound();
    if (currentPageIndex < GITA_10_PAGES.length - 1) {
      setFlipDirection(1);
      setCurrentPageIndex((prev) => prev + 1);
    } else {
      // Reached end of page 10 - smoothly close book with 3D animation
      closeBookWithAnimation();
    }
  };

  const handlePrevPage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isBookClosing) return;
    if (currentPageIndex > 0) {
      playPageTurnSound();
      setFlipDirection(-1);
      setCurrentPageIndex((prev) => prev - 1);
    }
  };

  const handleNextPage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isBookClosing) return;
    if (currentPageIndex < GITA_10_PAGES.length - 1) {
      playPageTurnSound();
      setFlipDirection(1);
      setCurrentPageIndex((prev) => prev + 1);
    }
  };

  const handleSelectPage = (index: number) => {
    if (isBookClosing) return;
    playPageTurnSound();
    setFlipDirection(index > currentPageIndex ? 1 : -1);
    setCurrentPageIndex(index);
  };

  const handleCloseBook = (e: React.MouseEvent) => {
    e.stopPropagation();
    closeBookWithAnimation();
  };

  const handleWatchStory = () => {
    playSingingBowlSound();
    setVideoModalOpen(true);
  };

  const activePageData = GITA_10_PAGES[currentPageIndex];
  const activeSlide = bgSlides[currentSlideIndex];

  return (
    <section id="hero" className="relative w-full flex flex-col justify-between overflow-hidden bg-[#0e0c0a] text-[#fdfbf7]">
      {/* Auto-sliding Background Images with Smooth Stacked Crossfade */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {bgSlides.map((slide, idx) => {
          const isActive = idx === currentSlideIndex;
          return (
            <motion.img
              key={slide.id}
              src={slide.url}
              alt={slide.title}
              referrerPolicy="no-referrer"
              initial={false}
              animate={{
                opacity: isActive ? 0.82 : 0,
                scale: isActive ? 1.02 : 1.06,
              }}
              transition={{
                opacity: { duration: 1.8, ease: 'easeInOut' },
                scale: { duration: 6.5, ease: 'linear' },
              }}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-85 contrast-100"
            />
          );
        })}
        {/* Soft radial golden light gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/98 via-[#0e0c0a]/50 to-[#0e0c0a]/60" />
        <div className="absolute inset-0 bg-radial from-amber-500/15 via-transparent to-transparent" />
      </div>

      {/* Main Full-Screen Hero Viewport (Headline, CTAs, 3D Book) */}
      <div className="relative z-10 w-full min-h-screen flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 gap-6 lg:gap-10">
        {/* Left Column: Line-by-Line Typography & Narrative */}
        <div className="w-full lg:w-3/5 text-center lg:text-left space-y-3 sm:space-y-4">
          {/* Staggered Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-2 sm:space-y-3 pt-4 sm:pt-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal tracking-tight text-white leading-[1.14] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Distributing the Compassion <br />
              <span className="text-white font-normal italic mr-2 sm:mr-3">of</span>
              <span className="text-gold-gradient font-bold italic">
                Lord Chaitanya to All!
              </span>
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-stone-100 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed pt-0.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Where eternal Vedantic literature, compassionate action, and timeless self-realization illuminate every seeking heart.
            </p>
          </motion.div>

          {/* CTA Buttons: 2 Buttons Up & 2 Buttons Down */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col gap-5 sm:gap-6 pt-12 sm:pt-14 lg:pt-16 mt-2 sm:mt-3"
          >
            {/* Top Row: 2 Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5">
              {/* Explore Button */}
              <button
                onClick={() => {
                  playPageTurnSound();
                  onNavigate('mission');
                }}
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-rose-700 text-white text-xs sm:text-sm md:text-base font-bold tracking-wider hover:shadow-2xl hover:shadow-orange-600/40 hover:scale-105 transition-all duration-300 flex items-center space-x-2.5 border border-amber-300/40 shadow-lg cursor-pointer"
              >
                <span>EXPLORE SACRED MISSION</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Visit Store Button */}
              <button
                onClick={() => {
                  playPageTurnSound();
                  onNavigate('store');
                }}
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#FFF6EC] via-white to-[#FFEAD4] text-[#2E1F14] hover:text-[#C85A17] text-xs sm:text-sm md:text-base font-bold tracking-wider border-2 border-[#E17726]/40 hover:border-[#E17726] transition-all duration-300 flex items-center space-x-2.5 shadow-md hover:shadow-orange-500/20 cursor-pointer hover:scale-105"
              >
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-[#E17726]" />
                <span>VISIT BOOK STORE</span>
              </button>
            </div>

            {/* Bottom Row: 2 Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5">
              {/* Watch Story Button */}
              <button
                onClick={handleWatchStory}
                className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-orange-500/15 text-orange-200 text-xs sm:text-sm md:text-base font-semibold tracking-wider hover:bg-orange-500/25 hover:scale-105 transition-all duration-300 flex items-center space-x-2.5 border border-orange-500/40 shadow-md cursor-pointer"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0">
                  <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-white translate-x-[0.5px]" />
                </div>
                <span>WATCH OUR STORY</span>
              </button>

              {/* Donate CTA */}
              <button
                onClick={onOpenDonateModal}
                className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-rose-950/70 text-amber-200 text-xs sm:text-sm md:text-base font-semibold tracking-wider hover:bg-rose-900/90 hover:scale-105 transition-all duration-300 flex items-center space-x-2.5 border border-rose-500/40 shadow-md cursor-pointer"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 fill-rose-400 flex-shrink-0" />
                <span>GIFT A BOOK</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Floating 3D Interactive Hardcover Showcase with 10 Turnable Pages */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="w-full lg:w-2/5 flex flex-col items-center justify-center relative"
        >
          {/* Ambient Glow behind book */}
          <div className="absolute w-72 h-72 rounded-full bg-amber-500/20 blur-3xl -z-10 animate-pulse-glow" />

          {/* Interactive 3D Opening & Closing Book Container */}
          {(() => {
            const isCoverOpen = isBookOpen && !isBookClosing;

            const spreadWidth = windowWidth < 400 ? 300 : windowWidth < 640 ? 340 : windowWidth < 768 ? 500 : windowWidth < 1280 ? 540 : 580;
            const spreadHeight = windowWidth < 640 ? 350 : windowWidth < 1024 ? 380 : 410;

            return (
              <motion.div
                ref={smallBookRef}
                style={{ width: spreadWidth, height: spreadHeight }}
                animate={{
                  x: isCoverOpen ? 0 : '-25%',
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group cursor-pointer perspective-1200 transform-style-3d relative flex items-center justify-center pointer-events-auto select-none"
              >
                {/* Left Book Base (Left Spread Backdrop) */}
                <motion.div
                  animate={{
                    opacity: isCoverOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.6 }}
                  className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-l-2xl border-l-2 border-y-2 border-amber-800/80 shadow-[-8px_12px_24px_rgba(0,0,0,0.65),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95,0_6px_0px_#beaa7f] overflow-hidden pointer-events-auto"
                >
                  {/* Outer Leather Frame Border */}
                  <div className="absolute inset-2 bg-gradient-to-br from-[#fdfbf3] via-[#f7f2de] to-[#eedfb8] rounded-l-xl border border-amber-300/80 p-3 sm:p-4 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                    {/* Spine Edge Shadow */}
                    <div className="absolute top-0 bottom-0 right-0 w-5 bg-gradient-to-l from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />

                    <div className="border-b border-amber-300/80 pb-2 flex items-center justify-between">
                      <span className="font-cinzel text-[10px] tracking-widest text-amber-900 font-bold uppercase flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-amber-600 inline" />
                        <span>SACRED VOLUME</span>
                      </span>
                      <span className="text-[9px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-300/60">
                        LEFT SPREAD
                      </span>
                    </div>

                    <div className="my-auto text-center space-y-2 p-2">
                      <div className="w-10 h-10 mx-auto rounded-full bg-amber-100 border border-amber-300/80 flex items-center justify-center shadow-xs">
                        <BookOpen className="w-5 h-5 text-amber-800" />
                      </div>
                      <p className="font-serif italic text-xs text-amber-950 font-bold">
                        "Bhagavad-gītā As It Is"
                      </p>
                      <p className="text-[10px] text-stone-700 font-sans leading-snug">
                        Turn pages on the right to reveal timeless shlokas, or tap left pages to flip back.
                      </p>
                    </div>

                    <div className="pt-2 border-t border-amber-200 text-[9px] font-cinzel text-amber-800 text-center font-bold">
                      BHAKTIVEDANTA BOOK TRUST
                    </div>
                  </div>
                </motion.div>

                {/* Right Book Base (Page Stack / Closed Cover Base) */}
                <div
                  className="absolute left-1/2 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-r-2xl border-r-2 border-y-2 border-amber-800/80 shadow-[8px_12px_24px_rgba(0,0,0,0.65),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95,0_6px_0px_#beaa7f] overflow-hidden"
                >
                  {/* Outer Leather Frame Border */}
                  <div className="absolute inset-2 bg-gradient-to-br from-[#fffef8] via-[#fbf7ea] to-[#f5ebd8] rounded-r-xl border border-amber-300/80 p-3 sm:p-4 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                    {/* Spine Edge Shadow */}
                    <div className="absolute top-0 bottom-0 left-0 w-5 bg-gradient-to-r from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />

                    <div className="border-b border-amber-300/80 pb-2 text-center">
                      <span className="font-cinzel text-[10px] tracking-widest text-amber-900 font-bold uppercase">
                        END OF CHAPTER SELECTION
                      </span>
                    </div>
                    <div className="text-center my-auto space-y-2">
                      <Sparkles className="w-6 h-6 text-amber-600 mx-auto animate-spin" style={{ animationDuration: '8s' }} />
                      <p className="font-serif italic text-xs text-amber-900 font-bold">
                        Hari Om Tat Sat
                      </p>
                      <p className="text-[10px] text-stone-600">
                        You have explored all 10 featured verses of wisdom.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-amber-200 text-[9px] text-center font-cinzel font-bold text-amber-800">
                      TAP LEFT PAGES TO RE-READ
                    </div>
                  </div>
                </div>

                {/* All 10 Interactive Page Leaves (Flipping 0° on Right to -180° on Left) */}
                {GITA_10_PAGES.map((page, index) => {
                  const isTurnedToLeft = isCoverOpen && index < currentPageIndex;
                  const isActiveOnRight = isCoverOpen && index === currentPageIndex;

                  // Z-index calculation:
                  const pageZIndex = isTurnedToLeft ? 20 + index : 100 - index;

                  return (
                    <motion.div
                      key={page.pageNumber}
                      initial={false}
                      animate={{
                        rotateY: isTurnedToLeft ? -180 : 0,
                      }}
                      transition={{
                        duration: isBookClosing ? 0.5 : 0.65,
                        ease: [0.2, 0.8, 0.2, 1],
                      }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                        position: 'absolute',
                        left: '50%',
                        top: '8px',
                        bottom: '8px',
                        width: 'calc(50% - 8px)',
                        zIndex: pageZIndex,
                      }}
                      className="pointer-events-auto"
                    >
                      {/* FRONT FACE OF LEAF (Right Page: Sanskrit Shloka & Verse) */}
                      <div
                        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(0deg)' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isActiveOnRight) {
                            handlePageTap();
                          }
                        }}
                        className="absolute inset-0 bg-gradient-to-br from-[#fdfbf3] via-[#f7f1df] to-[#eee2c5] text-stone-900 rounded-r-lg border border-amber-300/80 p-3 sm:p-4 flex flex-col justify-between overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.35)] cursor-pointer select-none"
                      >
                        {/* Spine Shadow on Right Leaf */}
                        <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-stone-950/30 via-amber-950/15 to-transparent pointer-events-none border-r border-amber-900/10" />

                        {/* Corner Ornaments */}
                        <span className="absolute top-2 left-3 text-[10px] text-amber-600/50 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute top-2 right-3 text-[10px] text-amber-600/50 select-none pointer-events-none font-serif">✧</span>

                        {/* Top Bar */}
                        <div className="flex items-center justify-between border-b border-amber-200/90 pb-1.5 z-10 relative">
                          <span className="font-cinzel text-[9px] sm:text-[10px] tracking-widest text-amber-900 uppercase font-bold flex items-center space-x-1">
                            <Sparkles className="w-3 h-3 text-amber-600 inline" />
                            <span>PAGE {page.pageNumber} OF 10</span>
                          </span>

                          <div className="flex items-center space-x-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                playSingingBowlSound();
                                setReaderModalOpen(true);
                              }}
                              className="p-1 px-1.5 rounded hover:bg-amber-100 text-amber-900 text-[9px] sm:text-[10px] font-bold flex items-center space-x-1 border border-amber-300/60"
                              title="Fullscreen Reader Mode"
                            >
                              <Maximize2 className="w-3 h-3" />
                              <span className="hidden sm:inline">FULLSCREEN</span>
                            </button>

                            <button
                              onClick={handleToggleHeroBook}
                              className="p-1 px-1.5 rounded hover:bg-amber-200 bg-amber-100 text-amber-900 text-[9px] sm:text-[10px] font-bold flex items-center space-x-1 border border-amber-400"
                              title="Close Cover"
                            >
                              <X className="w-3 h-3 text-amber-900" />
                              <span>CLOSE</span>
                            </button>
                          </div>
                        </div>

                        {/* Page Body */}
                        <div className="my-1.5 sm:my-2 space-y-2 overflow-y-auto relative z-10 pl-2 pr-1">
                          <div className="text-center">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100/90 border border-amber-300/80 text-[9px] sm:text-[10px] font-cinzel font-bold text-amber-900 shadow-2xs">
                              {page.chapterVerse}
                            </span>
                          </div>

                          {/* Sanskrit Shloka */}
                          <div className="p-2.5 sm:p-3 rounded-xl bg-amber-50/90 border border-amber-200/90 text-amber-950 font-serif italic text-[11px] sm:text-xs leading-relaxed text-center font-bold whitespace-pre-line shadow-xs">
                            {page.sanskrit}
                          </div>

                          {/* Translation */}
                          <div className="p-2.5 sm:p-3 rounded-lg bg-stone-100/90 border border-stone-200/90 text-[10px] sm:text-[11px] text-stone-800 font-serif leading-relaxed shadow-2xs">
                            <span className="font-bold text-amber-900 block mb-0.5 font-sans not-italic text-[8px] sm:text-[9px] uppercase tracking-wider">TRANSLATION:</span>
                            "{page.translation}"
                          </div>
                        </div>

                        {/* Bottom Page Bar */}
                        <div className="pt-1.5 border-t border-amber-200 flex items-center justify-between text-xs z-10 relative">
                          <button
                            onClick={handlePrevPage}
                            disabled={currentPageIndex === 0}
                            className={`px-2 py-0.5 sm:py-1 rounded-full border text-[9px] sm:text-[10px] font-bold transition-all flex items-center space-x-1 ${
                              currentPageIndex === 0
                                ? 'opacity-30 border-stone-300 text-stone-400 cursor-not-allowed'
                                : 'border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200 shadow-xs'
                            }`}
                          >
                            <ChevronLeft className="w-3 h-3" />
                            <span>PREV</span>
                          </button>

                          {/* Page Indicator Dots */}
                          <div className="flex items-center space-x-1">
                            {GITA_10_PAGES.map((pg, idx) => (
                              <button
                                key={pg.pageNumber}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectPage(idx);
                                }}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === currentPageIndex
                                    ? 'bg-amber-800 w-3'
                                    : 'bg-amber-300 hover:bg-amber-400 w-1.5'
                                }`}
                                title={`Page ${pg.pageNumber}`}
                              />
                            ))}
                          </div>

                          <div className="text-[9px] sm:text-[10px] font-cinzel font-bold text-amber-800 animate-pulse flex items-center space-x-1">
                            <span>{index === GITA_10_PAGES.length - 1 ? 'COMPLETE' : 'FLIP'}</span>
                            <ChevronRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>

                      {/* BACK FACE OF LEAF (Left Page when turned to -180° onto Left Spread) */}
                      <div
                        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Clicking left turned page turns back to previous page
                          handlePrevPage();
                        }}
                        className="absolute inset-0 bg-gradient-to-bl from-[#fdfbf3] via-[#f7f1df] to-[#eee2c5] text-stone-900 rounded-l-lg border border-amber-300/80 p-3 sm:p-4 flex flex-col justify-between overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.35)] cursor-pointer select-none"
                      >
                        {/* Spine Shadow on Left Leaf */}
                        <div className="absolute top-0 bottom-0 right-0 w-6 bg-gradient-to-l from-stone-950/30 via-amber-950/15 to-transparent pointer-events-none border-l border-amber-900/10" />

                        {/* Corner Ornaments */}
                        <span className="absolute top-2 left-3 text-[10px] text-amber-600/50 select-none pointer-events-none font-serif">✧</span>
                        <span className="absolute top-2 right-3 text-[10px] text-amber-600/50 select-none pointer-events-none font-serif">✧</span>

                        {/* Top Bar for Turned Left Page */}
                        <div className="flex items-center justify-between border-b border-amber-200/90 pb-1.5 z-10 relative">
                          <span className="font-cinzel text-[9px] sm:text-[10px] tracking-widest text-amber-900 uppercase font-bold flex items-center space-x-1">
                            <Sparkles className="w-3 h-3 text-amber-600 inline" />
                            <span>PAGE {page.pageNumber} • SACRED VERSE</span>
                          </span>

                          <span className="text-[9px] sm:text-[10px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-300/60">
                            TURNED LEFT
                          </span>
                        </div>

                        {/* Back Face Body: Sacred Parchment Backing */}
                        <div className="my-auto space-y-2.5 relative z-10 pr-2 pl-1 flex flex-col items-center justify-center text-center">
                          <div className="w-9 h-9 rounded-full bg-amber-100/90 border border-amber-300/80 flex items-center justify-center shadow-xs">
                            <BookOpen className="w-4 h-4 text-amber-900" />
                          </div>

                          <div>
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-900 text-amber-100 text-[8px] sm:text-[9px] font-cinzel font-bold uppercase tracking-widest mb-1">
                              {page.chapterVerse}
                            </span>
                            <p className="font-serif italic text-xs sm:text-sm text-amber-950 font-bold">
                              "Śrīmad Bhagavad-gītā"
                            </p>
                          </div>

                          <p className="text-[9px] sm:text-[10px] text-stone-600 font-sans italic max-w-[180px]">
                            Tap to flip back to previous verse
                          </p>
                        </div>

                        {/* Bottom Bar for Turned Left Page */}
                        <div className="pt-1.5 border-t border-amber-200 flex items-center justify-between text-xs z-10 relative">
                          <button
                            onClick={handlePrevPage}
                            className="px-2 py-0.5 sm:py-1 rounded-full border border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200 shadow-xs text-[9px] sm:text-[10px] font-bold flex items-center space-x-1"
                          >
                            <ChevronLeft className="w-3 h-3" />
                            <span>FLIP BACK</span>
                          </button>

                          <span className="text-[8px] sm:text-[9px] text-amber-800 font-cinzel italic">
                            TAP TO TURN RIGHT
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Front 3D Hardcover (Outer Front Cover) */}
                <motion.div
                  initial={false}
                  animate={{
                    rotateY: isCoverOpen ? -180 : 0,
                    boxShadow: isCoverOpen
                      ? '-12px 16px 36px rgba(0,0,0,0.65)'
                      : '8px 16px 32px rgba(0,0,0,0.6)',
                  }}
                  transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    WebkitTransformStyle: 'preserve-3d',
                    position: 'absolute',
                    left: '50%',
                    top: 0,
                    bottom: 0,
                    width: '50%',
                    zIndex: isBookClosing ? 250 : isCoverOpen ? 15 : 200,
                  }}
                  onClick={handleToggleHeroBook}
                  className={`bg-[#280c04] border-2 border-amber-400/50 book-shadow flex flex-col justify-between overflow-hidden group-hover:border-amber-300 transition-colors duration-300 cursor-pointer pointer-events-auto ${
                    isCoverOpen ? 'rounded-r-xl' : 'rounded-r-2xl'
                  }`}
                >
                  {/* Cover image on front face */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(0deg)',
                      visibility: isCoverOpen ? 'hidden' : 'visible',
                      opacity: isCoverOpen ? 0 : 1,
                    }}
                    className="absolute inset-0 bg-[#280c04] transition-opacity duration-300 pointer-events-none"
                  >
                    {featuredGita.coverImage ? (
                      <div className="relative w-full h-full overflow-hidden bg-[#280c04]">
                        <img
                          src={featuredGita.coverImage}
                          alt={featuredGita.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 inset-x-3 text-center pointer-events-none">
                          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-stone-950/80 border border-amber-400/60 text-amber-300 text-[10px] font-cinzel font-bold tracking-wider uppercase shadow-xl backdrop-blur-md">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <span>TAP COVER TO OPEN 10 PAGES</span>
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 text-center text-amber-100 flex flex-col justify-between h-full bg-[#280c04]">
                        <div>
                          <span className="text-[10px] font-cinzel text-amber-300 tracking-widest uppercase">Sacred Book</span>
                          <h3 className="font-serif text-2xl font-bold">{featuredGita.title}</h3>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Back face of front cover (Solid Rich Brown Inside Cover) */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      visibility: isCoverOpen ? 'visible' : 'hidden',
                      opacity: isCoverOpen ? 1 : 0,
                    }}
                    className="absolute inset-0 bg-[#280c04] p-4 sm:p-6 flex flex-col justify-between text-center border-2 border-amber-800/60 rounded-l-xl text-amber-100 select-none transition-opacity duration-300"
                  >
                    <div className="pt-2 sm:pt-4 space-y-1.5 sm:space-y-2">
                      <p className="text-[9px] sm:text-[10px] font-cinzel tracking-widest text-amber-300 uppercase">
                        INSIDE COVER • SACRED LITERATURE
                      </p>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-100">
                        BHAGAVAD GITA AS IT IS
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-amber-200/80 italic font-serif">
                        By A.C. Bhaktivedanta Swami Prabhupada
                      </p>
                    </div>

                    <div className="my-2 sm:my-4 p-2.5 sm:p-3 bg-[#1c0803] border border-amber-700/40 rounded-xl space-y-1 shadow-inner">
                      <p className="font-serif italic text-amber-200 text-xs font-bold">
                        "om namo bhagavate vasudevaya"
                      </p>
                      <p className="text-[9px] sm:text-[10px] text-amber-300/80">
                        I offer my respectful obeisances unto the Supreme Lord, Krishna.
                      </p>
                    </div>

                    <div className="pb-1 sm:pb-2 text-[9px] sm:text-[10px] font-cinzel text-amber-300 tracking-wider">
                      TAP TO CLOSE COVER
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}

          {/* Quick Click Hint Toggle Bar */}
          <div className="mt-5 text-center flex items-center justify-center space-x-3">
            {!isBookOpen && !isBookClosing ? (
              <button
                onClick={handleToggleHeroBook}
                className="inline-flex items-center space-x-2 text-xs text-amber-950 bg-gradient-to-r from-amber-50 via-white to-amber-100/90 px-5 py-2.5 rounded-full border border-amber-300/80 hover:border-amber-500 hover:bg-amber-100 transition-all font-medium tracking-wider shadow-md hover:scale-105"
              >
                <BookOpen className="w-4 h-4 text-[#D96B27]" />
                <span>Click Cover to Open 10-Page Gita Reader</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    playSingingBowlSound();
                    setReaderModalOpen(true);
                  }}
                  className="inline-flex items-center space-x-1.5 text-xs text-amber-950 bg-gradient-to-r from-amber-50 via-white to-amber-100/90 px-5 py-2 rounded-full border border-amber-300/80 hover:border-amber-500 hover:bg-amber-100 transition-all font-bold shadow-md"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#D96B27]" />
                  <span>Full Screen Mode</span>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Shifted Key Achievements Ribbon - Vignette Gradient Transition */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full bg-gradient-to-b from-transparent via-[#0e0c0a]/70 to-[#0e0c0a]/98 py-14 sm:py-18 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-3 sm:gap-x-6 lg:gap-x-4 xl:gap-x-8 text-center items-start">
            {/* Stat 1: 25,000,000+ */}
            <div className="space-y-2.5 flex flex-col items-center">
              <div className="font-cinzel text-2xl sm:text-3xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-orange-400 drop-shadow-[0_4px_20px_rgba(245,158,11,0.65)] whitespace-nowrap px-1 py-0.5">
                <StatCounter end={25000000} suffix="+" duration={2400} />
              </div>
              <p className="text-xs sm:text-sm text-amber-100/95 font-bold tracking-widest uppercase leading-relaxed max-w-[180px]">
                Literatures Distributed
              </p>
            </div>

            {/* Stat 2: 150+ */}
            <div className="space-y-2.5 flex flex-col items-center">
              <div className="font-cinzel text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-orange-400 drop-shadow-[0_4px_20px_rgba(245,158,11,0.65)] whitespace-nowrap px-1 py-0.5">
                <StatCounter end={150} suffix="+" duration={1800} />
              </div>
              <p className="text-xs sm:text-sm text-amber-100/95 font-bold tracking-widest uppercase leading-relaxed max-w-[180px]">
                Languages
              </p>
            </div>

            {/* Stat 3: 650+ */}
            <div className="space-y-2.5 flex flex-col items-center">
              <div className="font-cinzel text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-orange-400 drop-shadow-[0_4px_20px_rgba(245,158,11,0.65)] whitespace-nowrap px-1 py-0.5">
                <StatCounter end={650} suffix="+" duration={2000} />
              </div>
              <p className="text-xs sm:text-sm text-amber-100/95 font-bold tracking-widest uppercase leading-relaxed max-w-[180px]">
                Wisdom Centres
              </p>
            </div>

            {/* Stat 4: 120+ */}
            <div className="space-y-2.5 flex flex-col items-center">
              <div className="font-cinzel text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-orange-400 drop-shadow-[0_4px_20px_rgba(245,158,11,0.65)] whitespace-nowrap px-1 py-0.5">
                <StatCounter end={120} suffix="+" duration={1800} />
              </div>
              <p className="text-xs sm:text-sm text-amber-100/95 font-bold tracking-widest uppercase leading-relaxed max-w-[180px]">
                Countries Presence
              </p>
            </div>

            {/* Stat 5: 60 Yrs */}
            <div className="col-span-2 md:col-span-1 lg:col-span-1 space-y-2.5 flex flex-col items-center">
              <div className="font-cinzel text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-orange-400 drop-shadow-[0_4px_20px_rgba(245,158,11,0.65)] whitespace-nowrap px-1 py-0.5">
                <StatCounter end={60} suffix="+" duration={1600} formatNumber={false} />
              </div>
              <p className="text-xs sm:text-sm text-amber-100/95 font-bold tracking-widest uppercase leading-relaxed max-w-[180px]">
                Years of Service to Humanity
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Interactive 10-Page 3D Gita Flipbook Modal */}
      <AnimatePresence>
        {readerModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-stone-950/95 backdrop-blur-2xl flex flex-col items-center justify-between p-3 sm:p-6 overflow-y-auto"
          >
            <div className="relative w-full max-w-6xl space-y-4 my-auto flex flex-col items-center">
              {/* Top Modal Header */}
              <div className="w-full flex items-center justify-between border-b border-amber-500/20 pb-3 px-2 sm:px-4">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-amber-900/90 text-amber-100 flex items-center justify-center font-bold border border-amber-400/50 shadow-md">
                    <BookOpen className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base sm:text-xl text-amber-100">
                      Bhagavad-gītā As It Is • 10 Sacred Verses
                    </h3>
                    <p className="text-[10px] sm:text-xs text-amber-300/80 font-cinzel tracking-wider">
                      PAGE {currentPageIndex + 1} OF 10 • 3D INTERACTIVE SCRIPTURE
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setReaderModalOpen(false)}
                  className="p-2 rounded-full bg-stone-900/90 hover:bg-amber-900 text-amber-200 border border-amber-500/40 transition-colors shadow-lg"
                  title="Close Full Screen"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* 3D Bhagavad Gita Book in Full Screen Container */}
              <div className="my-2 py-2 flex items-center justify-center w-full min-h-[420px] sm:min-h-[510px]">
                {(() => {
                  const isCoverOpen = isBookOpen && !isBookClosing;
                  const spreadWidth = windowWidth < 400 ? 320 : windowWidth < 640 ? 380 : windowWidth < 768 ? 600 : windowWidth < 1024 ? 740 : 820;
                  const spreadHeight = windowWidth < 640 ? 410 : 490;

                  return (
                    <motion.div
                      style={{ width: spreadWidth, height: spreadHeight }}
                      animate={{
                        x: isCoverOpen ? 0 : '-25%',
                      }}
                      transition={{
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group perspective-1200 transform-style-3d relative flex items-center justify-center pointer-events-auto select-none my-auto"
                    >
                      {/* Left Book Base (Left Spread Backdrop) */}
                      <motion.div
                        animate={{ opacity: isCoverOpen ? 1 : 0 }}
                        transition={{ duration: 0.6 }}
                        className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-l-2xl border-l-2 border-y-2 border-amber-800/80 shadow-[-8px_12px_24px_rgba(0,0,0,0.65),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95,0_6px_0px_#beaa7f] overflow-hidden pointer-events-auto"
                      >
                        <div className="absolute inset-2 bg-gradient-to-br from-[#fdfbf3] via-[#f7f2de] to-[#eedfb8] rounded-l-xl border border-amber-300/80 p-3 sm:p-5 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                          <div className="absolute top-0 bottom-0 right-0 w-5 bg-gradient-to-l from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />

                          <div className="border-b border-amber-300/80 pb-2 flex items-center justify-between">
                            <span className="font-cinzel text-[10px] sm:text-xs tracking-widest text-amber-900 font-bold uppercase flex items-center space-x-1">
                              <Sparkles className="w-3.5 h-3.5 text-amber-600 inline" />
                              <span>SACRED VOLUME</span>
                            </span>
                            <span className="text-[9px] sm:text-[10px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-300/60">
                              LEFT SPREAD
                            </span>
                          </div>

                          <div className="my-auto text-center space-y-2 p-2">
                            <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 border border-amber-300/80 flex items-center justify-center shadow-xs">
                              <BookOpen className="w-6 h-6 text-amber-800" />
                            </div>
                            <p className="font-serif italic text-sm sm:text-base text-amber-950 font-bold">
                              "Bhagavad-gītā As It Is"
                            </p>
                            <p className="text-xs text-stone-700 font-sans leading-relaxed max-w-[220px] mx-auto">
                              Turn pages on the right to reveal timeless shlokas, or tap left pages to flip back.
                            </p>
                          </div>

                          <div className="pt-2 border-t border-amber-200 text-[10px] sm:text-xs font-cinzel text-amber-800 text-center font-bold">
                            BHAKTIVEDANTA BOOK TRUST
                          </div>
                        </div>
                      </motion.div>

                      {/* Right Book Base (Page Stack / Closed Cover Base) */}
                      <div className="absolute left-1/2 top-0 bottom-0 w-1/2 bg-gradient-to-br from-[#38140a] via-[#280c04] to-[#160502] rounded-r-2xl border-r-2 border-y-2 border-amber-800/80 shadow-[8px_12px_24px_rgba(0,0,0,0.65),0_2px_0px_#e5d7b5,0_4px_0px_#d2bf95,0_6px_0px_#beaa7f] overflow-hidden">
                        <div className="absolute inset-2 bg-gradient-to-br from-[#fffef8] via-[#fbf7ea] to-[#f5ebd8] rounded-r-xl border border-amber-300/80 p-3 sm:p-5 flex flex-col justify-between text-stone-900 select-none shadow-inner">
                          <div className="absolute top-0 bottom-0 left-0 w-5 bg-gradient-to-r from-stone-950/30 via-amber-950/10 to-transparent pointer-events-none" />

                          <div className="border-b border-amber-300/80 pb-2 text-center">
                            <span className="font-cinzel text-[10px] sm:text-xs tracking-widest text-amber-900 font-bold uppercase">
                              END OF CHAPTER SELECTION
                            </span>
                          </div>
                          <div className="text-center my-auto space-y-2">
                            <Sparkles className="w-7 h-7 text-amber-600 mx-auto animate-spin" style={{ animationDuration: '8s' }} />
                            <p className="font-serif italic text-sm sm:text-base text-amber-900 font-bold">
                              Hari Om Tat Sat
                            </p>
                            <p className="text-xs text-stone-600 max-w-[220px] mx-auto">
                              You have explored all 10 featured verses of wisdom.
                            </p>
                          </div>
                          <div className="pt-2 border-t border-amber-200 text-[10px] sm:text-xs text-center font-cinzel font-bold text-amber-800">
                            TAP LEFT PAGES TO RE-READ
                          </div>
                        </div>
                      </div>

                      {/* 10 Interactive 3D Page Leaves in Full Screen */}
                      {GITA_10_PAGES.map((page, index) => {
                        const isTurnedToLeft = isCoverOpen && index < currentPageIndex;
                        const isActiveOnRight = isCoverOpen && index === currentPageIndex;
                        const pageZIndex = isTurnedToLeft ? 20 + index : 100 - index;

                        return (
                          <motion.div
                            key={`modal-page-${page.pageNumber}`}
                            initial={false}
                            animate={{
                              rotateY: isTurnedToLeft ? -180 : 0,
                            }}
                            transition={{
                              duration: isBookClosing ? 0.5 : 0.65,
                              ease: [0.2, 0.8, 0.2, 1],
                            }}
                            style={{
                              transformOrigin: 'left center',
                              transformStyle: 'preserve-3d',
                              position: 'absolute',
                              left: '50%',
                              top: '8px',
                              bottom: '8px',
                              width: 'calc(50% - 8px)',
                              zIndex: pageZIndex,
                            }}
                            className="pointer-events-auto"
                          >
                            {/* FRONT FACE OF LEAF (Right Page: Sanskrit Shloka & Verse) */}
                            <div
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(0deg)' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (isActiveOnRight) {
                                  handlePageTap();
                                }
                              }}
                              className="absolute inset-0 bg-gradient-to-br from-[#fdfbf3] via-[#f7f1df] to-[#eee2c5] text-stone-900 rounded-r-lg border border-amber-300/80 p-4 sm:p-6 flex flex-col justify-between overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.35)] cursor-pointer select-none"
                            >
                              <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-stone-950/30 via-amber-950/15 to-transparent pointer-events-none border-r border-amber-900/10" />

                              {/* Corner Ornaments */}
                              <span className="absolute top-2 left-3 text-xs text-amber-600/50 select-none pointer-events-none font-serif">✧</span>
                              <span className="absolute top-2 right-3 text-xs text-amber-600/50 select-none pointer-events-none font-serif">✧</span>

                              {/* Top Bar */}
                              <div className="flex items-center justify-between border-b border-amber-200/90 pb-2 z-10 relative">
                                <span className="font-cinzel text-xs sm:text-sm tracking-widest text-amber-900 uppercase font-bold flex items-center space-x-1">
                                  <Sparkles className="w-3.5 h-3.5 text-amber-600 inline" />
                                  <span>PAGE {page.pageNumber} OF 10</span>
                                </span>

                                <span className="text-[10px] sm:text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded border border-amber-300/80">
                                  3D FULLSCREEN
                                </span>
                              </div>

                              {/* Page Body */}
                              <div className="my-auto space-y-3 overflow-y-auto relative z-10 pl-2 pr-1">
                                <div className="text-center">
                                  <span className="inline-block px-3 py-1 rounded-full bg-amber-100/90 border border-amber-300/80 text-xs sm:text-sm font-cinzel font-bold text-amber-900 shadow-2xs">
                                    {page.chapterVerse}
                                  </span>
                                </div>

                                {/* Sanskrit Shloka */}
                                <div className="p-3 sm:p-4 rounded-xl bg-amber-50/90 border border-amber-200/90 text-amber-950 font-serif italic text-xs sm:text-sm leading-relaxed text-center font-bold whitespace-pre-line shadow-xs max-w-md mx-auto">
                                  {page.sanskrit}
                                </div>

                                {/* Translation */}
                                <div className="p-3 sm:p-4 rounded-lg bg-stone-100/90 border border-stone-200/90 text-xs sm:text-sm text-stone-800 font-serif leading-relaxed shadow-2xs max-w-md mx-auto">
                                  <span className="font-bold text-amber-900 block mb-1 font-sans not-italic text-[9px] sm:text-[10px] uppercase tracking-wider">TRANSLATION:</span>
                                  "{page.translation}"
                                </div>
                              </div>

                              {/* Bottom Page Bar */}
                              <div className="pt-2 border-t border-amber-200 flex items-center justify-between text-xs z-10 relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handlePrevPage();
                                  }}
                                  disabled={currentPageIndex === 0}
                                  className={`px-3 py-1 rounded-full border text-xs font-bold transition-all flex items-center space-x-1 ${
                                    currentPageIndex === 0
                                      ? 'opacity-30 border-stone-300 text-stone-400 cursor-not-allowed'
                                      : 'border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200 shadow-xs'
                                  }`}
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                  <span>PREV</span>
                                </button>

                                {/* Page Indicator Dots */}
                                <div className="flex items-center space-x-1.5">
                                  {GITA_10_PAGES.map((pg, idx) => (
                                    <button
                                      key={pg.pageNumber}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelectPage(idx);
                                      }}
                                      className={`h-2 rounded-full transition-all ${
                                        idx === currentPageIndex
                                          ? 'bg-amber-800 w-4'
                                          : 'bg-amber-300 hover:bg-amber-400 w-2'
                                      }`}
                                      title={`Page ${pg.pageNumber}`}
                                    />
                                  ))}
                                </div>

                                <div className="text-xs font-cinzel font-bold text-amber-800 animate-pulse flex items-center space-x-1">
                                  <span>{index === GITA_10_PAGES.length - 1 ? 'COMPLETE' : 'FLIP PAGE'}</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </div>
                              </div>
                            </div>

                            {/* BACK FACE OF LEAF (Left Page when turned -180° onto Left Spread) */}
                            <div
                              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePrevPage();
                              }}
                              className="absolute inset-0 bg-gradient-to-bl from-[#fdfbf3] via-[#f7f1df] to-[#eee2c5] text-stone-900 rounded-l-lg border border-amber-300/80 p-4 sm:p-6 flex flex-col justify-between overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.35)] cursor-pointer select-none"
                            >
                              <div className="absolute top-0 bottom-0 right-0 w-6 bg-gradient-to-l from-stone-950/30 via-amber-950/15 to-transparent pointer-events-none border-l border-amber-900/10" />

                              {/* Corner Ornaments */}
                              <span className="absolute top-2 left-3 text-xs text-amber-600/50 select-none pointer-events-none font-serif">✧</span>
                              <span className="absolute top-2 right-3 text-xs text-amber-600/50 select-none pointer-events-none font-serif">✧</span>

                              {/* Top Bar for Turned Left Page */}
                              <div className="flex items-center justify-between border-b border-amber-200/90 pb-2 z-10 relative">
                                <span className="font-cinzel text-xs sm:text-sm tracking-widest text-amber-900 uppercase font-bold flex items-center space-x-1">
                                  <Sparkles className="w-3.5 h-3.5 text-amber-600 inline" />
                                  <span>PAGE {page.pageNumber} • SACRED VERSE</span>
                                </span>

                                <span className="text-[10px] sm:text-xs font-bold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded border border-amber-300/60">
                                  TURNED LEFT
                                </span>
                              </div>

                              {/* Back Face Body: Sacred Parchment Backing */}
                              <div className="my-auto space-y-3 relative z-10 pr-2 pl-1 flex flex-col items-center justify-center text-center">
                                <div className="w-12 h-12 rounded-full bg-amber-100/90 border border-amber-300/80 flex items-center justify-center shadow-xs">
                                  <BookOpen className="w-6 h-6 text-amber-900" />
                                </div>

                                <div>
                                  <span className="inline-block px-3 py-1 rounded-full bg-amber-900 text-amber-100 text-xs font-cinzel font-bold uppercase tracking-widest mb-1.5">
                                    {page.chapterVerse}
                                  </span>
                                  <p className="font-serif italic text-sm sm:text-base text-amber-950 font-bold">
                                    "Śrīmad Bhagavad-gītā"
                                  </p>
                                </div>

                                <p className="text-xs text-stone-600 font-sans italic max-w-[200px]">
                                  Tap to flip back to previous verse
                                </p>
                              </div>

                              {/* Bottom Bar for Turned Left Page */}
                              <div className="pt-2 border-t border-amber-200 flex items-center justify-between text-xs z-10 relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handlePrevPage();
                                  }}
                                  className="px-3 py-1 rounded-full border border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200 shadow-xs text-xs font-bold flex items-center space-x-1"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                  <span>FLIP BACK</span>
                                </button>

                                <span className="text-xs text-amber-800 font-cinzel italic">
                                  TAP TO TURN RIGHT
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}

                      {/* Front 3D Hardcover (Outer Front Cover with Photo & Flip Behavior) */}
                      <motion.div
                        initial={false}
                        animate={{
                          rotateY: isCoverOpen ? -180 : 0,
                          boxShadow: isCoverOpen
                            ? '-12px 16px 36px rgba(0,0,0,0.65)'
                            : '8px 16px 32px rgba(0,0,0,0.6)',
                        }}
                        transition={{
                          duration: 0.75,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          transformOrigin: 'left center',
                          transformStyle: 'preserve-3d',
                          WebkitTransformStyle: 'preserve-3d',
                          position: 'absolute',
                          left: '50%',
                          top: 0,
                          bottom: 0,
                          width: '50%',
                          zIndex: isBookClosing ? 250 : isCoverOpen ? 15 : 200,
                        }}
                        onClick={handleToggleHeroBook}
                        className={`bg-[#280c04] border-2 border-amber-400/50 book-shadow flex flex-col justify-between overflow-hidden group-hover:border-amber-300 transition-colors duration-300 cursor-pointer pointer-events-auto ${
                          isCoverOpen ? 'rounded-r-xl' : 'rounded-r-2xl'
                        }`}
                      >
                        {/* Cover image on front face */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(0deg)',
                            visibility: isCoverOpen ? 'hidden' : 'visible',
                            opacity: isCoverOpen ? 0 : 1,
                          }}
                          className="absolute inset-0 bg-[#280c04] transition-opacity duration-300 pointer-events-none"
                        >
                          {featuredGita.coverImage ? (
                            <div className="relative w-full h-full overflow-hidden bg-[#280c04]">
                              <img
                                src={featuredGita.coverImage}
                                alt={featuredGita.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-center filter brightness-105 contrast-105 hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
                              <div className="absolute bottom-4 inset-x-4 text-center pointer-events-none">
                                <span className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full bg-stone-950/80 border border-amber-400/60 text-amber-300 text-xs font-cinzel font-bold tracking-wider uppercase shadow-xl backdrop-blur-md">
                                  <Sparkles className="w-4 h-4 text-amber-400" />
                                  <span>TAP COVER TO OPEN 10 PAGES</span>
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="p-6 text-center text-amber-100 flex flex-col justify-between h-full bg-[#280c04]">
                              <div>
                                <span className="text-xs font-cinzel text-amber-300 tracking-widest uppercase">Sacred Book</span>
                                <h3 className="font-serif text-2xl font-bold">{featuredGita.title}</h3>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Back face of front cover (Solid Rich Brown Inside Cover) */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                            visibility: isCoverOpen ? 'visible' : 'hidden',
                            opacity: isCoverOpen ? 1 : 0,
                          }}
                          className="absolute inset-0 bg-[#280c04] p-6 flex flex-col justify-between text-center border-2 border-amber-800/60 rounded-l-xl text-amber-100 select-none cursor-pointer transition-opacity duration-300"
                        >
                          <div className="pt-4 space-y-2">
                            <p className="text-xs font-cinzel tracking-widest text-amber-300 uppercase">
                              INSIDE COVER • SACRED LITERATURE
                            </p>
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-100">
                              BHAGAVAD GITA AS IT IS
                            </h3>
                            <p className="text-xs text-amber-200/80 italic font-serif">
                              By A.C. Bhaktivedanta Swami Prabhupada
                            </p>
                          </div>

                          <div className="my-4 p-3 bg-[#1c0803] border border-amber-700/40 rounded-xl space-y-1 shadow-inner">
                            <p className="font-serif italic text-amber-200 text-sm font-bold">
                              "om namo bhagavate vasudevaya"
                            </p>
                            <p className="text-xs text-amber-300/80">
                              I offer my respectful obeisances unto the Supreme Lord, Krishna.
                            </p>
                          </div>

                          <div className="pb-2 text-xs font-cinzel text-amber-300 tracking-wider">
                            TAP COVER TO CLOSE
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })()}
              </div>

              {/* Modal Footer Controls */}
              <div className="w-full pt-3 border-t border-amber-500/20 flex items-center justify-between px-2 sm:px-4">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPageIndex === 0}
                  className={`px-5 py-2.5 rounded-full border text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 ${
                    currentPageIndex === 0
                      ? 'opacity-30 border-stone-800 text-stone-600 cursor-not-allowed'
                      : 'border-amber-400/60 bg-amber-900/90 text-amber-100 hover:bg-amber-800 shadow-lg'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>PREVIOUS VERSE</span>
                </button>

                {/* Page Jump Dots */}
                <div className="hidden sm:flex items-center space-x-2 bg-stone-900/80 px-4 py-2 rounded-full border border-amber-500/30 shadow-lg">
                  {GITA_10_PAGES.map((pg, idx) => (
                    <button
                      key={pg.pageNumber}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPage(idx);
                      }}
                      className={`h-3 rounded-full transition-all ${
                        idx === currentPageIndex
                          ? 'bg-amber-400 w-7'
                          : 'bg-stone-700 hover:bg-amber-500 w-3'
                      }`}
                      title={`Go to Page ${pg.pageNumber}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextPage}
                  disabled={currentPageIndex === GITA_10_PAGES.length - 1}
                  className={`px-5 py-2.5 rounded-full border text-xs sm:text-sm font-bold transition-all flex items-center space-x-2 ${
                    currentPageIndex === GITA_10_PAGES.length - 1
                      ? 'opacity-30 border-stone-800 text-stone-600 cursor-not-allowed'
                      : 'border-amber-400 bg-amber-400 text-stone-950 hover:bg-amber-300 shadow-lg'
                  }`}
                >
                  <span>{currentPageIndex === GITA_10_PAGES.length - 1 ? 'COMPLETED' : 'NEXT VERSE'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Watch Story Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-stone-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-4xl bg-stone-900 border border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-amber-900/30 bg-stone-950">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h3 className="font-cinzel text-lg text-amber-100 font-semibold">
                    The Story of JIVADAYA
                  </h3>
                </div>
                <button
                  onClick={() => setVideoModalOpen(false)}
                  className="p-1 rounded-full text-stone-400 hover:text-amber-300 hover:bg-stone-800 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Video narrative player container */}
              <div className="relative aspect-video bg-black flex flex-col items-center justify-center p-8 text-center">
                <img
                  src={jivadayaCompassion}
                  alt="Jivadaya Compassion"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="relative z-10 space-y-4 max-w-xl">
                  <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-400/50 flex items-center justify-center mb-2">
                    <BookOpen className="w-8 h-8 text-amber-300 animate-pulse" />
                  </div>
                  <h4 className="font-serif text-2xl text-amber-100 font-bold">
                    "Mercy to All Souls, Wisdom for All Hearts"
                  </h4>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    Watch how a humble initiative to print authentic spiritual scriptures grew into a global movement providing millions of books, free meals, and silent retreats across 45 countries.
                  </p>
                  <div className="pt-4 flex justify-center space-x-4">
                    <button
                      onClick={() => {
                        setVideoModalOpen(false);
                        onNavigate('journey');
                      }}
                      className="px-6 py-2.5 rounded-full bg-amber-600 text-stone-950 font-semibold text-xs tracking-wider hover:bg-amber-500 transition-colors"
                    >
                      EXPLORE THE BOOK JOURNEY
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};