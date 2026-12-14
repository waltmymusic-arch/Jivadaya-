'use client';

import React, { useEffect, useRef, useState } from 'react';

export const TrevorNoahPaperTear: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [shouldLoad, setShouldLoad] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const mouseTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const mouseEasedRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Preload Paper Tear iframe immediately (IntersectionObserver keeps WebGL paused until near viewport)

  // Event-driven Lenis + native scroll sync + IntersectionObserver WebGL pause/resume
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

        // Start tearing cleanly once pinned at top:0 so the paper stays 100% solid
        // #1d2440 while EpisodesCounter exits, preventing any early seam flash.
        const scrolled = -rect.top;
        const totalTrack = scrollDistance * 0.85;
        const raw = Math.max(0, Math.min(1, scrolled / totalTrack));

        const isPortrait = window.innerHeight > window.innerWidth;
        const maxProgress = isPortrait ? 2.15 : 1.28;
        const eased = 0.45 * raw + 0.55 * (raw * raw);
        const progress = Math.min(maxProgress, eased * maxProgress);

        const mx = mouseEasedRef.current.x;
        const my = mouseEasedRef.current.y;

        const progressChanged = Math.abs(progress - lastSentProgress) > 0.00005;
        const mouseChanged =
          Math.abs(mx - lastSentMouseX) > 0.0005 ||
          Math.abs(my - lastSentMouseY) > 0.0005;

        if (force || progressChanged || mouseChanged) {
          lastSentProgress = progress;
          lastSentMouseX = mx;
          lastSentMouseY = my;

          iframeWin.postMessage(
            {
              type: 'SYNC_TEAR_PROGRESS',
              progress,
              mouseX: mx,
              mouseY: my,
            },
            '*'
          );
        }
      } catch {
        // Suppress cross-origin or document not ready errors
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
          scheduleSync(true);
        }
      },
      { rootMargin: '450px 0px 450px 0px' }
    );
    observer.observe(el);

    const handleSceneReady = (e: MessageEvent) => {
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

    // Attach directly to Lenis when available (retry briefly if Lenis mounts after)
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

    // On-demand mouse easing: only runs while mouse is moving inside/near the section
    const tickMouse = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isInView) {
        mouseAnimId = null;
        return;
      }

      const mouseAlpha = 1 - Math.pow(1 - 0.1, dt * 60);
      mouseEasedRef.current.x += (mouseTargetRef.current.x - mouseEasedRef.current.x) * mouseAlpha;
      mouseEasedRef.current.y += (mouseTargetRef.current.y - mouseEasedRef.current.y) * mouseAlpha;

      sendTearState(false);

      const remaining =
        Math.abs(mouseTargetRef.current.x - mouseEasedRef.current.x) +
        Math.abs(mouseTargetRef.current.y - mouseEasedRef.current.y);
      if (remaining > 0.002) {
        mouseAnimId = requestAnimationFrame(tickMouse);
      } else {
        mouseAnimId = null;
      }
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
  }, [shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative w-full z-20 pointer-events-none"
      style={{
        height: '240vh',
        backgroundColor: 'transparent',
      }}
    >
      {/* Sticky full-viewport container: solid #1d2440 fallback until WebGL tear scene is ready */}
      <div
        className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none"
        style={{
          backgroundColor: sceneReady ? 'transparent' : '#1d2440',
        }}
      >
        <iframe
          ref={iframeRef}
          src={shouldLoad ? '/paper-tear' : undefined}
          title="Jivadaya Paper Tear Transition"
          className="w-full h-full border-none block pointer-events-none"
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'transparent',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
};
