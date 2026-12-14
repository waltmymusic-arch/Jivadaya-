'use client';

import React, { useEffect, useRef, useState } from 'react';

export const TrevorNoahQuoteSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const tearContainerRef = useRef<HTMLDivElement>(null);
  const tearIframeRef = useRef<HTMLIFrameElement>(null);
  const [isInView, setIsInView] = useState(true);

  // Intersection observer for visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '600px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Sync scroll with paper tear shader in iframe
  useEffect(() => {
    const handleScroll = () => {
      if (!tearContainerRef.current || !tearIframeRef.current) return;
      const rect = tearContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Seamless scroll trigger:
      // Starts as the section approaches viewport (85% of window height)
      // Completes as it aligns with top/center of screen (10% of window height)
      const startTrigger = windowHeight * 0.85;
      const endTrigger = windowHeight * 0.1;
      const current = startTrigger - rect.top;
      const total = Math.max(1, startTrigger - endTrigger);
      const tearProgress = Math.max(0, Math.min(1.0, current / total));

      tearIframeRef.current.contentWindow?.postMessage(
        {
          type: 'SYNC_TEAR_SCROLL',
          progress: tearProgress,
          offsetY: 0,
        },
        '*'
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    // Initial sync
    const timer = setTimeout(handleScroll, 200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Forward wheel events over iframe to parent window
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!e.data) return;
      if (e.data.type === 'IFRAME_WHEEL' && typeof e.data.deltaY === 'number') {
        window.scrollBy({
          top: e.data.deltaY,
          behavior: 'auto',
        });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="trevor-quote-section"
      className="relative w-full overflow-hidden select-none"
      style={{
        backgroundColor: '#1d2440',
        position: 'relative',
        zIndex: 20,
        transform: 'translateZ(0)',
      }}
    >
      {/* 1. Paper-Tearing Transition from Light Lusion (#f8f9fc) into Dark Navy (#1d2440) */}
      <div
        ref={tearContainerRef}
        className="relative w-full overflow-hidden"
        style={{
          height: 'clamp(480px, 52vh, 660px)',
          background: 'linear-gradient(to bottom, #f8f9fc 0%, #1d2440 100%)',
        }}
      >
        <iframe
          ref={tearIframeRef}
          src="/paper-tear"
          title="Paper Tear Transition"
          className="w-full h-full border-0 block"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            display: 'block',
            visibility: isInView ? 'visible' : 'hidden',
            backgroundColor: 'transparent',
          }}
          onLoad={() => {
            if (!tearContainerRef.current || !tearIframeRef.current) return;
            const rect = tearContainerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const startTrigger = windowHeight * 0.85;
            const endTrigger = windowHeight * 0.1;
            const current = startTrigger - rect.top;
            const total = Math.max(1, startTrigger - endTrigger);
            const tearProgress = Math.max(0, Math.min(1.0, current / total));
            tearIframeRef.current.contentWindow?.postMessage(
              {
                type: 'SYNC_TEAR_SCROLL',
                progress: tearProgress,
                offsetY: 0,
              },
              '*'
            );
          }}
        />
      </div>

      {/* 2. Trevor Noah "I Watch Horror Movies" Quote Section */}
      <div
        className="w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8"
        style={{
          backgroundColor: '#1d2440',
          paddingTop: 'clamp(1rem, 2.5vw, 2.5rem)',
          paddingBottom: 'clamp(3.5rem, 6.5vw, 6rem)',
        }}
      >
        {/* Authentic Folded Paper Quotation Marks Icon */}
        <div className="flex justify-center items-center mb-6 sm:mb-8 md:mb-10">
          <img
            src="/cdn.prod.website-files.com/69b574b7e8a1b256fc6f5504/69c55d363a4b40dd6a73e1a5_quote.png"
            alt="Quotation Mark"
            className="w-16 sm:w-20 md:w-24 lg:w-28 h-auto object-contain pointer-events-none drop-shadow-md"
            style={{
              aspectRatio: '204 / 176',
            }}
          />
        </div>

        {/* Exact Authentic Trevor Noah Quote Text */}
        <blockquote className="max-w-5xl mx-auto m-0 p-0">
          <h2
            className="font-bold tracking-tight text-[#f9fcf4]"
            style={{
              fontFamily: '"Die Grotesk C", "Die Grotesk D", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              fontSize: 'clamp(2.1rem, 5.2vw, 4.5rem)',
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              fontWeight: 700,
            }}
          >
            I watch <span style={{ color: '#ff9bb4' }}>horror</span> movies.
            <br />
            I wait for people to make
            <br />
            stupid decisions
          </h2>
        </blockquote>
      </div>

      {/* Embedded authentic fonts */}
      <style jsx global>{`
        @font-face {
          font-family: 'Die Grotesk C';
          src: url('/cdn.prod.website-files.com/69b574b7e8a1b256fc6f5504/69c3f8176db216a511bc1d1c_die-grotesk-c-bold.woff2') format('woff2');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Die Grotesk D';
          src: url('/cdn.prod.website-files.com/69b574b7e8a1b256fc6f5504/69c3f817b73018bf7558ce73_die-grotesk-d-bold.woff2') format('woff2');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
      `}</style>
    </section>
  );
};
