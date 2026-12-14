'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/mandelo.css';

gsap.registerPlugin(ScrollTrigger);

interface MethodologyCard {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  svgSrc: string;
  alt: string;
  width: number;
  height: number;
}

const METHODOLOGY_CARDS: MethodologyCard[] = [
  {
    id: 'sthapanam',
    title: 'Bhagavatam Sthapanam · ₹501',
    description:
      'Invite Lord Krishna home. Our monks welcome the Srimad Bhagavatam with kirtan, aarti and prasadam.',
    bgColor: '#66c974',
    svgSrc: '/assets/images/srimad_bhagavatam_cover_1786877364274.jpg',
    alt: 'Srimad Bhagavatam installation ceremony at home',
    width: 246,
    height: 240,
  },
  {
    id: 'sankirtan-bus',
    title: 'Sankirtan Bus Booking',
    description:
      'Book a bus for your group for a day of Sankirtan: chant the Holy Names and distribute books.',
    bgColor: '#fa9cf9',
    svgSrc: '/assets/images/street_book_distribution_1785922347060.jpg',
    alt: 'Sankirtan book distribution',
    width: 246,
    height: 240,
  },
  {
    id: 'vehicle-puja',
    title: 'Vehicle Pūjā · ₹501',
    description:
      'Start every journey with blessings. Bring your new car, bike or scooter for Vedic mantras, prasadam and a free Bhagavad-gītā in your language.',
    bgColor: '#ed752f',
    svgSrc: '/assets/images/jivadaya_emblem_1785915859439.jpg',
    alt: 'Vehicle Puja blessing at ISKCON',
    width: 246,
    height: 240,
  },
];

const DESKTOP_ROTATIONS = [-5, 3, -2, 5, -3, 1];
const MOBILE_ROTATIONS = [-2, 2, -1.5];

function playElasticBounce(el: HTMLElement) {
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  if (!w || !h) return;
  const delta = 1.5 * parseFloat(getComputedStyle(el).fontSize);
  gsap
    .timeline()
    .to(el, {
      scaleX: (w + delta) / w,
      scaleY: (h - 0.33 * delta) / h,
      duration: 0.1,
      ease: 'power1.out',
    })
    .to(el, {
      scaleX: 1,
      scaleY: 1,
      duration: 1,
      ease: 'elastic.out(1, 0.3)',
    });
}

