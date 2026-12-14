'use client';

import React, { useState, useEffect, useRef } from 'react';
import { submitForm } from '../utils/submitForm';
import { useSiteSettings } from '../utils/siteContent';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { KnowledgebaseSection } from './KnowledgebaseSection';
import '../styles/pellmell.css';

const PHRASES: string[][] = [
  ['Searching for wisdom?', 'We’re here to guide', 'your sacred journey.'],
  ['Every book shared', 'is an eternal blessing.', 'Join our seva!'],
  ['Order sacred books.', 'Distribute divine light.', 'Connect with us.'],
  ['Questions on philosophy?', 'Our devotees are ready', 'to answer you.'],
  ['Universal Mercy.', 'Compassion for all.', 'Let’s serve together!'],
  ['Need bulk literature', 'for temple marathons?', 'We deliver nationwide.'],
  ['Awaken divine love.', 'Nourish every heart.', 'Speak with our sevaks!'],
];

export const ContactSection: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [puneTime, setPuneTime] = useState<string>('12:00:00');
  const [vrindavanTime, setVrindavanTime] = useState<string>('12:00:00');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const site = useSiteSettings();
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [isNewsletterHovered, setIsNewsletterHovered] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isCursorActive, setIsCursorActive] = useState(false);
  const newsletterInputRef = useRef<HTMLInputElement | null>(null);

  // Animated text rotation state
  const activeIndexRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const phraseRefs = useRef<(HTMLLIElement | null)[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const logoRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const loaderMarkRef = useRef<HTMLDivElement | null>(null);
  const contentWrapperRef = useRef<HTMLDivElement | null>(null);
  const directContactRef = useRef<HTMLDivElement | null>(null);

  const handleScrollToContact = () => {
    directContactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Live real-time clocks for Pune NVCC & Sacred Centers (IST)
  useEffect(() => {
    const updateTimes = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setPuneTime(ist);
        setVrindavanTime(ist);
      } catch (err) {
        // Fallback
      }
    };

    updateTimes();
    const timer = setInterval(updateTimes, 1000);
    return () => clearInterval(timer);
  }, []);

  // Text rotation animation logic (matching exact elastic bounce from Pellmell)
  const transitionToPhrase = (nextIdx: number) => {
    if (isTransitioningRef.current || nextIdx === activeIndexRef.current) return;
    isTransitioningRef.current = true;

    const currentIdx = activeIndexRef.current;
    const currentEl = phraseRefs.current[currentIdx];
    const nextEl = phraseRefs.current[nextIdx];

    if (!currentEl || !nextEl) {
      activeIndexRef.current = nextIdx;
      isTransitioningRef.current = false;
      return;
    }

    const currentWords = currentEl.querySelectorAll('.word');
    const nextWords = nextEl.querySelectorAll('.word');

    // Kill any active tweens to ensure clean, jitter-free state
    gsap.killTweensOf(currentWords);
    gsap.killTweensOf(nextWords);

    const tl = gsap.timeline({
      onComplete: () => {
        activeIndexRef.current = nextIdx;
        isTransitioningRef.current = false;
      },
    });

    // 1. Current words slide down cleanly below line mask with stagger
    tl.to(currentWords, {
      yPercent: 125,
      duration: 0.4,
      stagger: 0.02,
      ease: 'power2.in',
    });

    // Immediately hide previous element so it never overlaps or clashes
    tl.set(currentEl, { autoAlpha: 0 });

    // 2. Prepare next words below line mask
    tl.set(nextEl, { autoAlpha: 1 });
    tl.set(nextWords, { yPercent: 125 });

    // 3. Next words spring up with authentic elastic bounce
    tl.to(
      nextWords,
      {
        yPercent: 0,
        duration: 0.95,
        stagger: 0.04,
        ease: 'elastic.out(1.05, 0.75)',
      },
      '-=0.15'
    );
  };

  const startAutoRotation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      const next = (activeIndexRef.current + 1) % PHRASES.length;
      transitionToPhrase(next);
    }, 3000);
  };

  const pauseAutoRotation = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleTextClick = () => {
    const next = (activeIndexRef.current + 1) % PHRASES.length;
    transitionToPhrase(next);
    startAutoRotation(); // reset 3s timer
  };

  // GSAP entrance animations matching OG Pellmell website loading transition
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Brief display of minimal loader mark, then fade it out
      if (loaderMarkRef.current) {
        tl.to(loaderMarkRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 0.25,
          ease: 'power2.inOut',
        });
      }

      // 2. The curtain wipes down towards the bottom, uncovering the page from the upside
      if (curtainRef.current) {
        tl.fromTo(
          curtainRef.current,
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          },
          {
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
            duration: 0.65,
            ease: 'power3.inOut',
            onComplete: () => {
              if (curtainRef.current) {
                curtainRef.current.style.display = 'none';
              }
            },
          },
          '-=0.1'
        );
      }

      // 3. The contact content container descends smoothly from upside into place
      if (contentWrapperRef.current) {
        tl.fromTo(
          contentWrapperRef.current,
          {
            y: -40,
            opacity: 0.7,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'y,opacity',
          },
          '-=0.5'
        );
      }

      // 4. Logo letters drop down from high above upside into the word "pellmell"
      const letters = containerRef.current?.querySelectorAll('.letter-inner');
      if (letters && letters.length > 0) {
        tl.fromTo(
          letters,
          {
            y: -240,
            opacity: 0,
            scaleY: 1.2,
            transformOrigin: '100% 100%',
          },
          {
            y: 0,
            opacity: 1,
            scaleY: 1,
            transformOrigin: '100% 100%',
            duration: 0.75,
            stagger: 0.03,
            ease: 'expo.out',
            clearProps: 'transform,scaleY',
          },
          '-=0.55'
        );
      }

      // 5. Initial headline phrase words bounce up from below line mask
      const firstEl = phraseRefs.current[0];
      if (firstEl) {
        const firstWords = firstEl.querySelectorAll('.word');
        tl.fromTo(
          firstWords,
          { yPercent: 125 },
          {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.03,
            ease: 'elastic.out(1, 0.85)',
          },
          '-=0.5'
        );
      }

      // 6. Right side contact columns enter smoothly
      tl.fromTo(
        '.SliceContact-contactItem',
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'all',
        },
        '-=0.6'
      );
    }, containerRef);

    // Start phrase cycling
    startAutoRotation();

    return () => {
      ctx.revert();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Click-to-copy handler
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

  const handleNewsletterMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const getDynamicFontSize = () => {
    if (!newsletterEmail) return undefined;
    const len = newsletterEmail.length;
    if (len > 32) return 'clamp(18px, 2.2vw, 24px)';
    if (len > 24) return 'clamp(20px, 2.8vw, 32px)';
    if (len > 18) return 'clamp(24px, 3.5vw, 40px)';
    if (len > 12) return 'clamp(28px, 4.2vw, 48px)';
    return undefined;
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    const res = await submitForm('newsletter', { email: newsletterEmail.trim(), source: 'Contact page' });
    if (!res.ok) {
      window.alert(res.error);
      return;
    }
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSuccess(false);
    }, 4000);
  };

  return (
    <div ref={containerRef} className="pellmell-scope pb-16 lg:pb-24 relative overflow-hidden">
      {/* Pellmell signature page loading curtain entrance (comes from upside) */}
      <div
        ref={curtainRef}
        className="fixed inset-0 pointer-events-none z-[9999] flex items-center justify-center bg-[#111111]"
        style={{
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          willChange: 'clip-path',
        }}
      >
        <div
          ref={loaderMarkRef}
          className="flex items-center gap-3 text-white select-none"
        >
          <span className="text-xl md:text-2xl font-bold tracking-widest font-sans uppercase">Jivadaya Customer Care</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#E17726] animate-pulse" />
        </div>
      </div>

      <div ref={contentWrapperRef} className="w-full">
        {/* Knowledgebase & Customer Care Section (modelled directly from jivadaya.org/helpdesk/customer-care-1/knowledgebase) */}
        <KnowledgebaseSection onScrollToContact={handleScrollToContact} />

        {/* Existing Contact Us Content (Moved Down) */}
        <div ref={directContactRef} id="direct-contact-details">
          <section className="SliceContact Slice" style={{ paddingTop: '64px' }}>
          <div className="wrapper-1290">
          {/* AnimatedLogo "JIVADAYA" */}
          <div className="SliceContact-logoWrap">
            <div className="AnimatedLogo flex items-baseline tracking-tight select-none pb-2">
              {'JIVADAYA'.split('').map((ch, idx) => (
                <span
                  key={idx}
                  className="letter-inner inline-block font-serif font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[105px] text-stone-900 leading-none select-none transition-transform hover:-translate-y-1 duration-200"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>

          {/* Grid Content */}
          <div className="SliceContact-content">
            {/* Left: Punchy Headline Cycling with Elastic Bounce Effect */}
            <div
              className="SliceContact-text"
              onClick={handleTextClick}
              title="Click to change phrase"
              style={{ maxWidth: '580px', width: '100%' }}
            >
              <ul
                className="SliceContact-items"
                onMouseEnter={pauseAutoRotation}
                onMouseLeave={startAutoRotation}
              >
                {PHRASES.map((phrase, pIdx) => (
                  <li
                    key={pIdx}
                    ref={(el) => {
                      phraseRefs.current[pIdx] = el;
                    }}
                    className="SliceContact-item"
                    style={{
                      opacity: pIdx === 0 ? 1 : 0,
                      visibility: pIdx === 0 ? 'visible' : 'hidden',
                    }}
                  >
                    {phrase.map((line, lIdx) => (
                      <div
                        key={lIdx}
                        className="line"
                        style={{
                          position: 'relative',
                          display: 'block',
                          textAlign: 'start',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          lineHeight: 1.15,
                          paddingBottom: '0.08em',
                        }}
                      >
                        {line.split(' ').map((word, wIdx, arr) => (
                          <React.Fragment key={wIdx}>
                            <div
                              className="word"
                              style={{
                                position: 'relative',
                                display: 'inline-block',
                                willChange: 'transform',
                              }}
                            >
                              {word}
                            </div>
                            {wIdx < arr.length - 1 && ' '}
                          </React.Fragment>
                        ))}
                      </div>
                    ))}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Contact Information Columns */}
            <div className="SliceContact-contact">
              {/* Column 1: Seva Coordinators & Direct Contacts */}
              <div className="SliceContact-contactCol">
                {/* Literature & Seva Coordinator */}
                <div className="SliceContact-contactItem">
                  <span className="SliceContact-addressesItemTitle">Literature & Seva Coordinator</span>
                  <div className="SliceContact-contactName">Govinda Das (Literature Desk)</div>
                  <button
                    type="button"
                    className={`ContactEmail ${copiedKey === 'phone' ? '--copied' : ''}`}
                    onClick={() => handleCopy(site.contact?.phone || '+91 84118 45000', 'phone')}
                    title="Click to copy phone number"
                  >
                    <span className="pl-square" />
                    <span className="text --email">{site.contact?.phone || '+91 84118 45000'}</span>
                    <span className="text --copy">Copied!</span>
                  </button>
                </div>

                {/* Orders & Dispatch Care */}
                <div className="SliceContact-contactItem">
                  <div className="SliceContact-addressesItemTitle">Orders & Dispatch Care</div>
                  <button
                    type="button"
                    className={`ContactEmail ${copiedKey === 'care' ? '--copied' : ''}`}
                    onClick={() => handleCopy(site.contact?.supportEmail || 'care@jivadaya.org', 'care')}
                    title="Click to copy email"
                  >
                    <span className="pl-square" />
                    <span className="text --email">{site.contact?.supportEmail || 'care@jivadaya.org'}</span>
                    <span className="text --copy">Copied!</span>
                  </button>
                </div>

                {/* General & Temple Inquiries */}
                <div className="SliceContact-contactItem">
                  <div className="SliceContact-addressesItemTitle">General & Temple Inquiries</div>
                  <button
                    type="button"
                    className={`ContactEmail ${copiedKey === 'contact' ? '--copied' : ''}`}
                    onClick={() => handleCopy(site.contact?.contactEmail || 'contact@jivadaya.org', 'contact')}
                    title="Click to copy email"
                  >
                    <span className="pl-square" />
                    <span className="text --email">{site.contact?.contactEmail || 'contact@jivadaya.org'}</span>
                    <span className="text --copy">Copied!</span>
                  </button>
                </div>
              </div>

              {/* Column 2: Socials & Temple Locations with Live IST Clock */}
              <div className="SliceContact-contactCol">
                {/* Socials */}
                <div className="SliceContact-contactItem">
                  <span className="SliceContact-addressesItemTitle">Follow & Connect</span>
                  <div className="SliceContact-socials">
                    <a
                      href={site.social?.instagram || 'https://instagram.com/iskconpunenvcc'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="SliceContact-socialLink"
                    >
                      Instagram
                    </a>
                    <a
                      href={site.social?.youtube || 'https://youtube.com/@iskconpunenvcc'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="SliceContact-socialLink"
                    >
                      YouTube
                    </a>
                  </div>
                </div>

                {/* Pune NVCC Location & Live Clock */}
                <div className="SliceContact-contactItem">
                  <div className="Timezone">
                    <span className="Timezone-name">Pune NVCC</span>
                    <span className="Timezone-time">{puneTime}</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=ISKCON+NVCC+Pune+Katraj-Kondhwa+Bypass+Road+Pune+Maharashtra+411048"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="SliceContact-addressesItemDetail"
                    title="Open ISKCON NVCC Pune on Google Maps"
                  >
                    <span className="pl-square" />
                    <span className="text">
                      Katraj-Kondhwa Bypass, Tilekar Nagar
                      <br />
                      Kondhwa, Pune 411048
                    </span>
                  </a>
                </div>

                {/* Camp Temple Office Location & Live Clock */}
                <div className="SliceContact-contactItem">
                  <div className="Timezone">
                    <span className="Timezone-name">Camp Temple</span>
                    <span className="Timezone-time">{vrindavanTime}</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Sri+Sri+Radha+Vrindavanchandra+Temple+Camp+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="SliceContact-addressesItemDetail"
                    title="Open ISKCON Camp Pune on Google Maps"
                  >
                    <span className="pl-square" />
                    <span className="text">
                      4 Tarapore Road, Camp
                      <br />
                      Pune, Maharashtra 411001
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. PELLMELL SIGNATURE NEWSLETTER INTERACTIVE BANNER */}
          <div
            className={`ContactNewsletter ${isNewsletterHovered || isInputFocused || newsletterEmail.length > 0 ? '--is-hover' : ''}`}
            onMouseEnter={() => setIsNewsletterHovered(true)}
            onMouseLeave={() => {
              setIsNewsletterHovered(false);
              setIsCursorActive(false);
            }}
            onMouseMove={(e) => {
              setCursorPos({ x: e.clientX, y: e.clientY });
              setIsCursorActive(true);
            }}
            onClick={() => {
              if (newsletterInputRef.current) {
                newsletterInputRef.current.focus();
              }
            }}
          >
            {/* Custom Floating Cursor Pill (■ Enter your email) */}
            {isCursorActive && isNewsletterHovered && !newsletterEmail.length && !newsletterSuccess && typeof document !== 'undefined' && createPortal(
              <div
                className="ContactNewsletter-cursor"
                style={{
                  left: `${cursorPos.x}px`,
                  top: `${cursorPos.y}px`,
                }}
              >
                <span className="ContactNewsletter-cursorDot" />
                <span className="ContactNewsletter-cursorText">Enter your email</span>
              </div>,
              document.body
            )}

            <div className="ContactNewsletter-inner">
              {/* Title: Newsletter or Success message */}
              <div className="ContactNewsletter-titleWrap">
                <h3 className="ContactNewsletter-title">
                  {newsletterSuccess ? 'Thank you for subscribing!' : 'Sacred Wisdom Newsletter'}
                </h3>
              </div>

              {/* Subtitle: Receive weekly verses and updates */}
              <div className="ContactNewsletter-subtitleWrap">
                <p className="ContactNewsletter-subtitle">Receive weekly Vedic verses, lecture excerpts & seva updates</p>
              </div>

              {/* Form with Large Sliding Input & Diagonal Arrow Button */}
              {!newsletterSuccess && (
                <form className="ContactNewsletter-form" onSubmit={handleNewsletterSubmit}>
                  <div className="ContactNewsletter-inputWrap">
                    <input
                      ref={newsletterInputRef}
                      type="email"
                      name="email"
                      className="ContactNewsletter-input"
                      placeholder="Enter your email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      onFocus={() => setIsInputFocused(true)}
                      onBlur={() => setIsInputFocused(false)}
                      style={{
                        fontSize: getDynamicFontSize(),
                      }}
                      autoComplete="off"
                      spellCheck="false"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="ContactNewsletter-formButton"
                    title="Subscribe"
                    aria-label="Subscribe"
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
              )}
            </div>
          </div>
        </div>
      </section>
      </div>
      </div>
    </div>
  );
};
