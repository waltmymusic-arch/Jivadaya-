'use client';

import React, { useEffect, useRef, useState } from 'react';

interface LusionReelSectionProps {
  onNavigateToAbout?: () => void;
}

export const LusionReelSection: React.FC<LusionReelSectionProps> = ({ onNavigateToAbout }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isInView, setIsInView] = useState(true);

  // Keep preloaded with wide margin so it is 100% warmed up when scrolling in
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '1200px 0px' }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!e.data) return;
      if (e.data.type === 'NAVIGATE_ABOUT') {
        onNavigateToAbout?.();
      }
      if (e.data.type === 'IFRAME_WHEEL' && typeof e.data.deltaY === 'number') {
        window.scrollBy({ top: e.data.deltaY, left: e.data.deltaX || 0, behavior: 'auto' });
      }
    };

    let ticking = false;
    let lastScrollPixel = -1;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          ticking = false;
          if (!containerRef.current || !iframeRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          // Only sync if section is near or in viewport
          if (rect.bottom < -100 || rect.top > windowHeight + 100) return;

          const sectionHeight = rect.height;
          // Calculate progress only while the user is actively scrolling through this section
          // When rect.top >= 0 (user is arriving or at top of section), scrollPixel is strictly 0
          const scrollableDistance = Math.max(1, sectionHeight - windowHeight);
          const currentScroll = Math.max(0, -rect.top);
          const progress = Math.max(0, Math.min(1, currentScroll / scrollableDistance));

          const scrollPixel = Math.round(progress * 1300);
          if (scrollPixel !== lastScrollPixel) {
            lastScrollPixel = scrollPixel;
            try {
              iframeRef.current.contentWindow?.postMessage(
                { type: 'SYNC_SCROLL', scrollPixel },
                '*'
              );
            } catch (err) {}
          }
        });
        ticking = true;
      }
    };

    window.addEventListener('message', handleMessage);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [onNavigateToAbout]);

  return (
    <section
      ref={containerRef}
      id="home-reel-wrapper"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: '#f8f9fc',
        minHeight: '1600px',
        height: '1800px',
        position: 'relative',
        zIndex: 20,
        transform: 'translateZ(0)',
        willChange: 'transform',
      }}
    >
      <iframe
        ref={iframeRef}
        src="/lusion-reel/index.html"
        title="Lusion Bold Ideas Brought To Life"
        className="w-full h-full border-0 block"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          backgroundColor: '#f8f9fc',
          display: 'block',
          visibility: isInView ? 'visible' : 'hidden',
          transform: 'translateZ(0)',
        }}
      />
    </section>
  );
};
