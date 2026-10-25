import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const BASE_GALLERY_ITEMS = [
  {
    id: 'gita-as-it-is',
    title: 'Bhagavad Gita As It Is',
    src: '/assets/images/gita_cover_fullbleed_1786379657871.jpg',
    alt: 'Bhagavad Gita As It Is',
  },
  {
    id: 'srimad-bhagavatam-vol1',
    title: 'Srimad Bhagavatam - Canto 1',
    src: '/assets/images/srimad_bhagavatam_cover_1786877364274.jpg',
    alt: 'Srimad Bhagavatam',
  },
  {
    id: 'krishna-supreme',
    title: 'Krishna: The Supreme Personality of Godhead',
    src: '/assets/images/krishna_book_cover_1786877418328.jpg',
    alt: 'Krishna Book',
  },
  {
    id: 'science-self-realization',
    title: 'The Science of Self-Realization',
    src: '/assets/images/science_self_realization_cover_1786877383118.jpg',
    alt: 'The Science of Self-Realization',
  },
  {
    id: 'nectar-of-devotion',
    title: 'The Nectar of Devotion',
    src: '/assets/images/nectar_devotion_cover_1786877457921.jpg',
    alt: 'The Nectar of Devotion',
  },
  {
    id: 'chaitanya-charitamrita',
    title: 'Sri Caitanya-caritamrta',
    src: '/assets/images/chaitanya_charitamrita_cover_1786877476641.jpg',
    alt: 'Sri Caitanya-caritamrta',
  },
  {
    id: 'ramayana',
    title: 'Ramayana: The Epic Chronicle',
    src: '/assets/images/ramayana_book_cover_1786877439811.jpg',
    alt: 'Ramayana',
  },
  {
    id: 'sri-isopanisad',
    title: 'Sri Isopanisad',
    src: '/assets/images/sri_isopanisad_cover_1786877511725.jpg',
    alt: 'Sri Isopanisad',
  },
  {
    id: 'jivadaya-compassion',
    title: 'Compassion to All Living Beings',
    src: '/assets/images/jivadaya_compassion_cover_1786877401628.jpg',
    alt: 'Compassion to All Living Beings',
  },
  {
    id: 'brahma-samhita',
    title: 'Sri Brahma-samhita',
    src: '/assets/images/brahma_samhita_cover_1786877588766.jpg',
    alt: 'Sri Brahma-samhita',
  },
  {
    id: 'higher-taste',
    title: 'The Higher Taste Cookbook',
    src: '/assets/images/higher_taste_cookbook_cover_1786877547633.jpg',
    alt: 'The Higher Taste',
  },
  {
    id: 'queen-kunti',
    title: 'Teachings of Queen Kunti',
    src: '/assets/images/queen_kunti_cover_1786877624930.jpg',
    alt: 'Teachings of Queen Kunti',
  },
  {
    id: 'perfection-of-yoga',
    title: 'The Perfection of Yoga',
    src: '/assets/images/perfection_yoga_cover_1786877606108.jpg',
    alt: 'The Perfection of Yoga',
  },
  {
    id: 'teachings-kapila',
    title: 'The Teachings of Lord Kapila',
    src: '/assets/images/kapila_cover_1786877672631.jpg',
    alt: 'The Teachings of Lord Kapila',
  },
];

// Double items for seamless infinite train loop
const ALL_ITEMS = [...BASE_GALLERY_ITEMS, ...BASE_GALLERY_ITEMS];

interface NohoGalleryStripProps {
  className?: string;
  onSelectBook?: (bookId: string) => void;
}

