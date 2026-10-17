import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Music, BookOpen } from 'lucide-react';

const KARTAL_REALISTIC_IMG = '/images/kartal_devotee_clean.png';
const MRIDANGA_REALISTIC_IMG = '/images/mridanga_devotee_clean.png';
const BOOK_DISTRIBUTION_IMG = '/images/book_distribution_animated_clean.png';

export const BookDistributionDevotees: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center p-2 select-none group">
      {/* Background Divine Golden Aura Glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 3.0,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-60 h-60 rounded-full bg-radial from-amber-400/30 via-orange-400/20 to-transparent blur-2xl pointer-events-none"
      />

      {/* Floating Book & Blessing Elements */}
      <motion.div
        animate={{
          y: [-8, -24, -8],
          opacity: [0, 0.95, 0],
          scale: [0.75, 1.2, 0.75],
        }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute -top-7 left-2 text-amber-800 pointer-events-none flex items-center space-x-1 z-30"
      >
        <BookOpen className="w-4 h-4 text-orange-600" />
        <span className="text-[11px] font-serif text-amber-900 font-bold drop-shadow-xs">Bhagavad Gita As It Is</span>
      </motion.div>

      <motion.div
        animate={{
          y: [-5, -20, -5],
          opacity: [0, 1, 0],
          scale: [0.6, 1.15, 0.6],
        }}
        transition={{
          duration: 2.2,
          delay: 0.8,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute -top-3 right-2 text-amber-500 pointer-events-none z-30"
      >
        <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
      </motion.div>

      {/* Main Animated Figure (Unboxed, Transparent, Floating Cutout) */}
      <motion.div
        animate={{
          y: [0, -12, 0, -8, 0],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative w-44 h-56 sm:w-52 sm:h-64 lg:w-56 lg:h-68 flex items-center justify-center">
          <img
            src={BOOK_DISTRIBUTION_IMG}
            alt="Devotees Distributing Sacred Book"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = '/images/book_distribution_animated_clean.png';
            }}
            className="w-full h-full object-contain filter contrast-[1.05] saturate-[1.08] drop-shadow-[0_12px_24px_rgba(225,119,38,0.22)] hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Realistic Floor Shadow */}
        <div className="w-44 h-3 bg-amber-950/15 rounded-full blur-md -mt-4" />
      </motion.div>

      {/* Label Badge */}
      <div className="mt-3 inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-[#E17726] text-xs font-bold font-cinzel shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E17726] animate-pulse" />
        <span>BOOK DISTRIBUTION</span>
      </div>
    </div>
  );
};

export const KartalDevotee: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center p-2 select-none group">
      {/* Background Divine Golden Aura Glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-56 h-56 rounded-full bg-radial from-amber-400/30 via-orange-400/20 to-transparent blur-2xl pointer-events-none"
      />

      {/* Floating Kirtan Notes & Sparkles */}
      <motion.div
        animate={{
          y: [-8, -26, -8],
          opacity: [0, 0.95, 0],
          scale: [0.75, 1.25, 0.75],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute -top-7 left-2 text-amber-600 pointer-events-none flex items-center space-x-1 z-30"
      >
        <Music className="w-4 h-4 text-orange-500" />
        <span className="text-[11px] font-cursive text-amber-900 font-bold drop-shadow-xs">Haribol!</span>
      </motion.div>

      <motion.div
        animate={{
          y: [-5, -22, -5],
          opacity: [0, 1, 0],
          scale: [0.6, 1.15, 0.6],
        }}
        transition={{
          duration: 2.1,
          delay: 0.9,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute -top-3 right-2 text-amber-600 pointer-events-none z-30"
      >
        <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-spin" style={{ animationDuration: '5s' }} />
      </motion.div>

      {/* Main Animated Realistic Kartal Devotee Figure (No Box, Blended Smoothly) */}
      <motion.div
        animate={{
          y: [0, -12, 0, -8, 0],
          rotate: [-2.5, 3.5, -2.5],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative w-36 h-52 sm:w-40 sm:h-56 lg:w-44 lg:h-60 flex items-center justify-center">
          <img
            src={KARTAL_REALISTIC_IMG}
            alt="Photorealistic Kartal Devotee"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = '/images/kartal_devotee_clean.png';
            }}
            className="w-full h-full object-contain filter contrast-[1.05] saturate-[1.08] drop-shadow-[0_12px_24px_rgba(225,119,38,0.22)] hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Realistic Floor Shadow */}
        <div className="w-40 h-3 bg-amber-950/15 rounded-full blur-md -mt-4" />
      </motion.div>

      {/* Label Badge */}
      <div className="mt-3 inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-[#E17726] text-xs font-bold font-cinzel shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E17726] animate-pulse" />
        <span>KARTAL DEVOTEE</span>
      </div>
    </div>
  );
};

export const MridangaDevotee: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center p-2 select-none group">
      {/* Background Divine Golden Aura Glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-56 h-56 rounded-full bg-radial from-orange-400/30 via-amber-400/20 to-transparent blur-2xl pointer-events-none"
      />

      {/* Floating Kirtan Rhythm Beats */}
      <motion.div
        animate={{
          y: [-8, -26, -8],
          opacity: [0, 0.95, 0],
          scale: [0.75, 1.25, 0.75],
        }}
        transition={{
          duration: 2.3,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute -top-7 right-2 text-orange-600 pointer-events-none flex items-center space-x-1 z-20"
      >
        <Music className="w-4 h-4 text-amber-600" />
        <span className="text-[11px] font-cursive text-amber-900 font-bold drop-shadow-xs">Hare Krishna!</span>
      </motion.div>

      <motion.div
        animate={{
          y: [-5, -22, -5],
          opacity: [0, 1, 0],
          scale: [0.6, 1.15, 0.6],
        }}
        transition={{
          duration: 2.5,
          delay: 0.7,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute -top-3 left-2 text-amber-500 pointer-events-none z-20"
      >
        <Sparkles className="w-4.5 h-4.5 text-orange-500 animate-spin" style={{ animationDuration: '6s' }} />
      </motion.div>

      {/* Main Animated Realistic Mridanga Devotee Figure (No Box, Blended Smoothly) */}
      <motion.div
        animate={{
          y: [0, -10, 0, -6, 0],
          rotate: [2.5, -3.5, 2.5],
        }}
        transition={{
          duration: 2.0,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative w-36 h-52 sm:w-40 sm:h-56 lg:w-44 lg:h-60 flex items-center justify-center">
          <img
            src={MRIDANGA_REALISTIC_IMG}
            alt="Photorealistic Mridanga Devotee"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = '/images/mridanga_devotee_clean.png';
            }}
            className="w-full h-full object-contain filter contrast-[1.05] saturate-[1.08] drop-shadow-[0_12px_24px_rgba(225,119,38,0.22)] hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Realistic Floor Shadow */}
        <div className="w-40 h-3 bg-amber-950/15 rounded-full blur-md -mt-4" />
      </motion.div>

      {/* Label Badge */}
      <div className="mt-3 inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/40 text-[#E17726] text-xs font-bold font-cinzel shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E17726] animate-pulse" />
        <span>MRIDANGA DEVOTEE</span>
      </div>
    </div>
  );
};
