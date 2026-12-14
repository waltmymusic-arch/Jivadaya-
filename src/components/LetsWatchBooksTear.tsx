'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-driven paper tear between "Let's watch" and the 3D Books section.
 *
 * Reuses the existing tear scene (same WebGL page, same textures, same postMessage protocol and
 * the same scroll-to-progress curve as TrevorNoahPaperTear) with two differences:
 *  - the paper is the page's cream (#faf8f5) instead of navy, via /trevor-books/tear-cream.html;
 *  - the canvas is mirrored horizontally, so the tear runs the opposite way
 *    (starts top-left and sweeps to the bottom-right; the existing one starts top-right).
 *
 * No box: the paper layer is transparent where torn. The navy layer under it is only visible through the
 * tear, and the Books section (which paints above that navy layer) slides up beneath the paper.
 */
const PAPER = '#faf8f5';
const BOOKS_NAVY = '#1d2440';

export const LetsWatchBooksTear: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseEasedRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isInView = false;
    let rafPending = false;
    let mouseAnimId: number | null = null;
    let lastTime = performance.now();
    let lastSentProgress = -1;
    let lastSentMouseX = -999;
    let lastSentMouseY = -999;

    const sendTearState = (force = false) => {
      try {
        const iframeWin = iframeRef.current?.contentWindow;
        if (!el || !iframeWin) return;

        const rect = el.getBoundingClientRect();
        const scrollDistance = rect.height - window.innerHeight;
        if (scrollDistance <= 0) return;

        // The tear starts early: as soon as the top of this track enters from the bottom of the screen
        // (i.e. while the "Let's watch" section is still leaving), not only once it is pinned.
        // The tear plays exactly while the paper is pinned. Books starts rising from the bottom at the same moment,
        // reaches the top (and locks via its own sticky pin) just as the paper unpins, so the torn paper then
        // scrolls away upward with the page instead of staying over Books.
        const scrolled = -rect.top;
        const totalTrack = scrollDistance;
        const raw = Math.max(0, Math.min(1, scrolled / totalTrack));

        const isPortrait = window.innerHeight > window.innerWidth;
        const maxProgress = isPortrait ? 2.15 : 1.28;
        const eased = 0.45 * raw + 0.55 * (raw * raw);
        const progress = Math.min(maxProgress, eased * maxProgress);

        // The navy layer under the paper only exists once the tear has started, so nothing but cream is
        // ever visible beside the paper before that.
        if (backdropRef.current) backdropRef.current.style.opacity = progress > 0.02 ? '1' : '0';

        // Canvas is mirrored, so mirror the pointer too.
        const mx = -mouseEasedRef.current.x;
        const my = mouseEasedRef.current.y;

        const progressChanged = Math.abs(progress - lastSentProgress) > 0.00005;
        const mouseChanged = Math.abs(mx - lastSentMouseX) > 0.0005 || Math.abs(my - lastSentMouseY) > 0.0005;

        if (force || progressChanged || mouseChanged) {
          lastSentProgress = progress;
          lastSentMouseX = mx;
          lastSentMouseY = my;
          iframeWin.postMessage({ type: 'SYNC_TEAR_PROGRESS', progress, mouseX: mx, mouseY: my }, '*');
        }
      } catch {
        // iframe not ready / unmounted
      }
    };

    const scheduleSync = (force = false) => {
      if (!isInView && !force) return;
      if (force) {
        sendTearState(true);
        return;
      }
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        sendTearState(false);
      });
    };

    const sendActive = (active: boolean) => {
      try {
        iframeRef.current?.contentWindow?.postMessage({ type: 'SET_ACTIVE', active }, '*');
      } catch {}
    };

    // Load the scene shortly before it is needed, pause it when it is not on screen.
    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '250% 0px 250% 0px' }
    );
    loadObserver.observe(el);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        sendActive(isInView);
        if (isInView) scheduleSync(true);
      },
      { rootMargin: '450px 0px 450px 0px' }
    );
    observer.observe(el);

    const handleSceneReady = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      if (e.data && e.data.type === 'TEAR_SCENE_READY') {
        setSceneReady(true);
        lastSentProgress = -1;
        sendActive(isInView);
        scheduleSync(true);
      }
    };
    window.addEventListener('message', handleSceneReady);

    const iframeEl = iframeRef.current;
    const handleIframeLoad = () => {
      lastSentProgress = -1;
      sendActive(isInView);
      scheduleSync(true);
    };
    iframeEl?.addEventListener('load', handleIframeLoad);

    const onScroll = () => scheduleSync(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    let boundLenis: any = null;
    const attachLenis = () => {
      const lenis = (window as any).__lenis;
      if (lenis && lenis !== boundLenis) {
        boundLenis = lenis;
        lenis.on('scroll', onScroll);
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

    const tickMouse = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!isInView) {
        mouseAnimId = null;
        return;
      }
      const alpha = 1 - Math.pow(1 - 0.1, dt * 60);
      mouseEasedRef.current.x += (mouseTargetRef.current.x - mouseEasedRef.current.x) * alpha;
      mouseEasedRef.current.y += (mouseTargetRef.current.y - mouseEasedRef.current.y) * alpha;
      sendTearState(false);
      const remaining =
        Math.abs(mouseTargetRef.current.x - mouseEasedRef.current.x) +
        Math.abs(mouseTargetRef.current.y - mouseEasedRef.current.y);
      mouseAnimId = remaining > 0.002 ? requestAnimationFrame(tickMouse) : null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseTargetRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
      if (isInView && mouseAnimId === null) {
        lastTime = performance.now();
        mouseAnimId = requestAnimationFrame(tickMouse);
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      loadObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('message', handleSceneReady);
      iframeEl?.removeEventListener('load', handleIframeLoad);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (boundLenis) boundLenis.off('scroll', onScroll);
      if (lenisPoll !== null) clearInterval(lenisPoll);
      if (mouseAnimId !== null) cancelAnimationFrame(mouseAnimId);
    };
  }, []);

  return (
    // 240vh tear track; the last 100vh overlaps the Books section so Books slides up under the paper.
    <div ref={containerRef} className="relative w-full pointer-events-none" style={{ height: '200vh', marginBottom: '-100vh' }}>
      {/* Seen only through the tear; painted below the Books section. */}
      <div ref={backdropRef} className="absolute inset-0 pointer-events-none" style={{ backgroundColor: BOOKS_NAVY, opacity: 0 }} />
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div
          className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none"
          style={{ backgroundColor: sceneReady ? 'transparent' : PAPER }}
        >
          <iframe
            ref={iframeRef}
            src={shouldLoad ? '/trevor-books/tear-cream.html?v=2': undefined}
            title="Paper tear transition into Books"
            className="w-full h-full border-none block pointer-events-none"
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: 'transparent',
              pointerEvents: 'none',
              transform: 'scaleX(-1)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
