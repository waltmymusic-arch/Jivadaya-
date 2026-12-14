'use client';

import React, { useState, useEffect } from 'react';
import './valentin-fonts.css';

export interface ValentinProject {
  id: number;
  year: number;
  client: string;
  title: string;
  tags: string[];
  color: string;
  imageUrl?: string;
  videoUrl?: string;
}

const VALENTIN_PROJECTS: ValentinProject[] = [
  {
    id: 1,
    year: 2026,
    client: 'Annual Seva',
    title: 'Books Marathon',
    tags: ['Vedic Wisdom', 'Sankirtan', 'Distribution', 'Community', 'Seva'],
    color: '#E70000',
    imageUrl: '/jivadaya-official/sankirtan-03.jpg',
  },
  {
    id: 2,
    year: 2026,
    client: 'Festival of Joy',
    title: 'Sri Krishna Janmashtami',
    tags: ['Divine Appearance', 'Abhishek', 'Midnight Aarti', 'Kirtan', 'Maha Prasadam'],
    color: '#FA60BE',
    imageUrl: '/jivadaya-official/nvcc-temple-02-structure.jpg',
  },
  {
    id: 3,
    year: 2026,
    client: 'Sacred Celebration',
    title: 'Govardhana Puja',
    tags: ['Annakuta Festival', 'Gau Puja', 'Parikrama', 'Devotion', 'Prasadam'],
    color: '#28F5AA',
    imageUrl: '/jivadaya-official/campaign-sankirtan-devotees.jpg',
  },
  {
    id: 4,
    year: 2026,
    client: 'Holy Name Gathering',
    title: 'Prem Sankirtan Mahotsav',
    tags: ['Akhanda Harinam', 'Ecstatic Chanting', 'Mrdanga & Karatal', 'Association'],
    color: '#e31836',
    imageUrl: '/jivadaya-official/sankirtan-10-wide.jpg',
  },
  {
    id: 5,
    year: 2026,
    client: 'Grand Festival of Chariots',
    title: 'Ratha Yatra',
    tags: ['Jagannatha Chariot', 'Procession', 'Street Kirtan', 'Festival of Love'],
    color: '#2B3240',
    imageUrl: '/jivadaya-official/blog-cover-ratha-yatra-muslim-gentleman.webp',
  },
];

