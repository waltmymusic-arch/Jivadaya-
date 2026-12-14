'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/mandelo.css';

gsap.registerPlugin(ScrollTrigger);

interface WorkCase {
  id: string;
  title: string;
  alt: string;
  image: string;
  tags: string[];
}

const SELECTED_CASES: WorkCase[] = [
  {
    id: 'street-sankirtan',
    title: 'Street Book Distribution',
    alt: 'Devotees distributing Vedic books on the street',
    image: '/jivadaya-official/sankirtan-03.jpg',
    tags: ['Seva', '10,000+ books'],
  },
  {
    id: 'train-sankirtan',
    title: 'Books on the Move',
    alt: 'Vedic books shared with travellers on a train',
    image: '/jivadaya-official/sankirtan-07.jpg',
    tags: ['Outreach', '120+ journeys'],
  },
  {
    id: 'prabhupada-books',
    title: "Prabhupada's Books",
    alt: "Srila Prabhupada's books on the vyasasana",
    image: '/jivadaya-official/book-distribution-narayanpur-02.webp',
    tags: ['Heritage', '80+ titles'],
  },
  {
    id: 'prasadam-seva',
    title: 'Universal Mercy',
    alt: 'Jivadaya sacred prasadam and mercy',
    image: '/jivadaya-official/sankirtan-08.jpg',
    tags: ['Prasadam', '5,000+ meals'],
  },
  {
    id: 'sacred-manuscripts',
    title: 'Sacred Manuscripts',
    alt: 'Sacred Vedic manuscripts and heritage',
    image: '/jivadaya-official/sankirtan-09.jpg',
    tags: ['Wisdom', '2,000+ readers'],
  },
];

// Exact card arc/tilt offsets from Mandelo's Selected Work chunk (06-ly75rnw.7w.js)
const CARD_OFFSETS = [
  { xPercent: 30, yPercent: 12, rotation: 7 },
  { xPercent: -20, yPercent: 14, rotation: -12 },
  { xPercent: 27, yPercent: -14, rotation: -5 },
  { xPercent: -21, yPercent: 17, rotation: -10 },
  { xPercent: 26, yPercent: -15, rotation: 10 },
];

const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 28; // 175.92918860102841

