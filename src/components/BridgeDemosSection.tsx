'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NEWS_DATA } from '../data/news';
import { getStoredNews, NEWS_CHANGED_EVENT } from '../utils/newsManager';
import { NewsArticle } from '../types';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// All 24 Front Demos in 8 rows matching OG site
const FRONT_ROWS_DATA = [
  // Row 1
  [
    { src: '/jivadaya-tiles/front/1.jpg', alt: 'Devotees at a street book table with a crowd browsing books', isRight: false },
    { src: '/jivadaya-tiles/front/2.jpg', alt: 'Devotee giving a Prabhupada book to a tourist on the street', isRight: false },
    { src: '/jivadaya-tiles/front/3.jpg', alt: 'Devotee distributing books to a family on a train', isRight: false },
    { src: '/jivadaya-tiles/front/1_4.jpg', alt: 'Young couple holding Srila Prabhupada books', isRight: true },
  ],
  // Row 2
  [
    { src: '/jivadaya-tiles/front/4.jpg', alt: 'Devotees showing books to shoppers outside a shop' },
    { src: '/jivadaya-tiles/front/5.jpg', alt: 'Devotees presenting framed gifts to local men during outreach' },
    { src: '/jivadaya-tiles/front/6.jpg', alt: 'Devotees in front of the Jivadaya travelling sankirtan bus' },
  ],
  // Row 3
  [
    { src: '/jivadaya-tiles/front/7.jpg', alt: 'Monk addressing a large audience of school students' },
    { src: '/jivadaya-tiles/front/8.jpg', alt: 'Devotees and students holding placards at a book distribution event' },
    { src: '/jivadaya-tiles/front/9.jpg', alt: 'Devotee addressing school children in assembly lines' },
  ],
  // Row 4
  [
    { src: '/jivadaya-tiles/front/10.jpg', alt: 'Medical staff receiving Bhagavad-gita books from devotees' },
    { src: '/jivadaya-tiles/front/11.jpg', alt: 'Devotee handing a book to a young man at night' },
    { src: '/jivadaya-tiles/front/12.jpg', alt: 'Devotee giving books to a fisherman at Nasrapur' },
  ],
  // Row 5
  [
    { src: '/jivadaya-tiles/front/13.jpg', alt: 'Men holding a Bhagavad-gita on a train journey' },
    { src: '/jivadaya-tiles/front/14.jpg', alt: 'Orphanage children holding Bhagavad-gita books' },
    { src: '/jivadaya-tiles/front/15.jpg', alt: 'Sannyasis and devotees garlanded on stage' },
  ],
  // Row 6
  [
    { src: '/jivadaya-tiles/front/16.jpg', alt: 'Devotees serving prasadam on leaf plates' },
    { src: '/jivadaya-tiles/front/17.jpg', alt: 'An ideal grihastha couple distributing books' },
    { src: '/jivadaya-tiles/front/18.jpg', alt: 'From ICU to Gita: a journey of healing' },
  ],
  // Row 7
  [
    { src: '/jivadaya-tiles/front/19.jpg', alt: 'Initiation by HH Radhanath Swami' },
    { src: '/jivadaya-tiles/front/20.jpg', alt: 'Books of Light, Blessings Bright: Ganesh Chaturthi book distribution' },
    { src: '/jivadaya-tiles/front/21.jpg', alt: 'Narayanpur day of service: Blocked Roads, Open Hearts' },
  ],
  // Row 8
  [
    { src: '/jivadaya-tiles/front/22.jpg', alt: 'Muslim gentleman at the ISKCON Pune Ratha Yatra' },
    { src: '/jivadaya-tiles/front/23.jpg', alt: 'Lionel Messi and the Spanish Bhagavad-gita' },
    { src: '/jivadaya-tiles/front/24.jpg', alt: 'A day of divine bliss: ODI-TSF sankirtan festival' },
  ],
];

