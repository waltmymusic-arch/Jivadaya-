'use client';

/**
 * Port of the Joy Rush theme's `data-anim` / `data-parallax` system (assets 650, 550, 415, 920, 74 + app.js `fixMask`),
 * kept line-for-line so the motion is the original's. It runs on the app's existing GSAP/ScrollTrigger instance
 * (Lenis already drives ScrollTrigger.update), so there is no second scroll loop.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

type Params = Record<string, any>;

const qsa = (sel: string, root: ParentNode = document) => root.querySelectorAll<HTMLElement>(sel);

const parseFromTo = (t: unknown) => {
  if (t == null) return { from: 0 as string | number, to: 0 as string | number };
  const e = String(t).trim().match(/^(-)?([\d.]+)(.*)$/);
  if (!e) return { from: 0, to: 0 };
  const [, i, s, o] = e;
  const n = `${s}${o || ''}`;
  return i ? { from: n, to: `-${n}` } : { from: `-${n}`, to: n };
};

function fixMask({ elements, masks }: { elements: any[]; masks: any[] }, i = 1.2) {
  const [s] = elements;
  const n = parseFloat(String(gsap.getProperty(s, 'line-height', 'em'))) - i;
  masks.forEach((m, idx) => {
    const first = idx === 0;
    const last = idx === masks.length - 1;
    gsap.set(m, {
      lineHeight: i,
      marginTop: first ? 0.5 * n + 'em' : '0',
      marginBottom: last ? 0.5 * n + 'em' : `${n}em`,
    });
  });
}

abstract class Tween {
  element: HTMLElement;
  params: Params;
  target: any;
  trigger: any;

  constructor(element: HTMLElement, params: Params) {
    this.element = element;
    this.params = params;
    this.target = params?.target ? qsa(params.target, element) : element;
    this.trigger = params?.trigger ? qsa(params.trigger) : element;
    if (params.fix) fixMask(params.split, params.bh);
    this.prepare?.();
    this.scroll();
  }

  prepare?(): void;
  abstract onEnter(): gsap.core.Animation;

  scroll() {
    ScrollTrigger.create({
      trigger: this.trigger,
      start: this.params.start ?? 'top bottom',
      end: this.params.end ?? 'bottom top',
      scrub: !!this.params.scrub && 0,
      once: this.params?.once,
      invalidateOnRefresh: true,
      animation: this.params.scrub ? this.onEnter() : undefined,
      onEnter: () => !this.params.scrub && this.onEnter && this.onEnter(),
    });
  }
}

/** data-anim="reveal": a milk-coloured mask sweeps off the heading. */
class Reveal extends Tween {
  mask!: HTMLSpanElement;
  constructor(el: HTMLElement) {
    super(el, { scrub: true, start: 'top 70%', end: 'top top', shift: '200%', rotate: -10, ...el.dataset });
  }
  prepare() {
    this.mask = document.createElement('span');
    this.mask.className = 'reveal-mask';
    this.mask.setAttribute('aria-hidden', 'true');
    this.element.appendChild(this.mask);
    gsap.set(this.element, { position: 'relative', overflow: 'hidden', autoAlpha: 1 });
    gsap.set(this.mask, { transformOrigin: 'left top', willChange: 'transform' });
  }
  onEnter() {
    return gsap.to(this.mask, { y: this.params.shift, rotate: this.params.rotate, ease: 'none' });
  }
}

/** data-anim="y": children rise in with a stagger. */
class Y extends Tween {
  constructor(el: HTMLElement) {
    super(el, {
      duration: el.dataset.duration ?? 0.55,
      from: el.dataset.from ?? '50%',
      to: el.dataset.to ?? 0,
      o: el.dataset.o ?? 1,
      fo: el.dataset.o ?? 0,
      ...el.dataset,
    });
  }
  prepare() {
    gsap.set(this.element, { autoAlpha: 1 });
    gsap.set(this.target, { opacity: this.params.fo, y: this.params.from, willChange: 'transform, opacity' });
  }
  onEnter() {
    return gsap.to(this.target, {
      y: 0,
      opacity: this.params.o,
      delay: this.params.delay,
      stagger: this.params.stagger,
      duration: this.params.duration,
      ease: 'power2.out',
    });
  }
}

