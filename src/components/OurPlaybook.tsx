'use client';

import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ArrowLeft } from 'lucide-react';
import {
  PLAYBOOK_STEPS,
  PLAYBOOK_FILM,
  DESKTOP_RINGS,
  MOBILE_RINGS,
  type PlaybookMedia,
} from '../data/playbook';
import '../styles/playbook.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const EASE = 'power2.inOut';
const MOBILE_QUERY = '(max-width: 1199px)'; // the reference switches layout below 1200px

/* ------------------------------------------------------------------ active-step store
   The active step changes ~6 times per pass. It lives outside React state so the heavy tree never
   re-renders; only the tiny stepper SVGs subscribe to it. */
type Listener = (i: number | null) => void;
function createActiveStore() {
  let value: number | null = null;
  const subs = new Set<Listener>();
  return {
    get: () => value,
    set(v: number | null) {
      if (v === value) return;
      value = v;
      subs.forEach((f) => f(v));
    },
    subscribe(f: Listener) {
      subs.add(f);
      return () => {
        subs.delete(f);
      };
    },
  };
}
type ActiveStore = ReturnType<typeof createActiveStore>;

/* ------------------------------------------------------------------ stepper */
const DESKTOP_PATHS = DESKTOP_RINGS.map((r, i) => ({
  d: i === 0 ? r.ring : `${r.ring} ${DESKTOP_RINGS[i - 1].ring}`,
  number: r.number,
}));

interface StepperProps {
  store: ActiveStore;
  variant: 'desktop' | 'mobile';
  onSelect?: (i: number) => void;
  className?: string;
}

