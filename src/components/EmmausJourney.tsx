'use client';

import React, { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * "Le parcours d'un don" -> "Tout commence par un geste" (Emmaus A.G.I.R. experience).
 *
 * The original page (saved under /public/emmaus) is embedded as-is so its own dial, WebGL scenes,
 * photo/film slider and 1949-2022 timeline run unchanged. The parent page owns the single real scroll
 * position: a CSS-sticky 100vh frame is pinned over a tall track and the frame's document is scrolled to the
 * matching offset (same pattern as the Hero / Books / Gray reel sections).
 *
 * Page scripts are gated while the section is off screen (see /emmaus/jivadaya-bridge.js).
 */
const NAVY = '#1d2440'; // exact background of the 3D Books section
const DEFAULT_TRACK_VH = 7.6; // 560svh (parcours) + 200svh (heading circle); corrected from the real height on load

export const EmmausJourney: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const iframe = iframeRef.current;
    if (!outer || !iframe) return;

    let isNear = false;
    let isActive = false;
    let rafPending = false;
    let docH = 0;
    let frameH = 0;
    let lastY = -1;

    const frameWin = () => {
      try {
        return iframe.contentWindow as (Window & { __jvSetActive?: (a: boolean) => void; __jvLastSet?: number }) | null;
      } catch {
        return null;
      }
    };

    const measure = () => {
      const w = frameWin();
      const d = w?.document?.documentElement;
      if (!w || !d) return;
      docH = d.scrollHeight;
      frameH = w.innerHeight;
      // Keep the parent track equal to the frame's real document height.
      if (docH > 0 && Math.abs(outer.offsetHeight - docH) > 4 && frameH === window.innerHeight) {
        outer.style.height = `${docH}px`;
        ScrollTrigger.refresh();
      }
    };

    const sync = () => {
      const w = frameWin();
      if (!w) return;
      const rect = outer.getBoundingClientRect();
      const track = rect.height - window.innerHeight;
      if (track <= 0) return;
      if (docH <= 0) measure();
      const max = docH - frameH;
      if (max <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / track));
      const y = progress * max;
      if (Math.abs(y - lastY) > 0.05) {
        lastY = y;
        w.__jvLastSet = y;
        w.scrollTo(0, y);
      }
    };

    const schedule = () => {
      if (!isNear || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        sync();
      });
    };

    const setActive = (active: boolean) => {
      if (active === isActive) return;
      isActive = active;
      try {
        frameWin()?.__jvSetActive?.(active);
      } catch {}
    };

    // Load the page shortly before it is needed.
    const loadIO = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          if (!iframe.getAttribute('src')) iframe.setAttribute('src', '/emmaus/index.html');
          loadIO.disconnect();
        }
      },
      { rootMargin: '200% 0px 200% 0px' }
    );
    loadIO.observe(outer);

    // Run the page's animation loops only while the frame is (nearly) on screen.
    const activeIO = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting);
        isNear = hit;
        setActive(hit);
        if (hit) {
          measure();
          sync();
        }
      },
      { rootMargin: '50% 0px 50% 0px' }
    );
    activeIO.observe(outer);

    const onLoad = () => {
      lastY = -1;
      docH = 0;
      // Two passes: the page lays out, then fonts/hydration settle.
      measure();
      sync();
      window.setTimeout(() => {
        measure();
        lastY = -1;
        sync();
      }, 1200);
      // A fresh document starts un-gated; match it to the current visibility.
      isActive = true;
      setActive(isNear);
    };
    iframe.addEventListener('load', onLoad);

    // Scrolls the page makes by itself (dial drag, year buttons) move the parent to match.
    const onMessage = (e: MessageEvent) => {
      if (e.source !== iframe.contentWindow || !e.data || e.data.type !== 'EMMAUS_SCROLL') return;
      const w = frameWin();
      if (!w) return;
      const rect = outer.getBoundingClientRect();
      const track = rect.height - window.innerHeight;
      const max = docH - frameH;
      if (track <= 0 || max <= 0) return;
      const target = rect.top + window.scrollY + (e.data.y / max) * track;
      lastY = e.data.y;
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') lenis.scrollTo(target, { immediate: true });
      else window.scrollTo(0, target);
    };
    window.addEventListener('message', onMessage);

    const onResize = () => {
      docH = 0;
      lastY = -1;
      window.setTimeout(() => {
        measure();
        schedule();
      }, 150);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let boundLenis: any = null;
    const attachLenis = () => {
      const lenis = (window as any).__lenis;
      if (lenis && lenis !== boundLenis) {
        boundLenis = lenis;
        lenis.on('scroll', schedule);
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

    return () => {
      loadIO.disconnect();
      activeIO.disconnect();
      iframe.removeEventListener('load', onLoad);
      window.removeEventListener('message', onMessage);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (boundLenis) boundLenis.off('scroll', schedule);
      if (lenisPoll !== null) clearInterval(lenisPoll);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      id="emmaus-journey"
      className="relative w-full"
      style={{ height: `${DEFAULT_TRACK_VH * 100}vh`, backgroundColor: NAVY }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden" style={{ backgroundColor: NAVY }}>
        <iframe
          ref={iframeRef}
          title="Le parcours d’un don — Tout commence par un geste"
          scrolling="no"
          className="block w-full h-full border-0"
          style={{ width: '100%', height: '100%', border: 'none', backgroundColor: NAVY }}
        />
      </div>
    </div>
  );
};
