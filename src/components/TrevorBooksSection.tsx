'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TrevorBooksSectionProps {
  onNavigateToStore?: () => void;
}

export const TrevorBooksSection: React.FC<TrevorBooksSectionProps> = ({ onNavigateToStore }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isInView, setIsInView] = useState(true);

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
    const handleScroll = () => {
      if (!containerRef.current || !iframeRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;
      
      // Exact NDC alignment to match original 2.9255 aspect ratio:
      const meshHeight = windowWidth / 2.9255;
      const fraction = (rect.top / windowHeight) * 2.0 - 1.0;
      const maxShift = (windowHeight - meshHeight) * 0.5;
      const offsetY = fraction * maxShift;
      
      // Scroll progress from 0.0 to 1.0 as section moves from bottom to top of viewport:
      const scrolled = windowHeight - rect.top;
      const progress = Math.max(0, Math.min(1.0, scrolled / windowHeight));

      iframeRef.current.contentWindow?.postMessage(
        {
          type: 'SYNC_TEAR_SCROLL',
          progress,
          offsetY,
        },
        '*'
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    // High precision sync during initial scroll animation
    const timer = setInterval(handleScroll, 100);
    setTimeout(() => clearInterval(timer), 2000);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!e.data) return;
      if (e.data.type === 'NAVIGATE_STORE') {
        onNavigateToStore?.();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [onNavigateToStore]);

  return (
    <section
      ref={containerRef}
      id="trevor-books-section"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: '#1d2440',
        minHeight: '1350px',
        height: '145vh',
        position: 'relative',
        zIndex: 20,
        transform: 'translateZ(0)',
        willChange: 'transform',
      }}
    >
      <iframe
        ref={iframeRef}
        src="/books"
        title="Trevor Noah Books"
        onLoad={() => {
          if (!containerRef.current || !iframeRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const windowWidth = window.innerWidth;
          const meshHeight = windowWidth / 2.9255;
          const fraction = (rect.top / windowHeight) * 2.0 - 1.0;
          const maxShift = (windowHeight - meshHeight) * 0.5;
          const offsetY = fraction * maxShift;
          const scrolled = windowHeight - rect.top;
          const progress = Math.max(0, Math.min(1.0, scrolled / windowHeight));

          iframeRef.current.contentWindow?.postMessage(
            {
              type: 'SYNC_TEAR_SCROLL',
              progress,
              offsetY,
            },
            '*'
          );
        }}
        className="w-full h-full border-0 block"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          backgroundColor: '#1d2440',
          display: 'block',
          visibility: isInView ? 'visible' : 'hidden',
          transform: 'translateZ(0)',
        }}
      />
    </section>
  );
};
