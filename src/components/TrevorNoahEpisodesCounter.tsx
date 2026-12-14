'use client';

import React, { useEffect, useRef, useState } from 'react';

type Corner = 'tr' | 'bl' | 'br' | 'tl';

interface PeelCardConfig {
  id: string;
  srcs: string[];
  corner: Corner;
  vbW: number;
  vbH: number;
  borderRadius: number;
  curledRadius: number;
  foldRest: number;
  foldHover: number;
  className: string;
  floatDelay: string;
}

const PEEL_CARDS: PeelCardConfig[] = [
  {
    id: 'counter-1',
    srcs: ['/jivadaya-official/iskcon-nvcc-temple.jpg', '/jivadaya-official/festival-rathyatra-crowd.jpg', '/jivadaya-official/book-distribution-train-couple-01.jpg'],
    corner: 'tr',
    vbW: 600,
    vbH: 612,
    borderRadius: 20,
    curledRadius: 30,
    foldRest: 112,
    foldHover: 50,
    className:
      'z-20 w-[clamp(100px,12.5vw,185px)] top-[-7%] right-[17%] rotate-[9deg]',
    floatDelay: '0s',
  },
  {
    id: 'counter-2',
    srcs: ['/jivadaya-official/iskcon-mayapur-samadhi.jpg', '/jivadaya-official/festival-rathyatra-chariot.jpg', '/jivadaya-official/sankirtan-05.jpg'],
    corner: 'bl',
    vbW: 600,
    vbH: 600,
    borderRadius: 20,
    curledRadius: 30,
    foldRest: 112,
    foldHover: 50,
    className:
      'z-20 w-[clamp(100px,12.5vw,185px)] top-[66%] left-[-6%] -rotate-[7deg]',
    floatDelay: '-1.8s',
  },
  {
    id: 'counter-3',
    srcs: ['/jivadaya-official/iskcon-juhu.jpg', '/jivadaya-official/festival-rathyatra-deities.jpg', '/jivadaya-official/seva-orphans-gita-01.jpg'],
    corner: 'br',
    vbW: 600,
    vbH: 619,
    borderRadius: 30,
    curledRadius: 48,
    foldRest: 120,
    foldHover: 45,
    className:
      'z-20 w-[clamp(66px,7.5vw,112px)] top-[60%] right-[-14%] sm:right-[-19%] rotate-[10deg]',
    floatDelay: '-3.1s',
  },
  {
    id: 'counter-4',
    srcs: ['/jivadaya-official/iskcon-chowpatty.jpg', '/jivadaya-official/festival-kirtan-devotees.jpg', '/jivadaya-official/sankirtan-19.jpg'],
    corner: 'tl',
    vbW: 600,
    vbH: 619,
    borderRadius: 30,
    curledRadius: 48,
    foldRest: 120,
    foldHover: 45,
    className:
      'z-20 w-[clamp(66px,7.5vw,112px)] top-[-6%] left-[-14%] sm:left-[-19%] rotate-[8deg]',
    floatDelay: '-0.9s',
  },
];

const SIN45 = Math.SQRT1_2;
const SIN225 = Math.sin(Math.PI / 8);
const COS45 = Math.SQRT1_2;

/**
 * Generates exact SVG clip, curl, and shadow paths matching Trevor Noah's CardPeel (tB) class.
 */