export const MandeloSelectedWork: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const ctx = gsap.context(() => {
      const mediaContainer = wrapper.querySelector<HTMLElement>('.js-media-container');
      const cards = gsap.utils.toArray<HTMLElement>(wrapper.querySelectorAll('.js-card'));
      const progressCircle = wrapper.querySelector<SVGCircleElement>('.js-progress-circle');
      if (!mediaContainer || !cards.length) return;

      const cardConfigs = SELECTED_CASES.map((_, idx) => {
        const { xPercent, yPercent, rotation } = CARD_OFFSETS[idx % CARD_OFFSETS.length];
        return {
          begin: { xPercent, yPercent, rotation, scale: 0.84 },
          end: { xPercent: -xPercent, yPercent: -yPercent, rotation: -rotation, scale: 1 },
        };
      });

      cards.forEach((card, idx) => {
        if (cardConfigs[idx]) {
          gsap.set(card, cardConfigs[idx].begin);
        }
      });

      const getTravelX = () => -(mediaContainer.scrollWidth - wrapper.offsetWidth);

      // Delay card scrub until the paper tear has peeled back (~110vh) so
      // "Selected work" is cleanly revealed behind the tearing paper first.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: () => `top+=${Math.round(window.innerHeight * 1.1)} top`,
          end: () => 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        mediaContainer,
        {
          x: getTravelX,
          ease: 'none',
          duration: 1,
        },
        0
      );

      if (progressCircle) {
        tl.fromTo(
          progressCircle,
          { strokeDashoffset: () => CIRCLE_CIRCUMFERENCE },
          { strokeDashoffset: 0, ease: 'none', duration: 1 },
          0
        );
      }

      cards.forEach((card, idx) => {
        const cfg = cardConfigs[idx];
        if (!cfg) return;
        tl.fromTo(
          card,
          cfg.begin,
          {
            ...cfg.end,
            ease: 'none',
            duration: 1,
          },
          0
        );
      });

      // Subtle velocity-based squash on fast scroll (matches Mandelo chunk-06-ly75rnw)
      const innerSquash = gsap.utils
        .toArray<HTMLElement>(wrapper.querySelectorAll('.js-card--inner'))
        .map((el) => ({
          scaleX: gsap.quickTo(el, 'scaleX', { duration: 0.3, ease: 'power2.out' }),
          scaleY: gsap.quickTo(el, 'scaleY', { duration: 0.3, ease: 'power2.out' }),
        }));

      let velocity = 0;
      let isSettled = true;
      const velTrigger = ScrollTrigger.create({
        trigger: wrapper,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          velocity = self.getVelocity();
          isSettled = false;
        },
      });

      const onTick = () => {
        if (isSettled) return;
        velocity *= 0.85;
        if (Math.abs(velocity) < 1) {
          velocity = 0;
          isSettled = true;
        }
        const squash = gsap.utils.clamp(0, 1, Math.abs(velocity) / 3000);
        const factor = 1 - 0.12 * squash;
        innerSquash.forEach(({ scaleX, scaleY }) => {
          scaleX(factor);
          scaleY(factor);
        });
      };

      gsap.ticker.add(onTick);

      return () => {
        gsap.ticker.remove(onTick);
        velTrigger.kill();
      };
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mandelo-selected-work"
      className="mandelo-scope relative z-10 -mt-[240vh]"
      style={{ backgroundColor: '#0a1105' }}
    >
      <div className="relative h-auto overflow-clip" style={{ backgroundColor: '#0a1105' }}>
        <div
          ref={wrapperRef}
          className="sticky-wrapper relative h-[840svh] -mb-[150svh]"
        >
          <div
            className="relative h-[100svh] overflow-clip sticky top-0 flex items-center"
            style={{ backgroundColor: '#0a1105' }}
          >
            {/* Centered Selected Work Heading */}
            <div className="z-10 absolute inset-0 pointer-events-none flex items-center w-full justify-center">
              <h2
                className="mandelo-selected-heading max-w-[8ch] text-center w-max md:max-w-none text-[5rem] md:text-[6.5rem]"
                style={{ color: '#fffff9' }}
                aria-label="Events"
              >
                EVENTS
              </h2>
            </div>

            {/* Horizontal Scroll-Driven Project Cards Track (non-clickable showcase) */}
            <div className="js-media-container z-10 absolute flex gap-[1.875rem] w-max will-change-transform pl-[110vw] pr-[20vw] pointer-events-none whitespace-nowrap">
              {SELECTED_CASES.map((item) => (
                <div
                  key={item.id}
                  className="js-card relative w-[70vw] lg:w-[30vw] pointer-events-auto"
                >
                  <div className="js-card--inner relative w-full h-full">
                    <div className="relative block rounded-xl overflow-clip group group/case-card select-none cursor-default">
                      <div className="relative w-full" style={{ aspectRatio: '100 / 110' }}>
                        <div className="image__inner relative w-full h-full rounded-xl backface-hidden transition-transform duration-400 mandelo-ease-elastic scale-[1.01] group-hover/case-card:scale-[1.08]">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="eager"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover object-center"
                          />
                        </div>
                      </div>

                      <div className="absolute inset-0 mandelo-case-card-overlay" />

                      {/* Category Tags */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <div
                            key={tag}
                            className="relative isolate flex items-center rounded-sm mandelo-ease-smooth duration-400 transition-colors px-2 h-6"
                            style={{
                              backgroundColor: '#fffff9',
                              border: '1px solid rgba(180, 180, 166, 0.24)',
                            }}
                          >
                            <span
                              className="mandelo-ease-smooth z-2 transition-colors mandelo-small-title-h6"
                              style={{ color: '#0a1105' }}
                            >
                              {tag}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Card Title + Visual Arrow Badge (non-interactive) */}
                      <div className="absolute bottom-0 left-0 w-full flex items-center justify-between gap-4 p-7">
                        <h3
                          className="mandelo-small-title-h2"
                          style={{ color: '#fffff9' }}
                        >
                          {item.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="relative size-8 shrink-0 flex items-center justify-center transition-[rotate,scale] duration-400 mandelo-ease-elastic group-hover:-rotate-2 group-hover:scale-90 will-change-[rotate,scale]"
                        >
                          <span
                            className="absolute inset-0 rounded-sm transition-colors duration-400 mandelo-ease-smooth"
                            style={{ backgroundColor: '#fffff9' }}
                          />
                          <span
                            className="relative transition-[color] duration-400 mandelo-ease-smooth"
                            style={{ color: '#0a1105' }}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="11"
                              viewBox="0 0 12 11"
                              fill="none"
                            >
                              <path
                                d="M0.200012 5.19939C0.200012 5.53684 0.483459 5.81071 0.832705 5.81071H9.17666L5.71456 9.15586C5.46655 9.3955 5.46655 9.78185 5.71456 10.0215C5.83857 10.1413 6.00054 10.2 6.16251 10.2C6.32448 10.2 6.48645 10.1413 6.61046 10.0215L11.014 5.76669C11.262 5.52705 11.262 5.1407 11.014 4.90106L6.33207 0.379726C6.08406 0.140087 5.6842 0.140087 5.43618 0.379726C5.18816 0.619364 5.18816 1.00572 5.43618 1.24536L8.89827 4.59051H0.835236C0.485989 4.58806 0.200012 4.86438 0.200012 5.19939Z"
                                fill="currentColor"
                                stroke="currentColor"
                                strokeWidth="0.4"
                              />
                            </svg>
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Circular Scroll Progress Indicator */}
            <div className="absolute bottom-16 md:bottom-[5.5rem] inset-x-0 flex justify-center z-10 pointer-events-none">
              <div className="relative inline-flex items-center justify-center">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  className="-rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="#B4B4A6"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="#66C974"
                    strokeWidth="3"
                    strokeDasharray={CIRCLE_CIRCUMFERENCE}
                    strokeDashoffset={CIRCLE_CIRCUMFERENCE}
                    strokeLinecap="round"
                    className="js-progress-circle"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="20"
                    fill="none"
                    viewBox="0 0 14 20"
                  >
                    <path
                      fill="#FFFFF9"
                      fillRule="evenodd"
                      d="M7 0c3.866 0 7 2.984 7 6.667v6.666C14 17.016 10.866 20 7 20s-7-2.984-7-6.667V6.667C0 2.984 3.134 0 7 0m0 1.778c-2.835 0-5.133 2.189-5.133 4.889v6.666c0 2.7 2.298 4.89 5.133 4.89s5.133-2.19 5.133-4.89V6.667c0-2.7-2.298-4.89-5.133-4.89"
                      clipRule="evenodd"
                    />
                    <rect
                      width="2"
                      height="8"
                      x="6"
                      y="6"
                      fill="#FFFFF9"
                      opacity="0.24"
                      rx="1"
                    />
                    <rect
                      width="2"
                      height="3"
                      x="6"
                      y="6"
                      fill="#FFFFF9"
                      rx="1"
                      className="mandelo-mouse-wheel"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
