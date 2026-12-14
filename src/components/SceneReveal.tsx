'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/scene-reveal.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Website version of Scene.mp4, rebuilt from measurements of every frame (480x600 reference frame):
 *   0.0-1.0s  words of the headline rise out of line masks, then the sub copy lines
 *   2.0-3.0s  headline slides up, sub copy slides down, a portrait grows from a dot at the centre
 *   3.8-5.0s  the portrait grows to full screen while the rest of the page scales down behind it;
 *             the wordmark is wiped in from the top with the figure's head in front of it
 * The intro (0-1.0s) plays on entry; 2.0-5.0s is scrubbed by scroll on a CSS-sticky stage (reverses on scroll up).
 */

// normalized photo growth after the hold, from the measured frames (t in video seconds)
const GROW: [number, number][] = [
  [3.8, 0], [3.9, 0.03], [4.0, 0.342], [4.1, 0.549], [4.2, 0.762], [4.3, 0.84], [4.4, 0.896],
  [4.5, 0.936], [4.6, 0.964], [4.7, 0.98], [4.8, 0.99], [4.9, 0.997], [5.0, 1],
];
// scale of everything behind the photo
const GROUP_SCALE: [number, number][] = [[3.9, 1], [4.0, 0.895], [4.05, 0.85], [4.1, 0.82], [4.2, 0.75], [4.4, 0.65], [5.0, 0.55]];

const lerpTable = (table: [number, number][], t: number) => {
  if (t <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) {
    if (t <= table[i][0]) {
      const [t0, v0] = table[i - 1];
      const [t1, v1] = table[i];
      return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
    }
  }
  return table[table.length - 1][1];
};

const T0 = 1.6; // timeline starts at this video time (the hold after the intro)