// All 14 Back Demos in 7 rows matching OG site
const BACK_ROWS_DATA = [
  [{ src: '/jivadaya-tiles/back/1.jpg', alt: 'Visitor welcomed as a divine guest at ISKCON Pune' }, { src: '/jivadaya-tiles/back/2.jpg', alt: 'RVC travelling sankirtan party at Pirangut' }],
  [{ src: '/jivadaya-tiles/back/3.jpg', alt: 'Book distribution outreach at Nasrapur' }, { src: '/jivadaya-tiles/back/4.jpg', alt: 'ODI-TSF at Manjari and Wagholi' }],
  [{ src: '/jivadaya-tiles/back/5.jpg', alt: 'Book stall at the Shanipar Ganesh Pandal' }, { src: '/jivadaya-tiles/back/6.jpg', alt: 'Devotees at the Ganesh Pandal book stall' }],
  [{ src: '/jivadaya-tiles/back/7.jpg', alt: 'Ganeshotsav book distribution at the Ganesh Pandal' }, { src: '/jivadaya-tiles/back/8.jpg', alt: 'Narayanpur Datta Jayanti book distribution' }],
  [{ src: '/jivadaya-tiles/back/9.jpg', alt: 'Narayanpur outreach with local families' }, { src: '/jivadaya-tiles/back/10.jpg', alt: 'Narayanpur day of service' }],
  [{ src: '/jivadaya-tiles/back/11.jpg', alt: 'HH Lokanath Swami Maharaj before the deities' }, { src: '/jivadaya-tiles/back/12.jpg', alt: 'HH Guru Prasad Swami Maharaj lecturing' }],
  [{ src: '/jivadaya-tiles/back/13.jpg', alt: 'HG Radheshyam Prabhu lecturing' }, { src: '/jivadaya-tiles/back/14.jpg', alt: 'Srimad Bhagavatam 18-volume English set' }],
];

const FRONT_LABELS = [
  { text: 'Latest Insights', isOriginal: false },
  { text: 'Latest Insights', isOriginal: false },
  { text: 'Latest Insights', isOriginal: false },
  { text: 'Latest Insights', isOriginal: true }, // Centered initial text
  { text: 'Latest Insights', isOriginal: false },
  { text: 'Latest Insights', isOriginal: false },
  { text: 'Latest Insights', isOriginal: false },
];

const SIDE_LABELS = Array(7).fill('Sankirtan Headlines');

interface BridgeDemosSectionProps {
  onOpenArticle?: (article: NewsArticle) => void;
  onNavigateToStore?: () => void;
}

