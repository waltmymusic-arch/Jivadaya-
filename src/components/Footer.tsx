import React, { useState } from 'react';
import { submitForm } from '../utils/submitForm';
import { useSiteSettings } from '../utils/siteContent';
import { playSingingBowlSound, playPageTurnSound } from '../utils/sound';
import { Star, X, MapPin, Phone, Sparkles, Mail, ArrowRight, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDonateModal: () => void;
  onOpenAdminPanel?: () => void;
}

const EXPLORE_LINKS: { id: string; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Sacred Shop (Books)' },
  { id: 'courses', label: 'Courses & Academy' },
  { id: 'events', label: 'Global Events' },
  { id: 'bookings', label: 'Services & Bookings' },
  { id: 'organisation', label: 'About Us & Mission' },
  { id: 'team', label: 'Meet Our Team' },
  { id: 'blog', label: 'Articles & Blog' },
  { id: 'support', label: 'Volunteer & Donate' },
  { id: 'contact', label: 'Contact & Support' },
];

const INITIATIVES = [
  'Jiva Daya (Universal Mercy & Ahimsa)',
  'Pure Vedantic Literature (BBT Distribution)',
  'Jivadaya Mobile Wisdom Libraries',
  'Sacred Palm-Leaf Manuscript Digitization',
  'Daily Free Prasadam (Food for Life)',
  'Vedic E-Learning & Certified Courses',
  'Prison & University Book Sponsorships',
  'Free Spiritual Guidance & Counseling',
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdminPanel }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const site = useSiteSettings();
  const supportEmail = site.contact?.supportEmail || 'support@jivadaya.org';
  const phone = site.contact?.phone || '+91 8010684671';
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

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    const res = await submitForm('newsletter', { email: newsletterEmail, source: 'Footer' });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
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

  const socials: { label: string; href: string; icon: React.ReactNode }[] = [
    {
      label: 'Facebook',
      href: site.social?.facebook || 'https://www.facebook.com',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: site.social?.youtube || 'https://www.youtube.com',
      icon: (
        <svg width="20" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: site.social?.instagram || 'https://www.instagram.com',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      label: 'Twitter / X',
      href: site.social?.twitter || 'https://twitter.com',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <footer className="footer-fixed global-site-footer">
        <div className="container footer-inner-container">

          {/* ============ Row 1: newsletter + wisdom ============ */}
          <div className="ft-top">
            <section className="ft-news" aria-labelledby="ft-news-title">
              <span className="ft-kicker">
                <Sparkles className="w-3.5 h-3.5" />
                Stay spiritually connected
              </span>
              <h3 id="ft-news-title" className="ft-news-title">Eternal Insights &amp; Vedic Blessings</h3>
              <p className="ft-news-desc">
                Daily spiritual quotes, sacred book releases, festival schedules and Vedic wisdom from ISKCON Pune, in your inbox.
              </p>
              {subscribed ? (
                <div className="ft-subscribed">🌸 Haribol! Thank you for subscribing to Divine Wisdom updates.</div>
              ) : (
                <form onSubmit={handleSubscribe} className="ft-pill">
                  <Mail className="ft-pill-icon" aria-hidden="true" />
                  <input
                    type="email"
                    required
                    aria-label="Email address"
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="ft-pill-input"
                  />
                  <button type="submit" className="ft-pill-btn">
                    Subscribe <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              <p className="ft-fine">No spam. Unsubscribe any time.</p>
            </section>

            <aside className="ft-wisdom" aria-label="Timeless wisdom">
              <span className="ft-qmark" aria-hidden="true">&ldquo;</span>
              <span className="ft-wisdom-label">Timeless Wisdom</span>
              <blockquote className="ft-quote">
                Books are the basis. Purity is the force. Preaching is the essence. Utility is the principle.
              </blockquote>
              <cite className="ft-cite">A. C. Bhaktivedanta Swami Prabhupāda</cite>
              <div className="ft-rate-row">
                <span className="ft-stars" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </span>
                <span className="ft-score">{ratingStats.average}</span>
                <span className="ft-count">from {ratingStats.count} ratings</span>
                <button
                  type="button"
                  className="ft-rate-btn"
                  onClick={() => { playPageTurnSound(); setRatingModalOpen(true); }}
                >
                  Rate this website
                </button>
              </div>
            </aside>
          </div>

          {/* ============ Row 2: link columns ============ */}
          <div className="ft-main">
            <nav className="ft-col ft-explore" aria-label="Explore Jivadaya">
              <h4 className="ft-col-title">Explore Jivadaya</h4>
              <ul className="ft-list ft-two">
                {EXPLORE_LINKS.map((l) => (
                  <li key={l.id}>
                    <button type="button" className="ft-link" onClick={() => { playPageTurnSound(); onNavigate(l.id); }}>
                      <ArrowRight className="ft-link-arrow" aria-hidden="true" />
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ft-col">
              <h4 className="ft-col-title">Sacred Initiatives</h4>
              <ul className="ft-list">
                {INITIATIVES.map((t) => (
                  <li key={t} className="ft-bullet">
                    <span aria-hidden="true">✦</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="ft-col ft-connect">
              <h4 className="ft-col-title">Get in Touch</h4>
              <a className="ft-contact-row" href={`mailto:${supportEmail}`}>
                <span className="ft-ico"><Mail className="w-4 h-4" aria-hidden="true" /></span>
                <span><small>Email</small>{supportEmail}</span>
              </a>
              <a className="ft-contact-row" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
                <span className="ft-ico"><Phone className="w-4 h-4" aria-hidden="true" /></span>
                <span><small>Phone</small>{phone}</span>
              </a>
              <a className="ft-contact-row" href={site.contact?.mapsUrl || 'https://maps.google.com'} target="_blank" rel="noopener noreferrer">
                <span className="ft-ico"><MapPin className="w-4 h-4" aria-hidden="true" /></span>
                <span><small>Visit us</small>NVCC Book Store <ArrowUpRight className="w-3.5 h-3.5 inline" /></span>
              </a>
              <div className="ft-socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="ft-social">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ============ Row 3: signature + legal ============ */}
          <div className="ft-sign">
            <span className="ft-orn" aria-hidden="true"><i /><b>✦</b><i /></span>
            <div className="ft-sign-name">A. C. Bhaktivedanta Swami Prabhupāda</div>
            <div className="ft-sign-role">Founder-Ācārya of ISKCON</div>
          </div>
          <div className="ft-bottom">
            <p>© {new Date().getFullYear()} Jivadaya · ISKCON Pune NVCC. All rights reserved.</p>
            <p className="ft-mantra">Hare Krishna Hare Krishna · Krishna Krishna Hare Hare · Hare Rama Hare Rama · Rama Rama Hare Hare</p>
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
          background: #F2ECE1;
          color: #2C1A12;
          border-top: 1px solid rgba(26, 22, 20, 0.1);
          width: 100%;
          box-sizing: border-box;
          padding: 4rem 4vw 1.6rem;
        }
        .footer-inner-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        /* ---- Row 1 ---- */
        .ft-top {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 1.6rem;
        }
        .ft-news {
          background: #FAF7F2;
          border: 1px solid rgba(26, 22, 20, 0.08);
          border-radius: 24px;
          padding: 2.4rem 2.6rem;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
        }
        .ft-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: #d97706;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }
        .ft-news-title {
          margin: 0.6rem 0 0.55rem;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 2.1rem;
          line-height: 1.18;
          font-weight: 600;
          color: #2C1A12;
        }
        .ft-news-desc {
          margin: 0 0 1.6rem;
          color: #8C7364;
          font-size: 0.97rem;
          line-height: 1.65;
          max-width: 52ch;
        }
        .ft-pill {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.35rem;
          border-radius: 999px;
          background: #fff;
          border: 1px solid rgba(26, 22, 20, 0.14);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ft-pill:focus-within {
          border-color: #ff7200;
          box-shadow: 0 0 0 4px rgba(255, 114, 0, 0.12);
        }
        .ft-pill :global(.ft-pill-icon) {
          width: 1.05rem;
          height: 1.05rem;
          margin-left: 1rem;
          color: rgba(140, 115, 100, 0.8);
          flex-shrink: 0;
        }
        .ft-pill-input {
          flex: 1;
          min-width: 0;
          height: 2.8rem;
          border: none;
          outline: none;
          background: transparent;
          color: #2C1A12;
          font-size: 0.95rem;
          padding: 0 0.4rem;
        }
        .ft-pill-input::placeholder {
          color: #8C7364;
        }
        .ft-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          height: 2.8rem;
          padding: 0 1.6rem;
          border: none;
          border-radius: 999px;
          background: #ff7200;
          color: #fff;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          white-space: nowrap;
          cursor: pointer;
          transition: background 0.2s;
        }
        .ft-pill-btn:hover {
          background: #e06500;
        }
        .ft-fine {
          margin: 0.8rem 0 0 1.2rem;
          font-size: 0.78rem;
          color: #8C7364;
        }
        .ft-subscribed {
          padding: 1rem 1.3rem;
          border-radius: 999px;
          border: 1px solid #ff7200;
          background: rgba(255, 114, 0, 0.1);
          color: #ff7200;
          font-weight: 600;
          font-size: 0.92rem;
          text-align: center;
        }

        .ft-wisdom {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border-radius: 24px;
          padding: 2.4rem 2.4rem 2rem;
          background: linear-gradient(160deg, #FFF1E0 0%, #FAF7F2 70%);
          border: 1px solid rgba(217, 119, 6, 0.25);
        }
        .ft-qmark {
          position: absolute;
          right: 1.4rem;
          top: -0.9rem;
          font-family: Georgia, serif;
          font-size: 9rem;
          line-height: 1;
          color: rgba(217, 119, 6, 0.16);
          pointer-events: none;
        }
        .ft-wisdom-label {
          color: #d97706;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }
        .ft-quote {
          margin: 0.8rem 0 0.9rem;
          font-family: Georgia, 'Times New Roman', serif;
          font-style: italic;
          font-size: 1.25rem;
          line-height: 1.55;
          color: #2C1A12;
        }
        .ft-cite {
          font-style: normal;
          color: #d97706;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .ft-rate-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.4rem 0.7rem;
          margin-top: auto;
          padding-top: 1.4rem;
        }
        .ft-stars {
          display: inline-flex;
          gap: 2px;
        }
        .ft-score {
          font-size: 1.25rem;
          font-weight: 800;
          color: #2C1A12;
        }
        .ft-count {
          font-size: 0.83rem;
          color: #78716c;
        }
        .ft-rate-btn {
          margin-left: auto;
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          border: 1.5px solid #ff7200;
          background: transparent;
          color: #ff7200;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .ft-rate-btn:hover {
          background: #ff7200;
          color: #fff;
        }

        /* ---- Row 2 ---- */
        .ft-main {
          display: grid;
          grid-template-columns: 1.25fr 1.1fr 1fr;
          gap: 3rem;
          padding-top: 0.5rem;
          align-items: start;
        }
        .ft-col-title {
          margin: 0 0 1.2rem;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: #2C1A12;
        }
        .ft-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .ft-list.ft-two {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.8rem 1.5rem;
        }
        .ft-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
          color: #8C7364;
          font-size: 0.94rem;
          transition: color 0.2s;
        }
        .ft-link :global(.ft-link-arrow) {
          width: 0.85rem;
          height: 0.85rem;
          color: #ff7200;
          margin-left: -1.3rem;
          opacity: 0;
          transition: margin 0.2s, opacity 0.2s;
        }
        .ft-link:hover {
          color: #ff7200;
        }
        .ft-link:hover :global(.ft-link-arrow) {
          margin-left: 0;
          opacity: 1;
        }
        .ft-bullet {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          color: #8C7364;
          font-size: 0.92rem;
          line-height: 1.5;
        }
        .ft-bullet span {
          color: #d97706;
          font-size: 0.7rem;
          margin-top: 0.3rem;
        }
        .ft-connect {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .ft-connect .ft-col-title {
          margin-bottom: 0.5rem;
        }
        .ft-contact-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.7rem 0.9rem;
          border-radius: 14px;
          background: #FAF7F2;
          border: 1px solid rgba(26, 22, 20, 0.08);
          color: #2C1A12;
          text-decoration: none;
          font-size: 0.93rem;
          font-weight: 600;
          transition: border-color 0.2s, transform 0.2s;
        }
        .ft-contact-row:hover {
          border-color: #ff7200;
          transform: translateY(-1px);
        }
        .ft-contact-row small {
          display: block;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8C7364;
          margin-bottom: 0.1rem;
        }
        .ft-ico {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2.3rem;
          height: 2.3rem;
          border-radius: 50%;
          background: rgba(255, 114, 0, 0.12);
          color: #ff7200;
          flex-shrink: 0;
        }
        .ft-socials {
          display: flex;
          gap: 0.6rem;
          margin-top: 0.4rem;
        }
        .ft-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2.6rem;
          height: 2.6rem;
          border-radius: 50%;
          border: 1px solid rgba(26, 22, 20, 0.2);
          color: #2C1A12;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .ft-social:hover {
          background: #ff7200;
          border-color: #ff7200;
          color: #fff;
          transform: translateY(-2px);
        }

        /* ---- Row 3 ---- */
        .ft-sign {
          text-align: center;
        }
        .ft-orn {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #d97706;
        }
        .ft-orn i {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(217, 119, 6, 0.45), transparent);
        }
        .ft-orn b {
          font-size: 0.9rem;
        }
        .ft-sign-name {
          margin-top: 1.3rem;
          font-family: Georgia, 'Times New Roman', serif;
          font-style: italic;
          font-weight: 600;
          font-size: 1.7rem;
          letter-spacing: 0.02em;
          color: #2C1A12;
        }
        .ft-sign-role {
          margin-top: 0.4rem;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #d97706;
        }
        .ft-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem 2rem;
          padding-top: 1.3rem;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
          font-size: 0.8rem;
          color: #8C7364;
        }
        .ft-bottom p {
          margin: 0;
        }
        .ft-mantra {
          font-style: italic;
        }

        @media (max-width: 1100px) {
          .ft-main {
            grid-template-columns: 1fr 1fr;
          }
          .ft-explore {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 900px) {
          .ft-top {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .global-site-footer {
            padding: 2.6rem 1.1rem 1.4rem;
          }
          .footer-inner-container {
            gap: 2.2rem;
          }
          .ft-news,
          .ft-wisdom {
            padding: 1.7rem 1.3rem;
          }
          .ft-news-title {
            font-size: 1.55rem;
          }
          .ft-pill {
            flex-wrap: wrap;
            border-radius: 22px;
            padding: 0.5rem;
          }
          .ft-pill-input {
            flex-basis: calc(100% - 2.5rem);
          }
          .ft-pill-btn {
            width: 100%;
            justify-content: center;
          }
          .ft-rate-btn {
            margin-left: 0;
          }
          .ft-main {
            grid-template-columns: 1fr;
            gap: 2.2rem;
          }
          .ft-list.ft-two {
            grid-template-columns: 1fr 1fr;
          }
          .ft-sign-name {
            font-size: 1.3rem;
          }
          .ft-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </>
  );
};