export const NohoGalleryStrip: React.FC<NohoGalleryStripProps> = ({ className = '', onSelectBook }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      const items = Array.from(track.querySelectorAll<HTMLElement>('.noho-gallery-item'));
      const images = Array.from(track.querySelectorAll<HTMLElement>('.gallery-image'));

      // -----------------------------------------------------------------
      // 1. ENTRANCE ANIMATION: All strip cards rise up from down in sequence
      // The entire card (image + rounded shape) rises up together from bottom.
      // Zero pre-existing square cutout boxes because cards rise up as complete images!
      // -----------------------------------------------------------------
      gsap.fromTo(
        items,
        {
          y: 90,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.035,
          ease: 'power3.out',
          onComplete: () => {
            gsap.set(items, { clearProps: 'y' });
          },
        }
      );

      // -----------------------------------------------------------------
      // 2. CONTINUOUS "TRAIN" MARQUEE MOTION (LEFT TO RIGHT, FAST & SMOOTH GLIDE)
      // Moving continuously from left to right (-50% -> 0%) like a train on a track
      // -----------------------------------------------------------------
      const trainTween = gsap.fromTo(
        track,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 13, // Fast, energetic and smooth train glide (reduced from 22s)
          ease: 'none',
          repeat: -1,
        }
      );

      // -----------------------------------------------------------------
      // 3. SCALE & PARTING HELPER (Single Target - Zero Overlap / Sticking)
      // When targetIdx expands, all items to the left move left by shiftAmount,
      // and all items to the right move right by shiftAmount. Every card gap
      // is strictly preserved or expanded. Cards can NEVER stick or overlap.
      // -----------------------------------------------------------------
      const scaleCardAt = (targetIdx: number | null, scale = 1.25, duration = 0.32) => {
        if (targetIdx === null || scale === 1) {
          items.forEach((item) => {
            gsap.to(item, {
              scaleX: 1,
              scaleY: 1,
              x: 0,
              duration,
              ease: 'power2.out',
              overwrite: 'auto',
            });
            gsap.set(item, { zIndex: 1 });
          });
          return;
        }

        const targetItem = items[targetIdx];
        if (!targetItem) return;

        const u = targetItem.offsetWidth || 160;
        const k = (scale - 1) / 2;
        const shiftAmount = u * k;

        items.forEach((item, p) => {
          if (p === targetIdx) {
            gsap.set(item, { zIndex: 30 });
            gsap.to(item, {
              scaleX: scale,
              scaleY: scale,
              x: 0,
              transformOrigin: 'bottom center',
              duration,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          } else {
            const shift = p < targetIdx ? -shiftAmount : shiftAmount;
            gsap.set(item, { zIndex: 1 });
            gsap.to(item, {
              scaleX: 1,
              scaleY: 1,
              x: shift,
              duration,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          }
        });
      };

      // -----------------------------------------------------------------
      // 4. SEQUENTIAL ONE-BY-ONE SPOTLIGHT PULSE (BIG & SMALL IN SEQUENCE)
      // Picks on-screen visible cards in sequence as the train glides past!
      // -----------------------------------------------------------------
      let lastSpotlightIdx = -1;
      let isManualHover = false;
      let pulseInterval: any = null;

      const getNextVisibleTarget = (): number => {
        if (typeof window === 'undefined') return 0;
        const leftBoundary = 40;
        const rightBoundary = window.innerWidth - 40;

        const visibleItems = items
          .map((item, idx) => {
            const rect = item.getBoundingClientRect();
            return { idx, left: rect.left, right: rect.right };
          })
          .filter((v) => v.right > leftBoundary && v.left < rightBoundary);

        if (visibleItems.length === 0) {
          return (lastSpotlightIdx + 1) % items.length;
        }

        // Pick next card in sequence from visible items
        const nextInVisible = visibleItems.find((v) => v.idx > lastSpotlightIdx);
        if (nextInVisible) {
          return nextInVisible.idx;
        }
        return visibleItems[0].idx;
      };

      const runPulseStep = () => {
        if (isManualHover) return;

        const target = getNextVisibleTarget();
        lastSpotlightIdx = target;

        // 1. Expand current card
        scaleCardAt(target, 1.25, 0.32);

        // 2. Hold big, then return to normal size
        setTimeout(() => {
          if (isManualHover) return;
          scaleCardAt(null, 1, 0.28);
        }, 750);
      };

      const startPulseCycle = () => {
        if (pulseInterval) clearInterval(pulseInterval);
        pulseInterval = setInterval(runPulseStep, 1250);
      };

      // Start after initial reveal
      const initTimer = setTimeout(() => {
        runPulseStep();
        startPulseCycle();
      }, 700);

      // -----------------------------------------------------------------
      // 5. HOVER CONTROLS: Slow train on hover, manual card expansion
      // -----------------------------------------------------------------
      items.forEach((item, idx) => {
        item.addEventListener('mouseenter', () => {
          isManualHover = true;
          if (pulseInterval) clearInterval(pulseInterval);
          // Slow down train on manual hover for leisurely inspection
          trainTween.timeScale(0.2);
          scaleCardAt(idx, 1.25, 0.32);
        });

        item.addEventListener('mouseleave', () => {
          isManualHover = false;
          trainTween.timeScale(1);
          scaleCardAt(null, 1, 0.28);
          startPulseCycle();
        });
      });

      return () => {
        clearTimeout(initTimer);
        if (pulseInterval) clearInterval(pulseInterval);
        trainTween.kill();
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`gallery-collection-parent w-full relative select-none pt-[9vw] sm:pt-[5vw] lg:pt-[3.8vw] pb-2 sm:pb-4 overflow-hidden ${className}`}
      style={{ overflow: 'hidden' }}
    >
      {/* Train track container moving infinitely from left to right */}
      <div className="w-full overflow-visible">
        <div
          ref={trackRef}
          className="gallery-collection-list mouse-scroll-list flex items-end gap-[0.85vw] w-max will-change-transform"
          style={{
            overflow: 'visible',
          }}
        >
          {ALL_ITEMS.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={() => onSelectBook?.(item.id)}
              title={item.title}
              className="noho-gallery-item gallery-collection-item mouse-scroll-item flex-none w-[26vw] h-[33.5vw] sm:w-[14vw] sm:h-[18vw] lg:w-[11.2vw] lg:h-[14.4vw] rounded-xl sm:rounded-2xl overflow-hidden relative cursor-pointer will-change-transform shadow-sm hover:shadow-lg transition-shadow"
              style={{ opacity: 0 }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="eager"
                draggable={false}
                className="gallery-image w-full h-full object-cover select-none pointer-events-none will-change-transform block rounded-xl sm:rounded-2xl"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
