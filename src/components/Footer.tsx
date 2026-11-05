import React, { useState } from 'react';
import { playSingingBowlSound, playPageTurnSound } from '../utils/sound';
import { Star, X, MapPin, Phone, Sparkles, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDonateModal: () => void;
  onOpenAdminPanel?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdminPanel }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [selectedStars, setSelectedStars] = useState(5);
  const [hoverStars, setHoverStars] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [feedbackText, setFeedbackText] = useState('');
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [ratingStats, setRatingStats] = useState({ average: 4.9, count: 142 });

  const ratingTags = [
    'Vedic Literature',
    'Easy Navigation',
    'Sacred Wisdom',
    'Fast Book Delivery',
    'Inspiring Community'
  ];

  const ratingLabels: Record<number, string> = {
    1: 'Needs Improvement',
    2: 'Fair Experience',
    3: 'Good & Informative',
    4: 'Very Inspiring & Enriching',
    5: 'Transcendental & Exemplary! 🪷'
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    playSingingBowlSound();
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 6000);
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setRatingStats(prev => ({
      average: Number(((prev.average * prev.count + selectedStars) / (prev.count + 1)).toFixed(1)),
      count: prev.count + 1
    }));
    setRatingSubmitted(true);
    setTimeout(() => {
      setRatingModalOpen(false);
      setRatingSubmitted(false);
      setSelectedTags([]);
      setFeedbackText('');
    }, 2200);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <>
      <footer className="footer-fixed global-site-footer">
        <div className="container footer-inner-container">
          
          {/* =========================================================================
              NEWSLETTER CARD (COMFORTABLE PADDING & VIBRANT INTERACTIVITY)
              ========================================================================= */}
          <div className="footer-newsletter-card transition-shadow duration-300 hover:shadow-lg">
            <div className="footer-newsletter-grid">
              <div className="footer-newsletter-text">
                <span className="font-sans footer-kicker-badge flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 inline animate-pulse" />
                  <span>STAY SPIRITUALLY CONNECTED</span>
                </span>
                <h3 className="font-serif footer-newsletter-title">
                  Eternal Insights & Vedic Blessings
                </h3>
                <p className="text-body footer-newsletter-desc">
                  Subscribe to receive daily spiritual quotes, sacred book release updates, festival schedules, and Vedic wisdom from ISKCON Pune.
                </p>
              </div>

              <div className="footer-newsletter-form-col">
                {subscribed ? (
                  <div className="footer-subscribed-msg">
                    🌸 Haribol! Thank you for subscribing to Divine Wisdom updates.
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="footer-subscribe-form">
                    <div className="relative flex-1 flex items-center">
                      <Mail className="w-4 h-4 text-amber-800/50 absolute left-4 pointer-events-none" />
                      <input
                        type="email"
                        required
                        placeholder="Enter your email address..."
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="footer-email-input"
                        style={{ paddingLeft: '2.5rem' }}
                      />
                    </div>
                    <button type="submit" className="footer-subscribe-btn">
                      SUBSCRIBE!
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Social Connect & Direct Contact Row */}
            <div className="footer-social-connect-row">
              <div className="footer-social-wrap">
                <span className="font-sans footer-follow-label">Follow & Connect:</span>
                <div className="footer-social-links-list">
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Facebook"
                    className="footer-social-link"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span>Facebook</span>
                  </a>

                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="YouTube"
                    className="footer-social-link"
                  >
                    <svg width="18" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>YouTube</span>
                  </a>

                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                    className="footer-social-link"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>Instagram</span>
                  </a>

                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Twitter / X"
                    className="footer-social-link"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>Twitter</span>
                  </a>

                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Book Store Location"
                    className="footer-social-link"
                  >
                    <MapPin className="w-4 h-4 text-[#ff7200]" />
                    <span>NVCC Store</span>
                  </a>
                </div>
              </div>

              <div className="footer-direct-contact">
                <div className="flex items-center gap-1.5">
                  <svg
                    className="footer-contact-icon"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>Contact:</span>
                  <a href="mailto:support@jivadaya.org" className="footer-contact-email">
                    support@jivadaya.org
                  </a>
                </div>

                <span className="hidden sm:inline text-stone-400">|</span>

                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#2C1A12]" />
                  <a href="tel:+918010684671" className="footer-contact-email">
                    +91 8010684671
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              3 SPACIOUS, UN-SQUEEZED COLUMNS
              ========================================================================= */}
          <div className="footer-columns-grid">
            
            {/* Column 1: Navigation Links (2 Organized Columns, Full Readable Names with Micro-Interaction) */}
            <div className="footer-col footer-col-nav">
              <h3 className="font-serif footer-col-title flex items-center gap-2">
                <span>Explore Jivadaya</span>
              </h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-left">
                <div className="flex flex-col space-y-2.5">
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('home'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Home</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('shop'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Sacred Shop (Books)</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('courses'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Courses & Academy</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('events'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Global Events</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('bookings'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Services & Bookings</span>
                  </button>
                </div>

                <div className="flex flex-col space-y-2.5">
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('organisation'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>About Us & Mission</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('team'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Meet Our Team</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('blog'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Articles & Blog</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('support'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Volunteer & Donate</span>
                  </button>
                  <button type="button" onClick={() => { playPageTurnSound(); onNavigate('contact'); }} className="font-sans footer-nav-link group flex items-center gap-1.5">
                    <span className="text-amber-500 opacity-0 group-hover:opacity-100 transition-all text-xs -ml-2 group-hover:ml-0 font-bold">›</span>
                    <span>Contact & Support</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Column 2: Key Initiatives (Golden Diamond Bullets with Micro-Hover) */}
            <div className="footer-col footer-col-contributions">
              <h3 className="font-serif footer-col-title flex items-center gap-2">
                <span>Sacred Initiatives</span>
              </h3>
              <div className="footer-links-col">
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Jiva Daya (Universal Mercy & Ahimsa)</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Pure Vedantic Literature (BBT Distribution)</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Jivadaya Mobile Wisdom Libraries</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Sacred Palm-Leaf Manuscript Digitization</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Daily Free Prasadam (Food for Life)</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Vedic E-Learning & Certified Courses</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Prison & University Book Sponsorships</span>
                </span>
                <span className="font-sans footer-bullet-item group flex items-start gap-1.5 hover:text-amber-950 transition-colors cursor-default">
                  <span className="text-amber-600 font-bold text-xs mt-0.5 group-hover:scale-125 transition-transform">✦</span>
                  <span>Free Spiritual Guidance & Counseling</span>
                </span>
              </div>
            </div>

            {/* Column 3: Words of Wisdom & Rating Box */}
            <div className="footer-col footer-col-wisdom">
              <h3 className="font-serif footer-col-title">Timeless Wisdom</h3>
              <div className="footer-quote-box transition-all hover:border-amber-600">
                <p className="font-serif footer-quote-text">
                  &ldquo;Books are the basis. Purity is the force. Preaching is the essence. Utility is the principle.&rdquo;
                </p>
                <span className="font-sans footer-quote-author">
                  — A. C. BHAKTIVEDANTA SWAMI PRABHUPĀDA
                </span>
              </div>

              {/* Rating Box */}
              <div className="footer-rating-box">
                <button
                  type="button"
                  className="footer-rating-row group"
                  onClick={() => setRatingModalOpen(true)}
                  title="See visitor ratings"
                >
                  <span className="footer-rating-stars group-hover:scale-105 transition-transform">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </span>
                  <span className="footer-rating-score">{ratingStats.average}</span>
                  <span className="footer-rating-count">from {ratingStats.count} ratings</span>
                </button>

                <div>
                  <button
                    type="button"
                    className="footer-rating-btn"
                    onClick={() => {
                      playPageTurnSound();
                      setRatingModalOpen(true);
                    }}
                  >
                    <Star className="w-3.5 h-3.5 mr-1" />
                    <span>Rate this website</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Signature Row - Srila Prabhupada Insignia */}
          <div className="footer-signature-row flex flex-col items-center justify-center">
            <div
              className="font-serif italic text-2xl sm:text-[1.8rem] font-semibold tracking-wide text-[#2C1A12] select-none py-1"
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                filter: 'drop-shadow(0 2px 8px rgba(212, 175, 55, 0.25))'
              }}
            >
              A. C. Bhaktivedanta Swami Prabhupāda
            </div>
            <div className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] text-[#d97706] uppercase">
              FOUNDER-ĀCĀRYA OF ISKCON
            </div>
          </div>
        </div>

        {/* Rating Modal */}
        {ratingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="relative w-full max-w-md bg-[#FAF7F2] text-[#2C1A12] rounded-2xl p-6 sm:p-7 shadow-2xl border border-stone-200">
              <button
                type="button"
                onClick={() => setRatingModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-stone-200/80 text-stone-500 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {ratingSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="text-4xl">🌸</div>
                  <h3 className="font-serif text-2xl font-bold text-[#2C1A12]">
                    Hare Krishna!
                  </h3>
                  <p className="text-sm text-[#8C7364]">
                    Thank you for your valuable rating and blessings for our book distribution service!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRatingSubmit} className="space-y-5">
                  <div className="text-center space-y-1">
                    <span className="text-xs uppercase tracking-widest font-bold text-amber-700">
                      Feedback & Blessings
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#2C1A12]">
                      Rate Your Experience
                    </h3>
                  </div>

                  {/* Interactive Star Selection */}
                  <div className="flex flex-col items-center space-y-2">
                    <div className="flex items-center space-x-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverStars(star)}
                          onMouseLeave={() => setHoverStars(0)}
                          onClick={() => setSelectedStars(star)}
                          className="p-1 focus:outline-none transition-transform hover:scale-125 cursor-pointer"
                        >
                          <Star
                            className={`w-7 h-7 transition-colors ${
                              (hoverStars || selectedStars) >= star
                                ? 'fill-amber-500 text-amber-500'
                                : 'text-stone-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-amber-800">
                      {ratingLabels[hoverStars || selectedStars]}
                    </span>
                  </div>

                  {/* Feedback Tags */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-600 uppercase tracking-wider block">
                      What did you appreciate most?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ratingTags.map((tag) => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleTag(tag)}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#ff7200] text-white shadow-xs'
                                : 'bg-stone-200/70 text-stone-700 hover:bg-stone-300/70'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-600 uppercase tracking-wider block">
                      Share your thoughts (optional):
                    </label>
                    <textarea
                      rows={3}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Your reflections, prayer requests, or feedback for Jivadaya..."
                      className="w-full text-xs p-3 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-[#ff7200]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#ff7200] hover:bg-[#e06500] text-white font-bold text-sm tracking-wide uppercase transition-colors shadow-md cursor-pointer"
                  >
                    Submit Rating
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </footer>

      <style jsx>{`
        .global-site-footer {
          background-color: #F2ECE1;
          border-top: 1px solid rgba(26, 22, 20, 0.1);
          padding: 3.5rem 4vw 2.2rem;
          width: 100%;
          color: #2C1A12;
          box-sizing: border-box;
          min-height: auto;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .footer-inner-container {
          width: 100%;
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2.6rem;
        }

        .footer-newsletter-card {
          background-color: #FAF7F2;
          border-radius: 18px;
          padding: 1.8rem 2.8rem;
          border: 1px solid rgba(26, 22, 20, 0.08);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
          width: 100%;
          box-sizing: border-box;
        }

        .footer-newsletter-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 2.5rem;
          align-items: center;
          border-bottom: 1px solid rgba(26, 22, 20, 0.08);
          padding-bottom: 1.2rem;
          margin-bottom: 1.1rem;
        }

        .footer-kicker-badge {
          color: #d97706;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2.5px;
          display: block;
        }

        .footer-newsletter-title {
          color: #2C1A12;
          font-size: 1.7rem;
          margin: 0.25rem 0 0.4rem;
          line-height: 1.25;
          font-weight: 600;
          font-family: Georgia, 'Times New Roman', serif;
        }

        .footer-newsletter-desc {
          color: #8C7364;
          font-size: 0.95rem;
          margin: 0;
          line-height: 1.6;
        }

        .footer-subscribed-msg {
          background-color: rgba(255, 123, 0, 0.1);
          border: 1px solid #ff7200;
          padding: 0.8rem 1.3rem;
          border-radius: 50px;
          text-align: center;
          color: #ff7200;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .footer-subscribe-form {
          display: flex;
          gap: 0.85rem;
          width: 100%;
        }

        .footer-email-input {
          flex: 1;
          min-width: 0;
          padding: 0.8rem 1.4rem;
          border-radius: 50px;
          border: 1px solid rgba(26, 22, 20, 0.15);
          background-color: #F2ECE1;
          color: #2C1A12;
          font-size: 0.92rem;
          outline: none;
        }

        .footer-subscribe-btn {
          padding: 0.8rem 2rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          background-color: #ff7200;
          color: #fff;
          border: none;
          transition: background-color 0.2s ease;
        }

        .footer-subscribe-btn:hover {
          background-color: #e06500;
        }

        .footer-social-connect-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.2rem;
        }

        .footer-social-wrap {
          display: flex;
          align-items: center;
          gap: 1.3rem;
          flex-wrap: wrap;
        }

        .footer-follow-label {
          font-size: 0.88rem;
          font-weight: 600;
          color: #2C1A12;
          letter-spacing: 0.5px;
        }

        .footer-social-links-list {
          display: flex;
          gap: 1.2rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .footer-social-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: #2C1A12;
          font-size: 0.88rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .footer-social-link:hover {
          color: #ff7200;
        }

        .footer-direct-contact {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          font-size: 0.88rem;
          color: #8C7364;
          flex-wrap: wrap;
        }

        .footer-contact-icon {
          color: #2C1A12;
          flex-shrink: 0;
        }

        .footer-contact-email {
          color: #ff7200;
          text-decoration: none;
          font-weight: 600;
        }

        /* 3 Columns Grid: Generous space & readability */
        .footer-columns-grid {
          display: grid;
          grid-template-columns: 1.15fr 1.15fr 0.95fr;
          gap: 3.5rem;
          width: 100%;
          align-items: start;
        }

        .footer-col-title {
          color: #2C1A12;
          font-size: 1.28rem;
          letter-spacing: 0.8px;
          margin-bottom: 1rem;
          font-weight: 600;
          font-family: Georgia, 'Times New Roman', serif;
        }

        .footer-links-col {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          align-items: flex-start;
        }

        .footer-nav-link {
          font-size: 0.92rem;
          color: #8C7364;
          text-decoration: none;
          transition: color 0.2s ease;
          line-height: 1.7;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
        }

        .footer-nav-link:hover {
          color: #ff7200;
        }

        .footer-bullet-item {
          font-size: 0.9rem;
          color: #8C7364;
          line-height: 1.75;
        }

        .footer-quote-box {
          border-left: 3.5px solid #d97706;
          padding-left: 1.1rem;
          font-style: italic;
        }

        .footer-quote-text {
          color: #2C1A12;
          font-size: 0.98rem;
          line-height: 1.65;
          margin-bottom: 0.6rem;
          font-family: Georgia, 'Times New Roman', serif;
        }

        .footer-quote-author {
          color: #d97706;
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 600;
          display: block;
          font-style: normal;
        }

        /* Rating Box */
        .footer-rating-box {
          margin-top: 1.2rem;
        }

        .footer-rating-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-wrap: wrap;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
        }

        .footer-rating-row:hover .footer-rating-count {
          text-decoration: underline;
        }

        .footer-rating-stars {
          display: inline-flex;
          gap: 3px;
        }

        .footer-rating-score {
          font-size: 1.3rem;
          font-weight: 800;
          color: #2C1A12;
        }

        .footer-rating-count {
          font-size: 0.85rem;
          color: #78716c;
        }

        .footer-rating-btn {
          margin-top: 0.8rem;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1.3rem;
          border-radius: 999px;
          cursor: pointer;
          border: 1.5px solid #ff7200;
          background: transparent;
          color: #ff7200;
          font-size: 0.85rem;
          font-weight: 700;
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        .footer-rating-btn:hover {
          background-color: #ff7200;
          color: #fff;
        }

        /* Signature Row */
        .footer-signature-row {
          text-align: center;
          padding: 1.2rem 0 0.6rem;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        /* Tablet Responsive (<= 1024px) */
        @media (max-width: 1024px) {
          .footer-newsletter-grid {
            grid-template-columns: 1fr;
            gap: 1.2rem;
          }
          .footer-columns-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        /* Mobile Screens (<= 768px) */
        @media (max-width: 768px) {
          .global-site-footer {
            padding: 1.8rem 1rem 1.2rem !important;
            height: auto !important;
            position: relative !important;
          }

          .footer-newsletter-card {
            padding: 1.2rem 1rem !important;
            border-radius: 12px !important;
          }

          .footer-newsletter-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            padding-bottom: 1rem !important;
            margin-bottom: 1rem !important;
          }

          .footer-newsletter-title {
            font-size: 1.3rem !important;
          }

          .footer-subscribe-form {
            flex-direction: column !important;
            gap: 0.5rem !important;
            width: 100% !important;
          }

          .footer-email-input {
            width: 100% !important;
            box-sizing: border-box !important;
            padding: 0.6rem 1rem !important;
            font-size: 0.84rem !important;
          }

          .footer-subscribe-btn {
            width: 100% !important;
            box-sizing: border-box !important;
            padding: 0.6rem 1.2rem !important;
            font-size: 0.82rem !important;
          }

          .footer-social-connect-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.8rem !important;
          }

          .footer-social-wrap {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.5rem !important;
            width: 100% !important;
          }

          .footer-social-links-list {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 0.6rem 1rem !important;
            width: 100% !important;
          }

          .footer-columns-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 1.6rem !important;
            width: 100% !important;
          }

          .footer-col-title {
            font-size: 1.05rem !important;
            margin-bottom: 0.5rem !important;
          }
        }
      `}</style>
    </>
  );
};
