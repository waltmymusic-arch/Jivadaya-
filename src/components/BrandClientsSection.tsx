'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';

interface BrandClient {
  id: string;
  name: string;
  image: string;
  href: string;
}

const BRAND_CLIENTS: BrandClient[] = [
  {
    id: 'book-distribution-ceremony',
    name: 'book distribution ceremony',
    image: '/brand-images/book-distribution.jpg',
    href: '/project/book-distribution-ceremony',
  },
  {
    id: 'jiva-daya-youth-summit',
    name: 'Jiva Daya Global Youth Leadership Summit',
    image: '/brand-images/youth-summit.jpg',
    href: '/project/jiva-daya-youth-summit',
  },
  {
    id: 'silent-wisdom-retreat',
    name: 'Silent Wisdom & Meditation Retreat',
    image: '/brand-images/meditation-retreat.jpg',
    href: '/project/silent-wisdom-retreat',
  },
  {
    id: 'extra',
    name: 'Extra',
    image: '/brand-images/extra.avif',
    href: '/project/get-your-ding-back',
  },
  {
    id: 'garmin',
    name: 'GARMIN',
    image: '/brand-images/garmin.webp',
    href: '/project/garmin-fenix-international',
  },
  {
    id: 'aus-gov',
    name: 'Australian Federal Government',
    image: '/brand-images/aus-gov.avif',
    href: '/project/mygov-digital-identity',
  },
  {
    id: 'qbcc',
    name: 'QBCC',
    image: '/brand-images/qbcc.jpg',
    href: '/project/qbcc-home-owners',
  },
  {
    id: 'qld-health',
    name: 'Queensland Health',
    image: '/brand-images/qld-health.avif',
    href: '/project/winter-wellness-compilation-flu',
  },
  {
    id: 'renaissance-1',
    name: 'Renaissance Retirement Living',
    image: '/brand-images/renaissance-1.avif',
    href: '/project/renaissance-animation',
  },
  {
    id: 'renaissance-2',
    name: 'Renaissance Retirement Living',
    image: '/brand-images/renaissance-2.webp',
    href: '/project/renaissance-lifestyle',
  },
  {
    id: 'renaissance-3',
    name: 'Renaissance Retirement Living',
    image: '/brand-images/renaissance-3.jpg',
    href: '/project/renaissance-retirement-living',
  },
  {
    id: 'santa-gertrudis',
    name: 'Santa Gertrudis',
    image: '/brand-images/santa-gertrudis.jpg',
    href: '/project/santa-gertrudis---since-1952',
  },
  {
    id: 'torrens',
    name: 'Torrens University Australia',
    image: '/brand-images/torrens.jpg',
    href: '/project/torrens-university-hamilton-island',
  },
  {
    id: 'sanitarium',
    name: 'SANITARIUM',
    image: '/brand-images/sanitarium.avif',
    href: '/project/weet-bix-kit-directors-cut',
  },
];

export const BrandClientsSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="section-brand w-full bg-white text-[#141414] overflow-hidden pt-8 sm:pt-12 pb-[16.667vw] select-none border-b border-stone-200">
      {/* Animated Marquee Strip "Upcoming Global Events" in Great Vibes cursive script */}
      <div className="w-full overflow-hidden select-none pt-2 pb-4 sm:pt-3 sm:pb-5 mb-6 sm:mb-10 border-b border-[#141414]">
        <div className="flex w-fit overflow-hidden whitespace-nowrap">
          <motion.div
            className="flex shrink-0 items-center whitespace-nowrap will-change-transform"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              ease: 'linear',
              duration: 32,
              repeat: Infinity,
            }}
          >
            {[...Array(8)].map((_, i) => (
              <span
                key={i}
                className="text-[#E17726] select-none inline-block font-cursive font-normal"
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: 'clamp(3.5rem, 7.5vw, 8vw)',
                  lineHeight: '1.25',
                  letterSpacing: '0.02em',
                  paddingRight: '1.25em',
                }}
              >
                Upcoming Global Events
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="container w-full max-w-none px-[2.778vw]">
        <div className="brand-wrapper flex flex-col space-y-[3.333vw]">
          {/* Bottom Brand List with exact 15.139vw font and tucked 3:2 preview card */}
          <div className="bottom_side-brand w-full flex flex-col">
            <div className="collection-list-wrapper w-full">
              <div className="w-dyn-items flex flex-col w-full">
                {BRAND_CLIENTS.map((brand, idx) => {
                  const isHovered = hoveredIdx === idx;

                  return (
                    <div
                      key={`${brand.id}-${idx}`}
                      className="w-dyn-item relative w-full"
                    >
                      <div
                        className="text-image-brand relative flex items-center justify-between w-full cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                      >
                        {/* Hover Div with bottom border line */}
                        <div className="div-hover-brand w-full pt-[2.222vw] pb-[0.6vw] border-b border-black/20 flex flex-col justify-center items-start">
                          <div className="w-full overflow-visible">
                            <h3
                              className="text-size-218 uppercase select-none transition-all duration-500"
                              style={{
                                fontFamily: "'Mango Grotesque Vf', 'Mangogrotesque', 'Mango Grotesque', sans-serif",
                                fontSize: 'clamp(3rem, 15.139vw, 15.139vw)',
                                fontWeight: 900,
                                fontVariationSettings: '"wght" 900',
                                lineHeight: '90%',
                                letterSpacing: 'normal',
                                margin: 0,
                                padding: 0,
                                color: isHovered ? 'transparent' : '#141414',
                                backgroundImage: isHovered
                                  ? 'linear-gradient(to top right, #FF6507, #FA315C)'
                                  : 'none',
                                WebkitBackgroundClip: isHovered ? 'text' : 'unset',
                                WebkitTextFillColor: isHovered ? 'transparent' : 'unset',
                              }}
                            >
                              {brand.name}
                            </h3>
                          </div>
                        </div>

                        {/* Floating Preview Card:
                            - In resting state (unhovered): tucked along the right edge of the screen,
                              so only a ~6-7vw rounded slice is visible (matching OG website Image 1).
                              It does NOT come ahead and never covers or touches the brand text.
                            - When hovered: slides smoothly out to translateX(0) to reveal the full 3:2 landscape preview card.
                            - Fixed rotate(7deg) angle matching OG website .image-brand._2.
                        */}
                        <div
                          className="image-wrapper-brand pointer-events-none transition-transform duration-500"
                          style={{
                            position: 'absolute',
                            right: '0vw',
                            top: '50%',
                            zIndex: isHovered ? 40 : 20,
                            transform: isHovered
                              ? 'translateY(-50%) translateX(0vw)'
                              : 'translateY(-50%) translateX(33.5vw)',
                            transitionTimingFunction: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                          }}
                        >
                          <img
                            src={brand.image}
                            alt={brand.name}
                            className="image-brand _2 object-cover block"
                            style={{
                              width: '37.5vw',
                              height: '25vw',
                              aspectRatio: '3 / 2',
                              borderRadius: '1.389vw',
                              border: '1px solid rgba(255, 255, 255, 0.2)',
                              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1), 0 10px 30px rgba(0, 0, 0, 0.1)',
                              transform: 'rotate(7deg)',
                              transformOrigin: 'center center',
                            }}
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};