export const MandeloMethodology: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const scope = scopeRef.current;
    const grid = gridRef.current;
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => Boolean(c));
    if (!scope || !grid || cards.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const gridRect = grid.getBoundingClientRect();
      const firstCardHeight = cards[0].getBoundingClientRect().height;
      const centerX = gridRect.left + gridRect.width / 2;
      const targetY = gridRect.bottom - firstCardHeight / 2;

      const offsets = cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return {
          x: centerX - (rect.left + rect.width / 2),
          y: targetY - (rect.top + rect.height / 2),
        };
      });

      cards.forEach((card, idx) => {
        gsap.set(card, {
          x: () => offsets[idx].x,
          y: () => offsets[idx].y,
          yPercent: 28,
          rotation: () => DESKTOP_ROTATIONS[idx % DESKTOP_ROTATIONS.length],
          zIndex: cards.length - idx,
        });
      });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
      });
      tl.addLabel('start');

      cards.forEach((card) => {
        tl.to(
          card,
          {
            x: 0,
            y: 0,
            yPercent: 0,
            rotation: 0,
            duration: 0.4,
            onComplete: () => {
              const inner = card.firstElementChild as HTMLElement | null;
              if (inner) playElasticBounce(inner);
            },
          },
          '-=0.35'
        );
      });

      const st = ScrollTrigger.create({
        trigger: scope,
        start: () => 'top bottom',
        end: () => 'bottom bottom',
        animation: tl,
        scrub: true,
        invalidateOnRefresh: true,
      });

      return () => {
        st.kill();
        tl.kill();
        gsap.set(cards, { clearProps: 'all' });
      };
    });

    mm.add('(max-width: 1023px)', () => {
      const triggers: ScrollTrigger[] = [];
      const tweens: gsap.core.Tween[] = [];

      cards.forEach((card, idx) => {
        const topPx = 128 + 32 * idx;
        const rot = MOBILE_ROTATIONS[idx % MOBILE_ROTATIONS.length];

        gsap.set(card, {
          rotation: rot,
          yPercent: 32,
          transformOrigin: 'center center',
          top: `${topPx}px`,
        });

        const tween = gsap.fromTo(
          card,
          { rotation: rot },
          {
            rotation: 0,
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: () => `top ${topPx}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
        tweens.push(tween);

        const bounceTrigger = ScrollTrigger.create({
          trigger: card,
          start: () => `top ${topPx}px`,
          onEnter: () => {
            const inner = card.firstElementChild as HTMLElement | null;
            if (inner) playElasticBounce(inner);
          },
          invalidateOnRefresh: true,
        });
        triggers.push(bounceTrigger);
      });

      return () => {
        triggers.forEach((t) => t.kill());
        tweens.forEach((t) => t.kill());
        gsap.set(cards, { clearProps: 'all' });
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="mandelo-methodology"
      className="mandelo-scope mandelo-section-overflow-top relative z-[15]"
      style={
        {
          zIndex: 15,
          paddingTop: 'clamp(80px, calc(58.31px + 5.395vw), 136px)',
          paddingBottom: 'clamp(112px, calc(90.31px + 5.395vw), 168px)',
          backgroundColor: '#fffff9',
          '--section-bg-color': '#fffff9',
          '--section-overflow': 'clamp(20px, calc(15.35px + 1.156vw), 32px)',
        } as React.CSSProperties
      }
    >
      <div ref={scopeRef} className="relative">
        <div className="mandelo-container flex flex-col gap-12 md:gap-16">
          {/* Section Header */}
          <div className="flex flex-col gap-8 md:gap-10 text-center">
            <h2
              className="mandelo-title-h2 max-w-[15ch] text-balance mx-auto"
              style={{ color: '#0a1105' }}
            >
              Bookings
            </h2>
            <p
              className="mandelo-body-m max-w-[50ch] text-balance mx-auto"
              style={{ color: 'rgba(10, 17, 5, 0.64)' }}
            >
              Choose your appointment: welcome the Srimad Bhagavatam into your
              home, book a bus for a day of Sankirtan, or receive Lord
              Krishna’s protection for your new vehicle.
            </p>
          </div>

          {/* 3 Non-Clickable Methodology Cards */}
          <div className="sticky-container h-auto lg:h-[200dvh]">
            <div
              ref={gridRef}
              className="grid grid-cols-1 lg:grid-cols-3 gap-y-6 gap-x-8 lg:sticky lg:top-[15svh]"
            >
              {METHODOLOGY_CARDS.map((card, idx) => (
                <div
                  key={card.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="sticky lg:static lg:max-h-[70dvh] will-change-transform select-none cursor-default"
                  style={{
                    zIndex: idx + 1,
                    top: `${128 + 32 * idx}px`,
                  }}
                >
                  <div
                    className="relative rounded-xl pb-8 lg:pb-[2.77777vw] px-6 lg:px-[2.22222vw] h-full"
                    style={{ backgroundColor: card.bgColor }}
                  >
                    <div className="relative w-full h-full flex flex-col">
                      <div className="relative py-12 lg:py-[3.8888vw]">
                        <img
                          src={card.svgSrc}
                          alt={card.alt}
                          width={card.width}
                          height={card.height}
                          loading="eager"
                          decoding="async"
                          className="max-w-3/5 sm:max-w-2/5 lg:max-w-[69.9%] w-full mx-auto flex items-center justify-center grow min-h-0 object-cover rounded-lg"
                          style={{ aspectRatio: '246 / 240' }}
                        />
                      </div>
                      <div>
                        <h3
                          className="mandelo-small-title-h1 mb-4 lg:mb-[1.11111vw]"
                          style={{ color: '#0a1105' }}
                        >
                          {card.title}
                        </h3>
                        <p
                          className="mandelo-body-m leading-[150%] text-balance"
                          style={{ color: '#0a1105' }}
                        >
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
