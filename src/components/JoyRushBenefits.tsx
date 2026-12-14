'use client';

import React, { memo, useEffect, useId, useRef } from 'react';
import { CLOUD_PATHS, CTA_ARROW } from '../data/joyrushSvg';
import { initJoyRushAnimations, refreshScrollTriggersSoon } from '../utils/joyrushAnim';
import '../styles/joyrush.css';

/**
 * "Sacred books for every home" — Jivadaya content in the original section markup.
 * Static markup, one scoped GSAP context for its animations, no React state (nothing here ever re-renders).
 */

// [label, data-x, data-y, data-r] — the original alternates the cloud parallax direction
const CLOUDS: { label: string; x: string; r: string }[] = [
  { label: 'Gita Daan\nfor families,\nschools & libraries', x: '50', r: '-5deg' },
  { label: 'Bhagavatam\nsets in 12\nlanguages', x: '-50', r: '5deg' },
  { label: 'Tula Daan\nbook weighment\nyajna', x: '50', r: '-5deg' },
  { label: 'Nitya Seva\nfrom ₹16\na day', x: '-50', r: '5deg' },
  { label: 'Daily Sankirtan\nin metro\nhubs', x: '50', r: '-5deg' },
  { label: '80G tax\nexemption on\nevery gift', x: '-50', r: '5deg' },
];

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d={CTA_ARROW} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloudBg = ({ maskId }: { maskId: string }) => (
  <svg width="236" height="160" viewBox="0 0 236 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cloud-tag__bg">
    <path fillRule="evenodd" clipRule="evenodd" d={CLOUD_PATHS[0]} fill="#FBF6ED" />
    <path d={CLOUD_PATHS[1]} fill="#FBF6ED" />
    <path fillRule="evenodd" clipRule="evenodd" d={CLOUD_PATHS[2]} fill="currentColor" />
    <mask id={maskId} fill="white">
      <path d={CLOUD_PATHS[3]} />
    </mask>
    <path d={CLOUD_PATHS[4]} fill="currentColor" />
    <path d={CLOUD_PATHS[5]} fill="currentColor" mask={`url(#${maskId})`} />
  </svg>
);

const Cloud = ({ label, x, r }: { label: string; x: string; r: string }) => {
  const id = useId();
  return (
    <div className="c-cloud-tag b-benefits__cloud wild-berries" data-parallax="free" data-x={x} data-y="50" data-r={r}>
      <CloudBg maskId={`jr-cloud-${id.replace(/:/g, '')}`} />
      <span className="c-cloud-tag__label fedro-sb">{label}</span>
    </div>
  );
};

const Product = ({ cls, src, w, h }: { cls: string; src: string; w: number; h: number }) => (
  <figure className={`b-benefits__product ${cls}`}>
    <picture style={{ ['--aspect' as string]: `${(h / w) * 100}%` }}>
      <img src={src} alt="" width={w} height={h} loading="lazy" decoding="async" />
    </picture>
  </figure>
);

export const JoyRushBenefits: React.FC = memo(() => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cleanup: (() => void) | null = null;
    let cancelled = false;
    // the original starts its animations once fonts are ready (text splitting depends on final metrics)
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
      <section className="b-benefits bg-mood-milk">
        <div className="wrapper wild-berries">
          <h2 className="b-benefits__heading upper fedro-sb center" data-anim="reveal">
            sacred books
            <br />
            for every home
          </h2>
          <p className="b-benefits__subhead upper montreal-b center" data-anim="text">
            distributing the compassion
            <br /> of Lord Chaitanya to all,
            <br /> one book at a time.
          </p>
          <a className="c-cta b-benefits__cta c-cta--primary false">
            <span className="c-cta__label montreal-b upper bg-mood-milk">learn more</span>
            <span className="c-cta__arrows bg-mood-milk">
              <ArrowIcon />
              <ArrowIcon />
            </span>
          </a>
        </div>
        <div className="b-benefits__clouds">
          {CLOUDS.map((c) => (
            <Cloud key={c.label} {...c} />
          ))}
        </div>
        <div
          className="b-benefits__products"
          data-anim="y"
          data-from="100%"
          data-scrub="true"
          data-stagger="0.28"
          data-duration="1.6"
          data-start="top bottom"
          data-end="bottom 25%"
          data-target=".b-benefits__product"
        >
          <Product cls="b-benefits__product--anchor" src="/jivadaya-official/books-gita-english-cover.avif" w={320} h={508} />
          <Product cls="b-benefits__product--float b-benefits__product--float--rcan" src="/jivadaya-official/books-bhagavatam-english-cover.avif" w={320} h={508} />
          <Product cls="b-benefits__product--float b-benefits__product--float--lgum" src="/jivadaya-official/books-caitanya-caritamrta-cover.avif" w={320} h={508} />
          <Product cls="b-benefits__product--float b-benefits__product--float--rgum" src="/jivadaya-official/books-krishna-book-cover.avif" w={320} h={508} />
        </div>
      </section>
    </div>
  );
});
JoyRushBenefits.displayName = 'JoyRushBenefits';
