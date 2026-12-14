import {
    t as e
} from "./client.MmpQoSoH.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh";
import {
    n as t,
    t as n
} from "./tokens.DjHWahlk.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh";
import {
    t as r
} from "./preload-helper.oCYlU9a4.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh";
var i = `img, picture, video, svg, canvas, a, .header, .sidebar`;
document.addEventListener(`dragstart`, e => {
    let t = e.target;
    (t instanceof Element ? t : t instanceof Node ? t.parentElement : null) ? .closest(i) && e.preventDefault()
});
var a = `1.3.26`;

function o(e, t, n) {
    return Math.max(e, Math.min(t, n))
}

function s(e, t, n) {
    return (1 - n) * e + n * t
}

function c(e, t, n, r) {
    return s(e, t, 1 - Math.exp(-n * r))
}

function l(e, t) {
    return (e % t + t) % t
}
var u = class {
    isRunning = !1;
    value = 0;
    from = 0;
    to = 0;
    currentTime = 0;
    lerp;
    duration;
    easing;
    onUpdate;
    advance(e) {
        if (!this.isRunning) return;
        let t = !1;
        if (this.duration && this.easing) {
            this.currentTime += e;
            let n = o(0, this.currentTime / this.duration, 1);
            t = n >= 1;
            let r = t ? 1 : this.easing(n);
            this.value = this.from + (this.to - this.from) * r
        } else this.lerp ? (this.value = c(this.value, this.to, this.lerp * 60, e), Math.round(this.value) === Math.round(this.to) && (this.value = this.to, t = !0)) : (this.value = this.to, t = !0);
        t && this.stop(), this.onUpdate ? .(this.value, t)
    }
    stop() {
        this.isRunning = !1
    }
    fromTo(e, t, {
        lerp: n,
        duration: r,
        easing: i,
        onStart: a,
        onUpdate: o
    }) {
        this.from = this.value = e, this.to = t, this.lerp = n, this.duration = r, this.easing = i, this.currentTime = 0, this.isRunning = !0, a ? .(), this.onUpdate = o
    }
};

function d(e, t) {
    let n;
    return function(...r) {
        clearTimeout(n), n = setTimeout(() => {
            n = void 0, e.apply(this, r)
        }, t)
    }
}
var f = class {
        width = 0;
        height = 0;
        scrollHeight = 0;
        scrollWidth = 0;
        debouncedResize;
        wrapperResizeObserver;
        contentResizeObserver;
        constructor(e, t, {
            autoResize: n = !0,
            debounce: r = 250
        } = {}) {
            this.wrapper = e, this.content = t, n && (this.debouncedResize = d(this.resize, r), this.wrapper instanceof Window ? window.addEventListener(`resize`, this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
        }
        destroy() {
            this.wrapperResizeObserver ? .disconnect(), this.contentResizeObserver ? .disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener(`resize`, this.debouncedResize)
        }
        resize = () => {
            this.onWrapperResize(), this.onContentResize()
        };
        onWrapperResize = () => {
            this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight)
        };
        onContentResize = () => {
            this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth)
        };
        get limit() {
            return {
                x: this.scrollWidth - this.width,
                y: this.scrollHeight - this.height
            }
        }
    },
    p = class {
        events = {};
        emit(e, ...t) {
            let n = this.events[e] || [];
            for (let e = 0, r = n.length; e < r; e++) n[e] ? .(...t)
        }
        on(e, t) {
            return this.events[e] ? this.events[e].push(t) : this.events[e] = [t], () => {
                this.events[e] = this.events[e] ? .filter(e => t !== e)
            }
        }
        off(e, t) {
            this.events[e] = this.events[e] ? .filter(e => t !== e)
        }
        destroy() {
            this.events = {}
        }
    },
    m = 100 / 6,
    h = {
        passive: !1
    };