export const SceneReveal: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const q = <T extends Element>(sel: string) => outer.querySelector<T>(sel);
    const stage = q<HTMLElement>('.sr-stage');
    const group = q<HTMLElement>('.sr-group');
    const title = q<HTMLElement>('.sr-title');
    const sub = q<HTMLElement>('.sr-sub');
    const card = q<HTMLElement>('.sr-card');
    const markWrap = q<HTMLElement>('.sr-mark-wrap');
    const head = q<HTMLElement>('.sr-head');
    const words = outer.querySelectorAll('.sr-word > span');
    const slines = outer.querySelectorAll('.sr-sline > span');
    if (!stage || !group || !title || !sub || !card || !markWrap || !head) return;

    const ctx = gsap.context(() => {
      // The site's fixed header covers the top of the stage, so the 480x600 reference frame is laid out in the
      // space below it (the photo still grows to the full stage, under the header).
      const inset = () => {
        const hd = document.querySelector('header') as HTMLElement | null;
        const h = hd ? hd.getBoundingClientRect().height : 0;
        return h > 0 && h < 140 ? h : 56;
      };
      outer.style.setProperty('--sr-inset', `${inset()}px`);
      const k = () => (stage.clientHeight - inset()) / 600;
      const shift = () => inset() / 2;
      const Y = {
        titleA: () => shift() - 55 * k(), titleB: () => shift() - 188 * k(),
        subA: () => shift() + 131 * k(), subB: () => shift() + 218 * k(),
      };

      gsap.set(title, { xPercent: -50, yPercent: -50, y: Y.titleA });
      gsap.set(sub, { xPercent: -50, yPercent: -50, y: Y.subA });
      gsap.set(card, { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set(words, { yPercent: 105 });
      gsap.set(slines, { yPercent: 105 });

      // ---- intro (0-1.0s of the video): plays when the section enters, reverses when it leaves downward ----
      const intro = gsap.timeline({ paused: true });
      intro
        .to(words, { yPercent: 0, duration: 0.45, ease: 'power3.out', stagger: 0.1 }, 0.1)
        .to(slines, { yPercent: 0, duration: 0.4, ease: 'power3.out', stagger: 0.06 }, 0.55);
      ScrollTrigger.create({
        trigger: outer,
        start: 'top 72%',
        onEnter: () => intro.play(),
        onLeaveBack: () => intro.reverse(),
      });

      // ---- photo size / scale of the page behind it / wordmark reveal, as a function of video time ----
      const grow = { t: 3.8 };
      const smallW = () => 120 * k();
      const smallH = () => 160 * k();
      const photoAspect = 1024; // source painting is square
      const applyGrow = () => {
        const f = lerpTable(GROW, grow.t);
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const w = smallW() + (W - smallW()) * f;
        const h = smallH() + (H - smallH()) * f;
        gsap.set(card, { width: w, height: h });
        gsap.set(group, { scale: lerpTable(GROUP_SCALE, grow.t) });

        // wordmark wipe (top -> bottom) between 4.0s and 4.45s
        const r = Math.min(1, Math.max(0, (grow.t - 4.0) / 0.45));
        markWrap.style.clipPath = `inset(0 0 ${(1 - r) * 100}% 0)`;

        // keep the head mask on the figure: the photo covers the card (object-fit: cover, object-position 50% 62%)
        const S = Math.max(w, h); // painting is square -> scaled side
        const offY = (S - h) * 0.62;
        const cx = w / 2;
        const cy = 0.43 * S - offY;
        head.style.setProperty('--hx', `${cx}px`);
        head.style.setProperty('--hy', `${cy}px`);
        head.style.setProperty('--hrx', `${0.15 * S}px`);
        head.style.setProperty('--hry', `${0.17 * S}px`);
        void photoAspect;
      };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: outer,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefresh: applyGrow,
        },
        onUpdate: applyGrow,
      });

      const at = (t: number) => t - T0;

      tl.to(title, { y: Y.titleB, duration: 0.9, ease: 'power3.inOut' }, at(2.1))
        .to(sub, { y: Y.subB, duration: 0.9, ease: 'power3.inOut' }, at(2.1))
        .fromTo(card, { opacity: 0, width: 6, height: 8 }, { opacity: 1, width: () => smallW(), height: () => smallH(), duration: 0.7, ease: 'power3.out', immediateRender: false }, at(2.3))
        .to(grow, { t: 5.0, duration: 1.2, ease: 'none' }, at(3.8))
        .to({}, { duration: 0.3 }, at(5.0)); // short hold on the finished frame
    }, outer);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={outerRef} id="scene-reveal" className="sr-outer" aria-label="Acme — since 1972, a legacy woven in silk">
      <div className="sr-stage">
        <div className="sr-group">
          <div className="sr-strip" aria-hidden="true">
            <span>Paris | Milan</span>
            <span>Acme</span>
            <span>Est. 1972</span>
          </div>

          <h2 className="sr-title">
            <span className="sr-line"><span className="sr-word"><span>Since—1972</span></span></span>
            <span className="sr-line">
              <span className="sr-word"><span>A</span></span>{' '}
              <span className="sr-word"><span>Legacy</span></span>
            </span>
            <span className="sr-line">
              <span className="sr-word"><span>Woven</span></span>{' '}
              <span className="sr-word"><span>in</span></span>{' '}
              <span className="sr-word"><span>Silk</span></span>
            </span>
          </h2>

          <p className="sr-sub">
            <span className="sr-sline"><span>Five generations.</span></span>
            <span className="sr-sline"><span>One obsession with</span></span>
            <span className="sr-sline"><span>perfection.</span></span>
            <span className="sr-sline"><span>Explore the archive.</span></span>
            <span className="sr-sline"><span>Reimagined for today</span></span>
          </p>

          <span className="sr-fw" aria-hidden="true">FW25</span>
        </div>

        <div className="sr-card">
          <img
            className="sr-photo"
            src="/images/jivadaya_mercy_beings_1787140125454.jpg"
            alt="Jiva Daya, universal mercy: a sage resting among deer, a cow and birds beneath a banyan tree"
            loading="lazy"
            decoding="async"
          />
          <div className="sr-mark-wrap" aria-hidden="true">
            <p className="sr-mark">Acme</p>
          </div>
          <img className="sr-head" src="/images/jivadaya_mercy_beings_1787140125454.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <span className="sr-reg" aria-hidden="true">R</span>
        </div>
      </div>
    </section>
  );
};
