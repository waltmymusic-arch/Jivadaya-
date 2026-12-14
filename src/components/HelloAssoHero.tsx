'use client';

import React, { useEffect, useRef, useState } from 'react';

// The brand intro plays once per page load. When Home is opened again later, the hero starts past the intro.
let introAlreadyPlayed = false;

export const HelloAssoHero: React.FC = () => {
  const [skipIntro] = useState(() => introAlreadyPlayed);
  useEffect(() => {
    introAlreadyPlayed = true;
  }, []);
  const containerRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setIsLoaded(true);
      try {
        const iframeWin = iframe.contentWindow;
        if (iframeWin) {
          try {
            iframeWin.sessionStorage.clear();
          } catch {}
          // Initialize at scroll 0 for crisp brand intro animation
          iframeWin.scrollTo(0, 0);
        }
      } catch (e) {
        console.error('Iframe access error:', e);
      }
    };

    iframe.addEventListener('load', handleLoad);
    return () => iframe.removeEventListener('load', handleLoad);
  }, []);

  // Brand-intro lock: while the Jivadaya logo animation plays (page load), hide the header and lock page scroll.
  // The intro is finished when the tagline's slide-in settles (its translateY reaches 0); hard timeout as a failsafe.
  useEffect(() => {
    if (skipIntro || window.scrollY > 40) return; // returning to Home or reloaded mid-page: don't lock
    const root = document.documentElement;
    root.setAttribute('data-hero-intro', '1');
    root.style.overflow = 'hidden';
    root.style.scrollbarGutter = 'stable';
    const keepTop = () => { if (window.scrollY !== 0) window.scrollTo(0, 0); };
    const stop = (e: Event) => e.preventDefault();
    window.addEventListener('scroll', keepTop);
    window.addEventListener('wheel', stop, { passive: false });
    window.addEventListener('touchmove', stop, { passive: false });
    const start = performance.now();
    let sawOffset = false;
    let done = false;
    const release = () => {
      if (done) return;
      done = true;
      window.clearInterval(poll);
      window.removeEventListener('scroll', keepTop);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
      root.removeAttribute('data-hero-intro');
      root.style.overflow = '';
      root.style.scrollbarGutter = '';
    };
    const poll = window.setInterval(() => {
      const elapsed = performance.now() - start;
      try {
        const inner = iframeRef.current?.contentDocument?.querySelector('.logo-tag__in');
        if (inner) {
          const m = getComputedStyle(inner).transform;
          const ty = m && m !== 'none' ? parseFloat(m.replace(/^matrix\(|\)$/g, '').split(',')[5]) : 0;
          if (ty > 1) sawOffset = true;
          if (sawOffset && ty < 0.05) {
            window.setTimeout(release, 400);
            window.clearInterval(poll);
            return;
          }
        }
      } catch {
        // iframe not ready yet
      }
      if (elapsed > 12000) release();
    }, 100);
    return release;
  }, [skipIntro]);

  // Event-driven Lenis + native scroll sync (no idle RAF polling)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isInView = true;
    let rafPending = false;
    let lastTargetY = -1;
    let cachedMaxScroll = 0;

    const updateMaxScroll = () => {
      try {
        const iframeWin = iframeRef.current?.contentWindow;
        const iframeDoc = iframeRef.current?.contentDocument;
        if (iframeWin && iframeDoc?.documentElement) {
          cachedMaxScroll = iframeDoc.documentElement.scrollHeight - iframeWin.innerHeight;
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

        if (cachedMaxScroll <= 0) updateMaxScroll();
        if (cachedMaxScroll <= 0) return;

        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / trackHeight));
        const targetY = progress * cachedMaxScroll;

        if (Math.abs(targetY - lastTargetY) > 0.1) {
          lastTargetY = targetY;
          iframeWin.scrollTo(0, targetY);
        }
      } catch {
        // Suppress cross-origin or document not ready errors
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

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (isInView) {
          updateMaxScroll();
          syncScroll();
        }
      },
      { rootMargin: '200px 0px 200px 0px' }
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

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', onResize);
      if (boundLenis) boundLenis.off('scroll', scheduleSync);
      if (lenisPoll !== null) clearInterval(lenisPoll);
    };
  }, [isLoaded]);

  return (
    <section
      id="helloasso-hero"
      ref={containerRef}
      className="relative w-full bg-white select-none"
      style={{ height: '350vh' }}
    >
      {/* Sticky viewport: pinned to viewport during the 350vh scroll sequence */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-white">
        <iframe
          ref={iframeRef}
          src={skipIntro ? '/hero/index.html?skipintro=1' : '/hero/index.html'}
          title="Jivadaya Brand Experience"
          scrolling="no"
          className="w-full h-full border-0 pointer-events-none select-none bg-white"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            display: 'block',
            overflow: 'hidden',
          }}
        />
      </div>
    </section>
  );
};
