'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TrevorCounterSectionProps {
  onNavigateToStore?: () => void;
}

export const ImpactSection: React.FC<TrevorCounterSectionProps> = ({ onNavigateToStore }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Scroll observer to update parallax --progress (0.0 to 1.0)
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Track progress as section moves across viewport
      const totalDistance = windowHeight + rect.height;
      const currentPos = windowHeight - rect.top;
      const p = Math.max(0, Math.min(1.0, currentPos / totalDistance));
      setScrollProgress(p);

      // Trigger digit animation when section reaches 75% into viewport
      if (!hasAnimated && rect.top <= windowHeight * 0.75) {
        setHasAnimated(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      id="trevor-counter-section"
      className="relative w-full overflow-hidden select-none"
      style={
        {
          backgroundColor: '#1d2440',
          paddingTop: 'clamp(5rem, 9vw, 9rem)',
          paddingBottom: 'clamp(5rem, 9vw, 9rem)',
          position: 'relative',
          zIndex: 20,
          transform: 'translateZ(0)',
          '--progress': scrollProgress,
        } as React.CSSProperties
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex flex-col items-center justify-center">
        {/* Main Relative Display Container for Digits and Floating Cards */}
        <div
          className="relative flex flex-col items-center justify-center w-full max-w-4xl mx-auto"
          style={{ minHeight: 'clamp(380px, 46vw, 560px)' }}
        >
          {/* 1. CARD 4: Top-Left (Sacred Teacher Dialogue, tilted clockwise) */}
          <div
            className="absolute z-10 pointer-events-auto transition-transform duration-300 hover:scale-105"
            style={{
              top: '2%',
              left: 'clamp(-10px, 4vw, 40px)',
              width: 'clamp(110px, 12.5vw, 175px)',
              aspectRatio: '252 / 260',
              transform: `translateY(calc(-20% * ${scrollProgress})) rotate(calc(${scrollProgress} * 10deg - 3deg))`,
              transformOrigin: 'center center',
            }}
          >
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-[#1d2440] border border-white/10 group cursor-pointer">
              <img
                src="/images/gkg_profile.webp"
                alt="Sacred Dialogue"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          {/* 2. CARD 2: Bottom-Left (with authentic Bottom-Left Procedural Peeled Corner) */}
          <div
            className="absolute z-20 pointer-events-auto transition-transform duration-300 hover:scale-105"
            style={{
              top: '40%',
              left: 'clamp(10px, 8vw, 110px)',
              width: 'clamp(160px, 19vw, 275px)',
              aspectRatio: '310 / 310',
              transform: `translateY(calc(8% * ${scrollProgress})) rotate(calc(${scrollProgress} * -12deg + 4deg))`,
              transformOrigin: 'center center',
            }}
          >
            <div className="w-full h-full relative cursor-pointer group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 600 600"
                className="w-full h-full block filter drop-shadow-[0_16px_30px_rgba(0,0,0,0.5)]"
                shapeRendering="geometricPrecision"
              >
                <defs>
                  <linearGradient id="cp-curl-grad-bl" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="65%" stopColor="#e3e5ec" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#b4b8c6" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="cp-blur-bl" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" />
                  </filter>
                  <clipPath id="cp-bl-clip">
                    <path d="M25,0 L575,0 A25,25 0 0,1 600,25 L600,575 A25,25 0 0,1 575,600 L135,600 A35,35 0 0,0 110,590 L10,490 A35,35 0 0,0 0,465 L0,25 A25,25 0 0,1 25,0 Z" />
                  </clipPath>
                  <clipPath id="cp-bl-shadowclip">
                    <path d="M25,0 L575,0 A25,25 0 0,1 600,25 L600,575 A25,25 0 0,1 575,600 L135,600 A35,35 0 0,0 110,590 L10,490 A35,35 0 0,0 0,465 L0,25 A25,25 0 0,1 25,0 Z" />
                  </clipPath>
                </defs>

                {/* Base Card Frame */}
                <path
                  d="M25,0 L575,0 A25,25 0 0,1 600,25 L600,575 A25,25 0 0,1 575,600 L135,600 A35,35 0 0,0 110,590 L10,490 A35,35 0 0,0 0,465 L0,25 A25,25 0 0,1 25,0 Z"
                  fill="#1d2440"
                />

                {/* Clipped Spiritual Image */}
                <image
                  href="/images/jivadaya_compassion_1785915877374.jpg"
                  x="0"
                  y="0"
                  width="600"
                  height="600"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#cp-bl-clip)"
                  className="group-hover:scale-105 transition-transform duration-700 ease-out origin-center"
                />

                {/* Soft Contact Shadow Behind Curl */}
                <path
                  d="M10,490 L110,590 L110,505 A25,25 0 0,0 85,490 Z"
                  fill="rgba(0,0,0,0.3)"
                  filter="url(#cp-blur-bl)"
                  clipPath="url(#cp-bl-shadowclip)"
                />

                {/* 3D Curled Corner Flap */}
                <path
                  d="M0,465 A35,35 0 0,0 10,490 L110,590 A35,35 0 0,0 135,600 A35,35 0 0,1 100,565 L100,515 A25,25 0 0,0 75,490 L25,490 A35,35 0 0,1 0,465"
                  fill="url(#cp-curl-grad-bl)"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* 3. GIANT "120" CENTER DISPLAY NUMBER WITH ODOMETER ROLLING DIGIT ENTRANCE */}
          <div
            className="flex items-center justify-center font-bold text-[#ff8ea2] tracking-tighter leading-none select-none z-10"
            style={{
              fontFamily: '"Gellix", "Die Grotesk C", "Die Grotesk D", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 'clamp(8rem, 21vw, 19.5rem)',
              lineHeight: 0.82,
              letterSpacing: '-0.045em',
              fontWeight: 700,
              textShadow: '0 10px 40px rgba(0,0,0,0.25)',
            }}
          >
            {/* Digit 1 */}
            <span className="inline-block overflow-hidden relative" style={{ height: '0.88em' }}>
              <span
                className="inline-block transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: hasAnimated ? 'translateY(0%)' : 'translateY(105%)',
                  transitionDelay: '100ms',
                }}
              >
                1
              </span>
            </span>

            {/* Digit 2 */}
            <span className="inline-block overflow-hidden relative" style={{ height: '0.88em' }}>
              <span
                className="inline-block transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: hasAnimated ? 'translateY(0%)' : 'translateY(105%)',
                  transitionDelay: '220ms',
                }}
              >
                2
              </span>
            </span>

            {/* Digit 0 */}
            <span className="inline-block overflow-hidden relative" style={{ height: '0.88em' }}>
              <span
                className="inline-block transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: hasAnimated ? 'translateY(0%)' : 'translateY(105%)',
                  transitionDelay: '340ms',
                }}
              >
                0
              </span>
            </span>
          </div>

          {/* 4. CARD 1: Top-Right (with authentic Top-Right Procedural Peeled Corner) */}
          <div
            className="absolute z-15 pointer-events-auto transition-transform duration-300 hover:scale-105"
            style={{
              top: '0%',
              right: 'clamp(20px, 12vw, 150px)',
              width: 'clamp(150px, 18.5vw, 270px)',
              aspectRatio: '310 / 316',
              transform: `translateY(calc(16% * ${scrollProgress})) rotate(calc(${scrollProgress} * 15deg - 5deg))`,
              transformOrigin: 'center center',
            }}
          >
            <div className="w-full h-full relative cursor-pointer group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 600 611.6"
                className="w-full h-full block filter drop-shadow-[0_16px_30px_rgba(0,0,0,0.5)]"
                shapeRendering="geometricPrecision"
              >
                <defs>
                  <linearGradient id="cp-curl-grad-tr" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="65%" stopColor="#e3e5ec" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#b4b8c6" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="cp-blur-tr" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" />
                  </filter>
                  <clipPath id="cp-tr-clip">
                    <path d="M25,0 L465,0 A35,35 0 0,1 490,10 L590,110 A35,35 0 0,1 600,135 L600,586.6 A25,25 0 0,1 575,611.6 L25,611.6 A25,25 0 0,1 0,586.6 L0,25 A25,25 0 0,1 25,0 Z" />
                  </clipPath>
                  <clipPath id="cp-tr-shadowclip">
                    <path d="M25,0 L465,0 A35,35 0 0,1 490,10 L590,110 A35,35 0 0,1 600,135 L600,586.6 A25,25 0 0,1 575,611.6 L25,611.6 A25,25 0 0,1 0,586.6 L0,25 A25,25 0 0,1 25,0 Z" />
                  </clipPath>
                </defs>

                {/* Base Card Frame */}
                <path
                  d="M25,0 L465,0 A35,35 0 0,1 490,10 L590,110 A35,35 0 0,1 600,135 L600,586.6 A25,25 0 0,1 575,611.6 L25,611.6 A25,25 0 0,1 0,586.6 L0,25 A25,25 0 0,1 25,0 Z"
                  fill="#1d2440"
                />

                {/* Clipped Spiritual Image */}
                <image
                  href="/images/book_distribution_devotees.jpg"
                  x="0"
                  y="0"
                  width="600"
                  height="611.6"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#cp-tr-clip)"
                  className="group-hover:scale-105 transition-transform duration-700 ease-out origin-center"
                />

                {/* Soft Contact Shadow Behind Curl */}
                <path
                  d="M590,110 L490,10 L490,95 A25,25 0 0,0 515,110 Z"
                  fill="rgba(0,0,0,0.3)"
                  filter="url(#cp-blur-tr)"
                  clipPath="url(#cp-tr-shadowclip)"
                />

                {/* 3D Curled Corner Flap */}
                <path
                  d="M600,135 A35,35 0 0,0 590,110 L490,10 A35,35 0 0,0 465,0 A35,35 0 0,1 500,35 L500,85 A25,25 0 0,0 525,110 L575,110 A35,35 0 0,1 600,135"
                  fill="url(#cp-curl-grad-tr)"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* 5. CARD 3: Bottom-Right (Youth Distribution Dialogue, tilted clockwise) */}
          <div
            className="absolute z-10 pointer-events-auto transition-transform duration-300 hover:scale-105"
            style={{
              bottom: '-2%',
              right: 'clamp(-5px, 6vw, 60px)',
              width: 'clamp(110px, 12.5vw, 175px)',
              aspectRatio: '252 / 260',
              transform: `translateY(calc(18% * ${scrollProgress})) rotate(calc(${scrollProgress} * 14deg - 4deg))`,
              transformOrigin: 'center center',
            }}
          >
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-[#1d2440] border border-white/10 group cursor-pointer">
              <img
                src="/images/city_dialogue_distribution_1785922406021.jpg"
                alt="City Dialogue"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Subtitle: "Episodes and counting" in Bold White Gellix */}
        <div className="mt-4 sm:mt-6 md:mt-8 text-center z-20">
          <h3
            className="text-white font-bold tracking-tight text-center"
            style={{
              fontFamily: '"Gellix", "Die Grotesk C", "Die Grotesk D", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 'clamp(1.75rem, 3.8vw, 3.25rem)',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              fontWeight: 700,
            }}
          >
            Episodes and counting
          </h3>
        </div>
      </div>
    </section>
  );
};
