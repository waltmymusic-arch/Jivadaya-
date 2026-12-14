'use client';

import React, { useState, useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X, Car, ArrowRight } from 'lucide-react';
import { VehiclePujaModal } from './VehiclePujaModal';
import { BookingRequestModal } from './BookingRequestModal';
import { useContent } from '../utils/siteContent';
import '../styles/roshan-work.css';

// Ensure GSAP plugins are registered
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

import { SELECTED_WORKS as BUILT_IN_WORKS, type WorkProject } from '../data/bookings';
export type { WorkProject };
// Image Gallery inside each project card
const ImageGallery = memo(({ images, isHovered, index }: { images: string[]; isHovered: boolean; index: number }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    let timer: NodeJS.Timeout;
    let interval: NodeJS.Timeout;

    const startInterval = () => {
      interval = setInterval(() => {
        setActiveIdx((prev) => (prev + 1) % images.length);
      }, isHovered ? 2000 : 1000);
    };

    if (isHovered) {
      timer = setTimeout(() => {
        setActiveIdx((prev) => (prev + 1) % images.length);
        startInterval();
      }, 2000 * index);
    } else {
      startInterval();
    }

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [images, isHovered, index]);

  return (
    <>
      {images.map((img, r) => (
        <img
          key={img + r}
          src={img}
          alt="work image"
          className="work-image"
          style={{
            position: 'absolute',
            height: '100%',
            width: '100%',
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            opacity: r === activeIdx ? 1 : 0,
            transition: 'opacity 0.4s ease',
            objectFit: 'cover',
            willChange: 'opacity',
          }}
        />
      ))}
    </>
  );
});
ImageGallery.displayName = 'ImageGallery';

// Individual Work Item Card
const WorkItem = memo(({ item, index, onClick }: { item: WorkProject; index: number; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="work-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="work-img-wrapper" onClick={onClick} style={{ cursor: 'pointer' }}>
        <div className="work-img-wrapper-2">
          <ImageGallery images={item.image} isHovered={isHovered} index={index} />
        </div>
        <div className="bg-img-overlay" />
        <img
          className="bg-image"
          src={item.bgMediaUrl}
          alt={item.title}
          style={{
            position: 'absolute',
            height: '100%',
            width: '100%',
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            objectFit: 'cover',
          }}
        />
      </div>
      <div className="work-info-wrapper">
        <div className="work-title" onClick={onClick} style={{ cursor: 'pointer' }}>
          <h2 className="title">{item.title}</h2>
          <span className="bracket-button">[Open]</span>
        </div>
        <div className="work-detail">
          <label className="tag text-small">{item.tags}</label>
          <label className="role text-small">Service: {item.role}</label>
        </div>
      </div>
    </div>
  );
});
WorkItem.displayName = 'WorkItem';

