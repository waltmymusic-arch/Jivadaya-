'use client';

import { useEffect } from 'react';

interface RailOptions {
  viewport: React.RefObject<HTMLElement | null>;
  prev: React.RefObject<HTMLElement | null>;
  next: React.RefObject<HTMLElement | null>;
  /** slidesOffsetBefore / slidesOffsetAfter (px) */
  offset?: number;
  /** spaceBetween as [mobile, >=576px] (px) */
  gap?: [number, number];
  /** transition (ms) */
  speed?: number;
}

/**
 * Minimal re-creation of the Swiper setup used by the Joy Rush reviews carousel:
 * slidesPerView "auto", spaceBetween 16 (20 from 576px), slidesOffsetBefore/After 20, Navigation, 300ms transition,
 * mouse + touch drag with the same short/long swipe rules and edge resistance.
 * No library, one ResizeObserver, listeners only on the rail itself.
 */
export function useSlideRail({ viewport, prev, next, offset = 20, gap = [16, 20], speed = 300 }: RailOptions) {
  useEffect(() => {
    const vp = viewport.current;
    const wrapper = vp?.querySelector<HTMLElement>('.swiper-wrapper');
    if (!vp || !wrapper) return;
    const slides = Array.from(wrapper.children) as HTMLElement[];

    let T = 0; // current translate (<= 0 moves content left)
    let tMin = 0; // furthest-left translate allowed (negative)
    let snaps: number[] = [0];
    let vw = 0;

    const apply = (animate: boolean) => {
      wrapper.style.transitionDuration = animate ? `${speed}ms` : '0ms';
      wrapper.style.transform = `translate3d(${T + offset}px, 0, 0)`;
    };

    const measure = () => {
      vw = vp.clientWidth;
      const g = window.matchMedia('(min-width: 576px)').matches ? gap[1] : gap[0];
      let left = 0;
      const lefts: number[] = [];
      slides.forEach((s) => {
        s.style.marginRight = `${g}px`;
        lefts.push(left);
        left += s.offsetWidth + g;
      });
      const last = slides[slides.length - 1];
      const right = lefts[lefts.length - 1] + (last ? last.offsetWidth : 0);
      tMin = Math.min(0, vw - 2 * offset - right);
      const s = lefts.map((l) => Math.max(tMin, Math.min(0, -l)));
      snaps = s.filter((v, i) => s.indexOf(v) === i);
      T = Math.max(tMin, Math.min(0, T));
      T = nearestSnap(T);
      apply(false);
    };

    const nearestSnap = (t: number) => snaps.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a), snaps[0]);
    const indexNear = (t: number) => snaps.indexOf(nearestSnap(t));
    const goTo = (i: number) => {
      const idx = Math.max(0, Math.min(snaps.length - 1, i));
      T = snaps[idx];
      apply(true);
    };

    const onPrev = () => goTo(indexNear(T) - 1);
    const onNext = () => goTo(indexNear(T) + 1);
    const p = prev.current;
    const n = next.current;
    p?.addEventListener('click', onPrev);
    n?.addEventListener('click', onNext);

    // ---- drag
    let down = false;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let startIndex = 0;
    let startTime = 0;
    let pid = -1;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true;
      dragging = false;
      startX = e.clientX;
      startY = e.clientY;
      startT = T;
      startIndex = indexNear(T);
      startTime = performance.now();
      pid = e.pointerId;
    };

    const onMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== pid) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
        dragging = true;
        try {
          vp.setPointerCapture(pid);
        } catch {}
        vp.style.userSelect = 'none';
      }
      let t = startT + dx;
      if (t > 0) t = -1 + Math.pow(t, 0.85);
      else if (t < tMin) t = tMin + 1 - Math.pow(tMin - t, 0.85);
      T = t;
      apply(false);
    };

    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== pid) return;
      down = false;
      vp.style.userSelect = '';
      if (!dragging) return;
      dragging = false;
      try {
        vp.releasePointerCapture(pid);
      } catch {}

      const dx = e.clientX - startX;
      const dt = performance.now() - startTime;
      if (T > 0 || T < tMin) return goTo(T > 0 ? 0 : snaps.length - 1);

      if (dt <= 300) return goTo(startIndex + (dx < 0 ? 1 : -1));

      // long swipe: continue to the next stop once past half of the gap between stops
      const pos = -T;
      let i = 0;
      for (let k = 0; k < snaps.length; k++) if (-snaps[k] <= pos) i = k;
      const inc = i < snaps.length - 1 ? snaps[i] - snaps[i + 1] : 0;
      const ratio = inc ? (pos + snaps[i]) / inc : 0;
      if (dx < 0) goTo(ratio >= 0.5 ? i + 1 : i);
      else goTo(ratio > 0.5 ? i + 1 : i);
    };

    vp.addEventListener('pointerdown', onDown);
    vp.addEventListener('pointermove', onMove);
    vp.addEventListener('pointerup', onUp);
    vp.addEventListener('pointercancel', onUp);
    // dragging an image/text must not start a native drag
    const noDrag = (e: Event) => e.preventDefault();
    vp.addEventListener('dragstart', noDrag);

    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    measure();

    return () => {
      ro.disconnect();
      p?.removeEventListener('click', onPrev);
      n?.removeEventListener('click', onNext);
      vp.removeEventListener('pointerdown', onDown);
      vp.removeEventListener('pointermove', onMove);
      vp.removeEventListener('pointerup', onUp);
      vp.removeEventListener('pointercancel', onUp);
      vp.removeEventListener('dragstart', noDrag);
      wrapper.style.transform = '';
      wrapper.style.transitionDuration = '';
      slides.forEach((s) => (s.style.marginRight = ''));
    };
  }, [viewport, prev, next, offset, gap, speed]);
}