export const BridgeDemosSection: React.FC<BridgeDemosSectionProps> = ({
  onOpenArticle,
  onNavigateToStore,
}) => {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const wallTrackRef = useRef<HTMLDivElement>(null);
  const cubeWrapperRef = useRef<HTMLDivElement>(null);
  const wallFrontRef = useRef<HTMLDivElement>(null);
  const wallSideRef = useRef<HTMLDivElement>(null);
  const frontTrackRef = useRef<HTMLDivElement>(null);
  const backTrackRef = useRef<HTMLDivElement>(null);
  const shopTrackRef = useRef<HTMLDivElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);

  const [newsList, setNewsList] = useState<NewsArticle[]>(() => {
    return typeof window !== 'undefined' ? getStoredNews() : NEWS_DATA;
  });

  useEffect(() => {
    const sync = () => setNewsList(getStoredNews());
    window.addEventListener(NEWS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(NEWS_CHANGED_EVENT, sync);
  }, []);

  const article1 = newsList[0] || NEWS_DATA[0];
  const article2 = newsList[1] || NEWS_DATA[1];
  const article3 = newsList[2] || NEWS_DATA[2];

  useEffect(() => {
    const pinWrapper = pinWrapperRef.current;
    const wall = wallTrackRef.current;
    const cube = cubeWrapperRef.current;
    const wallFront = wallFrontRef.current;
    const wallSide = wallSideRef.current;
    const front = frontTrackRef.current;
    const back = backTrackRef.current;
    const shopTrack = shopTrackRef.current;
    const cardsTrack = cardsTrackRef.current;

    if (
      !pinWrapper ||
      !wall ||
      !cube ||
      !wallFront ||
      !wallSide ||
      !front ||
      !back ||
      !shopTrack ||
      !cardsTrack
    ) {
      return;
    }

    // 1. Calculate 3D geometry of the cube
    const setupCube = () => {
      const m = wallFront.clientWidth || window.innerWidth * 0.72;
      gsap.set(wallSide, { rotationY: 90, x: m / 2 });
      gsap.set(wallFront, { z: m / 2.04 });
      gsap.set(cube, { z: -m / 2, transformPerspective: 4000, transformOrigin: 'center center' });
    };

    setupCube();

    const ctx = gsap.context(() => {
      // 2. Master ScrollTrigger Timeline
      // Calibrated so side slider glides in when the orange demo card arrives
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinWrapper,
          start: 'top top',
          end: '+=480%',
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 0,
          fastScrollEnd: true,
          preventOverlaps: true,
          invalidateOnRefresh: true,
        },
      });

      const extraFrontLabels = wallFront.querySelectorAll('.wall-label-extra');

      // Initial layout states
      gsap.set(extraFrontLabels, { opacity: 0 });
      gsap.set(front, { y: () => window.innerHeight * 1.04 });
      gsap.set(back, { y: () => window.innerHeight * 1.04 });
      gsap.set(cube, { rotateY: 0 });
      gsap.set(wall, { y: 0 });
      gsap.set(shopTrack, { xPercent: 100 });
      gsap.set(cardsTrack, { x: 0 });

      // STEP 1: (0 -> 0.8s) Single text line cascades into full text wall
      tl.to(
        extraFrontLabels,
        {
          opacity: 1,
          duration: 0.8,
          stagger: 0.04,
          ease: 'power1.out',
        },
        0
      );

      // STEP 2: (0.8s -> 2.0s) 3D Cube forms and turns: 200000+ Users -> 630+ Websites
      tl.to(
        cube,
        {
          rotateY: -90,
          ease: 'power2.inOut',
          duration: 1.2,
          force3D: true,
        },
        0.8
      );

      // STEP 3: (2.0s -> 3.2s) The 3D text cube scrolls UP and exits out of top!
      tl.to(
        wall,
        {
          y: () => -window.innerHeight * 1.5,
          ease: 'power1.in',
          duration: 1.2,
          force3D: true,
        },
        2.0
      );

      // STEP 4: (2.0s -> 6.8s) Demo cards float up smoothly through the plain background
      tl.to(
        front,
        {
          y: () => -(front.offsetHeight - window.innerHeight + 180),
          ease: 'none',
          duration: 4.8,
          force3D: true,
        },
        2.0
      );

      tl.to(
        back,
        {
          y: () => -(back.offsetHeight - window.innerHeight + 120),
          ease: 'none',
          duration: 4.8,
          force3D: true,
        },
        2.0
      );

      // STEP 5: (3.9s -> 5.2s) PRECISE MOMENT: When the circled orange demo card arrives, side slider glides in from RIGHT
      // Shows Card 1 & Card 2 side by side!
      tl.to(
        shopTrack,
        {
          xPercent: 0,
          ease: 'power1.inOut',
          duration: 1.3,
          force3D: true,
        },
        3.9
      );

      // STEP 6: (5.4s -> 6.7s) AS YOU SCROLL MORE: Cards track glides left, bringing Card 3 into full view!
      tl.to(
        cardsTrack,
        {
          x: () => {
            const firstCard = cardsTrack.children[0] as HTMLElement | undefined;
            const cardWidth = firstCard ? firstCard.offsetWidth : window.innerWidth * 0.45;
            const gap = window.innerWidth >= 1024 ? 32 : 24;
            return -(cardWidth + gap);
          },
          ease: 'power1.inOut',
          duration: 1.3,
          force3D: true,
        },
        5.4
      );

      // STEP 7: (6.7s -> 7.5s) Hold on the 3rd card, then smoothly unpin
      tl.to({}, { duration: 0.8 }, 6.7);
    }, pinWrapper);

    // Interactive mouse parallax tilt on the 3D cube
    const handleMouseMove = (e: MouseEvent) => {
      const rect = pinWrapper.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100 - 50;
      const y = ((e.clientY - rect.top) / rect.height) * 100 - 50;
      gsap.to(cube, {
        rotationX: -0.07 * y,
        rotationZ: 0.04 * x,
        duration: 0.4,
        ease: 'power1.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(cube, {
        rotationX: 0,
        rotationZ: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
    };

    pinWrapper.addEventListener('mousemove', handleMouseMove);
    pinWrapper.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      setupCube();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        setupCube();
        ScrollTrigger.refresh();
      });
    }

    const refreshTimer = setTimeout(() => {
      setupCube();
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      pinWrapper.removeEventListener('mousemove', handleMouseMove);
      pinWrapper.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={pinWrapperRef}
      className="w-full h-screen relative bg-[#ffffff] overflow-hidden select-none z-20"
      style={{ perspective: '2000px' }}
    >
      {/* ------------------------------------------------------------------ */}
      {/* LAYER 1: BACK DEMOS (Slower Parallax, Subtle Shadow, z-index 10)   */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={backTrackRef}
        className="demos-back absolute top-0 left-0 w-full flex pointer-events-none z-10 will-change-transform pt-12"
      >
        <div className="back-section relative flex flex-col w-full pb-[25vw]">
          {BACK_ROWS_DATA.map((row, rowIdx) => (
            <div
              key={`back-row-${rowIdx}`}
              className="demo-row w-full relative flex mb-[21.5%]"
            >
              {row.map((item, itemIdx) => (
                <div
                  key={`back-item-${rowIdx}-${itemIdx}`}
                  className={`demo-wrapper relative pointer-events-auto transition-transform duration-300 hover:scale-105 ${
                    itemIdx === 0
                      ? 'w-[14.6vmax] top-[13vw] left-[19vw]'
                      : 'w-[14.6vmax] top-[28.8vw] left-[43.8vw]'
                  }`}
                  style={{
                    boxShadow: '2px 2px 17px 0 rgba(0,0,0,0.1)',
                    aspectRatio: '280 / 202',
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt || ''}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover block select-none"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* LAYER 2: 3D ROTATING TYPOGRAPHY CUBE (Middle Layer, z-index 15)   */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={wallTrackRef}
        className="demos-text-wall absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center z-15 will-change-transform"
        style={{ perspective: '2000px' }}
      >
        <div
          ref={cubeWrapperRef}
          className="wall-wrapper relative flex items-center justify-center h-full w-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center',
          }}
        >
          {/* CUBE FRONT FACE: 200000+ Users */}
          <div
            ref={wallFrontRef}
            className="wall-front absolute flex flex-col justify-around items-center h-full max-h-[82vh] py-2 whitespace-nowrap will-change-transform"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {FRONT_LABELS.map((item, idx) => (
              <span
                key={`wall-front-${idx}`}
                className={`wall-label text-[9.5vw] sm:text-[8vw] lg:text-[5.8vmax] font-serif font-bold tracking-tight text-[#1a1a1a] leading-[1.08] select-none block ${
                  item.isOriginal ? 'wall-label-original' : 'wall-label-extra'
                }`}
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  letterSpacing: '-0.02em',
                }}
              >
                {item.text}
              </span>
            ))}
          </div>

          {/* CUBE SIDE FACE (90 deg): 630+ Websites */}
          <div
            ref={wallSideRef}
            className="wall-side absolute flex flex-col justify-around items-center h-full max-h-[82vh] py-2 whitespace-nowrap will-change-transform"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {SIDE_LABELS.map((text, idx) => (
              <span
                key={`wall-side-${idx}`}
                className="wall-label text-[9.5vw] sm:text-[8vw] lg:text-[5.8vmax] font-serif font-bold tracking-tight text-[#1a1a1a] leading-[1.08] select-none block"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  letterSpacing: '-0.02em',
                }}
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* LAYER 3: FRONT DEMOS (Faster Parallax, Deep 3D Shadow, z-index 20) */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={frontTrackRef}
        className="demos-front absolute top-0 left-0 w-full flex pointer-events-none z-20 will-change-transform pt-4"
      >
        <div className="front-section relative flex flex-col w-full pb-[35vw]">
          {FRONT_ROWS_DATA.map((row, rowIdx) => (
            <div
              key={`front-row-${rowIdx}`}
              className="demo-row w-full justify-between relative flex mb-[17%]"
            >
              {row.map((item, itemIdx) => {
                let placementClasses = 'w-[20.73vmax]';
                if (item.isRight) {
                  placementClasses += ' absolute right-0 top-0';
                } else if (itemIdx === 1) {
                  placementClasses += ' top-[106%]';
                } else if (itemIdx === 2) {
                  placementClasses += ' top-[213%]';
                }

                return (
                  <div
                    key={`front-item-${rowIdx}-${itemIdx}`}
                    className={`demo-wrapper relative pointer-events-auto cursor-pointer transition-all duration-300 hover:scale-105 hover:z-30 ${placementClasses}`}
                    style={{
                      boxShadow: '16px 16px 34px 0 rgba(0,0,0,0.11)',
                      aspectRatio: '400 / 288',
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt || 'demo front'}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover block select-none"
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* LAYER 4: SIDE SLIDER WITH 3 LATEST INSIGHTS (Horizontal Scroll)    */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={shopTrackRef}
        className="demos-shop absolute inset-0 w-full h-full z-30 pointer-events-auto will-change-transform flex items-center overflow-hidden"
        style={{
          backgroundColor: '#d5d1c6',
        }}
      >
        {/* Horizontal Moving Cards Track (Cards 1 & 2 visible first, Card 3 comes when scrolling more) */}
        <div
          ref={cardsTrackRef}
          className="flex items-center gap-6 lg:gap-8 will-change-transform pl-[4vw] sm:pl-[6vw] shrink-0"
        >
          {/* CARD 1: Article 1 (From ICU to Gita) */}
          <div
            onClick={() => onOpenArticle?.(article1)}
            className="w-[88vw] sm:w-[60vw] lg:w-[45vw] h-[64vh] sm:h-[68vh] max-h-[640px] min-h-[460px] bg-white shadow-[0_25px_60px_rgba(0,0,0,0.16)] overflow-hidden flex relative rounded-2xl sm:rounded-3xl cursor-pointer group shrink-0 transition-transform duration-300 hover:scale-[1.01]"
          >
            {/* White left sidebar with hamburger & B logo */}
            <div className="w-11 sm:w-14 bg-white flex flex-col justify-between items-center py-6 sm:py-8 border-r border-stone-200/80 z-20 shrink-0">
              <div className="flex flex-col space-y-1.5 w-5 sm:w-6">
                <span className="w-full h-[1.5px] bg-stone-900 block" />
                <span className="w-full h-[1.5px] bg-stone-900 block" />
              </div>
              <span className="font-serif font-black text-xl sm:text-2xl text-stone-900 leading-none">J</span>
            </div>

            {/* Left Photo (Article 1 Image) */}
            <div className="w-[38%] sm:w-[40%] h-full relative overflow-hidden shrink-0">
              <img
                src={article1.image}
                alt={article1.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2.5 py-1 rounded-full bg-stone-950/80 text-amber-300 text-[9px] sm:text-[10px] font-cinzel font-bold tracking-widest uppercase backdrop-blur-md">
                {article1.readTime}
              </span>
            </div>

            {/* Right Details in Bridge Editorial Style */}
            <div className="flex-1 h-full bg-[#FAF7F2] relative flex flex-col justify-between p-5 sm:p-7 lg:p-9 overflow-hidden">
              <div>
                <span className="text-[9px] sm:text-[10px] tracking-[0.24em] text-[#B05B1E] font-sans font-bold uppercase block mb-1.5">
                  {article1.category}
                </span>
                <span className="text-[11px] sm:text-xs text-stone-400 block mb-2.5">
                  {article1.date}
                </span>
                <h3
                  className="font-serif text-lg sm:text-xl lg:text-[1.65vw] font-bold text-stone-900 tracking-tight leading-[1.18] line-clamp-3 group-hover:text-[#B05B1E] transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {article1.title}
                </h3>
                <p className="text-stone-600 font-light text-xs sm:text-sm lg:text-[14px] leading-relaxed line-clamp-4 sm:line-clamp-6 mt-3 sm:mt-4 block">
                  {article1.summary}
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-stone-200/80 flex items-center justify-between text-[10px] sm:text-[11px] tracking-widest text-[#8F4410] font-sans font-bold uppercase">
                <span>READ FULL ESSAY</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>

          {/* CARD 2: Article 2 (An Ideal Grihastha Couple) in Rich Dark Green Theme */}
          <div
            onClick={() => onOpenArticle?.(article2)}
            className="w-[88vw] sm:w-[60vw] lg:w-[45vw] h-[64vh] sm:h-[68vh] max-h-[640px] min-h-[460px] bg-[#1A2624] shadow-[0_25px_60px_rgba(0,0,0,0.16)] overflow-hidden flex relative rounded-2xl sm:rounded-3xl cursor-pointer group shrink-0 transition-transform duration-300 hover:scale-[1.01]"
          >
            {/* Dark green sidebar with burger & logo */}
            <div className="w-11 sm:w-14 bg-[#141E1C] flex flex-col justify-between items-center py-6 sm:py-8 border-r border-emerald-900/50 z-20 shrink-0">
              <div className="flex flex-col space-y-1.5 w-5 sm:w-6">
                <span className="w-full h-[1.5px] bg-emerald-300/80 block" />
                <span className="w-full h-[1.5px] bg-emerald-300/80 block" />
              </div>
              <span className="font-serif font-black text-xl sm:text-2xl text-emerald-200 leading-none">J</span>
            </div>

            {/* Left Photo (Article 2 Image) */}
            <div className="w-[38%] sm:w-[40%] h-full relative overflow-hidden shrink-0">
              <img
                src={article2.image}
                alt={article2.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2.5 py-1 rounded-full bg-stone-950/80 text-amber-300 text-[9px] sm:text-[10px] font-cinzel font-bold tracking-widest uppercase backdrop-blur-md">
                {article2.readTime}
              </span>
            </div>

            {/* Right Details in Deep Green Editorial Style */}
            <div className="flex-1 h-full bg-[#182321] text-stone-100 relative flex flex-col justify-between p-5 sm:p-7 lg:p-9 overflow-hidden">
              <div>
                <span className="text-[9px] sm:text-[10px] tracking-[0.24em] text-amber-300 font-sans font-bold uppercase block mb-1.5">
                  {article2.category}
                </span>
                <span className="text-[11px] sm:text-xs text-stone-400 block mb-2.5">
                  {article2.date}
                </span>
                <h3
                  className="font-serif text-lg sm:text-xl lg:text-[1.65vw] font-bold text-amber-50 tracking-tight leading-[1.18] line-clamp-3 group-hover:text-amber-200 transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {article2.title}
                </h3>
                <p className="text-stone-300 font-light text-xs sm:text-sm lg:text-[14px] leading-relaxed line-clamp-4 sm:line-clamp-6 mt-3 sm:mt-4 block">
                  {article2.summary}
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-emerald-900/60 flex items-center justify-between text-[10px] sm:text-[11px] tracking-widest text-amber-300 font-sans font-bold uppercase">
                <span>READ FULL ESSAY</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>

          {/* CARD 3: Article 3 (Why Physical Sacred Books Remain Essential - REVEALED AS YOU SCROLL MORE) */}
          <div
            onClick={() => onOpenArticle?.(article3)}
            className="w-[88vw] sm:w-[60vw] lg:w-[45vw] h-[64vh] sm:h-[68vh] max-h-[640px] min-h-[460px] bg-white shadow-[0_25px_60px_rgba(0,0,0,0.16)] overflow-hidden flex relative rounded-2xl sm:rounded-3xl cursor-pointer group shrink-0 transition-transform duration-300 hover:scale-[1.01]"
          >
            {/* White left sidebar with hamburger & B logo */}
            <div className="w-11 sm:w-14 bg-white flex flex-col justify-between items-center py-6 sm:py-8 border-r border-stone-200/80 z-20 shrink-0">
              <div className="flex flex-col space-y-1.5 w-5 sm:w-6">
                <span className="w-full h-[1.5px] bg-stone-900 block" />
                <span className="w-full h-[1.5px] bg-stone-900 block" />
              </div>
              <span className="font-serif font-black text-xl sm:text-2xl text-stone-900 leading-none">J</span>
            </div>

            {/* Left Photo (Article 3 Image) */}
            <div className="w-[38%] sm:w-[40%] h-full relative overflow-hidden shrink-0">
              <img
                src={article3.image}
                alt={article3.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2.5 py-1 rounded-full bg-stone-950/80 text-amber-300 text-[9px] sm:text-[10px] font-cinzel font-bold tracking-widest uppercase backdrop-blur-md">
                {article3.readTime}
              </span>
            </div>

            {/* Right Details in Bridge Editorial Style */}
            <div className="flex-1 h-full bg-[#FAF5EE] relative flex flex-col justify-between p-5 sm:p-7 lg:p-9 overflow-hidden">
              <div>
                <span className="text-[9px] sm:text-[10px] tracking-[0.24em] text-[#B05B1E] font-sans font-bold uppercase block mb-1.5">
                  {article3.category}
                </span>
                <span className="text-[11px] sm:text-xs text-stone-400 block mb-2.5">
                  {article3.date}
                </span>
                <h3
                  className="font-serif text-lg sm:text-xl lg:text-[1.65vw] font-bold text-stone-900 tracking-tight leading-[1.18] line-clamp-3 group-hover:text-[#B05B1E] transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {article3.title}
                </h3>
                <p className="text-stone-600 font-light text-xs sm:text-sm lg:text-[14px] leading-relaxed line-clamp-4 sm:line-clamp-6 mt-3 sm:mt-4 block">
                  {article3.summary}
                </p>
              </div>

              <div className="pt-3 sm:pt-4 border-t border-stone-200/80 flex items-center justify-between text-[10px] sm:text-[11px] tracking-widest text-[#8F4410] font-sans font-bold uppercase">
                <span>READ FULL ESSAY</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM RIGHT CORNER: "Explore All Stories" */}
        <div
          onClick={() => {
            const el = document.getElementById('news');
            if (el) {
              const target = el.getBoundingClientRect().top + window.scrollY + window.innerHeight;
              window.scrollTo({ top: target, behavior: 'smooth' });
            }
          }}
          className="absolute bottom-5 sm:bottom-8 right-6 sm:right-10 flex items-center space-x-2 text-stone-800 hover:text-stone-950 font-sans text-xs sm:text-sm font-semibold tracking-wider transition-colors cursor-pointer group z-20"
        >
          <span>Explore All Stories</span>
          <svg
            viewBox="0 0 17 12"
            className="w-4 h-3 stroke-current fill-none stroke-[1.8] group-hover:translate-x-1 transition-transform"
          >
            <line x1="0.1" y1="6" x2="16.2" y2="6" />
            <polyline points="10.4,11.4 16.1,6 10.4,0.6" />
          </svg>
        </div>
      </div>
    </div>
  );
};