function buildPeelPaths(
  vbW: number,
  vbH: number,
  br: number,
  cr: number,
  corner: Corner,
  fold: number
) {
  const d8h = cr * SIN225;
  const d4w = cr * COS45;
  const g = fold / SIN45;

  let foldPath = '';
  let curlPath = '';
  let shadowPath = '';

  if (corner === 'br') {
    const u = vbW - g - d8h;
    const q = vbH - g - d8h;
    foldPath = `L${vbW},${q}A${cr},${cr} 0 0,1 ${vbW - (cr - d4w)},${q + d4w}L${u + d4w},${vbH - (cr - d4w)}A${cr},${cr} 0 0,1 ${u},${vbH}`;
    curlPath =
      `M${vbW},${q}` +
      foldPath +
      `A${cr},${cr} 0 0,0 ${u + cr},${vbH - cr}L${u + cr},${q + cr + br}A${br},${br} 0 0,1 ${u + cr + br},${q + cr}L${vbW - cr},${q + cr}A${cr},${cr} 0 0,0 ${vbW},${q}`;
    shadowPath = `M${vbW - (cr - d4w)},${q + d4w}L${u + d4w},${vbH - (cr - d4w)}L${u + d4w},${q + d4w + br}A${br},${br} 0 0,1 ${u + d4w + br},${q + d4w}Z`;
  } else if (corner === 'bl') {
    const u = g + d8h;
    const q = vbH - g - d8h;
    foldPath = `L${u},${vbH}A${cr},${cr} 0 0,0 ${u - d4w},${vbH - (cr - d4w)}L${cr - d4w},${q + d4w}A${cr},${cr} 0 0,0 0,${q}`;
    curlPath = `M0,${q}A${cr},${cr} 0 0,0 ${cr - d4w},${q + d4w}L${u - d4w},${vbH - (cr - d4w)}A${cr},${cr} 0 0,0 ${u},${vbH}A${cr},${cr} 0 0,1 ${u - cr},${vbH - cr}L${u - cr},${q + cr + br}A${br},${br} 0 0,0 ${u - cr - br},${q + cr}L${cr},${q + cr}A${cr},${cr} 0 0,1 0,${q}`;
    shadowPath = `M${cr - d4w},${q + d4w}L${u - d4w},${vbH - (cr - d4w)}L${u - d4w},${q + d4w + br}A${br},${br} 0 0,0 ${u - d4w - br},${q + d4w}Z`;
  } else if (corner === 'tr') {
    const u = vbW - g - d8h;
    const q = g + d8h;
    foldPath = `A${cr},${cr} 0 0,1 ${u + d4w},${cr - d4w}L${vbW - (cr - d4w)},${q - d4w}A${cr},${cr} 0 0,1 ${vbW},${q}`;
    curlPath = `M${vbW},${q}A${cr},${cr} 0 0,0 ${vbW - (cr - d4w)},${q - d4w}L${u + d4w},${cr - d4w}A${cr},${cr} 0 0,0 ${u},0A${cr},${cr} 0 0,1 ${u + cr},${cr}L${u + cr},${q - cr - br}A${br},${br} 0 0,0 ${u + cr + br},${q - cr}L${vbW - cr},${q - cr}A${cr},${cr} 0 0,1 ${vbW},${q}`;
    shadowPath = `M${vbW - (cr - d4w)},${q - d4w}L${u + d4w},${cr - d4w}L${u + d4w},${q - d4w - br}A${br},${br} 0 0,0 ${u + d4w + br},${q - d4w}Z`;
  } else {
    const u = g + d8h;
    const q = g + d8h;
    foldPath = `A${cr},${cr} 0 0,1 ${cr - d4w},${q - d4w}L${u - d4w},${cr - d4w}A${cr},${cr} 0 0,1 ${u},0`;
    curlPath = `M0,${q}A${cr},${cr} 0 0,1 ${cr - d4w},${q - d4w}L${u - d4w},${cr - d4w}A${cr},${cr} 0 0,1 ${u},0A${cr},${cr} 0 0,0 ${u - cr},${cr}L${u - cr},${q - cr - br}A${br},${br} 0 0,1 ${u - cr - br},${q - cr}L${cr},${q - cr}A${cr},${cr} 0 0,0 0,${q}`;
    shadowPath = `M${cr - d4w},${q - d4w}L${u - d4w},${cr - d4w}L${u - d4w},${q - d4w - br}A${br},${br} 0 0,1 ${u - d4w - br},${q - d4w}Z`;
  }

  let basePath = corner === 'tl' ? `M${g + d8h},0` : `M${br},0`;

  if (corner === 'tr') {
    basePath += `L${vbW - g - d8h},0${foldPath}`;
  } else {
    basePath += `L${vbW - br},0 A${br},${br} 0 0,1 ${vbW},${br}`;
  }

  if (corner === 'br') {
    basePath += foldPath;
  } else {
    basePath += `L${vbW},${vbH - br} A${br},${br} 0 0,1 ${vbW - br},${vbH}`;
  }

  if (corner === 'bl') {
    basePath += `L${g + d8h},${vbH}${foldPath}`;
  } else {
    basePath += `L${br},${vbH} A${br},${br} 0 0,1 0,${vbH - br}`;
  }

  if (corner === 'tl') {
    basePath += `L0,${g + d8h}${foldPath}`;
  } else {
    basePath += `L0,${br} A${br},${br} 0 0,1 ${br},0`;
  }

  basePath += 'Z';
  return { basePath, curlPath, shadowPath };
}

