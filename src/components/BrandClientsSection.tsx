'use client';

import React, { useState } from 'react';

interface BrandClient {
  id: string;
  name: string;
  image: string;
  href: string;
}

const BRAND_CLIENTS: BrandClient[] = [
  {
    id: 'berry-bottle',
    name: 'Berry Bottle',
    image: '/brand-images/berry-bottle.avif',
    href: '/project/berry-bottle',
  },
  {
    id: 'woolworths',
    name: 'Woolworths / Big Bash League',
    image: '/brand-images/woolworths.jpg',
    href: '/project/big-bash-league-x-woolworths',
  },
  {
    id: 'coolum',
    name: 'Coolum State High School',
    image: '/brand-images/coolum.avif',
    href: '/project/coolum-state-high-school',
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
    <section className="section-brand w-full bg-white text-[#141414] overflow-hidden pt-12 sm:pt-16 pb-[16.667vw] select-none border-b border-stone-200">
      <div className="container w-full max-w-none px-[2.778vw]">
        <div className="brand-wrapper flex flex-col space-y-[3.333vw]">
          {/* Top Header Block matching original Webflow */}
          <div className="top_side-brand w-full">
            <div className="block-header flex flex-col space-y-[0.833vw] w-full">
              {/* Header Title & Subtext Grid */}
              <div className="header-left grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-[3vw] items-end text-left w-full">
                <h2
                  className="uppercase text-[#141414] leading-[90%] tracking-tight m-0"
                  style={{
                    fontFamily: "'Mango Grotesque Vf', 'Mangogrotesque', 'Mango Grotesque', sans-serif",
                    fontSize: 'clamp(2.5rem, 4.444vw, 4.444vw)',
                    fontWeight: 900,
                    fontVariationSettings: '"wght" 820',
                  }}
                >
                  Crafting work for the world’s top brands since 2007
                </h2>
                <div className="header-right pt-[0.5vw]">
                  <p
                    className="text-[#141414] leading-[120%] m-0"
                    style={{
                      fontFamily: "'Neuemontreal', 'Neue Montreal', sans-serif",
                      fontSize: 'clamp(1rem, 1.389vw, 1.389vw)',
                      fontWeight: 700,
                    }}
                  >
                    Based in Brisbane, we create corporate videos that connect, resonate, and drive results for brands around the world - from rising stars to industry leaders.
                  </p>
                </div>
              </div>

              {/* Header Underline Line (6px solid black) with (3) Clients */}
              <div
                className="header-underline border-t-[4px] lg:border-t-[6px] border-[#141414] pt-[0.833vw] grid items-center w-full"
                style={{
                  gridTemplateColumns: '1fr 1fr 1fr 1fr',
                }}
              >
                <div
                  className="underline-block"
                  style={{
                    fontFamily: "'Neuemontreal', 'Neue Montreal', sans-serif",
                    fontSize: 'clamp(1rem, 1.389vw, 1.389vw)',
                    fontWeight: 700,
                    lineHeight: '120%',
                    color: '#141414',
                  }}
                >
                  (3)
                </div>
                <div
                  className="underline-block col-span-3"
                  style={{
                    fontFamily: "'Neuemontreal', 'Neue Montreal', sans-serif",
                    fontSize: 'clamp(1rem, 1.389vw, 1.389vw)',
                    fontWeight: 700,
                    lineHeight: '120%',
                    color: '#141414',
                  }}
                >
                  Clients
                </div>
              </div>
            </div>
          </div>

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