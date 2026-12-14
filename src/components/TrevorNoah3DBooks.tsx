'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TrevorNoah3DBooksProps {
  onNavigateToStore?: () => void;
  /** Extra scroll (in vh) the section stays pinned at its first frame before its own scroll sequence starts. */
  holdVh?: number;
}

export const TrevorNoah3DBooks: React.FC<TrevorNoah3DBooksProps> = ({ onNavigateToStore, holdVh = 0 }) => {
  const containerRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Defer offscreen 3D Books WebGL initialization until the HelloAsso intro settles (~2.5s)
  // or immediately when the user starts scrolling down.
  useEffect(() => {
    if (window.scrollY > 40) {
      setShouldLoad(true);
      return;
    }

    const triggerLoad = () => {
      if (window.scrollY > 40) {
        setShouldLoad(true);
      }
    };

    const timer = setTimeout(() => setShouldLoad(true), 600);
    window.addEventListener('scroll', triggerLoad, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', triggerLoad);
    };
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setIsLoaded(true);
      try {
        const iframeWin = iframe.contentWindow;
        if (iframeWin) {
          iframeWin.scrollTo(0, 0);
        }
      } catch (e) {
        console.error('TrevorNoah3DBooks iframe load error:', e);
      }
    };

    iframe.addEventListener('load', handleLoad);
    return () => iframe.removeEventListener('load', handleLoad);
  }, []);

  // Event-driven Lenis + native scroll sync & IntersectionObserver WebGL pause/resume
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isInView = false;
    let rafPending = false;
    let lastTargetY = -1;
    let cachedMaxScroll = 0;
    let lastMeasure = 0;

    const updateMaxScroll = () => {
      try {
        const iframeWin = iframeRef.current?.contentWindow;
        const iframeDoc = iframeRef.current?.contentDocument;
        if (iframeWin && iframeDoc?.documentElement) {
          // After a book detail view is closed the page can briefly keep `overflow:hidden` on <html>, which makes
          // documentElement.scrollHeight collapse to the viewport. The body still has the real height, so use the
          // larger of the two, and never let a transient 0 wipe out the last good value.
          const h = Math.max(iframeDoc.documentElement.scrollHeight, iframeDoc.body?.scrollHeight || 0);
          const max = h - iframeWin.innerHeight;
          if (max > 0) cachedMaxScroll = max;
        }
      } catch {
        // Ignore cross-origin or unmounted errors
      }
    };

    const syncScroll = () => {
      try {
        const iframeWin = iframeRef.current?.contentWindow;
        if (!el || !iframeWin) return;

        const rect = el.getBoundingClientRect();
        if (rect.bottom < -150 || rect.top > window.innerHeight + 150) return;

        const trackHeight = rect.height - window.innerHeight;
        if (trackHeight <= 0) return;

        // re-measure now and then: the books page changes height when a book is opened and closed
        const now = performance.now();
        if (cachedMaxScroll <= 0 || now - lastMeasure > 400) {
          lastMeasure = now;
          updateMaxScroll();
        }
        if (cachedMaxScroll <= 0) return;

        // the first `holdVh` of pinned scroll keep the scene on its first frame (the paper tear plays over it)
        const hold = (holdVh / 100) * window.innerHeight;
        const scrolled = -rect.top - hold;
        const progress = Math.max(0, Math.min(1, scrolled / (trackHeight - hold)));
        const targetY = progress * cachedMaxScroll;

        if (Math.abs(targetY - lastTargetY) > 0.1) {
          lastTargetY = targetY;
          iframeWin.scrollTo(0, targetY);
        }
      } catch {
        // Cross-origin or document not ready yet
      }
    };

    const scheduleSync = () => {
      if (!isInView || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        syncScroll();
      });
    };

    const sendActive = (active: boolean) => {
      try {
        const iframeWin = iframeRef.current?.contentWindow;
        if (iframeWin) {
          iframeWin.postMessage({ type: 'SET_ACTIVE', active }, '*');
        }
      } catch {}
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        sendActive(isInView);
        if (isInView) {
          updateMaxScroll();
          syncScroll();
        }
      },
      { rootMargin: '300px 0px 300px 0px' }
    );
    observer.observe(el);

    const onResize = () => {
      updateMaxScroll();
      scheduleSync();
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let boundLenis: any = null;
    const attachLenis = () => {
      const lenis = (window as any).__lenis;
      if (lenis && lenis !== boundLenis) {
        boundLenis = lenis;
        lenis.on('scroll', scheduleSync);
        return true;
      }
      return false;
    };
    let lenisPoll: number | null = null;
    if (!attachLenis()) {
      lenisPoll = window.setInterval(() => {
        if (attachLenis() && lenisPoll !== null) {
          clearInterval(lenisPoll);
          lenisPoll = null;
        }
      }, 200);
    }

    updateMaxScroll();
    sendActive(isInView);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', onResize);
      if (boundLenis) boundLenis.off('scroll', scheduleSync);
      if (lenisPoll !== null) clearInterval(lenisPoll);
    };
  }, [isLoaded, holdVh]);

  // Handle messages from iframe (e.g. store navigation)
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!e.data) return;
      if (e.data.type === 'NAVIGATE_STORE') {
        onNavigateToStore?.();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onNavigateToStore]);

  return (
    <section
      id="trevor-3d-books"
      ref={containerRef}
      className="relative w-full select-none"
      style={{
        height: `${300 + holdVh}vh`,
        backgroundColor: '#1d2440',
      }}
    >
      {/* Sticky 100vh viewport container: pinned during the 350vh scroll sequence */}
      <div
        className="sticky top-0 w-full h-screen overflow-hidden"
        style={{
          backgroundColor: '#1d2440',
        }}
      >
        <iframe
          ref={iframeRef}
          src={shouldLoad ? '/books' : undefined}
          title="Trevor Noah 3D Books Experience"
          scrolling="no"
          className="w-full h-full border-0 select-none"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            display: 'block',
            overflow: 'hidden',
            backgroundColor: '#1d2440',
          }}
        />
      </div>
    </section>
  );
};