const PeelPhotoCard: React.FC<{ card: PeelCardConfig; inView: boolean; index: number }> = ({ card, inView, index }) => {
  const [fold, setFold] = useState(card.foldRest);
  const animRef = useRef<{ raf: number | null; current: number; target: number; from: number; start: number }>({
    raf: null,
    current: card.foldRest,
    target: card.foldRest,
    from: card.foldRest,
    start: 0,
  });

  const animateFold = (nextTarget: number) => {
    const state = animRef.current;
    if (state.target === nextTarget) return;
    state.target = nextTarget;
    state.from = state.current;
    state.start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - state.start) / 420);
      const eased = 1 - Math.pow(1 - t, 4);
      state.current = state.from + (state.target - state.from) * eased;
      setFold(state.current);
      if (t < 1) {
        state.raf = requestAnimationFrame(tick);
      } else {
        state.raf = null;
      }
    };

    if (!state.raf) {
      state.raf = requestAnimationFrame(tick);
    }
  };

  useEffect(() => {
    return () => {
      if (animRef.current.raf) cancelAnimationFrame(animRef.current.raf);
    };
  }, []);

  const { basePath, curlPath, shadowPath } = buildPeelPaths(
    card.vbW,
    card.vbH,
    card.borderRadius,
    card.curledRadius,
    card.corner,
    fold
  );

  const clipId = `${card.id}-imgclip`;
  const shadowClipId = `${card.id}-shadowclip`;

  return (
    <div
      className={`absolute select-none cursor-pointer transition-opacity duration-700 ${card.className} ${
        inView ? 'opacity-100' : 'opacity-0'
      }`}
      onMouseEnter={() => animateFold(card.foldHover)}
      onMouseLeave={() => animateFold(card.foldRest)}
      style={{
        animation: `counterPhotoFloat 6s ease-in-out infinite`,
        animationDelay: card.floatDelay,
        willChange: 'transform',
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${card.vbW} ${card.vbH}`}
        shapeRendering="geometricPrecision"
        className="w-full h-auto block overflow-visible"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={basePath} fill="#1d2440" />
          </clipPath>
          <clipPath id={shadowClipId}>
            <path d={basePath} fill="#1d2440" />
          </clipPath>
        </defs>
        <path
          d={basePath}
          fill="#1d2440"
          stroke="none"
          style={{ filter: 'drop-shadow(0 12px 18px rgba(0, 0, 0, 0.38))' }}
        />
        <image
          href={card.srcs[index] ?? card.srcs[0]}
          x="0"
          y="0"
          width={card.vbW}
          height={card.vbH}
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
        <path
          d={shadowPath}
          fill="rgba(0,0,0,0.22)"
          stroke="none"
          filter="url(#cp-blur)"
          clipPath={`url(#${shadowClipId})`}
        />
        <path
          d={curlPath}
          fill={`url(#cp-curl-grad-${card.corner})`}
          stroke={`url(#cp-curl-grad-${card.corner})`}
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeOpacity="0.22"
        />
      </svg>
    </div>
  );
};

/**
 * The numbers shown one after another as the visitor keeps scrolling. The section stays pinned and each
 * new number replaces the previous one with the same count-up animation. Edit values / labels here.
 */
const STATS: { value: number; label: string; suffix?: string }[] = [
  { value: 900, suffix: '+', label: 'Centers worldwide' },
  { value: 6000, suffix: '+', label: 'Annual festivals' },
  { value: 52, suffix: 'M+', label: 'Spiritual books distributed worldwide' },
];

export const TrevorNoahEpisodesCounter: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [statIndex, setStatIndex] = useState(0); // which stat the scroll position asks for
  const [shownIndex, setShownIndex] = useState(0); // which stat is actually on screen (changes after the exit animation)
  // 'in' = settled, 'out' = leaving (slides up and fades), 'pre' = new copy waiting just below, ready to come in
  const [stage, setStage] = useState<'in' | 'out' | 'pre'>('in');
  const [digits, setDigits] = useState<string[]>(['0', '0', '0']);
  const [spreadProgress, setSpreadProgress] = useState(0); // 0 = spread/tilted, 1 = settled
  const [countDone, setCountDone] = useState(false); // current stat finished counting up
  // true until the last stat has fully come in and counted - the page can't scroll past the pin before that
  const lockRef = useRef(true);
  const swapTimer = useRef<number>(0);
  // scrolling back up: hold the page at the start of the pin until we have stepped all the way back to the first stat
  const upLockRef = useRef(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // While the section is pinned, scrolling further steps through STATS (one step per equal slice of the pin).
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = outer.getBoundingClientRect();
      const y = window.scrollY;
      const goingUp = y < lastYRef.current;
      lastYRef.current = y;
      // Upward lock: leaving the top of the pin while an earlier stat still has to come back -> stay at the pin start.
      if (upLockRef.current && goingUp && rect.top > 1 && rect.bottom > window.innerHeight) {
        window.scrollBy(0, rect.top);
        setStatIndex(0);
        return;
      }
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      // Screen lock: until every number has come in and finished counting, hold the page at the end of the pin.
      if (lockRef.current && rect.bottom < window.innerHeight - 1 && rect.top < 0) {
        window.scrollBy(0, rect.bottom - window.innerHeight);
        const r2 = outer.getBoundingClientRect();
        const p2 = Math.min(0.9999, Math.max(0, -r2.top / Math.max(1, r2.height - window.innerHeight)));
        setStatIndex(Math.min(STATS.length - 1, Math.floor(p2 * STATS.length)));
        return;
      }
      const p = Math.min(0.9999, Math.max(0, -rect.top / scrollable));
      setStatIndex(Math.min(STATS.length - 1, Math.floor(p * STATS.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // When the scroll asks for another stat: the whole section leaves (slides up + fades), then a fresh copy
  // is put just below, switched to the new stat, and comes in with the full entrance animation again.
  useEffect(() => {
    if (statIndex === shownIndex) return;
    // only move on once the current stat has fully come in and finished counting, and then one stat at a time
    if (stage !== 'in' || !countDone) return;
    const next = shownIndex + (statIndex > shownIndex ? 1 : -1);
    setStage('out');
    // not cleared on re-run (setStage('out') re-runs this effect); cleared on unmount below
    swapTimer.current = window.setTimeout(() => {
      setCountDone(false);
      setShownIndex(next);
      setDigits(Array(String(STATS[next].value).length).fill('0'));
      setSpreadProgress(0);
      setStage('pre');
    }, 520);
  }, [statIndex, shownIndex, stage, countDone]);
  useEffect(() => () => window.clearTimeout(swapTimer.current), []);

  // 'pre' (new copy parked below, no transition) -> 'in' two frames later so the entrance transition runs.
  useEffect(() => {
    if (stage !== 'pre') return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setStage('in'));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [stage]);

  // Replicate Trevor Noah's 000 -> N count-up & digit settle animation (U5 in chunk-022tjzda.js).
  // Runs again, from 000, every time a new copy of the section comes in.
  useEffect(() => {
    if (!inView || stage !== 'in') return;

    const target = STATS[shownIndex].value;
    const duration = 1800;
    const start = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // power2.out
      const eased = 1 - Math.pow(1 - t, 2);
      const val = Math.round(eased * target)
        .toString()
        .padStart(String(target).length, '0');
      setDigits(val.split(''));
      setSpreadProgress(eased);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCountDone(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, shownIndex, stage]);

  // Photos, heading and subtitle fade in once the section is in view AND the current copy has settled in.
  const visible = inView && stage === 'in';
  lockRef.current = !(shownIndex === STATS.length - 1 && stage === 'in' && countDone);
  upLockRef.current = !(shownIndex === 0 && stage === 'in');

  const outerOffset = (1 - spreadProgress) * 18;
  const outerRotate = (1 - spreadProgress) * 5;

  return (
    <div ref={outerRef} className="relative w-full" style={{ height: `${STATS.length * 100}vh` }}>
    <section
      id="trevor-episodes-counter"
      ref={sectionRef}
      className="sticky top-0 z-20 w-full overflow-hidden flex flex-col items-center justify-center py-16 sm:py-20 px-4 select-none"
      style={{
        backgroundColor: '#1d2440',
        height: '100vh',
      }}
    >
      {/* Die Grotesk D & C Bold font-face & peel SVG gradients matching original Trevor Noah site */}
      <style>{`
        @font-face {
          font-family: 'Die Grotesk D';
          src: url('/trevor-books/cdn.prod.website-files.com/69b574b7e8a1b256fc6f5504/69c3f817b73018bf7558ce73_die-grotesk-d-bold.woff2') format('woff2');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Die Grotesk C';
          src: url('/trevor-books/cdn.prod.website-files.com/69b574b7e8a1b256fc6f5504/69c3f8176db216a511bc1d1c_die-grotesk-c-bold.woff2') format('woff2');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
        @keyframes counterPhotoFloat {
          0%, 100% { transform: translate3d(0, 0px, 0); }
          50% { transform: translate3d(0, -10px, 0); }
        }
      `}</style>

      {/* Shared SVG filters & corner-curl gradients from Trevor Noah's original .peel_svg */}
      <svg width="0" height="0" className="fixed top-0 left-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter
            id="cp-blur"
            x="-80%"
            y="-80%"
            width="200%"
            height="200%"
            filterUnits="objectBoundingBox"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="linearRGB"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <linearGradient id="cp-curl-grad-br" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#1d2440" />
            <stop offset="20%" stopColor="#6A6A6A" />
            <stop offset="60%" stopColor="#E6E3E0" />
            <stop offset="80%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="cp-curl-grad-bl" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1d2440" />
            <stop offset="20%" stopColor="#6A6A6A" />
            <stop offset="60%" stopColor="#E6E3E0" />
            <stop offset="80%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="cp-curl-grad-tr" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d2440" />
            <stop offset="20%" stopColor="#6A6A6A" />
            <stop offset="60%" stopColor="#E6E3E0" />
            <stop offset="80%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="cp-curl-grad-tl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d2440" />
            <stop offset="20%" stopColor="#6A6A6A" />
            <stop offset="60%" stopColor="#E6E3E0" />
            <stop offset="80%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center counter stage */}
      <div
        className="relative flex flex-col items-center justify-center w-full max-w-[960px] mx-auto"
        style={{
          opacity: stage === 'in' ? 1 : 0,
          transform: stage === 'in' ? 'translateY(0)' : stage === 'out' ? 'translateY(-70px)' : 'translateY(70px)',
          transition:
            stage === 'pre' ? 'none' : stage === 'out' ? 'opacity 480ms ease-in, transform 480ms ease-in' : 'opacity 700ms ease-out, transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform, opacity',
        }}
      >
        {/* Heading above 120 */}
        <h2
          className={`mb-10 sm:mb-12 md:mb-14 text-center font-bold uppercase tracking-[0.06em] transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            fontFamily: "'Die Grotesk D', 'Die Grotesk C', Arial, sans-serif",
            fontSize: 'clamp(36px, 4.5vw, 68px)',
            lineHeight: 1,
            color: '#F9FCF4',
          }}
        >
          IMPACT OF ISKCON
        </h2>

        <div
          className="relative flex items-center justify-center font-bold leading-[0.95] tracking-normal"
          style={{
            fontFamily: "'Die Grotesk D', 'Die Grotesk C', 'Outfit', Arial, sans-serif",
            fontSize: 'clamp(160px, 24.5vw, 420px)',
            color: '#FF9BB4',
          }}
        >
          {/* 4 Floating Peel Photographs overlapping the large "120" */}
          {PEEL_CARDS.map((card) => (
            <PeelPhotoCard key={card.id} card={card} inView={visible} index={shownIndex} />
          ))}

          {/* Counter digits: first digit drifts left, last drifts right, the middle ones stay put (any digit count) */}
          {digits.map((d, i) => {
            const first = i === 0;
            const last = i === digits.length - 1;
            return (
              <span
                key={i}
                className={`relative inline-block text-center ${first || last ? 'z-10' : 'z-30'}`}
                style={
                  first
                    ? { transform: `translateX(${-outerOffset}%) rotate(${-outerRotate}deg)`, willChange: 'transform' }
                    : last
                      ? { transform: `translateX(${outerOffset}%) rotate(${outerRotate}deg)`, willChange: 'transform' }
                      : { marginInlineStart: '-0.02em', marginInlineEnd: '0.01em' }
                }
              >
                {d}
              </span>
            );
          })}
          {STATS[shownIndex].suffix && (
            <span className="relative z-10 inline-block" style={{ marginInlineStart: '0.04em' }}>
              {STATS[shownIndex].suffix}
            </span>
          )}        </div>

        {/* Subtitle underneath */}
        <div
          className={`relative z-30 ${STATS[shownIndex].label.length > 25 ? 'mt-14 sm:mt-20' : 'mt-2 sm:mt-3'} text-center font-bold tracking-[-0.02em] transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            fontFamily: "'Die Grotesk C', 'Outfit', Arial, sans-serif",
            fontSize: 'clamp(18px, 2.2vw, 32px)',
            color: '#F9FCF4',
          }}
        >
          {STATS[shownIndex].label}
        </div>
      </div>
    </section>
    </div>
  );
};