// Work Details Modal
const WorkModal: React.FC<{
  selectedWorkIndex: number;
  workList: WorkProject[];
  onClose: () => void;
  onIndexChange: (index: number) => void;
  onOpenVehiclePuja?: () => void;
  onBookOther?: (service: string) => void;
}> = ({ selectedWorkIndex, workList, onClose, onIndexChange, onOpenVehiclePuja, onBookOther }) => {
  const [active, setActive] = useState(false);
  const u = workList[selectedWorkIndex];
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  useEffect(() => {
    setCurrentImgIdx(0);
  }, [selectedWorkIndex]);

  useEffect(() => {
    if (!u || u.image.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImgIdx((prev) => (prev + 1) % u.image.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [u]);

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 10);
    document.body.style.overflow = 'hidden';
    const lenis = (window as any).__lenis;
    if (lenis) lenis.stop();

    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    };
  }, []);

  const handleClose = () => {
    setActive(false);
    setTimeout(onClose, 300);
  };

  if (!u) return null;

  return (
    <div
      className={`work-modal ${active ? 'active' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="work-modal-wrapper">
        {/* Left Side: Image Gallery & Close */}
        <div className="work-modal-content-left">
          <div className="work-image-wrapper">
            {u.image.map((img, r) => (
              <img
                key={img}
                src={img}
                alt="project image"
                style={{
                  position: 'absolute',
                  height: '100%',
                  width: '100%',
                  left: 0,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  opacity: r === currentImgIdx ? 1 : 0,
                  transition: 'opacity 0.4s ease',
                  objectFit: 'cover',
                }}
              />
            ))}
          </div>          <div className="work-bg-image-wrapper">
            <img
              src={u.bgMediaUrl}
              alt="project bg"
              style={{
                position: 'absolute',
                height: '100%',
                width: '100%',
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: 'cover',
              }}
            />
          </div>
          <div className="black-overlay" />

          <button
            type="button"
            className="close-btn"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>        {/* Right Side: Details & Link */}
        <div className="work-modal-content-right">
          <div className="top-content">
            <div className="wm-eyebrow">{u.role}</div>
            <div className="wm-title">{u.title}</div>
            <div className="wm-rule" />
            <div className="wm-desc">{u.description}</div>            <div className="wm-chips">
              {String(u.tags || '')
                .split(/[,/•·|]/)
                .map((t) => t.trim())
                .filter(Boolean)
                .map((t) => (
                  <span key={t} className="wm-chip">{t}</span>
                ))}
            </div>
            <div className="wm-actions">
              <button
                type="button"
                className="wm-cta"
                onClick={() => {
                  onClose();
                  if (u.type === 'Puja') onOpenVehiclePuja?.();
                  else onBookOther?.(u.title);
                }}
              >
                <span>Book now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bottom-content">
            <div className="wm-counter">
              {String(selectedWorkIndex + 1).padStart(2, '0')} <span>/ {String(workList.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RoshanWorkSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const selectedWorkRef = useRef<HTMLDivElement>(null);
  const [modalWorkIndex, setModalWorkIndex] = useState<number | null>(null);
  const [isVehiclePujaModalOpen, setIsVehiclePujaModalOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | null>(null);
  const SELECTED_WORKS = useContent<WorkProject>('bookings', BUILT_IN_WORKS);

  // Hero Split-Text & Staggered Reveal Animation (Exact mechanics from Roshan Sahu)
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const headings = heroEl.querySelectorAll<HTMLElement>('.hero-heading');

    const allWordChars: HTMLElement[][] = [];

    headings.forEach((heading) => {
      const rawText = heading.getAttribute('data-original-text') || heading.textContent || '';
      heading.setAttribute('data-original-text', rawText);
      heading.setAttribute('aria-label', rawText.trim());

      const words = rawText.trim().split(/\s+/);
      heading.innerHTML = '';

      words.forEach((word, wIdx) => {
        const wordDiv = document.createElement('div');
        wordDiv.setAttribute('aria-hidden', 'true');
        wordDiv.setAttribute('aria-label', word);
        wordDiv.style.position = 'relative';
        wordDiv.style.display = 'inline-block';
        wordDiv.style.verticalAlign = 'baseline';

        const charsForThisWord: HTMLElement[] = [];

        for (const char of word) {
          const charDiv = document.createElement('div');
          charDiv.setAttribute('aria-hidden', 'true');
          charDiv.textContent = char;
          charDiv.style.position = 'relative';
          charDiv.style.display = 'inline-block';
          charDiv.style.willChange = 'transform';
          wordDiv.appendChild(charDiv);
          charsForThisWord.push(charDiv);
        }

        allWordChars.push(charsForThisWord);
        heading.appendChild(wordDiv);

        if (wIdx < words.length - 1) {
          const spaceNode = document.createTextNode(' ');
          heading.appendChild(spaceNode);
        }
      });
    });

    gsap.set(headings, { opacity: 1 });

    // Staggered characters reveal for each word
    allWordChars.forEach((wordChars) => {
      gsap.set(wordChars, { yPercent: 140 });
      gsap.to(wordChars, {
        yPercent: 0,
        duration: 1,
        stagger: 0.04,
        ease: 'power4.out',
      });
    });
  }, []);

  // GSAP Parallax & Expanding Card Physics for Selected Work
  useEffect(() => {
    const heroEl = heroRef.current;
    const workSec = selectedWorkRef.current;
    if (!heroEl || !workSec) return;

    const mm = gsap.matchMedia();

    // 1. Hero Pinning & Overlay Curtain Scroll
    // Pins heroEl so .work-scroll-section slides UP and OVERLAYS it exactly like in the OG site
    mm.add('(min-width: 1025px)', () => {
      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        endTrigger: '.work-scroll-section',
        end: 'top top',
        pin: true,
        pinSpacing: false,
      });

      const heroHeadingEl = heroEl.querySelector('.hero-content');
      if (heroHeadingEl) {
        gsap.to(heroHeadingEl, {
          y: -140,
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-scroll-section',
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        });
      }
    });

    mm.add('(max-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        endTrigger: '.work-scroll-section',
        end: 'top top',
        pin: true,
        pinSpacing: false,
      });

      const heroHeadingEl = heroEl.querySelector('.hero-content');
      if (heroHeadingEl) {
        gsap.to(heroHeadingEl, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-scroll-section',
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        });
      }
    });

    // 2. Exact Card Expansion Formula for Selected Works
    const buildCardTimeline = (
      initH: number,
      maxH: number,
      initW: number,
      maxW: number,
      isDesktop: boolean,
      gapOffset = 0
    ) => {
      const count = SELECTED_WORKS.length;
      gsap.set(workSec, {
        height: `${count * (maxH + gapOffset)}svh`,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: workSec,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      interface CardTiming {
        hStart: number;
        hEnd: number;
        infoFadeStart: number;
        wGrowEnd: number;
        wShrinkStart: number;
        wShrinkEnd: number;
      }

      const timings: CardTiming[] = [];

      for (let i = 0; i < count; i++) {
        const hCalc = (idx: number, t: number) => {
          const timing = timings[idx];
          if (!timing) return initH + gapOffset;
          return t <= timing.hStart
            ? initH + gapOffset
            : t >= timing.hEnd
            ? maxH + gapOffset
            : initH + gapOffset + ((maxH - initH) * (t - timing.hStart)) / (timing.hEnd - timing.hStart);
        };

        const totalHAt = (t: number) => {
          let sum = 0;
          for (let a = 0; a < i; a++) sum += hCalc(a, t);
          return 100 - t + sum;
        };

        const bSearch = (fn: (x: number) => number, target: number) => {
          let low = 0;
          let high = 3000;
          for (let step = 0; step < 50; step++) {
            const mid = (low + high) / 2;
            if (fn(mid) > target) low = mid;
            else high = mid;
          }
          return (low + high) / 2;
        };

        const hStart = bSearch(totalHAt, 100);
        const hEnd = bSearch(totalHAt, 10);
        const infoFadeStart = bSearch(totalHAt, 70);

        timings.push({
          hStart,
          hEnd,
          infoFadeStart,
          wGrowEnd: 0,
          wShrinkStart: 0,
          wShrinkEnd: 0,
        });

        let wGrowEnd = 0;
        let wShrinkStart = 0;
        let wShrinkEnd = 0;

        if (isDesktop) {
          const midFn = (t: number) => totalHAt(t) + hCalc(i, t) / 2;
          wGrowEnd = bSearch(midFn, 55);
          wShrinkStart = bSearch(midFn, 45);
          wShrinkEnd = bSearch((t: number) => totalHAt(t) + hCalc(i, t), 0);
        }

        timings[i] = {
          ...timings[i],
          wGrowEnd,
          wShrinkStart,
          wShrinkEnd,
        };
      }

      const imgWrappers = gsap.utils.toArray<HTMLElement>('.work-img-wrapper', workSec);
      const infoWrappers = gsap.utils.toArray<HTMLElement>('.work-info-wrapper', workSec);

      imgWrappers.forEach((el, idx) => {
        if (!el) return;
        const n = timings[idx];
        const u = infoWrappers[idx];

        tl.fromTo(
          el,
          { height: `${initH}svh` },
          { height: `${maxH}svh`, ease: 'none', duration: n.hEnd - n.hStart },
          n.hStart
        );

        if (u) {
          tl.fromTo(
            u,
            { opacity: 0 },
            { opacity: 1, ease: 'none', duration: 20 },
            n.infoFadeStart
          );
        }

        if (isDesktop) {
          tl.fromTo(
            el,
            { width: `${initW}vw` },
            { width: `${maxW}vw`, ease: 'none', duration: n.wGrowEnd - n.hStart },
            n.hStart
          );
          tl.fromTo(
            el,
            { width: `${maxW}vw` },
            { width: `${initW}vw`, ease: 'none', duration: n.wShrinkEnd - n.wShrinkStart, immediateRender: false },
            n.wShrinkStart
          );
        } else {
          gsap.set(el, { width: `${initW}%` });
        }
      });

      tl.to({}, { duration: 0.01 }, count * (maxH + gapOffset) + 100);
      return tl;
    };

    mm.add('(min-width: 1025px)', () => {
      buildCardTimeline(28, 72, 48, 60, true, 0);
    });

    mm.add('(max-width: 1024px)', () => {
      buildCardTimeline(25, 50, 100, 100, false, 20);
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div className="roshan-experience-root bg-[#FAF5EB] text-black font-['Jost',sans-serif] relative select-none">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION: "ENGINEERING IMMERSIVE WEB EXPERIENCES"
          ───────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="home-hero-section is-mouse-device relative w-full h-screen min-h-[580px] flex flex-col justify-end items-center px-6 sm:px-12 z-0 overflow-hidden"
      >
        {/* Main Hero Big Heading Content - Positioned towards bottom like OG website */}
        <div className="hero-content container mx-auto !justify-end !items-center !h-full pb-10 sm:pb-16 lg:pb-20 flex flex-col">
          <div className="hero-big-heading text-center flex flex-col items-center justify-center w-full mt-auto mb-2">
            {/* Desktop Headline */}
            <div className="hidden lg:flex flex-col items-center justify-center text-center w-full">
              {/* Row 1: Auspicious Puja */}
              <div className="overflow-hidden pb-4 -mb-3 px-4">
                <h1
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(3.6rem, 7.5vw, 8.2rem)',
                    fontWeight: 700,
                    textTransform: 'none',
                    lineHeight: 1.15,
                    paddingBottom: '0.35em',
                    marginBottom: '-0.3em',
                    paddingLeft: '0.15em',
                    paddingRight: '0.25em',
                  }}
                  className="hero-heading font-serif font-bold tracking-tight text-[#2E1F14] text-center whitespace-nowrap"
                >
                  Auspicious Puja
                </h1>
              </div>              {/* Row 2: Ampersand (&) In Between */}
              <div className="overflow-hidden pb-2 -mb-2 px-4 flex items-center justify-center -my-1">
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2.4rem, 4.5vw, 4.8rem)',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    textTransform: 'none',
                    lineHeight: 1,
                    paddingBottom: '0.25em',
                    marginBottom: '-0.2em',
                    paddingLeft: '0.15em',
                    paddingRight: '0.15em',
                  }}
                  className="hero-heading font-serif italic font-normal text-[#2E1F14] text-center"
                >
                  &amp;
                </span>
              </div>              {/* Row 3: Bhagavatam Sthapanam (Exact Same Size as Auspicious Puja) */}
              <div className="overflow-hidden pb-4 -mb-3 px-4">
                <h1
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(3.6rem, 7.5vw, 8.2rem)',
                    fontWeight: 700,
                    textTransform: 'none',
                    lineHeight: 1.15,
                    paddingBottom: '0.35em',
                    marginBottom: '-0.3em',
                    paddingLeft: '0.15em',
                    paddingRight: '0.25em',
                  }}
                  className="hero-heading font-serif font-bold tracking-tight text-[#2E1F14] text-center whitespace-nowrap"
                >
                  Bhagavatam Sthapanam
                </h1>
              </div>
            </div>            {/* Mobile Headline */}
            <div className="lg:hidden flex flex-col items-center justify-center text-center w-full">
              {/* Row 1: Auspicious Puja */}
              <div className="overflow-hidden pb-3 -mb-2 px-3">
                <h1
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2.4rem, 9.5vw, 4.4rem)',
                    fontWeight: 700,
                    textTransform: 'none',
                    lineHeight: 1.15,
                    paddingBottom: '0.35em',
                    marginBottom: '-0.3em',
                    paddingLeft: '0.15em',
                    paddingRight: '0.25em',
                  }}
                  className="hero-heading font-serif font-bold tracking-tight text-[#2E1F14] text-center"
                >
                  Auspicious Puja
                </h1>
              </div>              {/* Row 2: Ampersand (&) In Between */}
              <div className="overflow-hidden pb-2 -mb-2 px-2 flex items-center justify-center -my-0.5">
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(1.8rem, 6.5vw, 3rem)',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    textTransform: 'none',
                    lineHeight: 1,
                    paddingBottom: '0.25em',
                    marginBottom: '-0.2em',
                    paddingLeft: '0.1em',
                    paddingRight: '0.1em',
                  }}
                  className="hero-heading font-serif italic font-normal text-[#2E1F14] text-center"
                >
                  &amp;
                </span>
              </div>              {/* Row 3: Bhagavatam Sthapanam (Exact Same Size as Auspicious Puja) */}
              <div className="overflow-hidden pb-3 -mb-2 px-3">
                <h1
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2.4rem, 9.5vw, 4.4rem)',
                    fontWeight: 700,
                    textTransform: 'none',
                    lineHeight: 1.15,
                    paddingBottom: '0.35em',
                    marginBottom: '-0.3em',
                    paddingLeft: '0.15em',
                    paddingRight: '0.25em',
                  }}
                  className="hero-heading font-serif font-bold tracking-tight text-[#2E1F14] text-center"
                >
                  Bhagavatam Sthapanam
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. SELECTED WORK SECTION (PINNED GSAP EXPANDING PROJECTS)
          ───────────────────────────────────────────────────────────── */}
      <div className="work-scroll-section relative z-30 bg-[#050505]">
        <div className="blank-section-gap h-12 sm:h-20 bg-[#050505]" />
        <section className="selected-work relative bg-[#050505]" ref={selectedWorkRef}>
          {SELECTED_WORKS.map((work, idx) => (
            <WorkItem
              key={work.id}
              item={work}
              index={idx}
              onClick={() => setModalWorkIndex(idx)}
            />
          ))}

          {/* Interactive Modal */}
          {modalWorkIndex !== null && (
            <WorkModal
              selectedWorkIndex={modalWorkIndex}
              workList={SELECTED_WORKS}
              onClose={() => setModalWorkIndex(null)}
              onIndexChange={(newIdx) => setModalWorkIndex(newIdx)}
              onOpenVehiclePuja={() => setIsVehiclePujaModalOpen(true)}
              onBookOther={(svc) => setBookingService(svc)}
            />
          )}
        </section>
      </div>      <BookingRequestModal service={bookingService} onClose={() => setBookingService(null)} />

      {/* Separate Dedicated Vehicle Puja Form Page Modal */}
      <VehiclePujaModal
        isOpen={isVehiclePujaModalOpen}
        onClose={() => setIsVehiclePujaModalOpen(false)}
      />
    </div>
  );
};

export default RoshanWorkSection;