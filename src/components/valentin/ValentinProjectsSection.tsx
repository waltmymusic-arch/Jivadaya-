'use client';

import React, { useState, useEffect } from 'react';
import './valentin-fonts.css';
import { ValentinLogoSvg } from './ValentinLogoSvg';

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
    id: 3,
    year: 2024,
    client: 'Hugo PINNA',
    title: 'Hugo PINNA',
    tags: ['Site internet', 'Animation', 'React', 'GSAP', 'Lottie'],
    color: '#E70000',
    imageUrl: '/img/hugopinna/description.webp',
    videoUrl: '/img/hugopinna/hugopinna-hero.mp4',
  },
  {
    id: 4,
    year: 2022,
    client: 'Altimax',
    title: 'Voeux 2023',
    tags: ['Site internet', 'Animation', 'Interaction', 'GSAP', 'MatterJS', 'Lottie'],
    color: '#FA60BE',
    imageUrl: '/img/voeux2023/preview.webp',
    videoUrl: '/img/voeux2023/voeux2023-hero.mp4',
  },
  {
    id: 5,
    year: 2023,
    client: 'Altimax',
    title: 'Voeux 2024',
    tags: ['Site internet', 'Interaction', 'React', 'Three.js', 'Lottie'],
    color: '#28F5AA',
    imageUrl: '/img/voeux2024/preview.webp',
    videoUrl: '/img/voeux2024/voeux2024-hero.mp4',
  },
  {
    id: 6,
    year: 2023,
    client: 'Altimax',
    title: 'Major CS2',
    tags: ['Site internet', 'Animation', 'Interaction', 'Three.js', 'WebGL', 'Lottie'],
    color: '#e31836',
    imageUrl: '/img/major-cs2/preview.webp',
    videoUrl: '/img/major-cs2/major-cs2-all-interactions-cursor.mp4',
  },
  {
    id: 7,
    year: 2024,
    client: 'Projet personnel',
    title: 'ITS',
    tags: ['Site internet', 'Intégration front-end', 'GSAP', 'Barba.js', 'SCSS', 'Vite', 'Responsive'],
    color: '#2B3240',
    imageUrl: '/img/its/preview.webp',
    videoUrl: '/img/its/its-hero.mp4',
  },
  {
    id: 8,
    year: 2025,
    client: 'Gobelins',
    title: 'Célia',
    tags: ['Site internet', 'WebGL', 'Three.js', 'React Three Fiber', 'GSAP', 'Howler', 'Narration interactive'],
    color: '#55D976',
    imageUrl: '/img/celia/preview.webp',
    videoUrl: '/img/celia/celia-hero.mp4',
  },
  {
    id: 12,
    year: 2026,
    client: 'Projet personnel',
    title: 'Cozy place',
    tags: ['WebGL', 'Three.js', 'React Three Fiber', 'Blender', 'Web Audio'],
    color: '#7E8B4F',
    imageUrl: '/img/cozy-place/preview.webp',
    videoUrl: '/img/cozy-place/cozy-place-hero.mp4',
  },
  {
    id: 13,
    year: 2026,
    client: 'Gobelins',
    title: 'Felt',
    tags: ['Application web', 'IA', 'LLM', 'Python', 'React', 'Plateforme'],
    color: '#2727FA',
    imageUrl: '/img/felt/preview.webp',
    videoUrl: '/img/felt/felt-hero.mp4',
  },
  {
    id: 9,
    year: 2026,
    client: "L'École by CCI",
    title: 'Etudiants Gobelins',
    tags: ['Site internet', 'WebGL', 'Three.js', 'React', 'Plateforme'],
    color: '#373CF4',
    imageUrl: '/img/student-by-cci/preview.webp',
    videoUrl: '/img/student-by-cci/student-by-cci-hero.mp4',
  },
  {
    id: 10,
    year: 2025,
    client: 'Projet personnel',
    title: 'Little and Co',
    tags: ['Site internet', 'E-commerce', 'Éditorial', 'Symfony', 'Responsive'],
    color: '#E70000',
    imageUrl: '/img/little-and-co/preview.webp',
    videoUrl: '/img/little-and-co/little-and-co-preview.mp4',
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
        className="sticky top-0 w-full h-[100vh] min-h-[640px] bg-[#f3f3f3] text-black flex flex-col justify-between overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {/* Top Header Bar */}
        <header className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-between z-20">
          <div className="valentin-meta-text text-xs sm:text-sm font-semibold tracking-wider uppercase text-black">
            DÉVELOPPEUR CRÉATIF
          </div>
          <div>
            <ValentinLogoSvg className="w-20 sm:w-28 h-auto" />
          </div>
          <div className="valentin-meta-text text-xs sm:text-sm font-extrabold tracking-widest uppercase leading-none text-right text-black">
            <div>ME</div>
            <div>NU</div>
          </div>
        </header>

        {/* Center Title "> PROJETS <" matching Image 1 exact typography */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-4">
          <h1 className="Projects-landing--title select-none">
            PROJETS
          </h1>
        </div>

        {/* Bottom Bar with Bouncing Down Arrow */}
        <footer className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-between z-20 relative">
          <div className="valentin-meta-text text-xs sm:text-sm font-medium tracking-wide uppercase text-black">
            VALENTIN GASSEND, 2026
          </div>

          <button
            onClick={handleScrollToFirstProject}
            className="absolute left-1/2 -translate-x-1/2 p-3 text-black hover:opacity-75 transition-opacity cursor-pointer"
            style={{ animation: 'valentin-scroll-bounce 1.8s ease-in-out infinite' }}
            aria-label="Faire défiler jusqu'aux projets"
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

          <div className="valentin-meta-text text-xs sm:text-sm font-medium tracking-wide uppercase text-black">
            BASÉ À CHAMBÉRY
          </div>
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
            className="ProjectSingle sticky top-0 group relative w-full h-[100vh] min-h-[640px] flex flex-col justify-between overflow-hidden text-white cursor-pointer"
            style={{
              backgroundColor: project.color,
              zIndex: slideZIndex,
            }}
          >
            {/* Top Bar for Slide */}
            <header className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-between z-20 text-white/85">
              <div className="valentin-meta-text text-xs sm:text-sm font-semibold tracking-wider uppercase">
                DÉVELOPPEUR CRÉATIF
              </div>
              <div>
                <ValentinLogoSvg className="w-20 sm:w-28 h-auto" />
              </div>
              <div className="valentin-meta-text text-xs sm:text-sm font-extrabold tracking-widest uppercase leading-none text-right">
                <div>ME</div>
                <div>NU</div>
              </div>
            </header>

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
            <footer className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-between z-20 text-white/85">
              <div className="valentin-meta-text text-xs sm:text-sm font-medium tracking-wide uppercase">
                VALENTIN GASSEND, 2026
              </div>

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

              <div className="valentin-meta-text text-xs sm:text-sm font-medium tracking-wide uppercase">
                BASÉ À CHAMBÉRY
              </div>
            </footer>
          </article>
        );
      })}

      {/* =========================================================================
          SLIDE: "PROCHAINEMENT" (Track with Pinned Sliding Curtain Animation)
          ========================================================================= */}
      <div
        id="valentin-coming-soon-track"
        className="relative w-full h-[220vh]"
        style={{ zIndex: VALENTIN_PROJECTS.length + 2 }}
      >
        <section
          id="valentin-coming-soon"
          className="Projects-comingSoon sticky top-0 w-full h-[100vh] min-h-[640px] bg-[#f6e3e3] text-[#202020] flex flex-col justify-between overflow-hidden border-t border-black/15"
        >
          {/* Top Header Bar spanning across top */}
          <header className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-between z-30 pointer-events-none">
            <div className="valentin-meta-text text-xs sm:text-sm font-semibold tracking-wider uppercase text-black">
              DÉVELOPPEUR CRÉATIF
            </div>
            <div>
              <ValentinLogoSvg className="w-20 sm:w-28 h-auto" />
            </div>
            <div className="valentin-meta-text text-xs sm:text-sm font-extrabold tracking-widest uppercase leading-none text-right text-black">
              <div>ME</div>
              <div>NU</div>
            </div>
          </header>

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

            {/* Column 1: PROCHAINEMENT (z-index 25, always visible and centered on left 33.333%) */}
            <div className="Projects-comingSoon--intro-text-wrapper w-full md:w-1/3 flex items-center justify-center p-4 sm:p-6 select-none">
              <h2 className="select-none">
                PROCHAINEMENT
              </h2>
            </div>

            {/* Coming Soon Projects List: Covered initially by curtain, revealed as user scrolls */}
            <div className="Projects-comingSoon--list w-full md:w-2/3 md:ml-[33.333%] flex flex-col md:flex-row flex-1 h-full z-0">
              {/* Column 2: COACH WILY */}
              <article
                className="ProjectSingle--comingSoon group/wily relative flex-1 flex flex-col justify-between items-center p-8 border-b md:border-b-0 md:border-r border-black/20 transition-all duration-500 hover:flex-[1.4] cursor-pointer overflow-hidden"
                style={{ '--color': '#E0A030' } as React.CSSProperties}
              >
                <img
                  src="/img/wily/preview.webp"
                  alt="Coach Wily preview"
                  className="ProjectSingle-bgImage absolute inset-0 w-full h-full object-cover filter grayscale opacity-0 transition-all duration-700 ease-out group-hover/wily:opacity-20 group-hover/wily:scale-105 pointer-events-none z-0"
                />
                <div className="w-full flex-1 flex flex-col items-center justify-center relative z-10 text-center">
                  <h3 className="ProjectSingle-title select-none">
                    COACH WILY
                  </h3>
                </div>
                <div className="ProjectSingle-header relative z-10 select-none">
                  // 2026
                </div>
              </article>

              {/* Column 3: TRAIN */}
              <article
                className="ProjectSingle--comingSoon group/train relative flex-1 flex flex-col justify-between items-center p-8 transition-all duration-500 hover:flex-[1.4] cursor-pointer overflow-hidden"
                style={{ '--color': '#5B4FE0' } as React.CSSProperties}
              >
                <img
                  src="/img/train/preview.webp"
                  alt="Train preview"
                  className="ProjectSingle-bgImage absolute inset-0 w-full h-full object-cover filter grayscale opacity-0 transition-all duration-700 ease-out group-hover/train:opacity-20 group-hover/train:scale-105 pointer-events-none z-0"
                />
                <div className="w-full flex-1 flex flex-col items-center justify-center relative z-10 text-center">
                  <h3 className="ProjectSingle-title select-none">
                    TRAIN
                  </h3>
                </div>
                <div className="ProjectSingle-header relative z-10 select-none">
                  // 2026
                </div>
              </article>
            </div>
          </div>

          {/* Bottom Bar spanning across all 3 columns */}
          <footer className="w-full px-6 py-6 sm:px-12 sm:py-8 flex items-center justify-between z-30 pointer-events-none">
            <div className="valentin-meta-text text-xs sm:text-sm font-medium tracking-wide uppercase text-black">
              VALENTIN GASSEND, 2026
            </div>
            <div className="valentin-meta-text text-xs sm:text-sm font-medium tracking-wide uppercase text-black">
              BASÉ À CHAMBÉRY
            </div>
          </footer>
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
        aria-label="Navigation rapide vers les projets"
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
                aria-label={`Aller au projet ${project.title}`}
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