const Stepper = memo(function Stepper({ store, variant, onSelect, className }: StepperProps) {
  const [active, setActive] = useState<number | null>(store.get());
  useEffect(() => {
    setActive(store.get());
    return store.subscribe(setActive);
  }, [store]);

  const interactive = !!onSelect;
  const btn = (i: number) =>
    interactive
      ? {
          role: 'button' as const,
          tabIndex: 0,
          'aria-label': `Step ${i + 1}`,
          'aria-pressed': active === i,
          onClick: () => onSelect?.(i),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect?.(i);
            }
          },
        }
      : {};
  const cls = (i: number) => `pb-step${interactive ? ' pb-step--btn' : ''}${active === i ? ' is-active' : ''}`;

  return (
    <div className={`pb-stepper ${className ?? ''}`}>
      {variant === 'desktop' ? (
        <svg viewBox="0 0 59 157" xmlns="http://www.w3.org/2000/svg" aria-hidden={interactive ? undefined : true}>
          {DESKTOP_PATHS.map((p, i) => (
            <g key={i} className={cls(i)} {...btn(i)}>
              <path d={p.d} fillRule="evenodd" strokeWidth={1.10047} className="pb-ring" />
              <path d={p.number} className="pb-num" />
            </g>
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 156.95 57.91" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {MOBILE_RINGS.map((r, i) => (
            <g key={i} className={cls(i)}>
              {r.type === 'ellipse' ? (
                <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry} className="pb-ring" />
              ) : (
                <path d={r.d} className="pb-ring" />
              )}
              <path d={r.number} className="pb-num" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
});

/* ------------------------------------------------------------------ media */
interface MediaProps {
  m: PlaybookMedia;
  alt?: string;
  fill?: boolean; // fill the parent box (hero layers)
  bump?: boolean; // reference scales filmstrip videos 1.1
  layer?: number; // desktop hero layer index (drives play/pause)
  eager?: boolean;
}

const Media = memo(function Media({ m, alt = '', fill, bump, layer, eager }: MediaProps) {
  if (m.kind === 'img') {
    return (
      <img
        className="pb-img"
        src={m.src}
        alt={alt}
        width={m.w}
        height={m.h}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={fill ? undefined : { aspectRatio: `${m.w} / ${m.h}` }}
      />
    );
  }
  return (
    <div
      className={`pb-vid${bump ? ' pb-vid--bump' : ''}`}
      style={fill ? undefined : { aspectRatio: `${m.w} / ${m.h}` }}
    >
      <video
        src={m.src}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        data-pb-video=""
        data-layer={layer}
      />
    </div>
  );
});

const play = (v: HTMLVideoElement) => {
  if (v.paused) v.play()?.catch(() => {});
};
const pause = (v: HTMLVideoElement) => {
  if (!v.paused) v.pause();
};

/* ------------------------------------------------------------------ section */
export const OurPlaybook: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<'desktop' | 'mobile' | null>(null);
  const [store] = useState(createActiveStore);

  // Layout decision (below 1200px the reference swaps to the stacked layout). Only re-renders on a crossing.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => setMode(mq.matches ? 'mobile' : 'desktop');
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const goTo = useCallback((i: number) => {
    const row = rootRef.current?.querySelectorAll<HTMLElement>('.pb-row')[i];
    if (!row) return;
    const lenis = (window as any).__lenis;
    if (lenis && typeof lenis.scrollTo === 'function') lenis.scrollTo(row, { duration: 1.2 });
    else row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  /* ---------------------------------------------------------------- shared helpers */
  useEffect(() => {
    // preload videos only when the section approaches the viewport
    const root = rootRef.current;
    if (!root || !mode) return;
    const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-pb-video]'));
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        videos.forEach((v) => {
          v.preload = 'metadata';
        });
        near.disconnect();
      },
      { rootMargin: '150% 0px' }
    );
    near.observe(root);
    return () => near.disconnect();
  }, [mode]);

  /* ---------------------------------------------------------------- desktop motion */
  useEffect(() => {
    if (mode !== 'desktop') return;
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // pin the stage just under Jivadaya's fixed header
    const nav = document.querySelector<HTMLElement>('.jd-nav-bar');
    if (nav) root.style.setProperty('--pb-nav', `${Math.round(nav.getBoundingClientRect().height)}px`);
    const grid = root.querySelector<HTMLElement>('.pb-grid')!;
    const layers = Array.from(root.querySelectorAll<HTMLElement>('.pb-layer'));
    const inners = Array.from(root.querySelectorAll<HTMLElement>('.pb-layer-inner'));
    const rows = Array.from(root.querySelectorAll<HTMLElement>('.pb-row'));
    const titles = rows.map((r) => r.querySelector<HTMLElement>('.pb-h2')!);
    const bodies = rows.map((r) => r.querySelector<HTMLElement>('.pb-b1')!);
    const points = rows.map((r) => r.querySelector<HTMLElement>('.pb-point')!);
    const track = root.querySelector<HTMLElement>('.pb-film-track');
    const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-pb-video]'));

    const titleSplits: (SplitText | null)[] = [];
    const bodySplits: (SplitText | null)[] = [];
    const revealed = new Set<number>();
    let last = 0;
    let inView = false;
    const dur = reduce ? 0 : 0.45;

    const syncVideos = () => {
      const a = store.get() ?? 0;
      videos.forEach((v) => {
        const layer = v.dataset.layer;
        if (layer === undefined || layer === '') {
          inView ? play(v) : pause(v); // filmstrip
        } else {
          const l = Number(layer);
          inView && (l === a || l === a - 1) ? play(v) : pause(v);
          if (l === a + 1) v.preload = 'auto'; // warm the next layer
        }
      });
    };

    let ctx: gsap.Context | null = null;
    const run = (fn: () => void) => (ctx ? ctx.add(fn) : fn());
    ctx = gsap.context(() => {
      layers.forEach((l, i) => gsap.set(l, { clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)' }));
      inners.forEach((el) => gsap.set(el, { scale: 1.1 }));

      if (!reduce) {
        const unmask = (s: SplitText) => {
          s.masks?.forEach((m) => ((m as HTMLElement).style.overflowX = 'visible'));
        };
        rows.forEach((_, i) => {
          const ts = SplitText.create(titles[i], { type: 'words', mask: 'words' });
          unmask(ts);
          titleSplits[i] = ts;
          gsap.set(ts.words, { yPercent: 120 });
          const bs = SplitText.create(bodies[i], { type: 'words', mask: 'words', aria: 'none' });
          unmask(bs);
          bodySplits[i] = bs;
          gsap.set(bs.words, { yPercent: 120 });
        });
      }

      const activate = (i: number) => {
        const prev = last;
        last = i;
        store.set(i);

        if (i !== prev) {
          run(() => {
            if (i > prev) {
              for (let t = prev + 1; t <= i; t++) {
                gsap.to(layers[t], { clipPath: 'inset(0% 0% 0% 0%)', duration: dur, ease: EASE });
                gsap.to(inners[t - 1], { scale: 1, duration: dur, ease: EASE });
              }
            } else {
              for (let t = prev; t > i; t--) {
                gsap.to(layers[t], { clipPath: 'inset(0% 100% 0% 0%)', duration: dur, ease: EASE });
                gsap.to(inners[t - 1], { scale: 1.1, duration: dur, ease: EASE });
              }
            }
          });
        }

        if (!revealed.has(i)) {
          revealed.add(i);
          run(() => {
            const ts = titleSplits[i];
            if (ts) gsap.to(ts.words, { yPercent: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
            const bs = bodySplits[i];
            if (bs) gsap.to(bs.words, { yPercent: 0, duration: 0.5, delay: 0.5, stagger: 0.015, ease: 'power3.out' });
          });
        }
        syncVideos();
      };

      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => activate(i),
          onEnterBack: () => activate(i),
        });
      });

      // Lock each row to the centre of the screen: when scrolling settles, glide to the nearest row.
      // Active only between the first and last row, so the page above/below scrolls normally.
      if (!reduce && rows.length > 1) {
        const rowScroll = (i: number) => {
          const r = rows[i].getBoundingClientRect();
          return r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
        };
        ScrollTrigger.create({
          start: () => rowScroll(0),
          end: () => rowScroll(rows.length - 1),
          invalidateOnRefresh: true,
          snap: {
            snapTo: (value: number, self?: ScrollTrigger) => {
              if (!self) return value;
              const span = self.end - self.start;
              if (span <= 0) return value;
              const pts = rows.map((_, i) => (rowScroll(i) - self.start) / span);
              return gsap.utils.snap(pts, value);
            },
            duration: { min: 0.25, max: 0.7 },
            delay: 0.1,
            ease: 'power2.inOut',
          },
        });
      }

      // right-hand filmstrip scrubs down the whole section
      if (track && !reduce) {
        gsap.fromTo(
          track,
          { yPercent: -100 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom bottom+=100', scrub: 1 },
          }
        );
      }
    }, root);

    // "E.g." line fades up once, like the reference's in-view fadeUp (-100px margin, 700ms, 500ms delay)
    const pointIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          pointIO.unobserve(e.target);
          setTimeout(() => e.target.classList.add('is-in'), 10);
        });
      },
      { rootMargin: '-100px' }
    );
    points.forEach((p) => p && pointIO.observe(p));

    const viewIO = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        syncVideos();
      },
      { rootMargin: '0px' }
    );
    viewIO.observe(grid);

    return () => {
      pointIO.disconnect();
      viewIO.disconnect();
      ctx?.revert();
      titleSplits.forEach((s) => s?.revert());
      bodySplits.forEach((s) => s?.revert());
      videos.forEach(pause);
      store.set(null);
    };
  }, [mode, store]);

  /* ---------------------------------------------------------------- mobile motion */
  useEffect(() => {
    if (mode !== 'mobile') return;
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const steps = Array.from(root.querySelectorAll<HTMLElement>('.pb-m-step'));
    const titleSplits: (SplitText | null)[] = [];
    const bodySplits: (SplitText | null)[] = [];
    const revealed = new Set<number>();

    let ctx: gsap.Context | null = null;
    const run = (fn: () => void) => (ctx ? ctx.add(fn) : fn());
    ctx = gsap.context(() => {
      if (!reduce) {
        const unmask = (s: SplitText) => {
          s.masks?.forEach((m) => ((m as HTMLElement).style.overflowX = 'visible'));
        };
        steps.forEach((step, i) => {
          const ts = SplitText.create(step.querySelector<HTMLElement>('.pb-h2')!, { type: 'words', mask: 'words' });
          unmask(ts);
          titleSplits[i] = ts;
          gsap.set(ts.words, { yPercent: 120 });
          const bs = SplitText.create(step.querySelector<HTMLElement>('.pb-b1')!, {
            type: 'words',
            mask: 'words',
            aria: 'none',
          });
          unmask(bs);
          bodySplits[i] = bs;
          gsap.set(bs.words, { yPercent: 120 });
        });
      }

      const activate = (i: number) => {
        store.set(i);
        if (revealed.has(i)) return;
        revealed.add(i);
        run(() => {
          const ts = titleSplits[i];
          if (ts) gsap.to(ts.words, { yPercent: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
          const bs = bodySplits[i];
          if (bs) gsap.to(bs.words, { yPercent: 0, duration: 0.5, delay: 0.3, stagger: 0.015, ease: 'power3.out' });
        });
      };

      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => activate(i),
          onEnterBack: () => activate(i),
        });

        // horizontal carousel follows the scroll
        const car = step.querySelector<HTMLElement>('.pb-m-car');
        const trackEl = step.querySelector<HTMLElement>('.pb-m-track');
        if (car && trackEl && !reduce) {
          gsap.fromTo(
            trackEl,
            { xPercent: 0 },
            {
              xPercent: () => {
                const extra = trackEl.scrollWidth - car.clientWidth;
                return extra > 0 ? -((extra / trackEl.scrollWidth) * 100) : 0;
              },
              ease: 'none',
              scrollTrigger: {
                trigger: step,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, root);

    // play a step's videos only while that step is near the viewport
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          e.target.querySelectorAll<HTMLVideoElement>('video[data-pb-video]').forEach((v) => (e.isIntersecting ? play(v) : pause(v)));
        });
      },
      { rootMargin: '10% 0px' }
    );
    steps.forEach((s) => io.observe(s));

    return () => {
      io.disconnect();
      ctx?.revert();
      titleSplits.forEach((s) => s?.revert());
      bodySplits.forEach((s) => s?.revert());
      root.querySelectorAll<HTMLVideoElement>('video[data-pb-video]').forEach(pause);
      store.set(null);
    };
  }, [mode, store]);

  /* ---------------------------------------------------------------- render */
  if (!mode) {
    return <section ref={rootRef} id="our-playbook" className="pb-root pb-placeholder" aria-label="Our playbook" />;
  }

  if (mode === 'mobile') {
    return (
      <section ref={rootRef} id="our-playbook" className="pb-root" aria-label="Our playbook">
        <div className="pb-m">
          <h2 className="pb-m-px pb-h5 pb-m-title">Our playbook</h2>
          {PLAYBOOK_STEPS.map((s, i) => (
            <div key={s.number} className="pb-m-step">
              <div className="pb-m-hero">
                <Media m={s.heroMobile} alt={s.title} fill eager={i === 0} />
              </div>
              <div className="pb-m-body">
                <div className="pb-m-copy pb-m-px">
                  <div className="pb-m-top">
                    <h3 className="pb-h2">
                      {s.number}
                      <br />
                      {s.title}
                    </h3>
                    <Stepper store={store} variant="mobile" />
                  </div>
                  <p className="pb-b1">{s.body}</p>
                </div>
                <div className="pb-m-car">
                  <div className="pb-m-track">
                    {s.carousel.map((m, k) => (
                      <figure key={k} className="pb-fig">
                        <Media m={m} />
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={rootRef} id="our-playbook" className="pb-root" aria-label="Our playbook">
      <div className="pb-constrain">
        <div className="pb-grid">
          <div className="pb-stage">
            <div className="pb-heroes">
              {PLAYBOOK_STEPS.map((s, i) => (
                <div key={s.number} className="pb-layer" style={{ zIndex: i + 1 }}>
                  <div className="pb-layer-inner">
                    <Media m={s.heroDesktop} alt={s.title} fill layer={i} eager={i === 0} />
                  </div>
                </div>
              ))}
            </div>
            <div className="pb-head">
              <h2 className="pb-h5">DONATE</h2>
              <Stepper store={store} variant="desktop" onSelect={goTo} />
            </div>
            <div className="pb-film">
              <div className="pb-film-track">
                {PLAYBOOK_FILM.map((m, i) => (
                  <figure key={i} className="pb-fig">
                    <Media m={m} bump />
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {PLAYBOOK_STEPS.map((s, i) => (
            <div key={s.number} className="pb-row" style={{ gridRow: i + 1 }}>
              <div className="pb-row-inner">
                <h2 className="pb-h2">
                  {s.number}
                  <br />
                  {s.title}
                </h2>
                <p className="pb-b1">{s.body}</p>
                <div className="pb-point">
                  <ArrowLeft size={16} aria-hidden="true" />
                  <p className="pb-caption">{s.point}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
