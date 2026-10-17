import React from 'react';
import { Facebook, Instagram, Youtube, Sparkles } from 'lucide-react';
import { playPageTurnSound } from '../utils/sound';

export const SocialMediaFanCard: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center p-2 select-none group">
      {/* Background Divine Aura Glow */}
      <div className="absolute w-60 h-60 rounded-full bg-radial from-amber-400/25 via-orange-400/15 to-transparent blur-2xl pointer-events-none" />

      {/* Main Uiverse Fan-Out Card */}
      <div
        className="social-fan-card"
        title="Hover to reveal social media channels"
      >
        {/* Background Gradient */}
        <div className="social-fan-bg" />

        {/* Center Card Logo / Header */}
        <div className="social-fan-logo">
          <span>JOIN US</span>
          <span className="text-[9px] tracking-widest font-normal text-amber-200 uppercase">
            Follow Us
          </span>
        </div>

        {/* Box 1 - Instagram (Top Layer) */}
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playPageTurnSound()}
          className="social-fan-box social-fan-box1"
          title="Follow on Instagram"
          aria-label="Instagram"
        >
          <span className="social-fan-icon">
            <Instagram className="w-5 h-5" />
          </span>
        </a>

        {/* Box 2 - YouTube (Middle Layer) */}
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playPageTurnSound()}
          className="social-fan-box social-fan-box2"
          title="Subscribe on YouTube"
          aria-label="YouTube"
        >
          <span className="social-fan-icon">
            <Youtube className="w-5 h-5" />
          </span>
        </a>

        {/* Box 3 - Facebook (Inner Layer) */}
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playPageTurnSound()}
          className="social-fan-box social-fan-box3"
          title="Connect on Facebook"
          aria-label="Facebook"
        >
          <span className="social-fan-icon">
            <Facebook className="w-4 h-4" />
          </span>
        </a>

        {/* Box 4 - Corner Base Fan */}
        <div className="social-fan-box social-fan-box4">
          <span className="social-fan-icon">
            <Sparkles className="w-2.5 h-2.5 text-amber-200" />
          </span>
        </div>
      </div>

      {/* Label Badge */}
      <div className="mt-3 inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-[#E17726] text-xs font-bold font-cinzel shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E17726] animate-pulse" />
        <span>SOCIAL MEDIA</span>
      </div>
    </div>
  );
};
