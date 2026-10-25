import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface NohoQuoteSectionProps {
  className?: string;
}

export const NohoQuoteSection: React.FC<NohoQuoteSectionProps> = ({ className = '' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mask0Ref = useRef<HTMLSpanElement>(null);
  const mask1Ref = useRef<HTMLSpanElement>(null);
  const mask2Ref = useRef<HTMLSpanElement>(null);
  const mask3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const lineInners = el.querySelectorAll('.noho-quote-line-inner');
      const masks = [mask0Ref.current, mask1Ref.current, mask2Ref.current, mask3Ref.current].filter(
        Boolean
      ) as HTMLSpanElement[];

      // Measure open width based on current computed font size (approx 1.25em to 1.35em)
      const getOpenWidth = (mask: HTMLSpanElement) => {
        const fontSize = parseFloat(window.getComputedStyle(mask).fontSize) || 40;
        return Math.round(fontSize * 1.32);
      };

      // Initial state: lines hidden below overflow mask
      gsap.set(lineInners, { yPercent: 110, opacity: 0 });

      // Initial state for image masks:
      // In original Noho site: masks 0, 1, 2 start open, mask 3 starts closed
      if (masks.length >= 4) {
        const w0 = getOpenWidth(masks[0]);
        const w1 = getOpenWidth(masks[1]);
        const w2 = getOpenWidth(masks[2]);

        gsap.set(masks[0], { width: w0, flexShrink: 0 });
        gsap.set(masks[1], { width: w1, flexShrink: 0 });
        gsap.set(masks[2], { width: w2, flexShrink: 0 });
        gsap.set(masks[3], { width: 0, flexShrink: 0 });
      }

      // Entrance animation on scroll
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });

      entranceTl.to(lineInners, {
        yPercent: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
      });

      // Continuous Mask Cycle Animation (OG Noho effect)
      // Cycle order:
      // Step 1: mask 2 collapses, mask 3 expands
      // Step 2: mask 0 collapses, mask 2 expands
      // Step 3: mask 3 collapses, mask 0 expands
      if (masks.length >= 4) {
        const cycleTl = gsap.timeline({
          repeat: -1,
          paused: true,
          delay: 1.2,
        });

        const DURATION = 0.55;
        const PAUSE = 1.6;
        const EASE = 'power2.inOut';

        // Step 1: Out = 2 (castor), In = 3 (fishing nets)
        cycleTl
          .to(masks[2], { width: 0, duration: DURATION, ease: EASE }, `+=${PAUSE}`)
          .to(masks[3], { width: () => getOpenWidth(masks[3]), duration: DURATION, ease: EASE }, '<');

        // Step 2: Out = 0 (furniture), In = 2 (castor)
        cycleTl
          .to(masks[0], { width: 0, duration: DURATION, ease: EASE }, `+=${PAUSE}`)
          .to(masks[2], { width: () => getOpenWidth(masks[2]), duration: DURATION, ease: EASE }, '<');

        // Step 3: Out = 3 (fishing nets), In = 0 (furniture)
        cycleTl
          .to(masks[3], { width: 0, duration: DURATION, ease: EASE }, `+=${PAUSE}`)
          .to(masks[0], { width: () => getOpenWidth(masks[0]), duration: DURATION, ease: EASE }, '<');

        // Play cycle only when section is visible in viewport
        let isObserverIntersecting = false;
        const observer = new IntersectionObserver(
          (entries) => {
            isObserverIntersecting = entries.some((e) => e.isIntersecting);
            if (isObserverIntersecting) {
              cycleTl.play();
            } else {
              cycleTl.pause();
            }
          },
          { threshold: 0.1 }
        );

        observer.observe(el);

        // Handle window resize dynamically adjusting mask widths
        const handleResize = () => {
          masks.forEach((m) => {
            if (m && parseFloat(m.style.width) > 5) {
              gsap.set(m, { width: getOpenWidth(m) });
            }
          });
        };

        window.addEventListener('resize', handleResize);

        return () => {
          observer.disconnect();
          window.removeEventListener('resize', handleResize);
          cycleTl.kill();
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="quote-section"
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-[#F1EEE9] text-[#3C3C3C] pt-4 sm:pt-6 md:pt-8 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-8 select-none ${className}`}
      style={{
        fontFamily: "'Switzer', 'Switzer Variable', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div className="max-w-[1360px] mx-auto flex flex-col items-center justify-center text-center relative z-10">
        {/* Line 1 */}
        <div className="overflow-hidden leading-[1.18] py-1">
          <div className="noho-quote-line-inner flex flex-wrap items-center justify-center font-semibold text-[20px] sm:text-[28px] md:text-[34px] lg:text-[40px] xl:text-[45px] 2xl:text-[48px] tracking-[-0.035em]">
            <span>Immerse yourself</span>
            <span
              ref={mask0Ref}
              className="inline-flex items-center justify-center overflow-hidden mx-1.5 sm:mx-2.5 md:mx-3 h-[1.14em] rounded-[4px] align-middle shadow-xs will-change-[width]"
              style={{ verticalAlign: 'middle' }}
            >
              <img
                src="/images/gita_cover_artwork_1786378955327.jpg"
                alt="Bhagavad Gita Study"
                className="w-full h-full object-cover min-w-[50px] sm:min-w-[70px] md:min-w-[85px] block select-none pointer-events-none"
                loading="lazy"
                draggable={false}
              />
            </span>
            <span>in authentic live and self-paced courses</span>
          </div>
        </div>

        {/* Line 2 */}
        <div className="overflow-hidden leading-[1.18] py-1">
          <div className="noho-quote-line-inner flex flex-wrap items-center justify-center font-semibold text-[20px] sm:text-[28px] md:text-[34px] lg:text-[40px] xl:text-[45px] 2xl:text-[48px] tracking-[-0.035em]">
            <span>taught by seasoned</span>
            <span
              ref={mask1Ref}
              className="inline-flex items-center justify-center overflow-hidden mx-1.5 sm:mx-2.5 md:mx-3 h-[1.14em] rounded-[4px] align-middle shadow-xs will-change-[width]"
              style={{ verticalAlign: 'middle' }}
            >
              <img
                src="/images/sacred_manuscripts_heritage_1787140176250.jpg"
                alt="Sacred Manuscripts Heritage"
                className="w-full h-full object-cover min-w-[50px] sm:min-w-[70px] md:min-w-[85px] block select-none pointer-events-none"
                loading="lazy"
                draggable={false}
              />
            </span>
            <span>monastic scholars, Indologists,</span>
          </div>
        </div>

        {/* Line 3 */}
        <div className="overflow-hidden leading-[1.18] py-1">
          <div className="noho-quote-line-inner flex flex-wrap items-center justify-center font-semibold text-[20px] sm:text-[28px] md:text-[34px] lg:text-[40px] xl:text-[45px] 2xl:text-[48px] tracking-[-0.035em]">
            <span>and spiritual mentors.</span>
            <span
              ref={mask2Ref}
              className="inline-flex items-center justify-center overflow-hidden mx-1.5 sm:mx-2.5 md:mx-3 h-[1.14em] rounded-[4px] align-middle shadow-xs will-change-[width]"
              style={{ verticalAlign: 'middle' }}
            >
              <img
                src="/images/vedic_temple_bg_1785921916545.jpg"
                alt="Vedic Temple Study"
                className="w-full h-full object-cover min-w-[50px] sm:min-w-[70px] md:min-w-[85px] block select-none pointer-events-none"
                loading="lazy"
                draggable={false}
              />
            </span>
            <span>All introductory courses</span>
          </div>
        </div>

        {/* Line 4 */}
        <div className="overflow-hidden leading-[1.18] py-1">
          <div className="noho-quote-line-inner flex flex-wrap items-center justify-center font-semibold text-[20px] sm:text-[28px] md:text-[34px] lg:text-[40px] xl:text-[45px] 2xl:text-[48px] tracking-[-0.035em]">
            <span>are offered free</span>
            <span
              ref={mask3Ref}
              className="inline-flex items-center justify-center overflow-hidden mx-1.5 sm:mx-2.5 md:mx-3 h-[1.14em] rounded-[4px] align-middle shadow-xs will-change-[width]"
              style={{ verticalAlign: 'middle' }}
            >
              <img
                src="/images/jivadaya_compassion_1785915877374.jpg"
                alt="Jivadaya Compassion"
                className="w-full h-full object-cover min-w-[50px] sm:min-w-[70px] md:min-w-[85px] block select-none pointer-events-none"
                loading="lazy"
                draggable={false}
              />
            </span>
            <span>or by voluntary contribution.</span>
          </div>
        </div>
      </div>

      {/* Seamless Smooth Blend Gradient into #FFFDFB */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 sm:h-24 md:h-32 bg-gradient-to-b from-transparent via-[#FFFDFB]/40 to-[#FFFDFB]"
        aria-hidden="true"
      />
    </section>
  );
};
