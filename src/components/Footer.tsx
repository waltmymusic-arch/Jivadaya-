import React, { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink, Star, ArrowUp, Home, Info, ShoppingBag, BookOpen, HelpCircle } from 'lucide-react';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { KartalDevotee, MridangaDevotee } from './FooterDevotees';
import { SocialMediaFanCard } from './SocialMediaFanCard';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDonateModal: () => void;
  onOpenAdminPanel?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDonateModal, onOpenAdminPanel }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setNewsletterSuccess(true);
  };

  const scrollToTop = () => {
    playPageTurnSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#FFFDFB] via-[#FAF5EB] to-[#FAF5EB] text-stone-900 pb-12 relative overflow-hidden">
      {/* Background ambient radial glow for light orangy warmth */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_120%_90%_at_50%_0%,rgba(225,119,38,0.12),transparent_70%)]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E17726]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Light Section: Stay Connected to Divine Wisdom with Animated Devotees */}
      <div className="pt-8 sm:pt-12 pb-2 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-[1536px] mx-auto relative flex flex-col items-center justify-center min-h-[380px] gap-8 xl:gap-0 px-2 sm:px-4">
          
          {/* Left Side: Interactive Social Media Fan-Out Card */}
          <div className="w-full xl:w-auto xl:absolute xl:right-[calc(50%+360px)] xl:left-auto xl:top-1/2 xl:-translate-y-1/2 flex justify-center z-10">
            <SocialMediaFanCard />
          </div>

          {/* Center Column: Newsletter & Eternal Insights - 100% DEAD CENTER ON PAGE */}
          <div className="w-full text-center flex flex-col items-center justify-center space-y-4 max-w-xl mx-auto px-4 z-20">
            <div className="font-cursive text-2xl sm:text-3xl lg:text-4xl text-[#E17726] text-center w-full">
              Eternal Insights & Spiritual Blessings
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E1F14] tracking-tight text-center w-full">
              Stay Connected to Divine Wisdom
            </h3>
            <p className="text-base sm:text-lg text-stone-700 font-medium leading-relaxed max-w-xl mx-auto text-center">
              Subscribe to receive spiritual insights, book recommendations, and inspiring updates directly from our community
            </p>

            {!newsletterSuccess ? (
              <form onSubmit={handleNewsletterSubmit} className="w-full max-w-lg mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full sm:flex-1 px-5 py-3.5 rounded-xl bg-white text-stone-900 placeholder:text-stone-400 border-2 border-amber-200/90 focus:outline-none focus:border-[#E17726] focus:ring-4 focus:ring-[#E17726]/20 font-medium text-base shadow-sm text-center sm:text-left"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#E17726] via-[#d66518] to-[#c2540b] hover:brightness-110 active:scale-95 text-white font-bold text-sm tracking-wider transition-all shadow-md border border-amber-300/40 uppercase whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="text-emerald-800 text-base font-semibold py-3 px-6 bg-emerald-50 rounded-xl border border-emerald-200 max-w-md mx-auto shadow-sm text-center">
                ✓ Thank you for subscribing to Divine Wisdom!
              </div>
            )}
          </div>

          {/* Right Side: Kartal Devotee AND Mridanga Devotee Together (Positioned with matching gap from center) */}
          <div className="w-full xl:w-auto xl:absolute xl:left-[calc(50%+290px)] xl:right-auto xl:top-1/2 xl:-translate-y-1/2 flex justify-center items-center gap-0 sm:gap-1 z-10">
            <KartalDevotee />
            <MridangaDevotee />
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-0">

        {/* Decorative Divider spanning from Useful Links to Connect With Us - Lifted slightly up for equal visual balance */}
        <div className="w-full flex items-center justify-center space-x-3 -mt-1 sm:-mt-2 mb-6 sm:mb-8 py-3">
          <div className="flex-1 h-[1.5px] bg-gradient-to-r from-[#E17726]/10 via-[#E17726]/50 to-[#E17726]" />
          <div className="flex items-center space-x-2 text-[#E17726] text-xs shrink-0 px-2">
            <span className="opacity-50 text-[10px]">◆</span>
            <span className="opacity-80 text-xs">✦</span>
            <div className="w-2.5 h-2.5 bg-[#E17726] rotate-45 transform rounded-[1px] shadow-xs" />
            <span className="opacity-80 text-xs">✦</span>
            <span className="opacity-50 text-[10px]">◆</span>
          </div>
          <div className="flex-1 h-[1.5px] bg-gradient-to-l from-[#E17726]/10 via-[#E17726]/50 to-[#E17726]" />
        </div>

        {/* 3 Main Columns Block */}
        <div className="pb-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Column 1: Useful Links */}
            <div className="lg:col-span-3 space-y-5">
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1F14] border-b border-[#E17726]/30 pb-2.5 tracking-wide flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E17726]" />
                <span>Useful Links</span>
              </h4>
              <ul className="space-y-3 text-sm sm:text-base text-stone-800 font-medium">
                <li>
                  <button onClick={() => onNavigate('home')} className="hover:text-[#E17726] transition-colors inline-flex items-center space-x-2.5 group">
                    <Home className="w-4 h-4 text-[#E17726] shrink-0 group-hover:scale-110 transition-transform" />
                    <span>Home</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('organisation')} className="hover:text-[#E17726] transition-colors inline-flex items-center space-x-2.5 group">
                    <Info className="w-4 h-4 text-[#E17726] shrink-0 group-hover:scale-110 transition-transform" />
                    <span>About us</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('shop')} className="hover:text-[#E17726] transition-colors inline-flex items-center space-x-2.5 group">
                    <ShoppingBag className="w-4 h-4 text-[#E17726] shrink-0 group-hover:scale-110 transition-transform" />
                    <span>Products</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('courses')} className="hover:text-[#E17726] transition-colors inline-flex items-center space-x-2.5 group">
                    <BookOpen className="w-4 h-4 text-[#E17726] shrink-0 group-hover:scale-110 transition-transform" />
                    <span>Forum & Academy</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('support')} className="hover:text-[#E17726] transition-colors inline-flex items-center space-x-2.5 group">
                    <HelpCircle className="w-4 h-4 text-[#E17726] shrink-0 group-hover:scale-110 transition-transform" />
                    <span>Help & Support</span>
                  </button>
                </li>
              </ul>

              <div className="pt-3 text-xs sm:text-sm text-stone-600 space-y-1.5 border-t border-[#E17726]/20">
                <p className="hover:text-[#E17726] cursor-pointer transition-colors">Terms & Conditions</p>
                <p className="hover:text-[#E17726] cursor-pointer transition-colors">Privacy Policy</p>
                <p className="hover:text-[#E17726] cursor-pointer transition-colors">Return Policy</p>
              </div>

              {/* Google Review Badge */}
              <div className="pt-3">
                <p className="text-sm sm:text-base font-serif font-bold text-[#2E1F14]">Google Review</p>
                <div className="flex items-center space-x-1 text-amber-500 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Who are we? */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1F14] border-b border-[#E17726]/30 pb-2.5 tracking-wide flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E17726]" />
                <span>Who are we?</span>
              </h4>
              <div className="text-sm sm:text-base text-stone-800 font-normal leading-relaxed space-y-3.5">
                <p>
                  Jivadaya is a not-for-profit initiative run in the spirit of public service by the{' '}
                  <strong className="text-[#2E1F14] font-semibold">International Society for Krishna Consciousness (ISKCON), Pune, India</strong>. We operate from the{' '}
                  <strong className="text-[#2E1F14] font-semibold">New Vedic Cultural Center (NVCC)</strong>—a spiritual and cultural landmark inaugurated in 2013 by the Hon'ble former President of India,{' '}
                  <span className="text-[#2E1F14] font-medium">Late Shri Pranab Mukherjee</span>.
                </p>
                <p>
                  Our mission is to help individuals rise above life's anxieties by reconnecting with their spiritual identity. Through timeless Vedic wisdom, we aim to awaken higher consciousness, bring clarity to life's purpose, and offer real solutions to modern challenges.
                </p>
                <p>
                  Founded by{' '}
                  <strong className="text-[#2E1F14] font-semibold">His Divine Grace A. C. Bhaktivedanta Swami Prabhupāda</strong>, ISKCON presents the age-old science, culture, and traditions of India in a form relevant to today's world. We invite you to explore your true self through the spiritual knowledge and practices shared in our programs, books, and devotional services.
                </p>
              </div>
            </div>

            {/* Column 3: Connect with us */}
            <div className="lg:col-span-4 space-y-5">
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#2E1F14] border-b border-[#E17726]/30 pb-2.5 tracking-wide flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E17726]" />
                <span>Connect with us</span>
              </h4>
              <div className="space-y-2.5 text-sm sm:text-base text-stone-800 font-medium">
                <p className="flex items-center space-x-2.5">
                  <Mail className="w-5 h-5 text-[#E17726] shrink-0" />
                  <button onClick={() => onNavigate('contact')} className="hover:text-[#E17726] transition-colors">Contact us</button>
                </p>
                <p className="flex items-center space-x-2.5">
                  <Mail className="w-5 h-5 text-[#E17726] shrink-0" />
                  <a href="mailto:support@jivadaya.org" className="hover:text-[#E17726] transition-colors">support@jivadaya.org</a>
                </p>
                <p className="flex items-center space-x-2.5">
                  <Phone className="w-5 h-5 text-[#E17726] shrink-0" />
                  <a href="tel:+918010684671" className="hover:text-[#E17726] transition-colors">+91- 8010684671</a>
                </p>
              </div>

              {/* Visit our Store & Map Box */}
              <div className="pt-2 space-y-2.5">
                <p className="text-sm sm:text-base font-bold text-[#E17726]">Visit our Store:</p>
                <p className="text-sm sm:text-base font-bold text-[#2E1F14]">Jivadaya Book Store</p>
                <p className="text-xs sm:text-sm text-stone-800 leading-snug flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-[#E17726] shrink-0 mt-0.5" />
                  <span>ISKCON NVCC, Off Katraj-Kondhwa Bypass Road, Tilekar Nagar, Kondhwa Budruk, Pune, Maharashtra 411048</span>
                </p>

                {/* Map Thumbnail Widget */}
                <div className="mt-3 relative rounded-xl overflow-hidden border border-amber-300/80 bg-amber-100/50 shadow-sm">
                  <div className="p-2.5 bg-amber-200/50 flex items-center justify-between text-xs sm:text-sm border-b border-amber-300/60">
                    <span className="font-bold text-[#2E1F14]">Jivadaya Book Store</span>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#E17726] hover:text-[#c2540b] flex items-center space-x-1 text-xs font-semibold"
                    >
                      <span>Open in Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="h-28 bg-amber-50/80 relative flex items-center justify-center p-2 text-center text-xs sm:text-sm text-stone-800">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#E17726_1px,transparent_1px)] [background-size:8px_8px]" />
                    <div className="relative z-10 bg-white/90 px-3.5 py-1.5 rounded-lg border border-amber-300/80 text-[#2E1F14] font-medium shadow-xs">
                      📍 Katraj-Kondhwa Bypass Road, Pune
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-amber-200/80 flex flex-col sm:flex-row items-center justify-between text-sm text-stone-700 space-y-4 sm:space-y-0 font-medium">
          <div className="flex items-center space-x-4">
            <p>© 2026 JIVADAYA Foundation. All Rights Reserved.</p>
            {onOpenAdminPanel && (
              <button
                onClick={() => {
                  playPageTurnSound();
                  onOpenAdminPanel();
                }}
                className="text-[#E17726] hover:text-[#c2540b] font-cinzel text-xs sm:text-sm font-bold border-b border-[#E17726]/50 pb-0.5"
              >
                Admin Portal
              </button>
            )}
          </div>

          <button
            onClick={scrollToTop}
            className="px-5 py-2.5 rounded-full bg-white border border-amber-300/80 text-[#2E1F14] hover:bg-[#E17726] hover:text-white transition-all shadow-xs flex items-center space-x-2 font-bold text-sm"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