function g(e, t) {
    return e === 1 ? m : e === 2 ? t : 1
}
var _ = class {
        touchStart = {
            x: 0,
            y: 0
        };
        lastDelta = {
            x: 0,
            y: 0
        };
        window = {
            width: 0,
            height: 0
        };
        emitter = new p;
        constructor(e, t = {
            wheelMultiplier: 1,
            touchMultiplier: 1
        }) {
            this.element = e, this.options = t, window.addEventListener(`resize`, this.onWindowResize), this.onWindowResize(), this.element.addEventListener(`wheel`, this.onWheel, h), this.element.addEventListener(`touchstart`, this.onTouchStart, h), this.element.addEventListener(`touchmove`, this.onTouchMove, h), this.element.addEventListener(`touchend`, this.onTouchEnd, h)
        }
        on(e, t) {
            return this.emitter.on(e, t)
        }
        destroy() {
            this.emitter.destroy(), window.removeEventListener(`resize`, this.onWindowResize), this.element.removeEventListener(`wheel`, this.onWheel, h), this.element.removeEventListener(`touchstart`, this.onTouchStart, h), this.element.removeEventListener(`touchmove`, this.onTouchMove, h), this.element.removeEventListener(`touchend`, this.onTouchEnd, h)
        }
        onTouchStart = e => {
            let {
                clientX: t,
                clientY: n
            } = e.targetTouches ? e.targetTouches[0] : e;
            this.touchStart.x = t, this.touchStart.y = n, this.lastDelta = {
                x: 0,
                y: 0
            }, this.emitter.emit(`scroll`, {
                deltaX: 0,
                deltaY: 0,
                event: e
            })
        };
        onTouchMove = e => {
            let {
                clientX: t,
                clientY: n
            } = e.targetTouches ? e.targetTouches[0] : e, r = -(t - this.touchStart.x) * this.options.touchMultiplier, i = -(n - this.touchStart.y) * this.options.touchMultiplier;
            this.touchStart.x = t, this.touchStart.y = n, this.lastDelta = {
                x: r,
                y: i
            }, this.emitter.emit(`scroll`, {
                deltaX: r,
                deltaY: i,
                event: e
            })
        };
        onTouchEnd = e => {
            this.emitter.emit(`scroll`, {
                deltaX: this.lastDelta.x,
                deltaY: this.lastDelta.y,
                event: e
            })
        };
        onWheel = e => {
            let {
                deltaX: t,
                deltaY: n,
                deltaMode: r
            } = e, i = g(r, this.window.width), a = g(r, this.window.height);
            t *= i, n *= a, t *= this.options.wheelMultiplier, n *= this.options.wheelMultiplier, this.emitter.emit(`scroll`, {
                deltaX: t,
                deltaY: n,
                event: e
            })
        };
        onWindowResize = () => {
            this.window = {
                width: window.innerWidth,
                height: window.innerHeight
            }
        }
    },
    v = e => Math.min(1, 1.001 - 2 ** (-10 * e)),
    y = class {
        _isScrolling = !1;
        _isStopped = !1;
        _isLocked = !1;
        _preventNextNativeScrollEvent = !1;
        _resetVelocityTimeout = null;
        _rafId = null;
        _isDraggingSelection = !1;
        reducedMotionMediaQuery = window.matchMedia(`(prefers-reduced-motion: reduce)`);
        isTouching;
        isIos;
        time = 0;
        userData = {};
        lastVelocity = 0;
        velocity = 0;
        direction = 0;
        options;
        targetScroll;
        animatedScroll;
        animate = new u;
        emitter = new p;
        dimensions;
        virtualScroll;
        constructor({
            wrapper: e = window,
            content: t = document.documentElement,
            eventsTarget: n = e,
            smoothWheel: r = !0,
            syncTouch: i = !1,
            syncTouchLerp: o = .075,
            touchInertiaExponent: s = 1.7,
            duration: c,
            easing: l,
            lerp: u = .1,
            infinite: d = !1,
            orientation: p = `vertical`,
            gestureOrientation: m = p === `horizontal` ? `both` : `vertical`,
            touchMultiplier: h = 1,
            wheelMultiplier: g = 1,
            autoResize: y = !0,
            prevent: b,
            virtualScroll: x,
            overscroll: S = !0,
            autoRaf: C = !1,
            anchors: w = !1,
            autoToggle: T = !1,
            allowNestedScroll: E = !1,
            __experimental__naiveDimensions: D = !1,
            naiveDimensions: O = D,
            stopInertiaOnNavigate: k = !1,
            respectReducedMotion: A = !0
        } = {}) {
            window.lenisVersion = a, window.lenis || (window.lenis = {}), window.lenis.version = a, p === `horizontal` && (window.lenis.horizontal = !0), i === !0 && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), (!e || e === document.documentElement) && (e = window), typeof c == `number` && typeof l != `function` ? l = v : typeof l == `function` && typeof c != `number` && (c = 1), this.options = {
                wrapper: e,
                content: t,
                eventsTarget: n,
                smoothWheel: r,
                syncTouch: i,
                syncTouchLerp: o,
                touchInertiaExponent: s,
                duration: c,
                easing: l,
                lerp: u,
                infinite: d,
                gestureOrientation: m,
                orientation: p,
                touchMultiplier: h,
                wheelMultiplier: g,
                autoResize: y,
                prevent: b,
                virtualScroll: x,
                overscroll: S,
                autoRaf: C,
                anchors: w,
                autoToggle: T,
                allowNestedScroll: E,
                naiveDimensions: O,
                stopInertiaOnNavigate: k,
                respectReducedMotion: A
            }, this.dimensions = new f(e, t, {
                autoResize: y
            }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll), this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, {
                capture: !0
            }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener(`click`, this.onClick), this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown), this.virtualScroll = new _(n, {
                touchMultiplier: h,
                wheelMultiplier: g
            }), this.virtualScroll.on(`scroll`, this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener(`transitionend`, this.onTransitionEnd)), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
        }
        destroy() {
            this.emitter.destroy(), this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll), this.options.wrapper.removeEventListener(`scrollend`, this.onScrollEnd, {
                capture: !0
            }), this.options.wrapper.removeEventListener(`pointerdown`, this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener(`click`, this.onClick), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId)
        }
        on(e, t) {
            return this.emitter.on(e, t)
        }
        off(e, t) {
            return this.emitter.off(e, t)
        }
        onScrollEnd = e => {
            e instanceof CustomEvent || (this.isScrolling === `smooth` || this.isScrolling === !1) && e.stopPropagation()
        };
        dispatchScrollendEvent = () => {
            this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`, {
                bubbles: this.options.wrapper === window,
                detail: {
                    lenisScrollEnd: !0
                }
            }))
        };
        get overflow() {
            let e = this.isHorizontal ? `overflow-x` : `overflow-y`;
            return getComputedStyle(this.rootElement)[e]
        }
        checkOverflow() {
            [`hidden`, `clip`].includes(this.overflow) ? this.internalStop() : this.internalStart()
        }
        onTransitionEnd = e => {
            e.propertyName ? .includes(`overflow`) && e.target === this.rootElement && this.checkOverflow()
        };
        setScroll(e) {
            this.isHorizontal ? this.options.wrapper.scrollTo({
                left: e,
                behavior: `instant`
            }) : this.options.wrapper.scrollTo({
                top: e,
                behavior: `instant`
            })
        }
        onClick = e => {
            let t = e.composedPath().filter(e => e instanceof HTMLAnchorElement && e.href).map(e => new URL(e.href)),
                n = new URL(window.location.href);
            if (this.options.anchors) {
                let e = t.find(e => n.host === e.host && n.pathname === e.pathname && e.hash);
                if (e) {
                    let t = typeof this.options.anchors == `object` && this.options.anchors ? this.options.anchors : void 0,
                        n = decodeURIComponent(e.hash);
                    this.scrollTo(n, t);
                    return
                }
            }
            if (this.options.stopInertiaOnNavigate && t.some(e => n.host === e.host && n.pathname !== e.pathname)) {
                this.reset();
                return
            }
        };
        onPointerDown = e => {
            e.button === 1 && this.reset()
        };
        isTouchOnSelectionHandle(e) {
            let t = window.getSelection();
            if (!t || t.isCollapsed || t.rangeCount === 0) return !1;
            let n = e.targetTouches[0] ? ? e.changedTouches[0];
            if (!n) return !1;
            let r = t.getRangeAt(0).getClientRects();
            if (r.length === 0) return !1;
            let i = r[0],
                a = r[r.length - 1],
                o = Math.hypot(n.clientX - i.left, n.clientY - i.top) <= 40,
                s = Math.hypot(n.clientX - a.right, n.clientY - a.bottom) <= 40;
            return o || s
        }
        onVirtualScroll = e => {
            if (typeof this.options.virtualScroll == `function` && this.options.virtualScroll(e) === !1) return;
            let {
                deltaX: t,
                deltaY: n,
                event: r
            } = e;
            if (this.emitter.emit(`virtual-scroll`, {
                    deltaX: t,
                    deltaY: n,
                    event: r
                }), r.ctrlKey || r.lenisStopPropagation) return;
            let i = r.type.includes(`touch`),
                a = r.type.includes(`wheel`);
            if (i && this.isIos && (r.type === `touchstart` && (this._isDraggingSelection = this.isTouchOnSelectionHandle(r)), this._isDraggingSelection)) {
                r.type === `touchend` && (this._isDraggingSelection = !1);
                return
            }
            this.isTouching = r.type === `touchstart` || r.type === `touchmove`;
            let o = t === 0 && n === 0;
            if (this.options.syncTouch && i && r.type === `touchstart` && o && !this.isStopped && !this.isLocked) {
                this.reset();
                return
            }
            let s = this.options.gestureOrientation === `vertical` && n === 0 || this.options.gestureOrientation === `horizontal` && t === 0;
            if (o || s) return;
            let c = r.composedPath();
            c = c.slice(0, c.indexOf(this.rootElement));
            let l = this.options.prevent,
                u = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`;
            if (c.find(e => e instanceof HTMLElement && (typeof l == `function` && l ? .(e) || e.hasAttribute ? .(`data-lenis-prevent`) || u === `vertical` && e.hasAttribute ? .(`data-lenis-prevent-vertical`) || u === `horizontal` && e.hasAttribute ? .(`data-lenis-prevent-horizontal`) || i && e.hasAttribute ? .(`data-lenis-prevent-touch`) || a && e.hasAttribute ? .(`data-lenis-prevent-wheel`) || this.options.allowNestedScroll && this.hasNestedScroll(e, {
                    deltaX: t,
                    deltaY: n
                })))) return;
            if (this.isStopped || this.isLocked) {
                r.cancelable && r.preventDefault();
                return
            }
            if (!(this.options.syncTouch && i || this.options.smoothWheel && a)) {
                this.isScrolling = `native`, this.animate.stop(), r.lenisStopPropagation = !0;
                return
            }
            let d = n;
            this.options.gestureOrientation === `both` ? d = Math.abs(n) > Math.abs(t) ? n : t : this.options.gestureOrientation === `horizontal` && (d = t), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && n > 0 || this.animatedScroll === this.limit && n < 0)) && (r.lenisStopPropagation = !0), r.cancelable && r.preventDefault();
            let f = i && this.options.syncTouch,
                p = i && r.type === `touchend`;
            p && (d = Math.sign(d) * Math.abs(this.velocity) ** this.options.touchInertiaExponent), this.scrollTo(this.targetScroll + d, {
                programmatic: !1,
                ...f ? {
                    lerp: p ? this.options.syncTouchLerp : 1
                } : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing
                }
            })
        };
        resize() {
            this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit()
        }
        emit() {
            this.emitter.emit(`scroll`, this)
        }
        onNativeScroll = () => {
            if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) {
                this._preventNextNativeScrollEvent = !1;
                return
            }
            if (this.isScrolling === !1 || this.isScrolling === `native`) {
                let e = this.animatedScroll;
                this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - e, this.direction = Math.sign(this.animatedScroll - e), this.isStopped || (this.isScrolling = `native`), this.emit(), this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout(() => {
                    this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit()
                }, 400))
            }
        };
        reset() {
            this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop()
        }
        start() {
            if (this.isStopped) {
                if (this.options.autoToggle) {
                    this.rootElement.style.removeProperty(`overflow`);
                    return
                }
                this.internalStart()
            }
        }
        internalStart() {
            this.isStopped && (this.reset(), this.isStopped = !1, this.emit())
        }
        stop() {
            if (!this.isStopped) {
                if (this.options.autoToggle) {
                    this.rootElement.style.setProperty(`overflow`, `clip`);
                    return
                }
                this.internalStop()
            }
        }
        internalStop() {
            this.isStopped || (this.reset(), this.isStopped = !0, this.emit())
        }
        raf = e => {
            let t = e - (this.time || e);
            this.time = e, this.animate.advance(t * .001), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
        };
        scrollTo(e, {
            offset: t = 0,
            immediate: n = !1,
            lock: r = !1,
            programmatic: i = !0,
            lerp: a = i ? this.options.lerp : void 0,
            duration: s = i ? this.options.duration : void 0,
            easing: c = i ? this.options.easing : void 0,
            onStart: l,
            onComplete: u,
            force: d = !1,
            userData: f
        } = {}) {
            if (this.prefersReducedMotion && (i ? n = !0 : (a = 1, s = void 0, c = void 0)), (this.isStopped || this.isLocked) && !d) return;
            let p = e,
                m = t;
            if (typeof p == `string` && [`top`, `left`, `start`, `#`].includes(p)) p = 0;
            else if (typeof p == `string` && [`bottom`, `right`, `end`].includes(p)) p = this.limit;
            else {
                let e = null;
                if (typeof p == `string` ? (e = p.startsWith(`#`) ? document.getElementById(p.slice(1)) : document.querySelector(p), e || (p === `#top` ? p = 0 : console.warn(`Lenis: Target not found`, p))) : p instanceof HTMLElement && p ? .nodeType && (e = p), e) {
                    if (this.options.wrapper !== window) {
                        let e = this.rootElement.getBoundingClientRect();
                        m -= this.isHorizontal ? e.left : e.top
                    }
                    let t = e.getBoundingClientRect(),
                        n = getComputedStyle(e),
                        r = this.isHorizontal ? Number.parseFloat(n.scrollMarginLeft) : Number.parseFloat(n.scrollMarginTop),
                        i = getComputedStyle(this.rootElement),
                        a = this.isHorizontal ? Number.parseFloat(i.scrollPaddingLeft) : Number.parseFloat(i.scrollPaddingTop);
                    p = (this.isHorizontal ? t.left : t.top) + this.animatedScroll - (Number.isNaN(r) ? 0 : r) - (Number.isNaN(a) ? 0 : a)
                }
            }
            if (typeof p == `number`) {
                if (p += m, this.options.infinite) {
                    if (i) {
                        this.targetScroll = this.animatedScroll = this.scroll;
                        let e = p - this.animatedScroll;
                        e > this.limit / 2 ? p -= this.limit : e < -this.limit / 2 && (p += this.limit)
                    }
                } else p = o(0, p, this.limit);
                if (p === this.targetScroll) {
                    l ? .(this), u ? .(this);
                    return
                }
                if (this.userData = f ? ? {}, n) {
                    this.animatedScroll = this.targetScroll = p, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), u ? .(this), this.userData = {}, requestAnimationFrame(() => {
                        this.dispatchScrollendEvent()
                    });
                    return
                }
                i || (this.targetScroll = p), typeof s == `number` && typeof c != `function` ? c = v : typeof c == `function` && typeof s != `number` && (s = 1), this.animate.fromTo(this.animatedScroll, p, {
                    duration: s,
                    easing: c,
                    lerp: a,
                    onStart: () => {
                        r && (this.isLocked = !0), this.isScrolling = `smooth`, l ? .(this)
                    },
                    onUpdate: (e, t) => {
                        this.isScrolling = `smooth`, this.lastVelocity = this.velocity, this.velocity = e - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = e, this.setScroll(this.scroll), i && (this.targetScroll = e), t || this.emit(), t && (this.reset(), this.emit(), u ? .(this), this.userData = {}, requestAnimationFrame(() => {
                            this.dispatchScrollendEvent()
                        }), this.preventNextNativeScrollEvent())
                    }
                })
            }
        }
        preventNextNativeScrollEvent() {
            this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => {
                this._preventNextNativeScrollEvent = !1
            })
        }
        hasNestedScroll(e, {
            deltaX: t,
            deltaY: n
        }) {
            let r = Date.now();
            e._lenis || = {};
            let i = e._lenis,
                a, o, s, c, l, u, d, f, p, m;
            if (r - (i.time ? ? 0) > 2e3) {
                i.time = Date.now();
                let t = window.getComputedStyle(e);
                if (i.computedStyle = t, a = [`auto`, `overlay`, `scroll`].includes(t.overflowX), o = [`auto`, `overlay`, `scroll`].includes(t.overflowY), l = [`auto`].includes(t.overscrollBehaviorX), u = [`auto`].includes(t.overscrollBehaviorY), i.hasOverflowX = a, i.hasOverflowY = o, !(a || o)) return !1;
                d = e.scrollWidth, f = e.scrollHeight, p = e.clientWidth, m = e.clientHeight, s = d > p, c = f > m, i.isScrollableX = s, i.isScrollableY = c, i.scrollWidth = d, i.scrollHeight = f, i.clientWidth = p, i.clientHeight = m, i.hasOverscrollBehaviorX = l, i.hasOverscrollBehaviorY = u
            } else s = i.isScrollableX, c = i.isScrollableY, a = i.hasOverflowX, o = i.hasOverflowY, d = i.scrollWidth, f = i.scrollHeight, p = i.clientWidth, m = i.clientHeight, l = i.hasOverscrollBehaviorX, u = i.hasOverscrollBehaviorY;
            if (!(a && s || o && c)) return !1;
            let h = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`,
                g, _, v, y, b, x;
            if (h === `horizontal`) g = Math.round(e.scrollLeft), _ = d - p, v = t, y = a, b = s, x = l;
            else if (h === `vertical`) g = Math.round(e.scrollTop), _ = f - m, v = n, y = o, b = c, x = u;
            else return !1;
            return !x && (g >= _ || g <= 0) || (v > 0 ? g < _ : g > 0) && y && b
        }
        get rootElement() {
            return this.options.wrapper === window ? document.documentElement : this.options.wrapper
        }
        get limit() {
            return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? `x` : `y`]
        }
        get isHorizontal() {
            return this.options.orientation === `horizontal`
        }
        get actualScroll() {
            let e = this.options.wrapper;
            return this.isHorizontal ? e.scrollX ? ? e.scrollLeft : e.scrollY ? ? e.scrollTop
        }
        get scroll() {
            return this.options.infinite ? l(this.animatedScroll, this.limit) : this.animatedScroll
        }
        get progress() {
            return this.limit === 0 ? 1 : this.scroll / this.limit
        }
        get isScrolling() {
            return this._isScrolling
        }
        set isScrolling(e) {
            this._isScrolling !== e && (this._isScrolling = e, this.updateClassName())
        }
        get isStopped() {
            return this._isStopped
        }
        set isStopped(e) {
            this._isStopped !== e && (this._isStopped = e, this.updateClassName())
        }
        get isLocked() {
            return this._isLocked
        }
        set isLocked(e) {
            this._isLocked !== e && (this._isLocked = e, this.updateClassName())
        }
        get isSmooth() {
            return this.isScrolling === `smooth`
        }
        get prefersReducedMotion() {
            return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches
        }
        get className() {
            let e = `lenis`;
            return this.options.autoToggle && (e += ` lenis-autoToggle`), this.isStopped && (e += ` lenis-stopped`), this.isLocked && (e += ` lenis-locked`), this.isScrolling && (e += ` lenis-scrolling`), this.isScrolling === `smooth` && (e += ` lenis-smooth`), e
        }
        updateClassName() {
            this.cleanUpClassName(), this.className.split(` `).forEach(e => {
                this.rootElement.classList.add(e)
            })
        }
        cleanUpClassName() {
            for (let e of Array.from(this.rootElement.classList))(e === `lenis` || e.startsWith(`lenis-`)) && this.rootElement.classList.remove(e)
        }
    },
    b = null,
    x = () => b,
    S = () => window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;

function C() {
    b ? .destroy(), b = null, !(S() || document.documentElement.dataset.layout === `fullscreen`) && (b = new y({
        autoRaf: !0,
        lerp: Number(n(`--scroll-lerp`)) || .16,
        wheelMultiplier: 1,
        smoothWheel: !0
    }))
}
document.addEventListener(`astro:page-load`, C), document.addEventListener(`astro:before-swap`, () => {
    b ? .destroy(), b = null
});
var w = `[data-part-menu]`,
    T = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    E = e => ({
        button: e.querySelector(`[data-part-menu-toggle]`),
        panel: e.querySelector(`[data-part-menu-panel]`),
        highlight: e.querySelector(`[data-part-menu-highlight]`),
        options: [...e.querySelectorAll(`[data-part-option]`)]
    });

function D(e, t, n = !1) {
    let {
        highlight: r,
        options: i
    } = E(e), a = t ? ? i.find(e => e.hasAttribute(`aria-current`)) ? ? i[0];
    a && (n && r.classList.add(`no-anim`), r.style.setProperty(`--y`, `${a.offsetTop}px`), n && (r.offsetWidth, r.classList.remove(`no-anim`)))
}

function O(e, r) {
    if (T()) return Promise.resolve();
    let i = e.animate(r ? [{
            clipPath: `inset(0 0 100% 0)`
        }, {
            clipPath: `inset(0 0 0 0)`
        }] : [{
            clipPath: `inset(0 0 0 0)`
        }, {
            clipPath: `inset(0 0 100% 0)`
        }], {
            duration: t(`--dur-menu`),
            easing: n(r ? `--ease-out` : `--ease-in-out`),
            fill: r ? `none` : `forwards`
        }),
        a = t(`--dur-menu`),
        o = new Promise(e => setTimeout(() => {
            i.playState === `running` && i.finish(), e()
        }, a + 200));
    return Promise.race([i.finished.then(() => void 0, () => void 0), o])
}

function k(e) {
    let {
        button: t,
        panel: n
    } = E(e);
    t.getAttribute(`aria-expanded`) !== `true` && (t.setAttribute(`aria-expanded`, `true`), n.getAnimations().forEach(e => e.cancel()), n.hidden = !1, D(e, void 0, !0), O(n, !0))
}

function A(e, t = !1) {
    let {
        button: n,
        panel: r
    } = E(e);
    n.getAttribute(`aria-expanded`) === `true` && (n.setAttribute(`aria-expanded`, `false`), t && n.focus(), O(r, !1).then(() => {
        n.getAttribute(`aria-expanded`) !== `true` && (r.hidden = !0, r.getAnimations().forEach(e => e.cancel()))
    }))
}
document.addEventListener(`click`, e => {
    let t = e.target,
        n = t.closest(w);
    for (let e of document.querySelectorAll(w)) e !== n && A(e);
    if (!n) return;
    if (t.closest(`[data-part-menu-toggle]`)) {
        E(n).button.getAttribute(`aria-expanded`) === `true` ? A(n) : k(n);
        return
    }
    let r = t.closest(`[data-part-option]`);
    r && !e.metaKey && !e.ctrlKey && !e.shiftKey && (D(n, r), A(n))
});
var j = {
    ArrowDown: 1,
    ArrowUp: -1
};
document.addEventListener(`keydown`, e => {
    if (e.key === `Escape`) {
        for (let t of document.querySelectorAll(w)) E(t).button.getAttribute(`aria-expanded`) === `true` && (A(t, !0), e.preventDefault());
        return
    }
    if (!(e.key in j) && e.key !== `Home` && e.key !== `End`) return;
    let t = e.target,
        n = t.closest(w);
    if (!n) return;
    let {
        button: r,
        options: i
    } = E(n), a = i.find(e => e.hasAttribute(`aria-current`)) ? ? i[0];
    if (t === r) {
        if (!(e.key in j)) return;
        e.preventDefault(), k(n), a ? .focus();
        return
    }
    let o = i.indexOf(t);
    if (o < 0) return;
    e.preventDefault();
    let s = i.length - 1;
    i[e.key === `Home` ? 0 : e.key === `End` ? s : Math.min(s, Math.max(0, o + j[e.key]))] ? .focus()
}), document.addEventListener(`focusout`, e => {
    let t = e.target.closest(w),
        n = e.relatedTarget;
    t && n && !t.contains(n) && A(t)
}), document.addEventListener(`pointerover`, e => {
    let t = e.target.closest(`[data-part-option]`),
        n = t ? .closest(w);
    t && n && D(n, t)
}), document.addEventListener(`pointerout`, e => {
    let t = e.target.closest(`[data-part-menu-panel]`),
        n = e.relatedTarget;
    if (!t || n && t.contains(n)) return;
    let r = t.closest(w);
    r && D(r, void 0)
}), document.addEventListener(`focusin`, e => {
    let t = e.target.closest(`[data-part-option]`),
        n = t ? .closest(w);
    t && n && D(n, t)
});

function ee() {
    for (let e of document.querySelectorAll(`.media__img[loading="lazy"]`)) {
        if (e.complete || e.getBoundingClientRect().top >= innerHeight) continue;
        e.dataset.loading = ``;
        let t = () => delete e.dataset.loading;
        e.addEventListener(`load`, t, {
            once: !0
        }), e.addEventListener(`error`, t, {
            once: !0
        })
    }
}
document.addEventListener(`astro:page-load`, ee);
var M;

function te() {
    M ? .disconnect();
    let e = [...document.querySelectorAll(`[data-media-video]`)];
    if (e.length && !matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
        M = new IntersectionObserver(e => {
            for (let {
                    target: t,
                    isIntersecting: n
                } of e) {
                let e = t;
                e.dataset.visible = n ? `1` : ``, n && !document.hidden ? ne(e) : e.pause()
            }
        });
        for (let t of e) M.observe(t)
    }
}

function ne(e) {
    if (!e.dataset.bound) {
        e.dataset.bound = `1`;
        let t = () => e.classList.add(`is-ready`);
        e.addEventListener(`playing`, () => `requestVideoFrameCallback` in e ? e.requestVideoFrameCallback(t) : requestAnimationFrame(t), {
            once: !0
        })
    }
    e.play().catch(() => {})
}
document.addEventListener(`visibilitychange`, () => {
    for (let e of document.querySelectorAll(`[data-media-video]`)) document.hidden ? e.pause() : e.dataset.visible && ne(e)
}), document.addEventListener(`astro:page-load`, te), document.addEventListener(`astro:before-swap`, () => M ? .disconnect());
var re = `(max-width: 1023px)`,
    ie = `#contenu, .header__start, .header__logo, .header__links`,
    N = null,
    P = () => document.documentElement.classList.contains(`is-drawer-open`);

function F(e) {
    let t = document.documentElement,
        n = document.querySelector(`[data-drawer-toggle]`),
        r = document.querySelector(`.header`),
        i = document.querySelector(`[data-drawer]`),
        a = P();
    e && r && t.style.setProperty(`--drawer-top`, `${r.offsetHeight}px`), t.classList.toggle(`is-drawer-open`, e), n ? .setAttribute(`aria-expanded`, String(e));
    for (let t of document.querySelectorAll(ie)) t.inert = e;
    if (e ? x() ? .stop() : x() ? .start(), e && !a && (i ? .querySelector(`a[aria-current="page"]`) ? ? i ? .querySelector(`a[href], button`)) ? .focus({
            preventScroll: !0
        }), !e && a) {
        let e = document.activeElement;
        (!e || e === document.body || i ? .contains(e)) && n ? .focus({
            preventScroll: !0
        })
    }
}

function ae() {
    N ? .abort(), N = new AbortController;
    let {
        signal: e
    } = N;
    F(!1), document.addEventListener(`click`, e => {
        let t = e.target;
        if (t.closest(`[data-drawer-toggle]`)) {
            F(!P());
            return
        }
        P() && (t.closest(`[data-drawer] a`) || !t.closest(`[data-drawer]`)) && F(!1)
    }, {
        signal: e
    }), document.addEventListener(`keydown`, e => {
        e.key === `Escape` && P() && !e.defaultPrevented && F(!1)
    }, {
        signal: e
    }), matchMedia(re).addEventListener(`change`, e => !e.matches && F(!1), {
        signal: e
    })
}
document.addEventListener(`astro:page-load`, ae), document.addEventListener(`astro:before-swap`, () => F(!1));
var oe = [`vercel-live-feedback`, `[id^="vercel-live"]`, `iframe[src*="vercel.live"]`].join(`, `),
    I = [];
document.addEventListener(`astro:before-swap`, () => {
    I = [...document.body.children].filter(e => e.matches(oe) || e.tagName.startsWith(`VERCEL-`))
}), document.addEventListener(`astro:after-swap`, () => {
    for (let e of I) e.isConnected || document.body.append(e);
    I = []
});
var se = {
        out: [.16, 1, .3, 1],
        inOut: [.7, 0, .2, 1],
        enter: [.2, .3, .1, 1],
        in: [.45, 0, .7, .45],
        hover: [.3, .9, .3, 1]
    },
    ce = null;

function le() {
    return ce ? ? = (async () => {
        let [{
            gsap: e
        }, {
            CustomEase: t
        }, {
            SplitText: n
        }] = await Promise.all([r(() =>
            import (`./gsap.CxL3bRK3.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh`), []), r(() =>
            import (`./CustomEase.q0oDgnhM.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh`), []), r(() =>
            import (`./SplitText.CNCJHyhB.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh`), [])]);
        e.registerPlugin(t, n);
        let i = {};
        for (let [e, [n, r, a, o]] of Object.entries(se)) t.create(`ha-${e}`, `M0,0 C${n},${r} ${a},${o} 1,1`), i[e] = `ha-${e}`;
        return {
            gsap: e,
            E: i
        }
    })(), ce
}
async function ue() {
    return await le(), (await r(async () => {
        let {
            SplitText: e
        } = await
        import (`./SplitText.CNCJHyhB.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh`);
        return {
            SplitText: e
        }
    }, [])).SplitText
}
var de = [`#contenu .page > .page__hero`, `#contenu .page__body > *`].join(`, `),
    fe = `.page__hero, .intro, .intro__head, .section, .block, .block-head, .row, .figure`,
    pe = `.media, .color-card`,
    me = `h1, h2, h3, h4`,
    he = 8,
    ge = e => e.matches(me) || e.matches(`p`) && !e.querySelector(`img, svg`);

function _e(e, t) {
    let {
        top: n,
        bottom: r,
        height: i
    } = e.getBoundingClientRect();
    return i > 0 && r > 0 && n < t
}

function ve(e, t) {
    return !_e(e, t) || document.documentElement.dataset.introEntry && !e.matches(fe) && e.querySelector(`[data-intro-target]`) ? [] : e.matches(pe) ? [
        [e, `media`]
    ] : e.matches(fe) ? [...e.children].flatMap(e => ve(e, t)) : ge(e) ? [
        [e, `split`]
    ] : [
        [e, `wipe`]
    ]
}
var L = null;

function ye(e) {
    for (let t of e) delete t.dataset.reveal, delete t.dataset.revealReady, t.style.removeProperty(`--reveal-i`)
}

function be() {
    L && (L.cancelled = !0, window.clearTimeout(L.timer), L.kill.forEach(e => e()), ye(L.els), L = null, delete document.documentElement.dataset.revealHold)
}

function R(e = document) {
    if (be(), window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
    let n = window.innerHeight,
        r = [];
    for (let t of e.querySelectorAll(de)) r.push(...ve(t, n));
    if (!r.length) return;
    let i = {
        els: r.map(([e]) => e),
        timer: 0,
        kill: [],
        cancelled: !1,
        done: !1
    };
    L = i;
    let a = [];
    r.forEach(([e, t], n) => {
        let r = Math.min(n, he);
        e.dataset.reveal = t, e.style.setProperty(`--reveal-i`, String(r)), t === `split` && a.push({
            el: e,
            index: r
        })
    });
    let o = document.documentElement;
    o.dataset.revealHold = ``;
    let s = r.filter(([, e]) => e === `media`).flatMap(([e]) => [...e.querySelectorAll(`img`)]).map(e => e.decode().catch(() => void 0));
    Promise.race([Promise.all(s), new Promise(e => setTimeout(e, t(`--dur-decode-cap`)))]).then(() => {
        if (i.cancelled) return;
        delete o.dataset.revealHold, a.length && Se(a, i);
        let e = he * t(`--page-stagger`) + t(`--dur-page-in`);
        i.timer = window.setTimeout(() => {
            i.cancelled || (i.done = !0, ye(i.els), L === i && (L = null))
        }, e + 100)
    })
}

function xe(e) {
    if (!/pre/.test(getComputedStyle(e).whiteSpace) || !e.textContent ? .includes(`
`)) return;
    let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
        n = [];
    for (; t.nextNode();) t.currentNode.data.includes(`
`) && n.push(t.currentNode);
    for (let e of n) {
        let t = e.data.split(`
`),
            n = document.createDocumentFragment();
        t.forEach((e, t) => {
            t > 0 && n.append(document.createElement(`br`)), e && n.append(e)
        }), e.replaceWith(n)
    }
}
async function Se(e, n) {
    let [{
        gsap: r,
        E: i
    }, a] = await Promise.all([le(), ue()]);
    if (await document.fonts ? .ready, n.cancelled || n.done || L !== n) return;
    let o = t(`--page-stagger`) / 1e3,
        s = t(`--title-line-stagger`) / 1e3;
    for (let {
            el: c,
            index: l
        } of e) {
        if (!c.isConnected) continue;
        xe(c);
        let e = a.create(c, {
                type: `lines`,
                mask: `lines`,
                linesClass: `split-line`,
                aria: `auto`
            }),
            u = r.from(e.lines, {
                yPercent: 110,
                duration: t(`--dur-page-in`) / 1e3,
                ease: i.enter,
                stagger: s,
                delay: l * o,
                onComplete: () => e.revert()
            });
        c.dataset.revealReady = ``, n.kill.push(() => {
            u.kill(), e.revert()
        })
    }
}

function Ce(e, t) {
    let r = window.innerHeight,
        i = [];
    for (let a of e) {
        if (!a) continue;
        let {
            top: e,
            height: o
        } = a.getBoundingClientRect(), s = Math.max(0, -e), c = Math.min(o, r - e), l = a.animate([{
            clipPath: `inset(0 0 ${Math.max(0,o-c)}px 0)`
        }, {
            clipPath: `inset(0 0 ${Math.max(0,o-s)}px 0)`
        }], {
            duration: t,
            easing: n(`--ease-in-out`),
            fill: `forwards`
        });
        i.push(l)
    }
    let a = Promise.all(i.map(e => e.finished.catch(() => void 0))),
        o = new Promise(e => setTimeout(() => {
            for (let e of i) e.playState === `running` && e.finish();
            e()
        }, t + 200));
    return Promise.race([a, o])
}
document.addEventListener(`astro:before-preparation`, e => {
    let n = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        r = t(`--dur-page-out`),
        i = e.loader;
    e.loader = async () => {
        let e = n ? Promise.resolve() : Ce([document.querySelector(`#contenu`)], r);
        await i(), await e
    }
}), document.addEventListener(`astro:before-swap`, e => {
    let t = e.viewTransition;
    t && (t.ready.catch(() => void 0), t.skipTransition())
}), document.addEventListener(`astro:after-swap`, () => R()), document.addEventListener(`astro:page-load`, () => {
    let e = document.documentElement;
    `firstEnter` in e.dataset && (R(), delete e.dataset.firstEnter)
});
var we = () => void ue();
matchMedia(`(prefers-reduced-motion: reduce)`).matches || (`requestIdleCallback` in window ? requestIdleCallback(we, {
    timeout: 2500
}) : setTimeout(we, 1200));
var Te = `contenu`,
    Ee = `contenu-intro-attente`,
    De = `data-intro-carried`,
    z = null,
    B = null,
    V = () => document.getElementById(`intro-layer`),
    H = (e, t) => document.dispatchEvent(new CustomEvent(e, {
        detail: {
            key: t
        }
    })),
    U = new Map;

function Oe(e) {
    U.has(e) || U.set(e, fetch(e, {
        credentials: `same-origin`
    }).then(e => e.ok ? e.text() : null).catch(() => null))
}

function ke(t, n, r, i) {
    let a = V(),
        o = document.querySelector(`.intro-page`);
    return !a || !o ? Promise.reject(Error(`intro-bridge : #intro-layer ou .intro-page absent`)) : (a.append(r), a.hidden = !1, B = {
        key: n,
        route: t,
        home: o,
        hooks: i,
        returning: !1
    }, H(`helloasso:intro-leave`, n), new Promise(r => {
        z = {
            key: n,
            resolve: r
        }, e(t)
    }))
}

function Ae() {
    B = null;
    let e = V();
    e && (e.replaceChildren(), e.hidden = !0)
}
document.addEventListener(`astro:before-preparation`, e => {
    let t = e.to.pathname,
        n = e.from.pathname;
    if (B && t === `/` && n === B.route) {
        let t = B;
        t.returning = !0, H(`helloasso:intro-return`, t.key);
        let n = e.loader;
        e.loader = async () => {
            await Promise.all([t.hooks.back(), n()])
        };
        return
    }
    if (B && !z && Ae(), !z && t === `/` && n !== `/`) {
        e.loader = () => (location.assign(`/`), new Promise(() => void 0));
        return
    }
    if (!z) return;
    let r = U.get(t);
    if (!r) return;
    let i = e.loader;
    e.loader = async () => {
        let t = await r;
        if (!t) return i();
        let n = new DOMParser().parseFromString(t, `text/html`);
        n.querySelectorAll(`noscript`).forEach(e => e.remove()), await Promise.all([...n.querySelectorAll(`link[rel=stylesheet]`)].filter(e => !document.querySelector(`link[rel=stylesheet][href="${e.getAttribute(`href`)}"]`)).map(e => new Promise(t => {
            let n = document.createElement(`link`);
            n.rel = `preload`, n.as = `style`, n.href = e.href, n.onload = n.onerror = () => t(), document.head.append(n)
        }))), e.newDocument = n
    }
});

function je() {
    let e = [...document.querySelectorAll(`link[rel=stylesheet]`)].filter(e => !e.sheet);
    return Promise.all([...e.map(e => new Promise(t => {
        e.addEventListener(`load`, () => t(), {
            once: !0
        }), e.addEventListener(`error`, () => t(), {
            once: !0
        })
    })), document.fonts ? .ready])
}
var Me = e => e.getAttribute(`href`) ? ? e.getAttribute(`data-vite-dev-id`) ? ? e.textContent ? .slice(0, 200) ? ? ``;
document.addEventListener(`astro:before-swap`, e => {
    if (!z) return;
    let t = e.newDocument;
    t.documentElement.dataset.introEntry = z.key, t.getElementById(Te) ? .setAttribute(`id`, Ee), t.querySelector(`[data-intro-target="${z.key}"]`) ? .style.setProperty(`visibility`, `hidden`);
    let n = new Set([...t.head.querySelectorAll(`link[rel=stylesheet], style`)].map(Me));
    for (let e of document.head.querySelectorAll(`link[rel=stylesheet], style`)) {
        if (n.has(Me(e))) continue;
        let r = e.cloneNode(!0);
        r.setAttribute(De, ``), t.head.append(r)
    }
}), document.addEventListener(`astro:after-swap`, () => {
    location.pathname === `/` && (document.documentElement.dataset.layout = `fullscreen`)
}), document.addEventListener(`astro:page-load`, () => {
    if (B ? .returning && location.pathname === `/`) {
        let {
            home: e,
            hooks: t
        } = B;
        B = null, document.querySelector(`.intro-page`) ? .replaceWith(e), t.restore(), Ae();
        return
    }
    if (!z) return;
    let {
        key: e,
        resolve: t
    } = z;
    z = null;
    let n = !1,
        r = () => {
            n || (n = !0, H(`helloasso:page-ready`, e), t())
        };
    je().then(() => {
        requestAnimationFrame(() => requestAnimationFrame(r)), setTimeout(r, 100)
    })
});
var W = e => document.querySelector(`[data-intro-target="${e}"]`);

function Ne(e) {
    document.getElementById(Ee) ? .setAttribute(`id`, Te), R();
    let t = W(e);
    t && delete t.dataset.reveal, H(`helloasso:intro-build`, e)
}

function Pe(e) {
    delete document.documentElement.dataset.introEntry, W(e) ? .style.removeProperty(`visibility`);
    let t = V();
    t && (t.hidden = !0), H(`helloasso:intro-done`, e)
}

function Fe(e) {
    document.documentElement.dataset.introEntry = e, W(e) ? .style.setProperty(`visibility`, `hidden`);
    let t = V();
    t && (t.hidden = !1)
}
window.HAIntro = {
    prepare: Oe,
    go: ke,
    target: W,
    layer: V,
    build: Ne,
    done: Pe,
    unland: Fe
};
var Ie = 12,
    Le = 100,
    Re = 6e4,
    G = new Map,
    ze = e => {
        let t = new URL(e, location.href);
        return t.origin === location.origin ? t.pathname : null
    };

function Be() {
    let e = navigator.connection;
    return !!e ? .saveData || /(^|-)(2g|3g)$/.test(e ? .effectiveType ? ? ``)
}

function Ve(e) {
    if (e.target && e.target !== `_self` || e.hasAttribute(`download`) || e.hasAttribute(`data-astro-reload`)) return !1;
    let t = new URL(e.href, location.href);
    return t.origin === location.origin && t.pathname !== `/` && t.pathname !== location.pathname
}

function He(e) {
    let t = new DOMParser().parseFromString(e, `text/html`).querySelector(`#contenu img[fetchpriority="high"]`),
        n = t ? .closest(`picture`) ? ? t;
    if (!n) return;
    let r = document.importNode(n, !0),
        i = r instanceof HTMLImageElement ? r : r.querySelector(`img`);
    i && (i.loading = `eager`, i.decode().catch(() => void 0))
}

function Ue(e) {
    let t = ze(e);
    if (!t || t === `/` || Be()) return;
    let n = G.get(t);
    if (n && performance.now() - n.at < Re) return;
    G.delete(t);
    let r = fetch(t, {
        credentials: `same-origin`
    }).then(e => e.ok && !e.redirected && e.headers.get(`content-type`) ? .includes(`text/html`) ? e.text() : null).then(e => (e && He(e), e)).catch(() => null);
    G.set(t, {
        at: performance.now(),
        html: r
    }), G.size > Ie && G.delete(G.keys().next().value)
}
var K = 0;
document.addEventListener(`pointerover`, e => {
    let t = e.target.closest(`a[href]`);
    t && Ve(t) && !t.contains(e.relatedTarget) && (window.clearTimeout(K), K = window.setTimeout(() => Ue(t.href), Le))
}, {
    passive: !0
}), document.addEventListener(`pointerout`, e => {
    let t = e.target.closest(`a[href]`);
    t && !t.contains(e.relatedTarget) && window.clearTimeout(K)
}, {
    passive: !0
});
for (let e of [`touchstart`, `focusin`]) document.addEventListener(e, e => {
    let t = e.target.closest(`a[href]`);
    t && Ve(t) && Ue(t.href)
}, {
    passive: !0
});
document.addEventListener(`astro:before-preparation`, e => {
    let t = ze(e.to.href);
    if (t === `/`) return;
    let n = t ? G.get(t) : void 0;
    if (!n || performance.now() - n.at > Re) return;
    let r = n.html,
        i = e.loader;
    e.loader = async () => {
        let t = await r;
        if (!t) return i();
        let n = new DOMParser().parseFromString(t, `text/html`);
        n.querySelectorAll(`noscript`).forEach(e => e.remove()), await Promise.all([...n.querySelectorAll(`link[rel=stylesheet]`)].filter(e => !document.querySelector(`link[rel=stylesheet][href="${e.getAttribute(`href`)}"]`)).map(e => new Promise(t => {
            let n = document.createElement(`link`);
            n.rel = `preload`, n.as = `style`, n.href = e.href, n.onload = n.onerror = () => t(), document.head.append(n)
        }))), e.newDocument = n
    }
}), document.addEventListener(`astro:before-preparation`, e => {
    e.formData && G.clear()
}), addEventListener(`pageshow`, e => {
    e.persisted && G.clear()
});
var q = `.sidebar__nav`,
    J = `[data-nav-item]`,
    We = 4,
    Ge = 12;

function Ke(e) {
    let [t, n, r, i] = (e.match(/[\d.]+/g) ? ? [`0`, `0`, `1`, `1`]).map(Number), a = (e, t, n) => 3 * e * (1 - n) ** 2 * n + 3 * t * (1 - n) * n ** 2 + n ** 3;
    return e => {
        let o = 0,
            s = 1;
        for (let n = 0; n < 30; n++) {
            let n = (o + s) / 2;
            a(t, r, n) < e ? o = n : s = n
        }
        return a(n, i, (o + s) / 2)
    }
}
var Y = e => e.dataset.navItem,
    qe = e => e.querySelector(`:scope > a`),
    X = e => e.querySelector(`:scope > .sidebar__sub`);

function Z(e, t) {
    return t.getBoundingClientRect().top - e.getBoundingClientRect().top + e.scrollTop
}

function Je(e) {
    let t = new Map,
        n = new Map,
        r = new Map,
        i = new Set;
    for (let a of e.querySelectorAll(J)) {
        let o = Y(a);
        t.set(o, Z(e, a));
        let s = qe(a),
            c = s ? .querySelector(`.sidebar__tag`);
        n.set(o, {
            link: s ? getComputedStyle(s).color : ``,
            tag: c ? getComputedStyle(c).backgroundColor : ``
        }), s ? .querySelector(`.sidebar__toggle.is-open`) && i.add(o);
        let l = X(a);
        l && r.set(o, {
            rect: l.getBoundingClientRect(),
            clone: l.cloneNode(!0)
        })
    }
    return {
        tops: t,
        colors: n,
        subs: r,
        open: i
    }
}
document.addEventListener(`astro:before-preparation`, e => {
    let t = e.loader;
    e.loader = async () => {
        await t();
        let n = e.newDocument ? .querySelector(`.sidebar`),
            r = document.querySelector(`.sidebar`);
        if (n && r) try {
            let e = r.querySelector(q),
                t = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
                i = Q(r) !== Q(n);
            i && !t && e && await Xe(e, n);
            let a = !t && !i && e ? Je(e) : null,
                o = i ? 0 : e ? .scrollTop ? ? 0,
                s = document.activeElement,
                c = s instanceof HTMLElement && r.contains(s),
                l = c && !!s.closest(`[data-part-menu]`),
                u = c && !l && s instanceof HTMLAnchorElement ? s.getAttribute(`href`) : null,
                d = document.importNode(n, !0);
            r.replaceWith(d);
            let f = d.querySelector(q);
            f && (f.scrollTop = o), (l ? d.querySelector(`[data-part-menu-toggle]`) : u ? [...d.querySelectorAll(`a[href="${CSS.escape(u)}"]`)].find(e => !e.closest(`[hidden]`)) : null) ? .focus({
                preventScroll: !0
            }), i && !t && f ? Ze(f, r) : a && f && Qe(f, a)
        } catch {
            r.removeAttribute(`data-astro-transition-persist`)
        }
    }
});
var Q = e => e.querySelector(`[data-nav-key]`) ? .dataset.navKey ? ? ``,
    Ye = e => [...e.querySelectorAll(`${q} > ul > ${J}`)],
    $ = (e, t) => Y(e) !== `chapitres` && !!t.querySelector(`${q} > ul > [data-nav-item="${Y(e)}"]`);
async function Xe(e, r) {
    let i = t(`--dur-page-out`),
        a = Ye(e).filter(e => !$(e, r)).map(e => e.animate([{
            clipPath: `inset(0 0 0 0)`
        }, {
            clipPath: `inset(0 0 100% 0)`
        }], {
            duration: i,
            easing: n(`--ease-in-out`),
            fill: `forwards`
        }));
    await Promise.race([Promise.all(a.map(e => e.finished.catch(() => void 0))), new Promise(e => setTimeout(e, i + 200))])
}

function Ze(e, r) {
    let i = t(`--dur-nav-link`),
        a = t(`--nav-stagger`);
    Ye(e).filter(e => !$(e, r)).flatMap(e => Y(e) === `chapitres` ? [...e.querySelectorAll(`:scope > ul > ${J}`)] : [e]).forEach((e, t) => {
        e.animate([{
            clipPath: `inset(0 0 100% 0)`
        }, {
            clipPath: `inset(0 0 0 0)`
        }], {
            duration: i,
            delay: Math.min(t, Ge) * a,
            easing: n(`--ease-enter`),
            fill: `backwards`
        })
    })
}

function Qe(e, r) {
    let i = [...e.querySelectorAll(J)],
        a = new Map(i.map(e => [Y(e), e])),
        o = new Set(i.filter(e => X(e)).map(Y)),
        s = [...r.subs.keys()].filter(e => !o.has(e)),
        c = [...o].filter(e => !r.subs.has(e)),
        l = (e, t) => e.filter(n => !e.some(e => e !== n && t(e) ? .querySelector(`[data-nav-item="${n}"]`))),
        u = l(s, e => r.subs.get(e) ? .clone),
        d = l(c, e => a.get(e) && X(a.get(e))),
        f = t(`--dur-nav`),
        p = f * (parseFloat(n(`--nav-follow`)) || 0),
        m = f * (parseFloat(n(`--nav-links-delay`)) || 0),
        h = t(`--dur-nav-link`),
        g = t(`--nav-stagger`),
        _ = t(`--dur-hover`),
        v = n(`--ease-in-out`),
        y = n(`--ease-enter`),
        b = n(`--ease-hover`),
        x = Ke(v),
        S = new Map,
        C = new Map(i.map(t => [t, Z(e, t)])),
        w = d.map(t => {
            let n = a.get(t),
                r = X(n),
                i = [...r.querySelectorAll(`:scope li > a`)];
            return {
                owner: n,
                sub: r,
                bottom: Z(e, r) + r.offsetHeight,
                links: i.map(t => ({
                    link: t,
                    offset: Z(e, t) + t.offsetHeight - C.get(n)
                }))
            }
        });
    for (let e of i) {
        let t = r.tops.get(Y(e));
        if (t === void 0) continue;
        let n = t - C.get(e),
            i = e.parentElement ? .closest(J),
            a = i ? S.get(i) ? ? 0 : 0;
        S.set(e, n);
        let o = n - a;
        Math.abs(o) < .5 || e.animate([{
            transform: `translateY(${o}px)`
        }, {
            transform: `none`
        }], {
            duration: f,
            delay: p,
            easing: v,
            fill: `backwards`
        })
    }
    let T = e.getBoundingClientRect();
    for (let t of u) {
        let {
            rect: n,
            clone: i
        } = r.subs.get(t);
        i.removeAttribute(`style`), i.setAttribute(`aria-hidden`, `true`), i.inert = !0, Object.assign(i.style, {
            position: `absolute`,
            top: `${n.top-T.top+e.scrollTop}px`,
            left: `${n.left-T.left}px`,
            width: `${n.width}px`,
            margin: `0`,
            pointerEvents: `none`
        }), e.append(i);
        let o = a.get(t),
            s = o ? -(S.get(o) ? ? 0) : 0,
            c = i.animate([{
                clipPath: `inset(0 0 0 0)`
            }, {
                clipPath: `inset(0 0 100% 0)`
            }], {
                duration: f,
                easing: v,
                fill: `forwards`
            }),
            l = Math.abs(s) >= .5 ? i.animate([{
                transform: `none`
            }, {
                transform: `translateY(${s}px)`
            }], {
                duration: f,
                delay: p,
                easing: v,
                fill: `both`
            }) : null;
        Promise.all([c.finished, l ? .finished]).finally(() => i.remove())
    }
    let E = (e, t) => {
        if (!e) return 0;
        let n = Math.min(1, Math.max(0, (t - p) / f));
        return C.get(e) + (S.get(e) ? ? 0) * (1 - x(n))
    };
    for (let {
            owner: e,
            sub: t,
            bottom: n,
            links: r
        } of w) {
        let a = i.filter(e => !t.contains(e) && !e.contains(t) && C.get(e) >= n - 1).sort((e, t) => C.get(e) - C.get(t))[0],
            o = -1 / 0;
        r.forEach(({
            link: t,
            offset: n
        }, r) => {
            let i = 0;
            if (a) {
                for (let t = p + f; t >= 0; t -= 10)
                    if (E(a, t) < E(e, t) + n + We) {
                        i = t + 10;
                        break
                    }
            }
            let s = Math.max(m, i, o + (r < Ge ? g : 0));
            o = s, t.animate([{
                clipPath: `inset(0 0 100% 0)`
            }, {
                clipPath: `inset(0 0 0 0)`
            }], {
                duration: h,
                delay: s,
                easing: y,
                fill: `backwards`
            })
        })
    }
    for (let e of i) {
        let t = Y(e),
            n = r.colors.get(t),
            i = qe(e);
        if (!n || !i) continue;
        let a = getComputedStyle(i).color;
        n.link && n.link !== a && i.animate([{
            color: n.link
        }, {
            color: a
        }], {
            duration: _,
            easing: b
        });
        let o = i.querySelector(`.sidebar__tag`),
            s = o ? getComputedStyle(o).backgroundColor : ``;
        o && n.tag && n.tag !== s && o.animate([{
            backgroundColor: n.tag
        }, {
            backgroundColor: s
        }], {
            duration: _,
            easing: b
        });
        let c = i.querySelector(`.sidebar__toggle`),
            l = c ? .classList.contains(`is-open`) ? ? !1;
        c && l !== r.open.has(t) && c.animate([{
            transform: `rotate(${l?0:90}deg)`
        }, {
            transform: `rotate(${l?90:0}deg)`
        }], {
            duration: f,
            easing: v,
            pseudoElement: `::after`
        })
    }
}