export const ValentinProjectsSection: React.FC = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const [curtainWidth, setCurtainWidth] = useState(100);

  // Track active project and visibility of right-side quick nav (Overlay-center)
  useEffect(() => {
    const handleScroll = () => {
      const firstCard = document.getElementById('valentin-card-1');
      const trackEl = document.getElementById('valentin-coming-soon-track');
      const comingSoonCard = document.getElementById('valentin-coming-soon');
      if (!firstCard) return;

      const firstRect = firstCard.getBoundingClientRect();
      const trackRect = trackEl ? trackEl.getBoundingClientRect() : null;
      const comingSoonRect = comingSoonCard ? comingSoonCard.getBoundingClientRect() : null;

      // Sliding curtain progress: shrinks width from 100% to 33.333% as user scrolls
      if (trackRect) {
        const windowHeight = window.innerHeight;
        const totalScroll = trackRect.height - windowHeight;
        if (totalScroll > 0) {
          const scrolled = -trackRect.top;
          const rawProgress = Math.max(0, Math.min(1, scrolled / (totalScroll * 0.65)));
          const width = 100 - rawProgress * (100 - 33.333);
          setCurtainWidth(width);
        }
      }

      // Visible while browsing between project 1 and before coming soon slide
      const inProjectZone =
        firstRect.top <= 200 &&
        (!comingSoonRect || comingSoonRect.top > window.innerHeight * 0.4);

      setIsNavVisible(inProjectZone);

      if (inProjectZone) {
        let currentIdx = 0;
        for (let i = 0; i < VALENTIN_PROJECTS.length; i++) {
          const cardEl = document.getElementById(`valentin-card-${i + 1}`);
          if (cardEl) {
            const rect = cardEl.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.35) {
              currentIdx = i;
            }
          }
        }
        setActiveProjectIndex(currentIdx);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToFirstProject = () => {
    const el = document.getElementById('valentin-card-1');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProjectNavClick = (idx: number) => {
    const el = document.getElementById(`valentin-card-${idx + 1}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="valentin-showcase-wrapper relative w-full overflow-visible select-none"
      style={{
        fontFamily: "'Bricolage Grotesque', sans-serif",
      }}
    >
      {/* =========================================================================
          SLIDE 0: LANDING "> PROJETS <" (Image 1)
          ========================================================================= */}
      <section
        id="valentin-card-0"
        className="sticky top-0 w-full h-[100vh] min-h-[640px] bg-[#f3f3f3] text-black flex flex-col justify-between overflow-hidden pt-20 sm:pt-24"
        style={{ zIndex: 1 }}
      >
        {/* Center Title "> EVENTS <" */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-4">
          <h1 className="Projects-landing--title select-none">
            EVENTS
          </h1>
        </div>

        {/* Bottom Bar with Bouncing Down Arrow */}
        <footer className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-center z-20 relative">
          <button
            onClick={handleScrollToFirstProject}
            className="p-3 text-black hover:opacity-75 transition-opacity cursor-pointer"
            style={{ animation: 'valentin-scroll-bounce 1.8s ease-in-out infinite' }}
            aria-label="Scroll down to the events"
          >
            <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
              <path
                d="M2 2L12 12L22 2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </footer>

        {/* Subtle Bottom Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-[40vh] bg-gradient-to-t from-[#f3f3f3] to-transparent pointer-events-none z-0" />
      </section>

      {/* =========================================================================
          SLIDES 1..10: PROJECT CARDS (Hugo Pinna, Voeux, Major CS2, Célia, etc.)
          ========================================================================= */}
      {VALENTIN_PROJECTS.map((project, idx) => {
        const slideZIndex = idx + 2; // Sits above previous cards

        return (
          <article
            key={project.id}
            id={`valentin-card-${idx + 1}`}
            className="ProjectSingle sticky top-0 group relative w-full h-[100vh] min-h-[640px] flex flex-col justify-between overflow-hidden text-white cursor-pointer pt-20 sm:pt-24"
            style={{
              backgroundColor: project.color,
              zIndex: slideZIndex,
            }}
          >
            {/* Background Media (Video or Image) on Hover */}
            {project.videoUrl ? (
              <video
                src={project.videoUrl}
                poster={project.imageUrl}
                autoPlay
                muted
                loop
                playsInline
                className="ProjectSingle-bgImage absolute inset-0 w-full h-full object-cover filter grayscale opacity-15 pointer-events-none transition-all duration-700 ease-out group-hover:opacity-25 group-hover:scale-105 z-0"
              />
            ) : project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.title}
                className="ProjectSingle-bgImage absolute inset-0 w-full h-full object-cover filter grayscale opacity-15 pointer-events-none transition-all duration-700 ease-out group-hover:opacity-25 group-hover:scale-105 z-0"
              />
            ) : null}

            {/* Center Content: Header, Giant Title with Chevrons on Hover, and Subtitle Tags */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 max-w-6xl mx-auto text-center space-y-3 sm:space-y-5">
              {/* Year - Client */}
              <div className="ProjectSingle-header">
                {project.year} - {project.client}
              </div>

              {/* Giant Title with Index and Animated Chevrons */}
              <div className="relative inline-flex items-center justify-center">
                {/* Corner Index */}
                <span className="ProjectSingle-title--index select-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <h2 className="ProjectSingle-title select-none">
                  {project.title}
                </h2>
              </div>

              {/* Subtitle Tags */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-base font-normal text-white/85">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="ProjectSingle-subtitle--tag inline-flex items-center">
                    {tIdx > 0 && <span className="mx-2 text-white/40">—</span>}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Bar with Slide Indicators */}
            <footer className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-center z-20 text-white/85">
              {/* Progress Indicator */}
              <div className="flex items-center space-x-1.5 sm:space-x-2 bg-black/15 backdrop-blur-xs px-3 py-1.5 rounded-full">
                {VALENTIN_PROJECTS.map((_, pIdx) => (
                  <div
                    key={pIdx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      pIdx === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </footer>
          </article>
        );
      })}

      {/* =========================================================================
          SLIDE: "COMING SOON" (Track with Pinned Sliding Curtain Animation)
          ========================================================================= */}
      <div
        id="valentin-coming-soon-track"
        className="relative w-full h-[220vh]"
        style={{ zIndex: VALENTIN_PROJECTS.length + 2 }}
      >
        <section
          id="valentin-coming-soon"
          className="Projects-comingSoon sticky top-0 w-full h-[100vh] min-h-[640px] bg-[#f6e3e3] text-[#202020] flex flex-col justify-between overflow-hidden border-t border-black/15 pt-20 sm:pt-24"
        >
          {/* Main 3 Columns Layout with Sliding Intro Curtain */}
          <div className="Projects-comingSoon--container relative flex-1 w-full flex flex-col md:flex-row z-10 overflow-hidden">
            {/* Sliding Curtain Wipe (Shrinks from 100% to 33.333% on scroll) */}
            <div
              className="Projects-comingSoon--intro hidden md:block"
              style={{
                width: `${curtainWidth}%`,
                transition: 'width 0.08s ease-out',
              }}
            />

            {/* Column 1: COMING SOON (z-index 25, always visible and centered on left 33.333%) */}
            <div className="Projects-comingSoon--intro-text-wrapper w-full md:w-1/3 flex items-center justify-center p-4 sm:p-6 select-none">
              <h2 className="select-none">
                COMING SOON
              </h2>
            </div>

            {/* Coming Soon Projects List: Covered initially by curtain, revealed as user scrolls */}
            <div className="Projects-comingSoon--list w-full md:w-2/3 md:ml-[33.333%] flex flex-col md:flex-row flex-1 h-full z-0">
              {/* Column 2: GITA CONTEST */}
              <article
                className="ProjectSingle--comingSoon group/wily relative flex-1 flex flex-col justify-between items-center p-8 border-b md:border-b-0 md:border-r border-black/20 transition-all duration-500 hover:flex-[1.4] cursor-pointer overflow-hidden"
                style={{ '--color': '#E0A030' } as React.CSSProperties}
              >
                <img
                  src="/jivadaya-official/sankirtan-01.jpg"
                  alt="Gita Contest"
                  className="ProjectSingle-bgImage absolute inset-0 w-full h-full object-cover filter grayscale opacity-0 transition-all duration-700 ease-out group-hover/wily:opacity-20 group-hover/wily:scale-105 pointer-events-none z-0"
                />
                <div className="w-full flex-1 flex flex-col items-center justify-center relative z-10 text-center">
                  <h3 className="ProjectSingle-title select-none">
                    GITA CONTEST
                  </h3>
                </div>
                <div className="ProjectSingle-header relative z-10 select-none">
                  // 2026
                </div>
              </article>

              {/* Column 3: BOOKS ON TRAIN */}
              <article
                className="ProjectSingle--comingSoon group/train relative flex-1 flex flex-col justify-between items-center p-8 transition-all duration-500 hover:flex-[1.4] cursor-pointer overflow-hidden"
                style={{ '--color': '#5B4FE0' } as React.CSSProperties}
              >
                <img
                  src="/jivadaya-official/sankirtan-07.jpg"
                  alt="Books on Train"
                  className="ProjectSingle-bgImage absolute inset-0 w-full h-full object-cover filter grayscale opacity-0 transition-all duration-700 ease-out group-hover/train:opacity-20 group-hover/train:scale-105 pointer-events-none z-0"
                />
                <div className="w-full flex-1 flex flex-col items-center justify-center relative z-10 text-center">
                  <h3 className="ProjectSingle-title select-none">
                    BOOKS ON TRAIN
                  </h3>
                </div>
                <div className="ProjectSingle-header relative z-10 select-none">
                  // 2026
                </div>
              </article>
            </div>
          </div>

          {/* Bottom spacer */}
          <div className="w-full h-8" />
        </section>
      </div>

      {/* =======================================================================
          FLOATING RIGHT-SIDE QUICK NAV MENU (Matches User Image Red Circle)
          Displays active project name + 2-digit index; clicks smoothly jump
          ======================================================================= */}
      <aside
        className={`Overlay-center ${
          isNavVisible
            ? 'opacity-100 pointer-events-auto visible'
            : 'opacity-0 pointer-events-none invisible'
        }`}
        aria-label="Quick navigation to events"
      >
        <nav className="Overlay-center--item">
          {VALENTIN_PROJECTS.map((project, idx) => {
            const isActive = activeProjectIndex === idx;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleProjectNavClick(idx)}
                className={`Overlay-center--item---text ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`Go to event ${project.title}`}
              >
                <span>{project.title}</span>
                {isActive && (
                  <span className="Overlay-center--item---index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>
    </div>
  );
};
