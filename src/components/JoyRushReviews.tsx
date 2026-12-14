'use client';

import React, { memo, useEffect, useRef } from 'react';
import { NAV_NEXT, NAV_PREV, STAR_PATH } from '../data/joyrushSvg';
import { initJoyRushAnimations, refreshScrollTriggersSoon } from '../utils/joyrushAnim';
import { useSlideRail } from '../utils/useSlideRail';
import { TESTIMONIALS_DATA as BUILT_IN } from '../data/testimonials';
import { useContent } from '../utils/siteContent';
import '../styles/joyrush.css';

/** Reader testimonials in the original reviews rail (Swiper-equivalent: auto-width slides, gap 16/20, offsets 20, arrows + drag). */

const FILL = { ['--fill' as string]: 1 } as React.CSSProperties;
const RATING = { ['--rating' as string]: 5 } as React.CSSProperties;
const GAP: [number, number] = [16, 20];

const Star = () => (
  <svg viewBox="0 0 22 21" xmlns="http://www.w3.org/2000/svg">
    <path d={STAR_PATH} fill="currentColor" stroke="#2F1948" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NavIcon = ({ paths }: { paths: readonly string[] }) => (
  <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d={paths[0]} fill="currentColor" />
    <path d={paths[1]} stroke="currentColor" strokeWidth="1.53846" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Rating = () => (
  <div className="c-rating wild-berries b-reviews__item__rating" style={RATING}>
    <div className="c-rating__stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="c-rating__star" style={FILL}>
          <span className="c-rating__star--empty">
            <Star />
          </span>
          <span className="c-rating__star--full">
            <Star />
          </span>
        </span>
      ))}
    </div>
    <div className="c-rating__reviews hidden">
      <p className="upper montreal-b">0 reviews</p>
      <span className="c-rating__underline bg-wild-berries" />
    </div>
  </div>
);

export const JoyRushReviews: React.FC = memo(() => {
  const testimonials = useContent<(typeof BUILT_IN)[number]>('testimonials', BUILT_IN);
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLSpanElement>(null);
  const nextRef = useRef<HTMLSpanElement>(null);

  useSlideRail({ viewport: railRef, prev: prevRef, next: nextRef, offset: 20, gap: GAP, speed: 300 });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cleanup: (() => void) | null = null;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      cleanup = initJoyRushAnimations(root);
      refreshScrollTriggersSoon();
    };
    if (document.fonts?.ready) document.fonts.ready.then(start);
    else start();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="jr">
      <section className="b-reviews bg-mood-milk wild-berries">
        <div className="wrapper">
          <h2 className="b-reviews__heading upper fedro-sb center" data-anim="title">
            Voices of
            <br /> our readers
          </h2>
          <div className="c-arrow-nav b-reviews__nav">
            <span ref={prevRef} className="c-arrow-nav__icon c-arrow-nav__icon--prev" role="button" tabIndex={0} aria-label="Previous reviews">
              <NavIcon paths={NAV_PREV} />
            </span>
            <span ref={nextRef} className="c-arrow-nav__icon c-arrow-nav__icon--next" role="button" tabIndex={0} aria-label="Next reviews">
              <NavIcon paths={NAV_NEXT} />
            </span>
          </div>
        </div>
        {/* cards rise in one after another when the rail scrolls into view (same "y" animation the theme uses elsewhere) */}
        <div
          ref={railRef}
          className="b-reviews__items swiper"
          data-anim="y"
          data-from="70%"
          data-duration="0.9"
          data-stagger="0.16"
          data-once="true"
          data-start="top 88%"
          data-target=".b-reviews__item"
        >
          <div className="swiper-wrapper">
            {testimonials.map((r) => (
              <article key={r.id || r.author} className="b-reviews__item swiper-slide bg-mood-milk wild-berries left">
                <h5 className="b-reviews__item__title fedro-sb">{r.author}</h5>
                <p className="b-reviews__item__content montreal-b">{r.quote}</p>
                <p className="b-reviews__item__author fedro-sb">{[r.role, r.location].filter(Boolean).join(' • ')}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
});
JoyRushReviews.displayName = 'JoyRushReviews';