/** data-anim="title": characters pop in. */
class Title extends Tween {
  constructor(el: HTMLElement) {
    super(el, {
      duration: el.dataset.duration ?? 0.4,
      stagger: 0.03,
      ...el.dataset,
      split: SplitText.create(el, { type: 'chars', mask: 'lines', smartWrap: true } as any),
    });
  }
  prepare() {
    gsap.set(this.params.split.chars, { scale: 0, willChange: 'transform' });
  }
  onEnter() {
    return gsap.to(this.params.split.chars, {
      scale: 1,
      delay: this.params.delay,
      stagger: this.params.stagger,
      duration: this.params.duration,
      ease: 'back.out(2)',
    });
  }
}

/** data-anim="text": lines slide up out of their masks. */
class Text extends Tween {
  constructor(el: HTMLElement) {
    super(el, {
      duration: el.dataset.duration ?? 0.4,
      stagger: 0.1,
      ...el.dataset,
      split: SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'lines', reduceWhiteSpace: false } as any),
      fix: true,
    });
  }
  prepare() {
    this.element.setAttribute('role', 'group');
    gsap.set(this.params.split.lines, { y: '100%', rotate: '5deg', transformOrigin: 'left top', willChange: 'transform' });
  }
  onEnter() {
    return gsap.to(this.params.split.lines, {
      y: 0,
      rotate: 0,
      delay: this.params.delay,
      stagger: this.params.stagger,
      duration: this.params.duration,
      ease: 'power2.inOut',
    });
  }
}

/** data-parallax="free": from/to translate + rotate on the element. */
class Free extends Tween {
  constructor(el: HTMLElement) {
    super(el, { ...el.dataset, scrub: true });
  }
  prepare() {
    const x = +this.params.x;
    const y = +this.params.y;
    const origin = `${x && x !== 0 ? (x > 0 ? 'right' : 'left') : 'center'} ${y && y !== 0 ? (y > 0 ? 'top' : 'bottom') : 'center'}`;
    gsap.set(this.target, { willChange: 'transform', transformOrigin: origin });
  }
  onEnter() {
    const tl = gsap.timeline({ paused: true });
    const t = {
      x: parseFromTo(this.params.x),
      y: parseFromTo(this.params.y),
      z: parseFromTo(this.params.z),
      r: parseFromTo(this.params.r),
    };
    tl.fromTo(
      this.target,
      { y: t.y.from, x: t.x.from, z: t.z.from, rotate: `${t.r.from}deg` },
      { y: t.y.to, x: t.x.to, z: t.z.to, rotate: `${t.r.to}deg`, ease: 'none', force3D: true }
    );
    return tl;
  }
}

const ANIMS: Record<string, new (el: HTMLElement) => Tween> = { reveal: Reveal, y: Y, title: Title, text: Text };
const PARALLAX: Record<string, new (el: HTMLElement) => Tween> = { free: Free };

/** Initialise every [data-anim] / [data-parallax] element inside `root`; returns a cleanup. */
export function initJoyRushAnimations(root: HTMLElement): () => void {
  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>('[data-anim], [data-parallax]').forEach((el) => {
      const a = el.dataset.anim;
      const p = el.dataset.parallax;
      try {
        if (a && ANIMS[a]) new ANIMS[a](el);
        if (p && PARALLAX[p]) new PARALLAX[p](el);
      } catch {
        /* same as the original: a failed animation leaves the element static */
      }
    });
  }, root);

  return () => {
    ctx.revert();
    root.querySelectorAll('.reveal-mask').forEach((m) => m.remove());
  };
}

let refreshTimer: number | null = null;
/** One shared, debounced refresh so mounting several sections doesn't trigger several recalculations. */
export function refreshScrollTriggersSoon() {
  if (refreshTimer !== null) return;
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    ScrollTrigger.refresh();
  }, 120);
}
