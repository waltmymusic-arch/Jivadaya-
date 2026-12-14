'use client';

import React, { memo, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TEAM_MEMBERS } from '../data/team';
import '../styles/meet-team.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

import { useContent } from '../utils/siteContent';
import type { TeamMember } from '../types';

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === 'left' ? 'M10 2.5 4.5 8l5.5 5.5' : 'M6 2.5 11.5 8 6 13.5'} />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

/**
 * "Meet our team": the section pins while the page scroll slides the cards sideways until all 8 are seen,
 * then releases. One ScrollTrigger (reads Lenis through the app's existing ScrollTrigger.update), the track is
 * moved with a single transform and arrow state is toggled through the DOM, so scrolling never re-renders React.
 */
export const MeetOurTeam: React.FC = memo(() => {
  const team = useContent<TeamMember>('team', TEAM_MEMBERS);
  const MEMBERS = useMemo(() => team.slice(0, 8), [team]);
  const membersKey = MEMBERS.map((m) => m.id).join('|');
  const outerRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    const prev = prevRef.current;
    const next = nextRef.current;
    if (!outer || !rail || !track || !prev || !next) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let distance = 0; // horizontal travel of the track
    let step = 0; // one card + gap
    let progress = 0;
    let st: ScrollTrigger | null = null;

    const apply = (p: number) => {
      progress = p;
      track.style.transform = `translate3d(${-p * distance}px,0,0)`;
      prev.disabled = p < 0.005;
      next.disabled = p > 0.995;
    };

    const measure = () => {
      const cards = track.children;
      const first = cards[0] as HTMLElement | undefined;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      step = first ? first.offsetWidth + gap : 0;
      const railPaddingRight = parseFloat(getComputedStyle(rail).paddingRight) || 0;
      const visible = rail.clientWidth - railPaddingRight;
      distance = Math.max(0, track.scrollWidth - visible);
      // pinned scroll = the horizontal travel (never shorter than half a screen so it still reads as a scene)
      outer.style.height = `${window.innerHeight + Math.max(distance, window.innerHeight * 0.5)}px`;
      apply(st ? st.progress : progress);
    };

    const scrollToProgress = (p: number) => {
      if (!st) return;
      const y = st.start + (st.end - st.start) * Math.max(0, Math.min(1, p));
      const lenis = (window as any).__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') lenis.scrollTo(y, { duration: 0.9 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    };

    const onPrev = () => scrollToProgress(progress - (distance ? step / distance : 0));
    const onNext = () => scrollToProgress(progress + (distance ? step / distance : 0));
    prev.addEventListener('click', onPrev);
    next.addEventListener('click', onNext);

    const ctx = gsap.context(() => {
      st = ScrollTrigger.create({
        trigger: outer,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
    }, outer);

    const ro = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    ro.observe(rail);
    measure();
    // the card photos define the track width once decoded
    const imgs = Array.from(track.querySelectorAll('img'));
    const onImg = () => measure();
    imgs.forEach((i) => i.addEventListener('load', onImg, { once: true }));

    return () => {
      ro.disconnect();
      prev.removeEventListener('click', onPrev);
      next.removeEventListener('click', onNext);
      imgs.forEach((i) => i.removeEventListener('load', onImg));
      ctx.revert();
      outer.style.height = '';
      track.style.transform = '';
    };
    // re-measure only when the set of people actually changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [membersKey]);

  return (
    <section ref={outerRef} id="meet-our-team" className="mt-outer" aria-labelledby="meet-team-title">
      <div className="mt-stage">
        <div className="mt-intro">
          <h2 id="meet-team-title" className="mt-title">
            Meet our team
          </h2>
          <p className="mt-lead">
            Serving Srila Prabhupada’s mission with devotion drives us to share eternal wisdom and mercy. This wouldn’t be possible without the
            devotees behind the wheel of Jivadaya.
          </p>
          <div className="mt-nav">
            <button ref={prevRef} type="button" className="mt-arrow" aria-label="Previous team members" disabled>
              <Chevron dir="left" />
            </button>
            <button ref={nextRef} type="button" className="mt-arrow" aria-label="Next team members">
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <div ref={railRef} className="mt-rail">
          <div ref={trackRef} className="mt-track">
            {MEMBERS.map((m) => (
              <article key={m.id} className="mt-card">
                <div className="mt-photo">
                  {m.image && <img src={m.image} alt={m.name} loading="lazy" decoding="async" draggable={false} />}
                </div>
                <h3 className="mt-name">{m.name}</h3>
                <p className="mt-role">{m.title}</p>
                {m.contactEmail && (
                  <a className="mt-social" href={`mailto:${m.contactEmail}`} aria-label={`Email ${m.name}`}>
                    <MailIcon />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
MeetOurTeam.displayName = 'MeetOurTeam';
