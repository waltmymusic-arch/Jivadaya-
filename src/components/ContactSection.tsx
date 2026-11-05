'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import '../styles/pellmell.css';

const PHRASES: string[][] = [
  ['We’re friendly.', 'We’re talented.', 'We answer fast.', 'Call us!'],
  ['Think big.', 'Act bold.', 'Message us.'],
  ['Got a Brief?', 'We’ve got the team to', 'make it happen.'],
  ['Always open to bold', 'ideas and serious craft.', 'Let’s Talk!'],
  ['Ready to turn ideas', 'into reality?', 'So are we.'],
  ['Looking for a', 'creative partner?', 'You’re in the right place!'],
  ['Your next big project', 'starts with a simple', 'message. Let’s chat!'],
];

export const ContactSection: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [parisTime, setParisTime] = useState<string>('12:00:00');
  const [londonTime, setLondonTime] = useState<string>('11:00:00');
  const [newsletterEmail, setNewsletterEmail] = useState('');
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

  // Live real-time clocks for Paris & London
  useEffect(() => {
    const updateTimes = () => {
      try {
        const now = new Date();
        const p = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Paris',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        const l = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setParisTime(p);
        setLondonTime(l);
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

    // 1. Current words slide down below line mask
    gsap.to(currentWords, {
      yPercent: 200,
      duration: 0.7,
      ease: 'power3.out',
      onComplete: () => {
        gsap.set(currentEl, { autoAlpha: 0 });
      },
    });

    // 2. Next words spring up from below line mask with elastic bounce
    gsap.set(nextEl, { autoAlpha: 1 });
    gsap.fromTo(
      nextWords,
      {
        yPercent: 120,
      },
      {
        yPercent: 0,
        duration: 1.0,
        stagger: 0.06,
        ease: 'elastic.out(1, 0.88)',
        delay: 0.35,
        onComplete: () => {
          activeIndexRef.current = nextIdx;
          isTransitioningRef.current = false;
        },
      }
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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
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
          <span className="text-3xl md:text-4xl font-bold tracking-tight font-sans">pellmell</span>
          <span className="w-3 h-3 rounded-sm bg-white animate-pulse" />
        </div>
      </div>

      <div ref={contentWrapperRef} className="w-full">
        {/* 1. SLICE CONTACT HERO */}
        <section className="SliceContact Slice --first">
        <div className="wrapper-1290">
          {/* AnimatedLogo "pellmell" */}
          <div className="SliceContact-logoWrap">
            <div className="AnimatedLogo">
              <svg
                ref={logoRef}
                viewBox="0 0 1290 354"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g>
                  {/* Letter 1: p */}
                  <g className="letter-inner">
                    <path d="M189.272 128.231C181.406 112.419 170.439 100.014 156.334 91.0163C142.228 82.0189 126.421 77.5393 108.912 77.5393C96.7349 77.5393 85.4277 80.1045 75.0281 85.235C67.8052 88.7956 61.9058 92.854 57.2543 97.4102C55.2122 99.4011 51.8087 97.9462 51.8087 95.0747V81.4063H0V353.626H51.8087V268.055C51.8087 265.145 55.25 263.69 57.2921 265.719C61.9436 270.352 67.843 274.41 75.0659 277.856C85.4655 282.872 96.6592 285.36 108.571 285.36C126.081 285.36 141.964 280.919 156.183 272.075C170.402 263.192 181.444 250.864 189.31 235.051C197.176 219.239 201.109 201.436 201.109 181.641C201.109 161.847 197.176 144.044 189.31 128.231H189.272ZM98.8148 240.258C71.36 240.258 49.0859 213.917 49.0859 181.45C49.0859 148.983 71.36 122.641 98.8148 122.641C126.27 122.641 148.544 148.983 148.544 181.45C148.544 213.917 126.27 240.258 98.8148 240.258Z" />
                  </g>
                  {/* Letter 2: e */}
                  <g className="letter-inner">
                    <path d="M408.949 138.837C403.881 121.378 393.973 106.79 379.263 95.0747C364.514 83.3972 344.207 77.5393 318.34 77.5393C299.545 77.5393 282.717 81.9806 267.893 90.8248C253.031 99.7074 241.421 112.036 233.026 127.848C224.63 143.661 220.471 161.464 220.471 181.258C220.471 201.053 224.706 218.933 233.215 234.86C241.724 250.787 253.636 263.192 269.027 272.075C284.381 280.957 301.587 285.36 320.647 285.36C345.53 285.36 365.913 280.038 381.758 269.356C397.604 258.674 408.117 244.24 413.184 225.977L362.926 212.883C360.127 222.378 355.325 229.538 348.442 234.286C341.597 239.033 332.824 241.407 322.16 241.407C311.495 241.407 302.684 239.033 294.932 234.286C287.179 229.538 281.28 222.532 277.233 213.266C274.586 207.255 272.884 200.363 271.977 192.821H413.6C415.642 174.305 414.016 156.296 408.949 138.837ZM273.641 155.798C275.91 144.966 281.204 135.972 289.486 128.817C297.769 121.662 307.789 118.084 319.55 118.084C331.312 118.084 340.993 121.738 348.593 129.047C356.193 136.355 361.374 145.272 364.134 155.798H273.641Z" />
                  </g>
                  {/* Letter 3: l */}
                  <g className="letter-inner">
                    <path d="M493.279 279.961V281.493H441.471V-0.374756H493.279V279.961Z" />
                  </g>
                  {/* Letter 4: l */}
                  <g className="letter-inner">
                    <path d="M579.955 279.961V281.493H528.146V-0.374756H579.955V279.961Z" />
                  </g>
                  {/* Letter 5: m */}
                  <g className="letter-inner">
                    <path d="M788.892 164.68V281.532H737.083V162C737.083 147.336 734.172 137.114 728.31 131.333C722.486 125.551 714.998 122.641 705.847 122.641C670.98 122.641 666.631 153.003 666.631 172.376V281.493H614.822V81.3682H666.631V94.5772C666.631 98.1378 670.867 99.9756 673.362 97.4487C678.316 92.5097 683.913 88.3747 690.229 85.0055C699.607 79.9899 710.271 77.5012 722.221 77.5012C735.949 77.5012 747.785 80.3727 757.845 86.1923C766.051 90.9016 772.669 97.2955 777.736 105.374C779.287 107.824 782.728 107.939 784.354 105.565C790.405 96.7595 797.892 90.1359 806.779 85.618C817.444 80.2196 828.978 77.5395 841.457 77.5395C854.655 77.5395 866.605 80.411 877.269 86.2306C887.934 92.0119 896.253 100.129 902.228 110.504C908.203 120.919 911.191 132.673 911.191 145.805V281.532H859.382V162C859.382 147.336 856.471 137.114 850.609 131.333C844.785 125.551 837.297 122.641 828.146 122.641C793.279 122.641 788.93 153.003 788.93 172.376L788.892 164.68Z" />
                  </g>
                  {/* Letter 6: e */}
                  <g className="letter-inner">
                    <path d="M1118.99 138.837C1113.92 121.378 1104.02 106.79 1089.27 95.0747C1074.52 83.3972 1054.21 77.5393 1028.35 77.5393C1009.55 77.5393 992.723 81.9806 977.899 90.8248C963.037 99.7074 951.427 112.036 943.032 127.848C934.636 143.661 930.477 161.464 930.477 181.258C930.477 201.053 934.712 218.933 943.221 234.86C951.729 250.787 963.642 263.192 979.033 272.075C994.387 280.957 1011.59 285.36 1030.65 285.36C1055.54 285.36 1075.92 280.038 1091.76 269.356C1107.61 258.674 1118.08 244.24 1123.19 225.977L1072.93 212.883C1070.13 222.378 1065.33 229.538 1058.45 234.286C1051.6 239.033 1042.83 241.407 1032.17 241.407C1021.5 241.407 1012.69 239.033 1004.94 234.286C997.185 229.538 991.286 222.532 987.239 213.266C984.592 207.255 982.89 200.363 981.983 192.821H1123.61C1125.65 174.305 1124.03 156.296 1118.99 138.837ZM983.685 155.798C985.954 144.966 991.248 135.972 999.53 128.817C1007.81 121.662 1017.83 118.084 1029.59 118.084C1041.36 118.084 1051.04 121.738 1058.64 129.047C1066.24 136.355 1071.42 145.272 1074.18 155.798H983.685Z" />
                  </g>
                  {/* Letter 7: l */}
                  <g className="letter-inner">
                    <path d="M1203.32 279.961V281.493H1151.52V-0.374756H1203.32V279.961Z" />
                  </g>
                  {/* Letter 8: l */}
                  <g className="letter-inner">
                    <path d="M1290 279.961V281.493H1238.19V-0.374756H1290V279.961Z" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* Grid Content */}
          <div className="SliceContact-content">
            {/* Left: Punchy Headline Cycling with Elastic Bounce Effect */}
            <div
              className="SliceContact-text"
              onClick={handleTextClick}
              title="Click to change phrase"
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
                          clipPath: 'polygon(-10% -10%, 110% -10%, 110% 110%, -10% 110%)',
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
              {/* Column 1: Producers & Direct Inquiries */}
              <div className="SliceContact-contactCol">
                {/* Executive Producer */}
                <div className="SliceContact-contactItem">
                  <span className="SliceContact-addressesItemTitle">Executive Producer</span>
                  <div className="SliceContact-contactName">Thibault Marque</div>
                  <button
                    type="button"
                    className={`ContactEmail ${copiedKey === 'phone' ? '--copied' : ''}`}
                    onClick={() => handleCopy('+33 6 24 79 78 20', 'phone')}
                    title="Click to copy phone number"
                  >
                    <span className="pl-square" />
                    <span className="text --email">+33 6 24 79 78 20</span>
                    <span className="text --copy">Copied!</span>
                  </button>
                </div>

                {/* Work with us */}
                <div className="SliceContact-contactItem">
                  <div className="SliceContact-addressesItemTitle">Work with us</div>
                  <button
                    type="button"
                    className={`ContactEmail ${copiedKey === 'work' ? '--copied' : ''}`}
                    onClick={() => handleCopy('thibault@pellmell.fr', 'work')}
                    title="Click to copy email"
                  >
                    <span className="pl-square" />
                    <span className="text --email">thibault@pellmell.fr</span>
                    <span className="text --copy">Copied!</span>
                  </button>
                </div>

                {/* Other Inquiries */}
                <div className="SliceContact-contactItem">
                  <div className="SliceContact-addressesItemTitle">Other Inquiries</div>
                  <button
                    type="button"
                    className={`ContactEmail ${copiedKey === 'other' ? '--copied' : ''}`}
                    onClick={() => handleCopy('hello@pellmell.fr', 'other')}
                    title="Click to copy email"
                  >
                    <span className="pl-square" />
                    <span className="text --email">hello@pellmell.fr</span>
                    <span className="text --copy">Copied!</span>
                  </button>
                </div>
              </div>

              {/* Column 2: Socials & Studio Locations with Live Clock */}
              <div className="SliceContact-contactCol">
                {/* Socials */}
                <div className="SliceContact-contactItem">
                  <span className="SliceContact-addressesItemTitle">Instagram</span>
                  <div className="SliceContact-socials">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="SliceContact-socialLink"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="SliceContact-socialLink"
                    >
                      Linkedin
                    </a>
                  </div>
                </div>

                {/* Paris Location & Live Clock */}
                <div className="SliceContact-contactItem">
                  <div className="Timezone">
                    <span className="Timezone-name">Paris</span>
                    <span className="Timezone-time">{parisTime}</span>
                  </div>
                  <a
                    href="https://www.google.com/maps?q=14,+rue+Yvonne+le+Tac+75018+-+Paris"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="SliceContact-addressesItemDetail"
                    title="Open 14, rue Yvonne le Tac on Google Maps"
                  >
                    <span className="pl-square" />
                    <span className="text">
                      14, rue Yvonne le Tac
                      <br />
                      75018 - Paris
                    </span>
                  </a>
                </div>

                {/* London Location & Live Clock */}
                <div className="SliceContact-contactItem">
                  <div className="Timezone">
                    <span className="Timezone-name">London</span>
                    <span className="Timezone-time">{londonTime}</span>
                  </div>
                  <a
                    href="https://www.google.com/maps?q=50+Tavistock+Road+W11+1AW+-+London"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="SliceContact-addressesItemDetail"
                    title="Open 50 Tavistock Road on Google Maps"
                  >
                    <span className="pl-square" />
                    <span className="text">
                      50 Tavistock Road
                      <br />
                      W11 1AW - London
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
                  {newsletterSuccess ? 'Thank you for subscribing!' : 'Newsletter'}
                </h3>
              </div>

              {/* Subtitle: Let's get inspirate */}
              <div className="ContactNewsletter-subtitleWrap">
                <p className="ContactNewsletter-subtitle">Let’s get inspirate</p>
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
                      placeholder="Your Email"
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
  );
};
