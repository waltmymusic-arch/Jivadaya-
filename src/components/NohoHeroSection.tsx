import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface NohoHeroProps {
  className?: string;
}

export const NohoHeroSection: React.FC<NohoHeroProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const curtainDark = containerRef.current?.querySelector('.noho-curtain-dark');
      const curtainLight = containerRef.current?.querySelector('.noho-curtain-light');
      const heroContent = containerRef.current?.querySelector('.noho-hero-content');
      const titleLines = containerRef.current?.querySelectorAll('.noho-title-line');
      const tiles = containerRef.current?.querySelectorAll('.noho-grid-mask');

      // Set initial states for the 2-layer upward reveal curtain
      // Layer 1: Dark Raven (#3C3C3C), Layer 2: Light Oatmeal (#E7E2DA)
      gsap.set(curtainDark, { yPercent: 0 });
      gsap.set(curtainLight, { yPercent: 0 });
      gsap.set(heroContent, { y: 60, opacity: 0.95 });
      gsap.set(titleLines || [], { yPercent: 110, opacity: 0 });
      gsap.set(tiles || [], { y: 35, opacity: 0, scale: 0.92 });

      // Two layers slide UP sequentially, then the page content snaps into place
      const tl = gsap.timeline({ delay: 0.1 });

      tl
        // 1st Layer: Dark curtain slides UP
        .to(curtainDark, {
          yPercent: -100,
          duration: 0.85,
          ease: 'power3.inOut',
        })
        // 2nd Layer: Light tone curtain slides UP closely following Layer 1
        .to(curtainLight, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power3.inOut',
        }, '-=0.55')
        // Hero content settles in place as curtains clear
        .to(heroContent, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
        }, '-=0.5')
        // Headline text lines pop up smoothly
        .to(titleLines || [], {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.1,
          ease: 'power3.out',
        }, '-=0.4')
        // Photo tiles pop up
        .to(tiles || [], {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'back.out(1.4)',
        }, '-=0.7');

      // 2. Interactive subtle mouse parallax on image grid
      const rightGrid = containerRef.current?.querySelector('.noho-right-grid');
      const handleMouseMove = (e: MouseEvent) => {
        if (!rightGrid) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        gsap.to(rightGrid, {
          x: x * 20,
          y: y * 20,
          duration: 1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      const sectionEl = containerRef.current;
      sectionEl?.addEventListener('mousemove', handleMouseMove);

      return () => {
        sectionEl?.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className={`noho-hero-scope relative w-full overflow-hidden bg-[#F1EEE9] text-[#3C3C3C] ${className}`}
      style={{
        fontFamily: "'Switzer', 'Switzer Variable', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* 2 UPWARD SLIDING CURTAIN LAYERS (Matches OG noho preloader) */}
      {/* Layer 1: Charcoal / Raven Black */}
      <div
        className="noho-curtain-dark pointer-events-none absolute inset-0 z-50 bg-[#3C3C3C] will-change-transform"
      />
      {/* Layer 2: Muted Oat / Warm Neutral Accent */}
      <div
        className="noho-curtain-light pointer-events-none absolute inset-0 z-40 bg-[#D7D1C7] will-change-transform"
      />

      <div className="noho-hero-content w-full min-h-[92vh] lg:min-h-screen flex flex-col lg:flex-row items-stretch justify-between relative z-10 will-change-transform">
        
        {/* LEFT COLUMN: Kinetic Headline & Subtitle Vertically Centered */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center py-12 sm:py-16 lg:py-20 px-6 sm:px-12 lg:px-16 z-10">
          
          {/* Kinetic Big Headline & Subtitle */}
          <div className="space-y-3 sm:space-y-4">
            {/* Desktop / Tablet View */}
            <div className="hidden sm:block space-y-1 sm:space-y-2">
              <div className="overflow-hidden pb-1 sm:pb-2">
                <h1
                  className="noho-title-line noho-sacred-title text-5xl sm:text-7xl lg:text-[5.8vw] xl:text-[6.4vw] 2xl:text-[92px] leading-[0.98] font-serif font-bold tracking-tight text-[#2E1F14]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Sacred Courses &amp;
                </h1>
              </div>
              <div className="overflow-hidden pb-1 sm:pb-2">
                <h1
                  className="noho-title-line noho-sacred-title text-5xl sm:text-7xl lg:text-[5.8vw] xl:text-[6.4vw] 2xl:text-[92px] leading-[0.98] font-serif font-bold tracking-tight text-[#2E1F14]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Wisdom Study
                </h1>
              </div>
              <div className="overflow-hidden pt-2 sm:pt-4">
                <p className="noho-title-line text-lg sm:text-2xl md:text-3xl lg:text-[1.8vw] xl:text-[1.9vw] leading-snug font-normal text-[#3C3C3C]/80 tracking-[-0.02em]">
                  Learn Timeless Philosophy &amp; Ancient Sanskrit Verses
                </p>
              </div>
            </div>

            {/* Mobile View */}
            <div className="block sm:hidden space-y-1">
              <div className="overflow-hidden pb-1">
                <h1
                  className="noho-title-line noho-sacred-title text-4xl leading-[1.04] font-serif font-bold tracking-tight text-[#2E1F14]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Sacred Courses &amp;
                </h1>
              </div>
              <div className="overflow-hidden pb-1">
                <h1
                  className="noho-title-line noho-sacred-title text-4xl leading-[1.04] font-serif font-bold tracking-tight text-[#2E1F14]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Wisdom Study
                </h1>
              </div>
              <div className="overflow-hidden pt-2">
                <p className="noho-title-line text-base leading-relaxed font-normal text-[#3C3C3C]/80 tracking-tight">
                  Learn Timeless Philosophy &amp; Ancient Sanskrit Verses
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Asymmetric Dynamic Mosaic Photo Grid */}
        <div className="w-full lg:w-1/2 bg-[#E7E2DA] flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-hidden">
          <div
            className="noho-right-grid grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl w-full will-change-transform"
            style={{
              gridTemplateAreas: `
                "img1 img2 . ."
                ". img3 img4 img5"
                "img6 img7 . ."
              `,
            }}
          >
            {/* Tile 1: Sacred Sanskrit Manuscripts & Heritage */}
            <div
              className="noho-grid-mask relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img1' }}
            >
              <img
                src="/images/sacred_manuscripts_heritage_1787140176250.jpg"
                alt="Sacred Sanskrit Manuscripts"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

            {/* Tile 2: Majestic Vedic Temple Wisdom */}
            <div
              className="noho-grid-mask relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img2' }}
            >
              <img
                src="/images/vedic_temple_bg_1785921916545.jpg"
                alt="Vedic Temple Wisdom"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

            {/* Tile 3: Monastic Scholar Scripture Reading */}
            <div
              className="noho-grid-mask relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img3' }}
            >
              <img
                src="/images/prabhupada_reading_bhagavatam_1786376085234.jpg"
                alt="Monastic Scholar Contemplating Srimad Bhagavatam"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

            {/* Tile 4: Meditation & Inner Realization */}
            <div
              className="noho-grid-mask relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img4' }}
            >
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
                alt="Meditation & Yoga of Wisdom"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

            {/* Tile 5: Pure Vedantic Literature (Desktop) */}
            <div
              className="noho-grid-mask hidden sm:block relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img5' }}
            >
              <img
                src="/images/pure_vedantic_literature_1787140151884.jpg"
                alt="Pure Vedantic Literature"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

            {/* Tile 6: Jivadaya Mercy & Compassion */}
            <div
              className="noho-grid-mask relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img6' }}
            >
              <img
                src="/images/jivadaya_compassion_1785915877374.jpg"
                alt="Jivadaya Compassion"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

            {/* Tile 7: Devotional Community Seva & Learning */}
            <div
              className="noho-grid-mask relative overflow-hidden rounded-md sm:rounded-lg shadow-sm aspect-[3/4] sm:aspect-square bg-transparent"
              style={{ gridArea: 'img7' }}
            >
              <img
                src="/images/selfless_service_seva_1787140202082.jpg"
                alt="Devotional Seva and Learning"
                className="noho-grid-img w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
