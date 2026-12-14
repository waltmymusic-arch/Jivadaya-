'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/about-teaser.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AboutTeaserProps {
  /** Opens the existing About Us page (the same route the navbar "About us" item uses). */
  onKnowMore: () => void;
}

// Pillar wording is the site's own (MissionSection).
const PILLARS = [
  { title: 'Jiva Daya (Universal Mercy)', sub: 'Kindness to All Beings' },
  { title: 'Pure Vedantic Literature', sub: 'Uncompromised Spiritual Truth' },
  { title: 'Selfless Service (Seva)', sub: 'Nourishing Body & Spirit' },
];

/**
 * Short About Us introduction under The Mandelo Methodology.
 * One scrubbed timeline (reverses on scroll up) + one parallax trigger, both on the app's existing
 * GSAP ScrollTrigger instance (Lenis already drives ScrollTrigger.update).
 */
export const AboutTeaser: React.FC<AboutTeaserProps> = ({ onKnowMore }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const q = <T extends Element>(sel: string) => section.querySelector<T>(sel);
    const eyebrow = q('.at-eyebrow');
    const words = section.querySelectorAll('.at-word > span');
    const lead = q('.at-lead');
    const text = q('.at-text');
    const cta = q('.at-cta');
    const frame = q<HTMLElement>('.at-frame');
    const img = q('.at-frame img');
    const outline = q('.at-outline');
    const rings = q('.at-rings');
    const glow = q('.at-glow');
    const chip = q('.at-chip');
    const line = q('.at-pillars__line');
    const pillars = section.querySelectorAll('.at-pillar');
    if (!eyebrow || !lead || !text || !cta || !frame || !img || !outline || !rings || !glow || !chip || !line) return;

    const ctx = gsap.context(() => {
      const curve = () => Math.min(120, Math.max(40, window.innerWidth * 0.08)); // same clamp as --at-r
      gsap.set(words, { yPercent: 110 });
      gsap.set([eyebrow, lead, text], { opacity: 0, y: 28 });
      gsap.set(cta, { opacity: 0, y: 24 });
      gsap.set(pillars, { opacity: 0, y: 24 });
      gsap.set(line, { scaleX: 0 });
      gsap.set(chip, { opacity: 0, y: 14 });
      gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 22px 22px)' });
      gsap.set(img, { scale: 1.28 });
      gsap.set(rings, { opacity: 0, scale: 0.86 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          end: 'top 4%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        section,
        { borderTopLeftRadius: () => curve(), borderTopRightRadius: () => curve() },
        { borderTopLeftRadius: 28, borderTopRightRadius: 28, duration: 0.9 },
        0
      )
        .to(eyebrow, { opacity: 1, y: 0, duration: 0.2 }, 0.04)
        .to(words, { yPercent: 0, duration: 0.34, stagger: 0.1, ease: 'power3.out' }, 0.08)
        .to(lead, { opacity: 1, y: 0, duration: 0.26 }, 0.3)
        .to(text, { opacity: 1, y: 0, duration: 0.24 }, 0.4)
        .to(cta, { opacity: 1, y: 0, duration: 0.2 }, 0.5)
        .to(rings, { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' }, 0.08)
        .to(frame, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 22px 22px)', duration: 0.6, ease: 'power2.inOut' }, 0.1)
        .to(img, { scale: 1, duration: 0.8 }, 0.1)
        .to(chip, { opacity: 1, y: 0, duration: 0.18 }, 0.52)
        .to(line, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, 0.56)
        .to(pillars, { opacity: 1, y: 0, duration: 0.22, stagger: 0.08 }, 0.6);

      // Depth: image drifts against the page, outline/glow the other way, rings turn slowly.
      const depth = { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true };
      gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: depth });
      gsap.fromTo(outline, { y: 18 }, { y: -18, ease: 'none', scrollTrigger: depth });
      gsap.fromTo(glow, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: depth });
      gsap.fromTo(rings, { rotation: -14 }, { rotation: 14, ease: 'none', scrollTrigger: depth });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // keep modified clicks (new tab) native; plain clicks use the app's own navigation
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onKnowMore();
  };

  return (
    <section ref={sectionRef} id="about-teaser" className="at-section" aria-labelledby="about-teaser-title">
      <div className="at-inner">
        <div className="at-copy">
          <p className="at-eyebrow">About Jivadaya</p>

          <h2 id="about-teaser-title" className="at-title">
            <span className="at-word"><span>About</span></span>{' '}
            <span className="at-word"><span className="at-serif">Us.</span></span>
          </h2>

          <p className="at-lead">
            Printing sacred Vedic literature with devotional care, Jivadaya shares eternal wisdom to illuminate each soul.
          </p>
          <p className="at-text">
            Alongside, daily sanctified prasadam nourishes hearts and bodies with unconditional mercy.
          </p>

          <a href="#about-us" className="at-cta" onClick={handleClick}>
            <span className="at-cta__label">Know More</span>
            <span className="at-cta__arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8h12M9 3l5 5-5 5" />
              </svg>
            </span>
          </a>
        </div>

        <div className="at-visual">
          <div className="at-rings" aria-hidden="true">
            <svg viewBox="0 0 1000 1000">
              <circle cx="500" cy="500" r="470" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
              <circle cx="500" cy="500" r="430" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 7" />
              <circle cx="500" cy="500" r="390" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
            </svg>
          </div>
          <div className="at-glow" aria-hidden="true" />
          <div className="at-outline" aria-hidden="true" />
          <div className="at-frame">
            <img
              src="/images/jivadaya_mercy_beings_1787140125454.jpg"
              alt="Jiva Daya, universal mercy: a sage resting among deer, a cow and birds beneath a banyan tree"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="at-chip">
            <strong>Jiva Daya</strong>
            <span>Universal Mercy</span>
          </div>
        </div>

        <ul className="at-pillars">
          <li className="at-pillars__line" aria-hidden="true" />
          {PILLARS.map((p, i) => (
            <li key={p.title} className="at-pillar">
              <span className="at-pillar__num" aria-hidden="true">0{i + 1}</span>
              <h3 className="at-pillar__title">{p.title}</h3>
              <p className="at-pillar__sub">{p.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
