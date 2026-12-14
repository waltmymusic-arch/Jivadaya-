'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/lets-watch.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const YT_ID = 'dmo4RQuHuxg';
const YT_START = 53; // seconds

/**
 * "Let's watch" video-reveal section.
 * Timeline maths and tween order are ported from the reference scene
 * (intro content fades in, hat cover rises, video grows out of the gap between
 * "Let's" and "watch", headings fly off to the sides, cover shrinks away).
 * Pinning is plain CSS sticky; ScrollTrigger only scrubs the timeline, and it is the
 * app's existing ScrollTrigger instance (Lenis already calls ScrollTrigger.update).
 */
export const LetsWatchVideoSection: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const root = rootRef.current;
    if (!outer || !root) return;

    const el = (name: string) => root.querySelector<HTMLElement>(`[data-lw-el='${name}']`);
    const introFrame = el('intro-frame');
    const cover = el('cover');
    const videoLayer = el('video-layer');
    const videoOrigin = el('video-origin');
    const headingLeft = el('heading-left');
    const headingRight = el('heading-right');
    const introContent = el('intro-content');
    const bodyCopy = el('body-copy');
    if (!introFrame || !cover || !videoLayer || !videoOrigin || !headingLeft || !headingRight || !introContent || !bodyCopy) {
      return;
    }

    // Stable viewport size (same rule as the reference: on touch devices a height-only resize,
    // e.g. the URL bar, does not change the layout height used by the animation).
    const isCoarse = () => window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    let vp = { vw: window.innerWidth, vh: window.innerHeight };
    let resizeRaf: number | null = null;
    const onResize = () => {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const vw = window.innerWidth;
        vp = { vw, vh: vw === vp.vw && isCoarse() ? vp.vh : window.innerHeight };
        resizeRaf = null;
      });
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Timeline plan, in units of vh (reference values with the preceding scene's idle offset removed).
    const plan = (isMobile: boolean) => {
      const o = vp.vh * (isMobile ? 0.8 : 0.9); // intro
      const s = vp.vh * (isMobile ? 1.4 : 1.6); // main
      const g = vp.vh * 0.08; // gap
      const r = o + g * 2 + s;
      const p = o / r;
      const D = s / r;
      const l = p; // introPosition is 0
      const h = g / r;
      return {
        introDuration: p,
        mainDuration: D,
        steps: {
          paraFade: Math.max(0, l - h * 0.2),
          headingsFly: l + h * 0.8,
          videoExpand: l + h,
          coverShrink: l + h * 1.5,
        },
      };
    };

    const coverStartY = (isMobile: boolean) => {
      const rect = cover.getBoundingClientRect();
      const vv = window.visualViewport?.height ?? 0;
      const sh = window.screen?.height ?? 0;
      const base = isMobile ? Math.max(vp.vh, window.innerHeight, vv, sh) : vp.vh;
      const extra = isMobile ? Math.min(160, base * 0.18) : 0;
      return base / 2 + rect.height / 2 + extra;
    };

    const originOffset = () => {
      const a = introFrame.getBoundingClientRect();
      const b = videoOrigin.getBoundingClientRect();
      return {
        x: b.left + b.width / 2 - (a.left + a.width / 2),
        y: b.top + b.height / 2 - (a.top + a.height / 2),
      };
    };

    // The timeline stops when the video is only partly open (EXPAND_STOP), so the headings are never
    // seen at the end of their travel. Work out where each word must end up at that stop point:
    // fully visible in the free space beside the video if it fits, otherwise fully off screen
    // (never half cut by the screen edge). Returned value is the full-tween distance.
    const headingTravel = (node: HTMLElement, side: 'left' | 'right', holdFrac: number, holdVideoW: number) => {
      const rect = node.getBoundingClientRect();
      const x0 = Number(gsap.getProperty(node, 'x')) || 0; // ignore any transform already applied
      const left0 = rect.left - x0;
      const right0 = rect.right - x0;
      const w = rect.width;
      const gap = (vp.vw - holdVideoW) / 2; // free space on each side of the video at the stop point
      const margin = vp.vw * 0.01;
      let end: number;
      if (w + margin * 2 <= gap) {
        const centre = left0 + w / 2;
        end = side === 'left' ? gap / 2 - centre : vp.vw - gap / 2 - centre;
      } else {
        const pad = vp.vw * 0.08;
        end = side === 'left' ? -(right0 + pad) : vp.vw - left0 + pad;
      }
      return end / Math.max(holdFrac, 0.01);
    };

    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;

    // The video is a YouTube embed. It autoplays muted as soon as the page loads (while still hidden) and is
    // never paused or resumed afterwards: every play / pause command makes YouTube flash its own centre
    // pause button over the picture, so the code deliberately sends none after the initial start.
    const video = videoRef.current;
    const ytPost = (payload: object) => video?.contentWindow?.postMessage(JSON.stringify(payload), '*');
    const listenTimers: number[] = [];
    const onFrameLoad = () => {
      // Subscribe to the player's events (used only to loop the video).
      [0, 600, 1800].forEach((ms) =>
        listenTimers.push(window.setTimeout(() => ytPost({ event: 'listening', id: 1, channel: 'widget' }), ms))
      );
    };
    video?.addEventListener('load', onFrameLoad);

    // Loop without YouTube's playlist mode (which would draw prev / next buttons over the picture): shortly before
    // the end (or when the player reports "ended"), jump back to the start point.
    let lastSeek = 0;
    const seekToStart = () => {
      const now = Date.now();
      if (now - lastSeek < 3000) return;
      lastSeek = now;
      ytPost({ event: 'command', func: 'seekTo', args: [YT_START, true] });
    };
    const onYtMessage = (ev: MessageEvent) => {
      if (!video || ev.source !== video.contentWindow || typeof ev.data !== 'string') return;
      let data: { event?: string; info?: any } | null = null;
      try {
        data = JSON.parse(ev.data);
      } catch {
        return;
      }
      if (!data) return;
      if (data.event === 'onStateChange' && data.info === 0) seekToStart();
      const info = data.info;
      if (data.event === 'infoDelivery' && info && typeof info.currentTime === 'number' && typeof info.duration === 'number' && info.duration > 0) {
        if (info.duration - info.currentTime < 1.2) seekToStart();
      }
      if (data.event === 'infoDelivery' && info && info.playerState === 0) seekToStart();
    };
    window.addEventListener('message', onYtMessage);

    const fontsReady =
      'fonts' in document
        ? Promise.race([document.fonts.ready.then(() => undefined), new Promise<void>((r) => window.setTimeout(r, 1600))])
        : Promise.resolve();

    fontsReady.then(() => {
      if (cancelled) return;
      mm = gsap.matchMedia();
      mm.add({ isMobile: '(max-width: 767px)', isDesktop: '(min-width: 768px)' }, (ctx) => {
        const isMobile = !!ctx.conditions?.isMobile;
        const pl = plan(isMobile);

        const o0 = originOffset();
        gsap.set(videoLayer, {
          xPercent: -50,
          yPercent: -50,
          x: o0.x,
          y: o0.y,
          scale: 0,
          autoAlpha: 1,
          transformOrigin: '50% 50%',
        });
        gsap.set(introContent, { opacity: 0 });
        gsap.set(cover, { y: () => coverStartY(isMobile), autoAlpha: 0.96 });

        // Video stops opening at this fraction of its expansion (requested: it holds here instead of going full screen).
        const EXPAND_STOP = 0.67;
        // How far (0-1) the headings' tween has travelled when the timeline stops, and how wide the video is then.
        const holdFrac = (pl.steps.videoExpand + EXPAND_STOP * pl.mainDuration - pl.steps.headingsFly) / pl.mainDuration;
        const holdVideoW = () => videoLayer.offsetWidth * EXPAND_STOP;

        const tl = gsap
          .timeline({ paused: true })
          .to(introContent, { opacity: 1, duration: pl.introDuration }, 0)
          .to(cover, { y: 0, scale: 1, duration: pl.introDuration, ease: 'power1.out' }, 0)
          .to(videoLayer, { x: 0, y: 0, scale: 1, duration: pl.mainDuration, ease: 'none' }, pl.steps.videoExpand)
          .to(cover, { scale: 0, duration: pl.mainDuration, ease: 'none' }, pl.steps.coverShrink)
          .to(headingLeft, { x: () => headingTravel(headingLeft, 'left', holdFrac, holdVideoW()), duration: pl.mainDuration, ease: 'none' }, pl.steps.headingsFly)
          .to(headingRight, { x: () => headingTravel(headingRight, 'right', holdFrac, holdVideoW()), duration: pl.mainDuration, ease: 'none' }, pl.steps.headingsFly)
          .to(bodyCopy, { opacity: 0, duration: isMobile ? 0.012 : 0.03, ease: 'none' }, pl.steps.paraFade);

        // Scroll progress 1 maps to the hold point, not to the end of the timeline.
        const stopTime = pl.steps.videoExpand + EXPAND_STOP * pl.mainDuration;
        const stopProgress = stopTime / tl.duration();
        const proxy = { p: 0 };
        // After the video reaches the hold point the section stays pinned for a while (HOLD x the opening distance),
        // so the user rests on the open video before the page scrolls on.
        const HOLD = 0.5;
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: outer,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.35,
              invalidateOnRefresh: true,
              onRefresh: () => {
                tl.invalidate();
                const r = originOffset();
                gsap.set(videoLayer, { x: r.x, y: r.y });
              },
            },
          })
          .to(proxy, {
            p: 1,
            duration: 1,
            onUpdate: () => {
              tl.progress(proxy.p * stopProgress);
            },
          })
          .to({}, { duration: HOLD });

      });
    });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      video?.removeEventListener('load', onFrameLoad);
      window.removeEventListener('message', onYtMessage);
      listenTimers.forEach((t) => window.clearTimeout(t));
      mm?.revert();
    };
  }, []);

  return (
    <div ref={outerRef} className="lw-outer">
      <div className="lw-sticky">
        <section ref={rootRef} aria-label="video" className="lw-section">
          <div className="lw-inner">
            <div className="lw-intro" data-lw-el="intro-frame">
              <div className="lw-bg-wrapper">
                <img
                  src="/lets-watch/nonla-1920.avif"
                  data-lw-el="cover"
                  alt="Video Intro Background"
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                  width={1920}
                  height={1230}
                  className="lw-bg"
                />
              </div>
              <div className="lw-content" data-lw-el="intro-content">
                <div className="lw-stack">
                  <div className="lw-heading-origin">
                    <div className="lw-headings">
                      <h2 data-lw-el="heading-left" className="lw-heading">About</h2>
                      <div className="lw-origin-slot" data-lw-el="video-origin" />
                      <h2 data-lw-el="heading-right" className="lw-heading">Founder</h2>
                    </div>
                  </div>
                  <p data-lw-el="body-copy" className="lw-text" aria-hidden="true" />
                </div>
              </div>
              <div className="lw-expansion-layer" data-lw-el="video-layer">
                {/* YouTube video, starting at 0:53 (start=53). Muted, no controls, loops from 0:53. */}
                <iframe
                  ref={videoRef}
                  className="lw-video lw-video-yt"
                  src={`https://www.youtube-nocookie.com/embed/${YT_ID}?start=${YT_START}&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&modestbranding=1&rel=0&playsinline=1&enablejsapi=1`}
                  title="About the founder"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  tabIndex={-1}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
