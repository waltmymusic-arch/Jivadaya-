(function() {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`)) return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
    new MutationObserver(e => {
        for (let t of e)
            if (t.type === `childList`)
                for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function t(e) {
        let t = {};
        return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t
    }

    function n(e) {
        if (e.ep) return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n)
    }
})();
var e = `1.3.26`;

function t(e, t, n) {
    return Math.max(e, Math.min(t, n))
}

function n(e, t, n) {
    return (1 - n) * e + n * t
}

function r(e, t, r, i) {
    return n(e, t, 1 - Math.exp(-r * i))
}

function i(e, t) {
    return (e % t + t) % t
}
var a = class {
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
        let n = !1;
        if (this.duration && this.easing) {
            this.currentTime += e;
            let r = t(0, this.currentTime / this.duration, 1);
            n = r >= 1;
            let i = n ? 1 : this.easing(r);
            this.value = this.from + (this.to - this.from) * i
        } else this.lerp ? (this.value = r(this.value, this.to, this.lerp * 60, e), Math.round(this.value) === Math.round(this.to) && (this.value = this.to, n = !0)) : (this.value = this.to, n = !0);
        n && this.stop(), this.onUpdate ?.(this.value, n)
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
        this.from = this.value = e, this.to = t, this.lerp = n, this.duration = r, this.easing = i, this.currentTime = 0, this.isRunning = !0, a ?.(), this.onUpdate = o
    }
};

function o(e, t) {
    let n;
    return function(...r) {
        clearTimeout(n), n = setTimeout(() => {
            n = void 0, e.apply(this, r)
        }, t)
    }
}
var s = class {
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
            this.wrapper = e, this.content = t, n && (this.debouncedResize = o(this.resize, r), this.wrapper instanceof Window ? window.addEventListener(`resize`, this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
        }
        destroy() {
            this.wrapperResizeObserver ?.disconnect(), this.contentResizeObserver ?.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener(`resize`, this.debouncedResize)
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
    c = class {
        events = {};
        emit(e, ...t) {
            let n = this.events[e] || [];
            for (let e = 0, r = n.length; e < r; e++) n[e] ?.(...t)
        }
        on(e, t) {
            return this.events[e] ? this.events[e].push(t) : this.events[e] = [t], () => {
                this.events[e] = this.events[e] ?.filter(e => t !== e)
            }
        }
        off(e, t) {
            this.events[e] = this.events[e] ?.filter(e => t !== e)
        }
        destroy() {
            this.events = {}
        }
    },
    l = 100 / 6,
    u = {
        passive: !1
    };

function d(e, t) {
    return e === 1 ? l : e === 2 ? t : 1
}
var f = class {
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
        emitter = new c;
        constructor(e, t = {
            wheelMultiplier: 1,
            touchMultiplier: 1
        }) {
            this.element = e, this.options = t, window.addEventListener(`resize`, this.onWindowResize), this.onWindowResize(), this.element.addEventListener(`wheel`, this.onWheel, u), this.element.addEventListener(`touchstart`, this.onTouchStart, u), this.element.addEventListener(`touchmove`, this.onTouchMove, u), this.element.addEventListener(`touchend`, this.onTouchEnd, u)
        }
        on(e, t) {
            return this.emitter.on(e, t)
        }
        destroy() {
            this.emitter.destroy(), window.removeEventListener(`resize`, this.onWindowResize), this.element.removeEventListener(`wheel`, this.onWheel, u), this.element.removeEventListener(`touchstart`, this.onTouchStart, u), this.element.removeEventListener(`touchmove`, this.onTouchMove, u), this.element.removeEventListener(`touchend`, this.onTouchEnd, u)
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
            } = e, i = d(r, this.window.width), a = d(r, this.window.height);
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
    p = e => Math.min(1, 1.001 - 2 ** (-10 * e)),
    m = class {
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
        animate = new a;
        emitter = new c;
        dimensions;
        virtualScroll;
        constructor({
            wrapper: t = window,
            content: n = document.documentElement,
            eventsTarget: r = t,
            smoothWheel: i = !0,
            syncTouch: a = !1,
            syncTouchLerp: o = .075,
            touchInertiaExponent: c = 1.7,
            duration: l,
            easing: u,
            lerp: d = .1,
            infinite: m = !1,
            orientation: h = `vertical`,
            gestureOrientation: g = h === `horizontal` ? `both` : `vertical`,
            touchMultiplier: _ = 1,
            wheelMultiplier: v = 1,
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
            window.lenisVersion = e, window.lenis || (window.lenis = {}), window.lenis.version = e, h === `horizontal` && (window.lenis.horizontal = !0), a === !0 && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), (!t || t === document.documentElement) && (t = window), typeof l == `number` && typeof u != `function` ? u = p : typeof u == `function` && typeof l != `number` && (l = 1), this.options = {
                wrapper: t,
                content: n,
                eventsTarget: r,
                smoothWheel: i,
                syncTouch: a,
                syncTouchLerp: o,
                touchInertiaExponent: c,
                duration: l,
                easing: u,
                lerp: d,
                infinite: m,
                gestureOrientation: g,
                orientation: h,
                touchMultiplier: _,
                wheelMultiplier: v,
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
            }, this.dimensions = new s(t, n, {
                autoResize: y
            }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll), this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, {
                capture: !0
            }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener(`click`, this.onClick), this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown), this.virtualScroll = new f(r, {
                touchMultiplier: _,
                wheelMultiplier: v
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
            e.propertyName ?.includes(`overflow`) && e.target === this.rootElement && this.checkOverflow()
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
            let n = e.targetTouches[0] ?? e.changedTouches[0];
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
            if (c.find(e => e instanceof HTMLElement && (typeof l == `function` && l ?.(e) || e.hasAttribute ?.(`data-lenis-prevent`) || u === `vertical` && e.hasAttribute ?.(`data-lenis-prevent-vertical`) || u === `horizontal` && e.hasAttribute ?.(`data-lenis-prevent-horizontal`) || i && e.hasAttribute ?.(`data-lenis-prevent-touch`) || a && e.hasAttribute ?.(`data-lenis-prevent-wheel`) || this.options.allowNestedScroll && this.hasNestedScroll(e, {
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
            offset: n = 0,
            immediate: r = !1,
            lock: i = !1,
            programmatic: a = !0,
            lerp: o = a ? this.options.lerp : void 0,
            duration: s = a ? this.options.duration : void 0,
            easing: c = a ? this.options.easing : void 0,
            onStart: l,
            onComplete: u,
            force: d = !1,
            userData: f
        } = {}) {
            if (this.prefersReducedMotion && (a ? r = !0 : (o = 1, s = void 0, c = void 0)), (this.isStopped || this.isLocked) && !d) return;
            let m = e,
                h = n;
            if (typeof m == `string` && [`top`, `left`, `start`, `#`].includes(m)) m = 0;
            else if (typeof m == `string` && [`bottom`, `right`, `end`].includes(m)) m = this.limit;
            else {
                let e = null;
                if (typeof m == `string` ? (e = m.startsWith(`#`) ? document.getElementById(m.slice(1)) : document.querySelector(m), e || (m === `#top` ? m = 0 : console.warn(`Lenis: Target not found`, m))) : m instanceof HTMLElement && m ?.nodeType && (e = m), e) {
                    if (this.options.wrapper !== window) {
                        let e = this.rootElement.getBoundingClientRect();
                        h -= this.isHorizontal ? e.left : e.top
                    }
                    let t = e.getBoundingClientRect(),
                        n = getComputedStyle(e),
                        r = this.isHorizontal ? Number.parseFloat(n.scrollMarginLeft) : Number.parseFloat(n.scrollMarginTop),
                        i = getComputedStyle(this.rootElement),
                        a = this.isHorizontal ? Number.parseFloat(i.scrollPaddingLeft) : Number.parseFloat(i.scrollPaddingTop);
                    m = (this.isHorizontal ? t.left : t.top) + this.animatedScroll - (Number.isNaN(r) ? 0 : r) - (Number.isNaN(a) ? 0 : a)
                }
            }
            if (typeof m == `number`) {
                if (m += h, this.options.infinite) {
                    if (a) {
                        this.targetScroll = this.animatedScroll = this.scroll;
                        let e = m - this.animatedScroll;
                        e > this.limit / 2 ? m -= this.limit : e < -this.limit / 2 && (m += this.limit)
                    }
                } else m = t(0, m, this.limit);
                if (m === this.targetScroll) {
                    l ?.(this), u ?.(this);
                    return
                }
                if (this.userData = f ?? {}, r) {
                    this.animatedScroll = this.targetScroll = m, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), u ?.(this), this.userData = {}, requestAnimationFrame(() => {
                        this.dispatchScrollendEvent()
                    });
                    return
                }
                a || (this.targetScroll = m), typeof s == `number` && typeof c != `function` ? c = p : typeof c == `function` && typeof s != `number` && (s = 1), this.animate.fromTo(this.animatedScroll, m, {
                    duration: s,
                    easing: c,
                    lerp: o,
                    onStart: () => {
                        i && (this.isLocked = !0), this.isScrolling = `smooth`, l ?.(this)
                    },
                    onUpdate: (e, t) => {
                        this.isScrolling = `smooth`, this.lastVelocity = this.velocity, this.velocity = e - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = e, this.setScroll(this.scroll), a && (this.targetScroll = e), t || this.emit(), t && (this.reset(), this.emit(), u ?.(this), this.userData = {}, requestAnimationFrame(() => {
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
            e._lenis ||= {};
            let i = e._lenis,
                a, o, s, c, l, u, d, f, p, m;
            if (r - (i.time ?? 0) > 2e3) {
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
            return this.isHorizontal ? e.scrollX ?? e.scrollLeft : e.scrollY ?? e.scrollTop
        }
        get scroll() {
            return this.options.infinite ? i(this.animatedScroll, this.limit) : this.animatedScroll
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
    };

function h(e) {
    if (e === void 0) throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
    return e
}

function g(e, t) {
    e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t
}
var _ = {
        autoSleep: 120,
        force3D: `auto`,
        nullTargetWarn: 1,
        units: {
            lineHeight: ``
        }
    },
    v = {
        duration: .5,
        overwrite: !1,
        delay: 0
    },
    y, b, x, S = 1e8,
    C = 1 / S,
    w = Math.PI * 2,
    T = w / 4,
    E = 0,
    D = Math.sqrt,
    O = Math.cos,
    k = Math.sin,
    A = function(e) {
        return typeof e == `string`
    },
    j = function(e) {
        return typeof e == `function`
    },
    M = function(e) {
        return typeof e == `number`
    },
    N = function(e) {
        return e === void 0
    },
    P = function(e) {
        return typeof e == `object`
    },
    F = function(e) {
        return e !== !1
    },
    I = function() {
        return typeof window < `u`
    },
    L = function(e) {
        return j(e) || A(e)
    },
    R = typeof ArrayBuffer == `function` && ArrayBuffer.isView || function() {},
    z = Array.isArray,
    ee = /random\([^)]+\)/g,
    te = /,\s*/g,
    ne = /(?:-?\.?\d|\.)+/gi,
    re = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
    ie = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
    ae = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
    oe = /[+-]=-?[.\d]+/,
    se = /[^,'"\[\]\s]+/gi,
    ce = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
    B, le, ue, de, fe = {},
    pe = {},
    me, he = function(e) {
        return (pe = Ge(e, fe)) && cr
    },
    ge = function(e, t) {
        return console.warn(`Invalid property`, e, `set to`, t, `Missing plugin? gsap.registerPlugin()`)
    },
    _e = function(e, t) {
        return !t && console.warn(e)
    },
    ve = function(e, t) {
        return e && (fe[e] = t) && pe && (pe[e] = t) || fe
    },
    ye = function() {
        return 0
    },
    be = {
        suppressEvents: !0,
        isStart: !0,
        kill: !1
    },
    xe = {
        suppressEvents: !0,
        kill: !1
    },
    Se = {
        suppressEvents: !0
    },
    Ce = {},
    we = [],
    Te = {},
    Ee, De = {},
    Oe = {},
    ke = 30,
    Ae = [],
    je = ``,
    Me = function(e) {
        var t = e[0],
            n, r;
        if (P(t) || j(t) || (e = [e]), !(n = (t._gsap || {}).harness)) {
            for (r = Ae.length; r-- && !Ae[r].targetTest(t););
            n = Ae[r]
        }
        for (r = e.length; r--;) e[r] && (e[r]._gsap || (e[r]._gsap = new yn(e[r], n))) || e.splice(r, 1);
        return e
    },
    Ne = function(e) {
        return e._gsap || Me(Ot(e))[0]._gsap
    },
    Pe = function(e, t, n) {
        return (n = e[t]) && j(n) ? e[t]() : N(n) && e.getAttribute && e.getAttribute(t) || n
    },
    Fe = function(e, t) {
        return (e = e.split(`,`)).forEach(t) || e
    },
    V = function(e) {
        return Math.round(e * 1e5) / 1e5 || 0
    },
    H = function(e) {
        return Math.round(e * 1e7) / 1e7 || 0
    },
    Ie = function(e, t) {
        var n = t.charAt(0),
            r = parseFloat(t.substr(2));
        return e = parseFloat(e), n === `+` ? e + r : n === `-` ? e - r : n === `*` ? e * r : e / r
    },
    Le = function(e, t) {
        for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
        return r < n
    },
    Re = function() {
        var e = we.length,
            t = we.slice(0),
            n, r;
        for (Te = {}, we.length = 0, n = 0; n < e; n++) r = t[n], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0)
    },
    ze = function(e) {
        return !!(e._initted || e._startAt || e.add)
    },
    Be = function(e, t, n, r) {
        we.length && !b && Re(), e.render(t, n, r || !!(b && t < 0 && ze(e))), we.length && !b && Re()
    },
    Ve = function(e) {
        var t = parseFloat(e);
        return (t || t === 0) && (e + ``).match(se).length < 2 ? t : A(e) ? e.trim() : e
    },
    He = function(e) {
        return e
    },
    Ue = function(e, t) {
        for (var n in t) n in e || (e[n] = t[n]);
        return e
    },
    We = function(e) {
        return function(t, n) {
            for (var r in n) r in t || r === `duration` && e || r === `ease` || (t[r] = n[r])
        }
    },
    Ge = function(e, t) {
        for (var n in t) e[n] = t[n];
        return e
    },
    Ke = function e(t, n) {
        for (var r in n) r !== `__proto__` && r !== `constructor` && r !== `prototype` && (t[r] = P(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
        return t
    },
    qe = function(e, t) {
        var n = {},
            r;
        for (r in e) r in t || (n[r] = e[r]);
        return n
    },
    Je = function(e) {
        var t = e.parent || B,
            n = e.keyframes ? We(z(e.keyframes)) : Ue;
        if (F(e.inherit))
            for (; t;) n(e, t.vars.defaults), t = t.parent || t._dp;
        return e
    },
    Ye = function(e, t) {
        for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
        return n < 0
    },
    Xe = function(e, t, n, r, i) {
        n === void 0 && (n = `_first`), r === void 0 && (r = `_last`);
        var a = e[r],
            o;
        if (i)
            for (o = t[i]; a && a[i] > o;) a = a._prev;
        return a ? (t._next = a._next, a._next = t) : (t._next = e[n], e[n] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = a, t.parent = t._dp = e, t
    },
    Ze = function(e, t, n, r) {
        n === void 0 && (n = `_first`), r === void 0 && (r = `_last`);
        var i = t._prev,
            a = t._next;
        i ? i._next = a : e[n] === t && (e[n] = a), a ? a._prev = i : e[r] === t && (e[r] = i), t._next = t._prev = t.parent = null
    },
    Qe = function(e, t) {
        e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0
    },
    $e = function(e, t) {
        if (e && (!t || t._end > e._dur || t._start < 0))
            for (var n = e; n;) n._dirty = 1, n = n.parent;
        return e
    },
    et = function(e) {
        for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
        return e
    },
    tt = function(e, t, n, r) {
        return e._startAt && (b ? e._startAt.revert(xe) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r))
    },
    nt = function e(t) {
        return !t || t._ts && e(t.parent)
    },
    rt = function(e) {
        return e._repeat ? it(e._tTime, e = e.duration() + e._rDelay) * e : 0
    },
    it = function(e, t) {
        var n = Math.floor(e = H(e / t));
        return e && n === e ? n - 1 : n
    },
    at = function(e, t) {
        return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
    },
    ot = function(e) {
        return e._end = H(e._start + (e._tDur / Math.abs(e._ts || e._rts || C) || 0))
    },
    st = function(e, t) {
        var n = e._dp;
        return n && n.smoothChildTiming && e._ts && (e._start = H(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), ot(e), n._dirty || $e(n, e)), e
    },
    ct = function(e, t) {
        var n;
        if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = at(e.rawTime(), t), (!t._dur || St(0, t.totalDuration(), n) - t._tTime > C) && t.render(n, !0)), $e(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
            if (e._dur < e.duration())
                for (n = e; n._dp;) n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
            e._zTime = -C
        }
    },
    lt = function(e, t, n, r) {
        return t.parent && Qe(t), t._start = H((M(n) ? n : n || e !== B ? yt(e, n, t) : e._time) + t._delay), t._end = H(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), Xe(e, t, `_first`, `_last`, e._sort ? `_start` : 0), pt(t) || (e._recent = t), r || ct(e, t), e._ts < 0 && st(e, e._tTime), e
    },
    ut = function(e, t) {
        return (fe.ScrollTrigger || ge(`scrollTrigger`, t)) && fe.ScrollTrigger.create(t, e)
    },
    dt = function(e, t, n, r, i) {
        if (On(e, t, i), !e._initted) return 1;
        if (!n && e._pt && !b && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && Ee !== on.frame) return we.push(e), e._lazy = [i, r], 1
    },
    ft = function e(t) {
        var n = t.parent;
        return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n))
    },
    pt = function(e) {
        var t = e.data;
        return t === `isFromStart` || t === `isStart`
    },
    mt = function(e, t, n, r) {
        var i = e.ratio,
            a = t < 0 || !t && (!e._start && ft(e) && (e._initted || !pt(e)) || (e._ts < 0 || e._dp._ts < 0) && !pt(e)) ? 0 : 1,
            o = e._rDelay,
            s = 0,
            c, l, u;
        if (o && e._repeat && (s = St(0, e._tDur, t), l = it(s, o), e._yoyo && l & 1 && (a = 1 - a), l !== it(e._tTime, o) && (i = 1 - a, e.vars.repeatRefresh && e._initted && e.invalidate())), a !== i || b || r || e._zTime === C || !t && e._zTime) {
            if (!e._initted && dt(e, t, r, n, s)) return;
            for (u = e._zTime, e._zTime = t || (n ? C : 0), n ||= t && !u, e.ratio = a, e._from && (a = 1 - a), e._time = 0, e._tTime = s, c = e._pt; c;) c.r(a, c.d), c = c._next;
            t < 0 && tt(e, t, n, !0), e._onUpdate && !n && Gt(e, `onUpdate`), s && e._repeat && !n && e.parent && Gt(e, `onRepeat`), (t >= e._tDur || t < 0) && e.ratio === a && (a && Qe(e, 1), !n && !b && (Gt(e, a ? `onComplete` : `onReverseComplete`, !0), e._prom && e._prom()))
        } else e._zTime ||= t
    },
    ht = function(e, t, n) {
        var r;
        if (n > t)
            for (r = e._first; r && r._start <= n;) {
                if (r.data === `isPause` && r._start > t) return r;
                r = r._next
            } else
                for (r = e._last; r && r._start >= n;) {
                    if (r.data === `isPause` && r._start < t) return r;
                    r = r._prev
                }
    },
    gt = function(e, t, n, r) {
        var i = e._repeat,
            a = H(t) || 0,
            o = e._tTime / e._tDur;
        return o && !r && (e._time *= a / e._dur), e._dur = a, e._tDur = i ? i < 0 ? 1e10 : H(a * (i + 1) + e._rDelay * i) : a, o > 0 && !r && st(e, e._tTime = e._tDur * o), e.parent && ot(e), n || $e(e.parent, e), e
    },
    _t = function(e) {
        return e instanceof xn ? $e(e) : gt(e, e._dur)
    },
    vt = {
        _start: 0,
        endTime: ye,
        totalDuration: ye
    },
    yt = function e(t, n, r) {
        var i = t.labels,
            a = t._recent || vt,
            o = t.duration() >= S ? a.endTime(!1) : t._dur,
            s, c, l;
        return A(n) && (isNaN(n) || n in i) ? (c = n.charAt(0), l = n.substr(-1) === `%`, s = n.indexOf(`=`), c === `<` || c === `>` ? (s >= 0 && (n = n.replace(/=/, ``)), (c === `<` ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o), i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)), l && r && (c = c / 100 * (z(r) ? r[0] : r).totalDuration()), s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n
    },
    bt = function(e, t, n) {
        var r = M(t[1]),
            i = (r ? 2 : 1) + (e < 2 ? 0 : 1),
            a = t[i],
            o, s;
        if (r && (a.duration = t[1]), a.parent = n, e) {
            for (o = a, s = n; s && !(`immediateRender` in o);) o = s.vars.defaults || {}, s = F(s.vars.inherit) && s.parent;
            a.immediateRender = F(o.immediateRender), e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1]
        }
        return new G(t[0], a, t[i + 1])
    },
    xt = function(e, t) {
        return e || e === 0 ? t(e) : t
    },
    St = function(e, t, n) {
        return n < e ? e : n > t ? t : n
    },
    Ct = function(e, t) {
        return !A(e) || !(t = ce.exec(e)) ? `` : t[1]
    },
    wt = function(e, t, n) {
        return xt(n, function(n) {
            return St(e, t, n)
        })
    },
    Tt = [].slice,
    Et = function(e, t) {
        return e && P(e) && `length` in e && (!t && !e.length || e.length - 1 in e && P(e[0])) && !e.nodeType && e !== le
    },
    Dt = function(e, t, n) {
        return n === void 0 && (n = []), e.forEach(function(e) {
            var r;
            return A(e) && !t || Et(e, 1) ? (r = n).push.apply(r, Ot(e)) : n.push(e)
        }) || n
    },
    Ot = function(e, t, n) {
        return x && !t && x.selector ? x.selector(e) : A(e) && !n && (ue || !sn()) ? Tt.call((t || de).querySelectorAll(e), 0) : z(e) ? Dt(e, n) : Et(e) ? Tt.call(e, 0) : e ? [e] : []
    },
    kt = function(e) {
        return e = Ot(e)[0] || _e(`Invalid scope`) || {},
            function(t) {
                var n = e.current || e.nativeElement || e;
                return Ot(t, n.querySelectorAll ? n : n === e ? _e(`Invalid scope`) || de.createElement(`div`) : e)
            }
    },
    At = function(e) {
        return e.sort(function() {
            return .5 - Math.random()
        })
    },
    jt = function(e) {
        if (j(e)) return e;
        var t = P(e) ? e : {
                each: e
            },
            n = mn(t.ease),
            r = t.from || 0,
            i = parseFloat(t.base) || 0,
            a = {},
            o = r > 0 && r < 1,
            s = isNaN(r) || o,
            c = t.axis,
            l = r,
            u = r;
        return A(r) ? l = u = {
                center: .5,
                edges: .5,
                end: 1
            }[r] || 0 : !o && s && (l = r[0], u = r[1]),
            function(e, o, d) {
                var f = (d || t).length,
                    p = a[f],
                    m, h, g, _, v, y, b, x, C;
                if (!p) {
                    if (C = t.grid === `auto` ? 0 : (t.grid || [1, S])[1], !C) {
                        for (b = -S; b < (b = d[C++].getBoundingClientRect().left) && C < f;);
                        C < f && C--
                    }
                    for (p = a[f] = [], m = s ? Math.min(C, f) * l - .5 : r % C, h = C === S ? 0 : s ? f * u / C - .5 : r / C | 0, b = 0, x = S, y = 0; y < f; y++) g = y % C - m, _ = h - (y / C | 0), p[y] = v = c ? Math.abs(c === `y` ? _ : g) : D(g * g + _ * _), v > b && (b = v), v < x && (x = v);
                    r === `random` && At(p), p.max = b - x, p.min = x, p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (C > f ? f - 1 : c ? c === `y` ? f / C : C : Math.max(C, f / C)) || 0) * (r === `edges` ? -1 : 1), p.b = f < 0 ? i - f : i, p.u = Ct(t.amount || t.each) || 0, n = n && f < 0 ? pn(n) : n
                }
                return f = (p[e] - p.min) / p.max || 0, H(p.b + (n ? n(f) : f) * p.v) + p.u
            }
    },
    Mt = function(e) {
        var t = 10 ** ((e + ``).split(`.`)[1] || ``).length;
        return function(n) {
            var r = H(Math.round(parseFloat(n) / e) * e * t);
            return (r - r % 1) / t + (M(n) ? 0 : Ct(n))
        }
    },
    Nt = function(e, t) {
        var n = z(e),
            r, i;
        return !n && P(e) && (r = n = e.radius || S, e.values ? (e = Ot(e.values), (i = !M(e[0])) && (r *= r)) : e = Mt(e.increment)), xt(t, n ? j(e) ? function(t) {
            return i = e(t), Math.abs(i - t) <= r ? i : t
        } : function(t) {
            for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = S, s = 0, c = e.length, l, u; c--;) i ? (l = e[c].x - n, u = e[c].y - a, l = l * l + u * u) : l = Math.abs(e[c] - n), l < o && (o = l, s = c);
            return s = !r || o <= r ? e[s] : t, i || s === t || M(t) ? s : s + Ct(t)
        } : Mt(e))
    },
    Pt = function(e, t, n, r) {
        return xt(z(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
            return z(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + ``).length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r
        })
    },
    Ft = function() {
        var e = [...arguments];
        return function(t) {
            return e.reduce(function(e, t) {
                return t(e)
            }, t)
        }
    },
    It = function(e, t) {
        return function(n) {
            return e(parseFloat(n)) + (t || Ct(n))
        }
    },
    Lt = function(e, t, n) {
        return Ht(e, t, 0, 1, n)
    },
    Rt = function(e, t, n) {
        return xt(n, function(n) {
            return e[~~t(n)]
        })
    },
    zt = function e(t, n, r) {
        var i = n - t;
        return z(t) ? Rt(t, e(0, t.length), n) : xt(r, function(e) {
            return (i + (e - t) % i) % i + t
        })
    },
    Bt = function e(t, n, r) {
        var i = n - t,
            a = i * 2;
        return z(t) ? Rt(t, e(0, t.length - 1), n) : xt(r, function(e) {
            return e = (a + (e - t) % a) % a || 0, t + (e > i ? a - e : e)
        })
    },
    Vt = function(e) {
        return e.replace(ee, function(e) {
            var t = e.indexOf(`[`) + 1,
                n = e.substring(t || 7, t ? e.indexOf(`]`) : e.length - 1).split(te);
            return Pt(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5)
        })
    },
    Ht = function(e, t, n, r, i) {
        var a = t - e,
            o = r - n;
        return xt(i, function(t) {
            return n + ((t - e) / a * o || 0)
        })
    },
    Ut = function e(t, n, r, i) {
        var a = isNaN(t + n) ? 0 : function(e) {
            return (1 - e) * t + e * n
        };
        if (!a) {
            var o = A(t),
                s = {},
                c, l, u, d, f;
            if (r === !0 && (i = 1) && (r = null), o) t = {
                p: t
            }, n = {
                p: n
            };
            else if (z(t) && !z(n)) {
                for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
                d--, a = function(e) {
                    e *= d;
                    var t = Math.min(f, ~~e);
                    return u[t](e - t)
                }, r = n
            } else i || (t = Ge(z(t) ? [] : {}, t));
            if (!u) {
                for (c in n) Cn.call(s, t, c, `get`, n[c]);
                a = function(e) {
                    return Un(e, s) || (o ? t.p : t)
                }
            }
        }
        return xt(r, a)
    },
    Wt = function(e, t, n) {
        var r = e.labels,
            i = S,
            a, o, s;
        for (a in r) o = r[a] - t, o < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a, i = o);
        return s
    },
    Gt = function(e, t, n) {
        var r = e.vars,
            i = r[t],
            a = x,
            o = e._ctx,
            s, c, l;
        if (i) return s = r[t + `Params`], c = r.callbackScope || e, n && we.length && Re(), o && (x = o), l = s ? i.apply(c, s) : i.call(c), x = a, l
    },
    Kt = function(e) {
        return Qe(e), e.scrollTrigger && e.scrollTrigger.kill(!!b), e.progress() < 1 && Gt(e, `onInterrupt`), e
    },
    qt, Jt = [],
    Yt = function(e) {
        if (e) {
            if (e = !e.name && e.default || e, I() || e.headless) {
                var t = e.name,
                    n = j(e),
                    r = t && !n && e.init ? function() {
                        this._props = []
                    } : e,
                    i = {
                        init: ye,
                        render: Un,
                        add: Cn,
                        kill: Gn,
                        modifier: Wn,
                        rawVars: 0
                    },
                    a = {
                        targetTest: 0,
                        get: 0,
                        getSetter: zn,
                        aliases: {},
                        register: 0
                    };
                if (sn(), e !== r) {
                    if (De[t]) return;
                    Ue(r, Ue(qe(e, i), a)), Ge(r.prototype, Ge(i, qe(e, a))), De[r.prop = t] = r, e.targetTest && (Ae.push(r), Ce[t] = 1), t = (t === `css` ? `CSS` : t.charAt(0).toUpperCase() + t.substr(1)) + `Plugin`
                }
                ve(t, r), e.register && e.register(cr, r, Jn)
            } else Jt.push(e)
        }
    },
    U = 255,
    Xt = {
        aqua: [0, U, U],
        lime: [0, U, 0],
        silver: [192, 192, 192],
        black: [0, 0, 0],
        maroon: [128, 0, 0],
        teal: [0, 128, 128],
        blue: [0, 0, U],
        navy: [0, 0, 128],
        white: [U, U, U],
        olive: [128, 128, 0],
        yellow: [U, U, 0],
        orange: [U, 165, 0],
        gray: [128, 128, 128],
        purple: [128, 0, 128],
        green: [0, 128, 0],
        red: [U, 0, 0],
        pink: [U, 192, 203],
        cyan: [0, U, U],
        transparent: [U, U, U, 0]
    },
    Zt = function(e, t, n) {
        return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * U + .5 | 0
    },
    Qt = function(e, t, n) {
        var r = e ? M(e) ? [e >> 16, e >> 8 & U, e & U] : 0 : Xt.black,
            i, a, o, s, c, l, u, d, f, p;
        if (!r) {
            if (e.substr(-1) === `,` && (e = e.substr(0, e.length - 1)), Xt[e]) r = Xt[e];
            else if (e.charAt(0) === `#`) {
                if (e.length < 6 && (i = e.charAt(1), a = e.charAt(2), o = e.charAt(3), e = `#` + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : ``)), e.length === 9) return r = parseInt(e.substr(1, 6), 16), [r >> 16, r >> 8 & U, r & U, parseInt(e.substr(7), 16) / 255];
                e = parseInt(e.substr(1), 16), r = [e >> 16, e >> 8 & U, e & U]
            } else if (e.substr(0, 3) === `hsl`) {
                if (r = p = e.match(ne), !t) s = r[0] % 360 / 360, c = r[1] / 100, l = r[2] / 100, a = l <= .5 ? l * (c + 1) : l + c - l * c, i = l * 2 - a, r.length > 3 && (r[3] *= 1), r[0] = Zt(s + 1 / 3, i, a), r[1] = Zt(s, i, a), r[2] = Zt(s - 1 / 3, i, a);
                else if (~e.indexOf(`=`)) return r = e.match(re), n && r.length < 4 && (r[3] = 1), r
            } else r = e.match(ne) || Xt.transparent;
            r = r.map(Number)
        }
        return t && !p && (i = r[0] / U, a = r[1] / U, o = r[2] / U, u = Math.max(i, a, o), d = Math.min(i, a, o), l = (u + d) / 2, u === d ? s = c = 0 : (f = u - d, c = l > .5 ? f / (2 - u - d) : f / (u + d), s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4, s *= 60), r[0] = ~~(s + .5), r[1] = ~~(c * 100 + .5), r[2] = ~~(l * 100 + .5)), n && r.length < 4 && (r[3] = 1), r
    },
    $t = function(e) {
        var t = [],
            n = [],
            r = -1;
        return e.split(tn).forEach(function(e) {
            var i = e.match(ie) || [];
            t.push.apply(t, i), n.push(r += i.length + 1)
        }), t.c = n, t
    },
    en = function(e, t, n) {
        var r = ``,
            i = (e + r).match(tn),
            a = t ? `hsla(` : `rgba(`,
            o = 0,
            s, c, l, u;
        if (!i) return e;
        if (i = i.map(function(e) {
                return (e = Qt(e, t, 1)) && a + (t ? e[0] + `,` + e[1] + `%,` + e[2] + `%,` + e[3] : e.join(`,`)) + `)`
            }), n && (l = $t(e), s = n.c, s.join(r) !== l.c.join(r)))
            for (c = e.replace(tn, `1`).split(ie), u = c.length - 1; o < u; o++) r += c[o] + (~s.indexOf(o) ? i.shift() || a + `0,0,0,0)` : (l.length ? l : i.length ? i : n).shift());
        if (!c)
            for (c = e.split(tn), u = c.length - 1; o < u; o++) r += c[o] + i[o];
        return r + c[u]
    },
    tn = function() {
        var e = `(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,
            t;
        for (t in Xt) e += `|` + t + `\\b`;
        return RegExp(e + `)`, `gi`)
    }(),
    nn = /hsl[a]?\(/,
    rn = function(e) {
        var t = e.join(` `),
            n;
        if (tn.lastIndex = 0, tn.test(t)) return n = nn.test(t), e[1] = en(e[1], n), e[0] = en(e[0], n, $t(e[1])), !0
    },
    an, on = function() {
        var e = Date.now,
            t = 500,
            n = 33,
            r = e(),
            i = r,
            a = 1e3 / 240,
            o = a,
            s = [],
            c, l, u, d, f, p, m = function u(m) {
                var h = e() - i,
                    g = m === !0,
                    _, v, y, b;
                if ((h > t || h < 0) && (r += h - n), i += h, y = i - r, _ = y - o, (_ > 0 || g) && (b = ++d.frame, f = y - d.time * 1e3, d.time = y /= 1e3, o += _ + (_ >= a ? 4 : a - _), v = 1), g || (c = l(u)), v)
                    for (p = 0; p < s.length; p++) s[p](y, f, b, m)
            };
        return d = {
            time: 0,
            frame: 0,
            tick: function() {
                m(!0)
            },
            deltaRatio: function(e) {
                return f / (1e3 / (e || 60))
            },
            wake: function() {
                me && (!ue && I() && (le = ue = window, de = le.document || {}, fe.gsap = cr, (le.gsapVersions || (le.gsapVersions = [])).push(cr.version), he(pe || le.GreenSockGlobals || !le.gsap && le || {}), Jt.forEach(Yt)), u = typeof requestAnimationFrame < `u` && requestAnimationFrame, c && d.sleep(), l = u || function(e) {
                    return setTimeout(e, o - d.time * 1e3 + 1 | 0)
                }, an = 1, m(2))
            },
            sleep: function() {
                (u ? cancelAnimationFrame : clearTimeout)(c), an = 0, l = ye
            },
            lagSmoothing: function(e, r) {
                t = e || 1 / 0, n = Math.min(r || 33, t)
            },
            fps: function(e) {
                a = 1e3 / (e || 240), o = d.time * 1e3 + a
            },
            add: function(e, t, n) {
                var r = t ? function(t, n, i, a) {
                    e(t, n, i, a), d.remove(r)
                } : e;
                return d.remove(e), s[n ? `unshift` : `push`](r), sn(), r
            },
            remove: function(e, t) {
                ~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--
            },
            _listeners: s
        }, d
    }(),
    sn = function() {
        return !an && on.wake()
    },
    W = {},
    cn = /^[\d.\-M][\d.\-,\s]/,
    ln = /["']/g,
    un = function(e) {
        for (var t = {}, n = e.substr(1, e.length - 3).split(`:`), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++) s = n[i], o = i === a - 1 ? s.length : s.lastIndexOf(`,`), c = s.substr(0, o), t[r] = isNaN(c) ? c.replace(ln, ``).trim() : +c, r = s.substr(o + 1).trim();
        return t
    },
    dn = function(e) {
        var t = e.indexOf(`(`) + 1,
            n = e.indexOf(`)`),
            r = e.indexOf(`(`, t);
        return e.substring(t, ~r && r < n ? e.indexOf(`)`, n + 1) : n)
    },
    fn = function(e) {
        var t = (e + ``).split(`(`),
            n = W[t[0]];
        return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf(`{`) ? [un(t[1])] : dn(e).split(`,`).map(Ve)) : W._CE && cn.test(e) ? W._CE(``, e) : n
    },
    pn = function(e) {
        return function(t) {
            return 1 - e(1 - t)
        }
    },
    mn = function(e, t) {
        return e && (j(e) ? e : W[e] || fn(e)) || t
    },
    hn = function(e, t, n, r) {
        n === void 0 && (n = function(e) {
            return 1 - t(1 - e)
        }), r === void 0 && (r = function(e) {
            return e < .5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2
        });
        var i = {
                easeIn: t,
                easeOut: n,
                easeInOut: r
            },
            a;
        return Fe(e, function(e) {
            for (var t in W[e] = fe[e] = i, W[a = e.toLowerCase()] = n, i) W[a + (t === `easeIn` ? `.in` : t === `easeOut` ? `.out` : `.inOut`)] = W[e + `.` + t] = i[t]
        }), i
    },
    gn = function(e) {
        return function(t) {
            return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2
        }
    },
    _n = function e(t, n, r) {
        var i = n >= 1 ? n : 1,
            a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1),
            o = a / w * (Math.asin(1 / i) || 0),
            s = function(e) {
                return e === 1 ? 1 : i * 2 ** (-10 * e) * k((e - o) * a) + 1
            },
            c = t === `out` ? s : t === `in` ? function(e) {
                return 1 - s(1 - e)
            } : gn(s);
        return a = w / a, c.config = function(n, r) {
            return e(t, n, r)
        }, c
    },
    vn = function e(t, n) {
        n === void 0 && (n = 1.70158);
        var r = function(e) {
                return e ? --e * e * ((n + 1) * e + n) + 1 : 0
            },
            i = t === `out` ? r : t === `in` ? function(e) {
                return 1 - r(1 - e)
            } : gn(r);
        return i.config = function(n) {
            return e(t, n)
        }, i
    };
Fe(`Linear,Quad,Cubic,Quart,Quint,Strong`, function(e, t) {
    var n = t < 5 ? t + 1 : t;
    hn(e + `,Power` + (n - 1), t ? function(e) {
        return e ** +n
    } : function(e) {
        return e
    }, function(e) {
        return 1 - (1 - e) ** n
    }, function(e) {
        return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2
    })
}), W.Linear.easeNone = W.none = W.Linear.easeIn, hn(`Elastic`, _n(`in`), _n(`out`), _n()), (function(e, t) {
    var n = 1 / t,
        r = 2 * n,
        i = 2.5 * n,
        a = function(a) {
            return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375
        };
    hn(`Bounce`, function(e) {
        return 1 - a(1 - e)
    }, a)
})(7.5625, 2.75), hn(`Expo`, function(e) {
    return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e)
}), hn(`Circ`, function(e) {
    return -(D(1 - e * e) - 1)
}), hn(`Sine`, function(e) {
    return e === 1 ? 1 : -O(e * T) + 1
}), hn(`Back`, vn(`in`), vn(`out`), vn()), W.SteppedEase = W.steps = fe.SteppedEase = {
    config: function(e, t) {
        e === void 0 && (e = 1);
        var n = 1 / e,
            r = e + +!t,
            i = +!!t,
            a = 1 - C;
        return function(e) {
            return ((r * St(0, a, e) | 0) + i) * n
        }
    }
}, v.ease = W[`quad.out`], Fe(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`, function(e) {
    return je += e + `,` + e + `Params,`
});
var yn = function(e, t) {
        this.id = E++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : Pe, this.set = t ? t.getSetter : zn
    },
    bn = function() {
        function e(e) {
            this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, gt(this, +e.duration, 1, 1), this.data = e.data, x && (this._ctx = x, x.data.push(this)), an || on.wake()
        }
        var t = e.prototype;
        return t.delay = function(e) {
            return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay
        }, t.duration = function(e) {
            return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur
        }, t.totalDuration = function(e) {
            return arguments.length ? (this._dirty = 0, gt(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
        }, t.totalTime = function(e, t) {
            if (sn(), !arguments.length) return this._tTime;
            var n = this._dp;
            if (n && n.smoothChildTiming && this._ts) {
                for (st(this, e), !n._dp || n.parent || ct(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
                !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && lt(this._dp, this, this._start - this._delay)
            }
            return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === C || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), Be(this, e, t)), this
        }, t.time = function(e, t) {
            return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + rt(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time
        }, t.totalProgress = function(e, t) {
            return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
        }, t.progress = function(e, t) {
            return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + rt(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0)
        }, t.iteration = function(e, t) {
            var n = this.duration() + this._rDelay;
            return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? it(this._tTime, n) + 1 : 1
        }, t.timeScale = function(e, t) {
            if (!arguments.length) return this._rts === -C ? 0 : this._rts;
            if (this._rts === e) return this;
            var n = this.parent && this._ts ? at(this.parent._time, this) : this._tTime;
            return this._rts = +e || 0, this._ts = this._ps || e === -C ? 0 : this._rts, this.totalTime(St(-Math.abs(this._delay), this.totalDuration(), n), t !== !1), ot(this), et(this)
        }, t.paused = function(e) {
            return arguments.length ? (this._ps !== e && (this._ps = e, e ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (sn(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== C && (this._tTime -= C)))), this) : this._ps
        }, t.startTime = function(e) {
            if (arguments.length) {
                this._start = H(e);
                var t = this.parent || this._dp;
                return t && (t._sort || !this.parent) && lt(t, this, this._start - this._delay), this
            }
            return this._start
        }, t.endTime = function(e) {
            return this._start + (F(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
        }, t.rawTime = function(e) {
            var t = this.parent || this._dp;
            return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? at(t.rawTime(e), this) : this._tTime : this._tTime
        }, t.revert = function(e) {
            e === void 0 && (e = Se);
            var t = b;
            return b = e, ze(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-.01, e.suppressEvents)), this.data !== `nested` && e.kill !== !1 && this.kill(), b = t, this
        }, t.globalTime = function(e) {
            for (var t = this, n = arguments.length ? e : t.rawTime(); t;) n = t._start + n / (Math.abs(t._ts) || 1), t = t._dp;
            return !this.parent && this._sat ? this._sat.globalTime(e) : n
        }, t.repeat = function(e) {
            return arguments.length ? (this._repeat = e === 1 / 0 ? -2 : e, _t(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
        }, t.repeatDelay = function(e) {
            if (arguments.length) {
                var t = this._time;
                return this._rDelay = e, _t(this), t ? this.time(t) : this
            }
            return this._rDelay
        }, t.yoyo = function(e) {
            return arguments.length ? (this._yoyo = e, this) : this._yoyo
        }, t.seek = function(e, t) {
            return this.totalTime(yt(this, e), F(t))
        }, t.restart = function(e, t) {
            return this.play().totalTime(e ? -this._delay : 0, F(t)), this._dur || (this._zTime = -C), this
        }, t.play = function(e, t) {
            return e != null && this.seek(e, t), this.reversed(!1).paused(!1)
        }, t.reverse = function(e, t) {
            return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1)
        }, t.pause = function(e, t) {
            return e != null && this.seek(e, t), this.paused(!0)
        }, t.resume = function() {
            return this.paused(!1)
        }, t.reversed = function(e) {
            return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -C : 0)), this) : this._rts < 0
        }, t.invalidate = function() {
            return this._initted = this._act = 0, this._zTime = -C, this
        }, t.isActive = function() {
            var e = this.parent || this._dp,
                t = this._start,
                n;
            return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - C)
        }, t.eventCallback = function(e, t, n) {
            var r = this.vars;
            return arguments.length > 1 ? (t ? (r[e] = t, n && (r[e + `Params`] = n), e === `onUpdate` && (this._onUpdate = t)) : delete r[e], this) : r[e]
        }, t.then = function(e) {
            var t = this,
                n = t._prom;
            return new Promise(function(r) {
                var i = j(e) ? e : He,
                    a = function() {
                        var e = t.then;
                        t.then = null, n && n(), j(i) && (i = i(t)) && (i.then || i === t) && (t.then = e), r(i), t.then = e
                    };
                t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a
            })
        }, t.kill = function() {
            Kt(this)
        }, e
    }();
Ue(bn.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -C,
    _prom: 0,
    _ps: !1,
    _rts: 1
});
var xn = function(e) {
    g(t, e);

    function t(t, n) {
        var r;
        return t === void 0 && (t = {}), r = e.call(this, t) || this, r.labels = {}, r.smoothChildTiming = !!t.smoothChildTiming, r.autoRemoveChildren = !!t.autoRemoveChildren, r._sort = F(t.sortChildren), B && lt(t.parent || B, h(r), n), t.reversed && r.reverse(), t.paused && r.paused(!0), t.scrollTrigger && ut(h(r), t.scrollTrigger), r
    }
    var n = t.prototype;
    return n.to = function(e, t, n) {
        return bt(0, arguments, this), this
    }, n.from = function(e, t, n) {
        return bt(1, arguments, this), this
    }, n.fromTo = function(e, t, n, r) {
        return bt(2, arguments, this), this
    }, n.set = function(e, t, n) {
        return t.duration = 0, t.parent = this, Je(t).repeatDelay || (t.repeat = 0), t.immediateRender = !!t.immediateRender, new G(e, t, yt(this, n), 1), this
    }, n.call = function(e, t, n) {
        return lt(this, G.delayedCall(0, e, t), n)
    }, n.staggerTo = function(e, t, n, r, i, a, o) {
        return n.duration = t, n.stagger = n.stagger || r, n.onComplete = a, n.onCompleteParams = o, n.parent = this, new G(e, n, yt(this, i)), this
    }, n.staggerFrom = function(e, t, n, r, i, a, o) {
        return n.runBackwards = 1, Je(n).immediateRender = F(n.immediateRender), this.staggerTo(e, t, n, r, i, a, o)
    }, n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
        return r.startAt = n, Je(r).immediateRender = F(r.immediateRender), this.staggerTo(e, t, r, i, a, o, s)
    }, n.render = function(e, t, n) {
        var r = this._time,
            i = this._dirty ? this.totalDuration() : this._tDur,
            a = this._dur,
            o = e <= 0 ? 0 : H(e),
            s = this._zTime < 0 != e < 0 && (this._initted || !a),
            c, l, u, d, f, p, m, h, g, _, v, y;
        if (this !== B && o > i && e >= 0 && (o = i), o !== this._tTime || n || s) {
            if (r !== this._time && a && (o += this._time - r, e += this._time - r), c = o, g = this._start, h = this._ts, p = !h, s && (a || (r = this._zTime), (e || !t) && (this._zTime = e)), this._repeat) {
                if (v = this._yoyo, f = a + this._rDelay, this._repeat < -1 && e < 0) return this.totalTime(f * 100 + e, t, n);
                if (c = H(o % f), o === i ? (d = this._repeat, c = a) : (_ = H(o / f), d = ~~_, d && d === _ && (c = a, d--), c > a && (c = a)), _ = it(this._tTime, f), !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d), v && d & 1 && (c = a - c, y = 1), d !== _ && !this._lock) {
                    var x = v && _ & 1,
                        S = x === (v && d & 1);
                    if (d < _ && (x = !x), r = x ? 0 : o % a ? a : o, this._lock = 1, this.render(r || (y ? 0 : H(d * f)), t, !a)._lock = 0, this._tTime = o, !t && this.parent && Gt(this, `onRepeat`), this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1, _ = d), r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur, i = this._tDur, S && (this._lock = 2, r = x ? a : -1e-4, this.render(r, !0), this.vars.repeatRefresh && !y && this.invalidate()), this._lock = 0, !this._ts && !p)) return this
                }
            }
            if (this._hasPause && !this._forcing && this._lock < 2 && (m = ht(this, H(r), H(c)), m && (o -= c - (c = m._start))), this._tTime = o, this._time = c, this._act = !!h, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = e, r = 0), !r && o && a && !t && !_ && (Gt(this, `onStart`), this._tTime !== o)) return this;
            if (c >= r && e >= 0)
                for (l = this._first; l;) {
                    if (u = l._next, (l._act || c >= l._start) && l._ts && m !== l) {
                        if (l.parent !== this) return this.render(e, t, n);
                        if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n), c !== this._time || !this._ts && !p) {
                            m = 0, u && (o += this._zTime = -C);
                            break
                        }
                    }
                    l = u
                } else {
                    l = this._last;
                    for (var w = e < 0 ? e : c; l;) {
                        if (u = l._prev, (l._act || w <= l._end) && l._ts && m !== l) {
                            if (l.parent !== this) return this.render(e, t, n);
                            if (l.render(l._ts > 0 ? (w - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (w - l._start) * l._ts, t, n || b && ze(l)), c !== this._time || !this._ts && !p) {
                                m = 0, u && (o += this._zTime = w ? -C : C);
                                break
                            }
                        }
                        l = u
                    }
                }
            if (m && !t && (this.pause(), m.render(c >= r ? 0 : -C)._zTime = c >= r ? 1 : -1, this._ts)) return this._start = g, ot(this), this.render(e, t, n);
            this._onUpdate && !t && Gt(this, `onUpdate`, !0), (o === i && this._tTime >= this.totalDuration() || !o && r) && (g === this._start || Math.abs(h) !== Math.abs(this._ts)) && (this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && Qe(this, 1), !t && !(e < 0 && !r) && (o || r || !i) && (Gt(this, o === i && e >= 0 ? `onComplete` : `onReverseComplete`, !0), this._prom && !(o < i && this.timeScale() > 0) && this._prom())))
        }
        return this
    }, n.add = function(e, t) {
        var n = this;
        if (M(t) || (t = yt(this, t, e)), !(e instanceof bn)) {
            if (z(e)) return e.forEach(function(e) {
                return n.add(e, t)
            }), this;
            if (A(e)) return this.addLabel(e, t);
            if (j(e)) e = G.delayedCall(0, e);
            else return this
        }
        return this === e ? this : lt(this, e, t)
    }, n.getChildren = function(e, t, n, r) {
        e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -S);
        for (var i = [], a = this._first; a;) a._start >= r && (a instanceof G ? t && i.push(a) : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))), a = a._next;
        return i
    }, n.getById = function(e) {
        for (var t = this.getChildren(1, 1, 1), n = t.length; n--;)
            if (t[n].vars.id === e) return t[n]
    }, n.remove = function(e) {
        return A(e) ? this.removeLabel(e) : j(e) ? this.killTweensOf(e) : (e.parent === this && Ze(this, e), e === this._recent && (this._recent = this._last), $e(this))
    }, n.totalTime = function(t, n) {
        return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = H(on.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))), e.prototype.totalTime.call(this, t, n), this._forcing = 0, this) : this._tTime
    }, n.addLabel = function(e, t) {
        return this.labels[e] = yt(this, t), this
    }, n.removeLabel = function(e) {
        return delete this.labels[e], this
    }, n.addPause = function(e, t, n) {
        var r = G.delayedCall(0, t || ye, n);
        return r.data = `isPause`, this._hasPause = 1, lt(this, r, yt(this, e))
    }, n.removePause = function(e) {
        var t = this._first;
        for (e = yt(this, e); t;) t._start === e && t.data === `isPause` && Qe(t), t = t._next
    }, n.killTweensOf = function(e, t, n) {
        for (var r = this.getTweensOf(e, n), i = r.length; i--;) En !== r[i] && r[i].kill(e, t);
        return this
    }, n.getTweensOf = function(e, t) {
        for (var n = [], r = Ot(e), i = this._first, a = M(t), o; i;) i instanceof G ? Le(i._targets, r) && (a ? (!En || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o), i = i._next;
        return n
    }, n.tweenTo = function(e, t) {
        t ||= {};
        var n = this,
            r = yt(n, e),
            i = t,
            a = i.startAt,
            o = i.onStart,
            s = i.onStartParams,
            c = i.immediateRender,
            l, u = G.to(n, Ue({
                ease: t.ease || `none`,
                lazy: !1,
                immediateRender: !1,
                time: r,
                overwrite: `auto`,
                duration: t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale()) || C,
                onStart: function() {
                    if (n.pause(), !l) {
                        var e = t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale());
                        u._dur !== e && gt(u, e, 0, 1).render(u._time, !0, !0), l = 1
                    }
                    o && o.apply(u, s || [])
                }
            }, t));
        return c ? u.render(0) : u
    }, n.tweenFromTo = function(e, t, n) {
        return this.tweenTo(t, Ue({
            startAt: {
                time: yt(this, e)
            }
        }, n))
    }, n.recent = function() {
        return this._recent
    }, n.nextLabel = function(e) {
        return e === void 0 && (e = this._time), Wt(this, yt(this, e))
    }, n.previousLabel = function(e) {
        return e === void 0 && (e = this._time), Wt(this, yt(this, e), 1)
    }, n.currentLabel = function(e) {
        return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + C)
    }, n.shiftChildren = function(e, t, n) {
        n === void 0 && (n = 0);
        var r = this._first,
            i = this.labels,
            a;
        for (e = H(e); r;) r._start >= n && (r._start += e, r._end += e), r = r._next;
        if (t)
            for (a in i) i[a] >= n && (i[a] += e);
        return $e(this)
    }, n.invalidate = function(t) {
        var n = this._first;
        for (this._lock = 0; n;) n.invalidate(t), n = n._next;
        return e.prototype.invalidate.call(this, t)
    }, n.clear = function(e) {
        e === void 0 && (e = !0);
        for (var t = this._first, n; t;) n = t._next, this.remove(t), t = n;
        return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), $e(this)
    }, n.totalDuration = function(e) {
        var t = 0,
            n = this,
            r = n._last,
            i = S,
            a, o, s;
        if (arguments.length) return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
        if (n._dirty) {
            for (s = n.parent; r;) a = r._prev, r._dirty && r.totalDuration(), o = r._start, o > i && n._sort && r._ts && !n._lock ? (n._lock = 1, lt(n, r, o - r._delay, 1)._lock = 0) : i = o, o < 0 && r._ts && (t -= o, (!s && !n._dp || s && s.smoothChildTiming) && (n._start += H(o / n._ts), n._time -= o, n._tTime -= o), n.shiftChildren(-o, !1, -1 / 0), i = 0), r._end > t && r._ts && (t = r._end), r = a;
            gt(n, n === B && n._time > t ? n._time : t, 1, 1), n._dirty = 0
        }
        return n._tDur
    }, t.updateRoot = function(e) {
        if (B._ts && (Be(B, at(e, B)), Ee = on.frame), on.frame >= ke) {
            ke += _.autoSleep || 120;
            var t = B._first;
            if ((!t || !t._ts) && _.autoSleep && on._listeners.length < 2) {
                for (; t && !t._ts;) t = t._next;
                t || on.sleep()
            }
        }
    }, t
}(bn);
Ue(xn.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
});
var Sn = function(e, t, n, r, i, a, o) {
        var s = new Jn(this._pt, e, t, 0, 1, Hn, null, i),
            c = 0,
            l = 0,
            u, d, f, p, m, h, g, _;
        for (s.b = n, s.e = r, n += ``, r += ``, (g = ~r.indexOf(`random(`)) && (r = Vt(r)), a && (_ = [n, r], a(_, e, t), n = _[0], r = _[1]), d = n.match(ae) || []; u = ae.exec(r);) p = u[0], m = r.substring(c, u.index), f ? f = (f + 1) % 5 : m.substr(-5) === `rgba(` && (f = 1), p !== d[l++] && (h = parseFloat(d[l - 1]) || 0, s._pt = {
            _next: s._pt,
            p: m || l === 1 ? m : `,`,
            s: h,
            c: p.charAt(1) === `=` ? Ie(h, p) - h : parseFloat(p) - h,
            m: f && f < 4 ? Math.round : 0
        }, c = ae.lastIndex);
        return s.c = c < r.length ? r.substring(c, r.length) : ``, s.fp = o, (oe.test(r) || g) && (s.e = 0), this._pt = s, s
    },
    Cn = function(e, t, n, r, i, a, o, s, c, l) {
        j(r) && (r = r(i || 0, e, a));
        var u = e[t],
            d = n === `get` ? j(u) ? c ? e[t.indexOf(`set`) || !j(e[`get` + t.substr(3)]) ? t : `get` + t.substr(3)](c) : e[t]() : u : n,
            f = j(u) ? c ? Ln : In : Fn,
            p;
        if (A(r) && (~r.indexOf(`random(`) && (r = Vt(r)), r.charAt(1) === `=` && (p = Ie(d, r) + (Ct(d) || 0), (p || p === 0) && (r = p))), !l || d !== r || Dn) return !isNaN(d * r) && r !== `` ? (p = new Jn(this._pt, e, t, +d || 0, r - (d || 0), typeof u == `boolean` ? Vn : Bn, 0, f), c && (p.fp = c), o && p.modifier(o, this, e), this._pt = p) : (!u && !(t in e) && ge(t, r), Sn.call(this, e, t, d, r, f, s || _.stringFilter, c))
    },
    wn = function(e, t, n, r, i) {
        if (j(e) && (e = Mn(e, i, t, n, r)), !P(e) || e.style && e.nodeType || z(e) || R(e)) return A(e) ? Mn(e, i, t, n, r) : e;
        var a = {},
            o;
        for (o in e) a[o] = Mn(e[o], i, t, n, r);
        return a
    },
    Tn = function(e, t, n, r, i, a) {
        var o, s, c, l;
        if (De[e] && (o = new De[e]).init(i, o.rawVars ? t[e] : wn(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new Jn(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== qt))
            for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--;) c[o._props[l]] = s;
        return o
    },
    En, Dn, On = function e(t, n, r) {
        var i = t.vars,
            a = i.ease,
            o = i.startAt,
            s = i.immediateRender,
            c = i.lazy,
            l = i.onUpdate,
            u = i.runBackwards,
            d = i.yoyoEase,
            f = i.keyframes,
            p = i.autoRevert,
            m = t._dur,
            h = t._startAt,
            g = t._targets,
            _ = t.parent,
            x = _ && _.data === `nested` ? _.vars.targets : g,
            w = t._overwrite === `auto` && !y,
            T = t.timeline,
            E = i.easeReverse || d,
            D, O, k, A, j, M, N, P, I, L, R, z, ee;
        if (T && (!f || !a) && (a = `none`), t._ease = mn(a, v.ease), t._rEase = E && (mn(E) || t._ease), t._from = !T && !!i.runBackwards, t._from && (t.ratio = 1), !T || f && !i.stagger) {
            if (P = g[0] ? Ne(g[0]).harness : 0, z = P && i[P.prop], D = qe(i, Ce), h && (h._zTime < 0 && h.progress(1), n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? xe : be), h._lazy = 0), o) {
                if (Qe(t._startAt = G.set(g, Ue({
                        data: `isStart`,
                        overwrite: !1,
                        parent: _,
                        immediateRender: !0,
                        lazy: !h && F(c),
                        startAt: null,
                        delay: 0,
                        onUpdate: l && function() {
                            return Gt(t, `onUpdate`)
                        },
                        stagger: 0
                    }, o))), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (b || !s && !p) && t._startAt.revert(xe), s && m && n <= 0 && r <= 0) {
                    n && (t._zTime = n);
                    return
                }
            } else if (u && m && !h) {
                if (n && (s = !1), k = Ue({
                        overwrite: !1,
                        data: `isFromStart`,
                        lazy: s && !h && F(c),
                        immediateRender: s,
                        stagger: 0,
                        parent: _
                    }, D), z && (k[P.prop] = z), Qe(t._startAt = G.set(g, k)), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (b ? t._startAt.revert(xe) : t._startAt.render(-1, !0)), t._zTime = n, !s) e(t._startAt, C, C);
                else if (!n) return
            }
            for (t._pt = t._ptCache = 0, c = m && F(c) || c && !m, O = 0; O < g.length; O++) {
                if (j = g[O], N = j._gsap || Me(g)[O]._gsap, t._ptLookup[O] = L = {}, Te[N.id] && we.length && Re(), R = x === g ? O : x.indexOf(j), P && (I = new P).init(j, z || D, t, R, x) !== !1 && (t._pt = A = new Jn(t._pt, j, I.name, 0, 1, I.render, I, 0, I.priority), I._props.forEach(function(e) {
                        L[e] = A
                    }), I.priority && (M = 1)), !P || z)
                    for (k in D) De[k] && (I = Tn(k, D, t, R, j, x)) ? I.priority && (M = 1) : L[k] = A = Cn.call(t, j, k, `get`, D[k], R, x, 0, i.stringFilter);
                t._op && t._op[O] && t.kill(j, t._op[O]), w && t._pt && (En = t, B.killTweensOf(j, L, t.globalTime(n)), ee = !t.parent, En = 0), t._pt && c && (Te[N.id] = 1)
            }
            M && qn(t), t._onInit && t._onInit(t)
        }
        t._onUpdate = l, t._initted = (!t._op || t._pt) && !ee, f && n <= 0 && T.render(S, !0, !0)
    },
    kn = function(e, t, n, r, i, a, o, s) {
        var c = (e._pt && e._ptCache || (e._ptCache = {}))[t],
            l, u, d, f;
        if (!c)
            for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--;) {
                if (l = d[f][t], l && l.d && l.d._pt)
                    for (l = l.d._pt; l && l.p !== t && l.fp !== t;) l = l._next;
                if (!l) return Dn = 1, e.vars[t] = `+=0`, On(e, o), Dn = 0, s ? _e(t + ` not eligible for reset. Try splitting into individual properties`) : 1;
                c.push(l)
            }
        for (f = c.length; f--;) u = c[f], l = u._pt || u, l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c, l.c = n - l.s, u.e && (u.e = V(n) + Ct(u.e)), u.b && (u.b = l.s + Ct(u.b))
    },
    An = function(e, t) {
        var n = e[0] ? Ne(e[0]).harness : 0,
            r = n && n.aliases,
            i, a, o, s;
        if (!r) return t;
        for (a in i = Ge({}, t), r)
            if (a in i)
                for (s = r[a].split(`,`), o = s.length; o--;) i[s[o]] = i[a];
        return i
    },
    jn = function(e, t, n, r) {
        var i = t.ease || r || `power1.inOut`,
            a, o;
        if (z(t)) o = n[e] || (n[e] = []), t.forEach(function(e, n) {
            return o.push({
                t: n / (t.length - 1) * 100,
                v: e,
                e: i
            })
        });
        else
            for (a in t) o = n[a] || (n[a] = []), a === `ease` || o.push({
                t: parseFloat(e),
                v: t[a],
                e: i
            })
    },
    Mn = function(e, t, n, r, i) {
        return j(e) ? e.call(t, n, r, i) : A(e) && ~e.indexOf(`random(`) ? Vt(e) : e
    },
    Nn = je + `repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,
    Pn = {};
Fe(Nn + `,id,stagger,delay,duration,paused,scrollTrigger`, function(e) {
    return Pn[e] = 1
});
var G = function(e) {
    g(t, e);

    function t(t, n, r, i) {
        var a;
        typeof n == `number` && (r.duration = n, n = r, r = null), a = e.call(this, i ? n : Je(n)) || this;
        var o = a.vars,
            s = o.duration,
            c = o.delay,
            l = o.immediateRender,
            u = o.stagger,
            d = o.overwrite,
            f = o.keyframes,
            p = o.defaults,
            m = o.scrollTrigger,
            g = n.parent || B,
            v = (z(t) || R(t) ? M(t[0]) : `length` in n) ? [t] : Ot(t),
            b, x, S, w, T, E, D, O;
        if (a._targets = v.length ? Me(v) : _e(`GSAP target ` + t + ` not found. https://gsap.com`, !_.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, f || u || L(s) || L(c)) {
            n = a.vars;
            var k = n.easeReverse || n.yoyoEase;
            if (b = a.timeline = new xn({
                    data: `nested`,
                    defaults: p || {},
                    targets: g && g.data === `nested` ? g.vars.targets : v
                }), b.kill(), b.parent = b._dp = h(a), b._start = 0, u || L(s) || L(c)) {
                if (w = v.length, D = u && jt(u), P(u))
                    for (T in u) ~Nn.indexOf(T) && (O ||= {}, O[T] = u[T]);
                for (x = 0; x < w; x++) S = qe(n, Pn), S.stagger = 0, k && (S.easeReverse = k), O && Ge(S, O), E = v[x], S.duration = +Mn(s, h(a), x, E, v), S.delay = (+Mn(c, h(a), x, E, v) || 0) - a._delay, !u && w === 1 && S.delay && (a._delay = c = S.delay, a._start += c, S.delay = 0), b.to(E, S, D ? D(x, E, v) : 0), b._ease = W.none;
                b.duration() ? s = c = 0 : a.timeline = 0
            } else if (f) {
                Je(Ue(b.vars.defaults, {
                    ease: `none`
                })), b._ease = mn(f.ease || n.ease || `none`);
                var A = 0,
                    j, N, I;
                if (z(f)) f.forEach(function(e) {
                    return b.to(v, e, `>`)
                }), b.duration();
                else {
                    for (T in S = {}, f) T === `ease` || T === `easeEach` || jn(T, f[T], S, f.easeEach);
                    for (T in S)
                        for (j = S[T].sort(function(e, t) {
                                return e.t - t.t
                            }), A = 0, x = 0; x < j.length; x++) N = j[x], I = {
                            ease: N.e,
                            duration: (N.t - (x ? j[x - 1].t : 0)) / 100 * s
                        }, I[T] = N.v, b.to(v, I, A), A += I.duration;
                    b.duration() < s && b.to({}, {
                        duration: s - b.duration()
                    })
                }
            }
            s || a.duration(s = b.duration())
        } else a.timeline = 0;
        return d === !0 && !y && (En = h(a), B.killTweensOf(v), En = 0), lt(g, h(a), r), n.reversed && a.reverse(), n.paused && a.paused(!0), (l || !s && !f && a._start === H(g._time) && F(l) && nt(h(a)) && g.data !== `nested`) && (a._tTime = -C, a.render(Math.max(0, -c) || 0)), m && ut(h(a), m), a
    }
    var n = t.prototype;
    return n.render = function(e, t, n) {
        var r = this._time,
            i = this._tDur,
            a = this._dur,
            o = e < 0,
            s = e > i - C && !o ? i : e < C ? 0 : e,
            c, l, u, d, f, p, m, h;
        if (!a) mt(this, e, t, n);
        else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
            if (c = s, h = this.timeline, this._repeat) {
                if (d = a + this._rDelay, this._repeat < -1 && o) return this.totalTime(d * 100 + e, t, n);
                if (c = H(s % d), s === i ? (u = this._repeat, c = a) : (f = H(s / d), u = ~~f, u && u === f ? (c = a, u--) : c > a && (c = a)), p = this._yoyo && u & 1, p && (c = a - c), f = it(this._tTime, d), c === r && !n && this._initted && u === f) return this._tTime = s, this;
                u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1, this.render(H(d * u), !0).invalidate()._lock = 0)
            }
            if (!this._initted) {
                if (dt(this, o ? e : c, n, t, s)) return this._tTime = 0, this;
                if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f)) return this;
                if (a !== this._dur) return this.render(e, t, n)
            }
            if (this._rEase) {
                var g = c < r;
                if (g !== this._inv) {
                    var _ = g ? r : a - r;
                    this._inv = g, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = r, this._invRecip = _ ? (g ? -1 : 1) / _ : 0, this._invScale = g ? -this.ratio : 1 - this.ratio, this._invEase = g ? this._rEase : this._ease
                }
                this.ratio = m = this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip)
            } else this.ratio = m = this._ease(c / a);
            if (this._from && (this.ratio = m = 1 - m), this._tTime = s, this._time = c, !this._act && this._ts && (this._act = 1, this._lazy = 0), !r && s && !t && !f && (Gt(this, `onStart`), this._tTime !== s)) return this;
            for (l = this._pt; l;) l.r(m, l.d), l = l._next;
            h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e), this._onUpdate && !t && (o && tt(this, e, t, n), Gt(this, `onUpdate`)), this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && Gt(this, `onRepeat`), (s === this._tDur || !s) && this._tTime === s && (o && !this._onUpdate && tt(this, e, !0, !0), (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && Qe(this, 1), !t && (!o || r) && (s || r || p) && (Gt(this, s === i ? `onComplete` : `onReverseComplete`, !0), this._prom && !(s < i && this.timeScale() > 0) && this._prom()))
        }
        return this
    }, n.targets = function() {
        return this._targets
    }, n.invalidate = function(t) {
        return (!t || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t), e.prototype.invalidate.call(this, t)
    }, n.resetTo = function(e, t, n, r, i) {
        an || on.wake(), this._ts || this.play();
        var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
            o;
        return this._initted || On(this, a), o = this._ease(a / this._dur), kn(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (st(this, 0), this.parent || Xe(this._dp, this, `_first`, `_last`, this._dp._sort ? `_start` : 0), this.render(0))
    }, n.kill = function(e, t) {
        if (t === void 0 && (t = `all`), !e && (!t || t === `all`)) return this._lazy = this._pt = 0, this.parent ? Kt(this) : this.scrollTrigger && this.scrollTrigger.kill(!!b), this;
        if (this.timeline) {
            var n = this.timeline.totalDuration();
            return this.timeline.killTweensOf(e, t, En && En.vars.overwrite !== !0)._first || Kt(this), this.parent && n !== this.timeline.totalDuration() && gt(this, this._dur * this.timeline._tDur / n, 0, 1), this
        }
        var r = this._targets,
            i = e ? Ot(e) : r,
            a = this._ptLookup,
            o = this._pt,
            s, c, l, u, d, f, p;
        if ((!t || t === `all`) && Ye(r, i)) return t === `all` && (this._pt = 0), Kt(this);
        for (s = this._op = this._op || [], t !== `all` && (A(t) && (d = {}, Fe(t, function(e) {
                return d[e] = 1
            }), t = d), t = An(r, t)), p = r.length; p--;)
            if (~i.indexOf(r[p]))
                for (d in c = a[p], t === `all` ? (s[p] = t, u = c, l = {}) : (l = s[p] = s[p] || {}, u = t), u) f = c && c[d], f && ((!(`kill` in f.d) || f.d.kill(d) === !0) && Ze(this, f, `_pt`), delete c[d]), l !== `all` && (l[d] = 1);
        return this._initted && !this._pt && o && Kt(this), this
    }, t.to = function(e, n) {
        return new t(e, n, arguments[2])
    }, t.from = function(e, t) {
        return bt(1, arguments)
    }, t.delayedCall = function(e, n, r, i) {
        return new t(n, 0, {
            immediateRender: !1,
            lazy: !1,
            overwrite: !1,
            delay: e,
            onComplete: n,
            onReverseComplete: n,
            onCompleteParams: r,
            onReverseCompleteParams: r,
            callbackScope: i
        })
    }, t.fromTo = function(e, t, n) {
        return bt(2, arguments)
    }, t.set = function(e, n) {
        return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(e, n)
    }, t.killTweensOf = function(e, t, n) {
        return B.killTweensOf(e, t, n)
    }, t
}(bn);
Ue(G.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
}), Fe(`staggerTo,staggerFrom,staggerFromTo`, function(e) {
    G[e] = function() {
        var t = new xn,
            n = Tt.call(arguments, 0);
        return n.splice(e === `staggerFromTo` ? 5 : 4, 0, 0), t[e].apply(t, n)
    }
});
var Fn = function(e, t, n) {
        return e[t] = n
    },
    In = function(e, t, n) {
        return e[t](n)
    },
    Ln = function(e, t, n, r) {
        return e[t](r.fp, n)
    },
    Rn = function(e, t, n) {
        return e.setAttribute(t, n)
    },
    zn = function(e, t) {
        return j(e[t]) ? In : N(e[t]) && e.setAttribute ? Rn : Fn
    },
    Bn = function(e, t) {
        return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t)
    },
    Vn = function(e, t) {
        return t.set(t.t, t.p, !!(t.s + t.c * e), t)
    },
    Hn = function(e, t) {
        var n = t._pt,
            r = ``;
        if (!e && t.b) r = t.b;
        else if (e === 1 && t.e) r = t.e;
        else {
            for (; n;) r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r, n = n._next;
            r += t.c
        }
        t.set(t.t, t.p, r, t)
    },
    Un = function(e, t) {
        for (var n = t._pt; n;) n.r(e, n.d), n = n._next
    },
    Wn = function(e, t, n, r) {
        for (var i = this._pt, a; i;) a = i._next, i.p === r && i.modifier(e, t, n), i = a
    },
    Gn = function(e) {
        for (var t = this._pt, n, r; t;) r = t._next, t.p === e && !t.op || t.op === e ? Ze(this, t, `_pt`) : t.dep || (n = 1), t = r;
        return !n
    },
    Kn = function(e, t, n, r) {
        r.mSet(e, t, r.m.call(r.tween, n, r.mt), r)
    },
    qn = function(e) {
        for (var t = e._pt, n, r, i, a; t;) {
            for (n = t._next, r = i; r && r.pr > t.pr;) r = r._next;
            (t._prev = r ? r._prev : a) ? t._prev._next = t: i = t, (t._next = r) ? r._prev = t : a = t, t = n
        }
        e._pt = i
    },
    Jn = function() {
        function e(e, t, n, r, i, a, o, s, c) {
            this.t = t, this.s = r, this.c = i, this.p = n, this.r = a || Bn, this.d = o || this, this.set = s || Fn, this.pr = c || 0, this._next = e, e && (e._prev = this)
        }
        var t = e.prototype;
        return t.modifier = function(e, t, n) {
            this.mSet = this.mSet || this.set, this.set = Kn, this.m = e, this.mt = n, this.tween = t
        }, e
    }();
Fe(je + `parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`, function(e) {
    return Ce[e] = 1
}), fe.TweenMax = fe.TweenLite = G, fe.TimelineLite = fe.TimelineMax = xn, B = new xn({
    sortChildren: !1,
    defaults: v,
    autoRemoveChildren: !0,
    id: `root`,
    smoothChildTiming: !0
}), _.stringFilter = rn;
var Yn = [],
    Xn = {},
    Zn = [],
    Qn = 0,
    $n = 0,
    er = function(e) {
        return (Xn[e] || Zn).map(function(e) {
            return e()
        })
    },
    tr = function() {
        var e = Date.now(),
            t = [];
        e - Qn > 2 && (er(`matchMediaInit`), Yn.forEach(function(e) {
            var n = e.queries,
                r = e.conditions,
                i, a, o, s;
            for (a in n) i = le.matchMedia(n[a]).matches, i && (o = 1), i !== r[a] && (r[a] = i, s = 1);
            s && (e.revert(), o && t.push(e))
        }), er(`matchMediaRevert`), t.forEach(function(e) {
            return e.onMatch(e, function(t) {
                return e.add(null, t)
            })
        }), Qn = e, er(`matchMedia`))
    },
    nr = function() {
        function e(e, t) {
            this.selector = t && kt(t), this.data = [], this._r = [], this.isReverted = !1, this.id = $n++, e && this.add(e)
        }
        var t = e.prototype;
        return t.add = function(e, t, n) {
            j(e) && (n = t, t = e, e = j);
            var r = this,
                i = function() {
                    var e = x,
                        i = r.selector,
                        a;
                    return e && e !== r && e.data.push(r), n && (r.selector = kt(n)), x = r, a = t.apply(r, arguments), j(a) && r._r.push(a), x = e, r.selector = i, r.isReverted = !1, a
                };
            return r.last = i, e === j ? i(r, function(e) {
                return r.add(null, e)
            }) : e ? r[e] = i : i
        }, t.ignore = function(e) {
            var t = x;
            x = null, e(this), x = t
        }, t.getTweens = function() {
            var t = [];
            return this.data.forEach(function(n) {
                return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof G && !(n.parent && n.parent.data === `nested`) && t.push(n)
            }), t
        }, t.clear = function() {
            this._r.length = this.data.length = 0
        }, t.kill = function(e, t) {
            var n = this;
            if (e ? (function() {
                    for (var t = n.getTweens(), r = n.data.length, i; r--;) i = n.data[r], i.data === `isFlip` && (i.revert(), i.getChildren(!0, !0, !1).forEach(function(e) {
                        return t.splice(t.indexOf(e), 1)
                    }));
                    for (t.map(function(e) {
                            return {
                                g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -1 / 0,
                                t: e
                            }
                        }).sort(function(e, t) {
                            return t.g - e.g || -1 / 0
                        }).forEach(function(t) {
                            return t.t.revert(e)
                        }), r = n.data.length; r--;) i = n.data[r], i instanceof xn ? i.data !== `nested` && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill()) : !(i instanceof G) && i.revert && i.revert(e);
                    n._r.forEach(function(t) {
                        return t(e, n)
                    }), n.isReverted = !0
                })() : this.data.forEach(function(e) {
                    return e.kill && e.kill()
                }), this.clear(), t)
                for (var r = Yn.length; r--;) Yn[r].id === this.id && Yn.splice(r, 1)
        }, t.revert = function(e) {
            this.kill(e || {})
        }, e
    }(),
    rr = function() {
        function e(e) {
            this.contexts = [], this.scope = e, x && x.data.push(this)
        }
        var t = e.prototype;
        return t.add = function(e, t, n) {
            P(e) || (e = {
                matches: e
            });
            var r = new nr(0, n || this.scope),
                i = r.conditions = {},
                a, o, s;
            for (o in x && !r.selector && (r.selector = x.selector), this.contexts.push(r), t = r.add(`onMatch`, t), r.queries = e, e) o === `all` ? s = 1 : (a = le.matchMedia(e[o]), a && (Yn.indexOf(r) < 0 && Yn.push(r), (i[o] = a.matches) && (s = 1), a.addListener ? a.addListener(tr) : a.addEventListener(`change`, tr)));
            return s && t(r, function(e) {
                return r.add(null, e)
            }), this
        }, t.revert = function(e) {
            this.kill(e || {})
        }, t.kill = function(e) {
            this.contexts.forEach(function(t) {
                return t.kill(e, !0)
            })
        }, e
    }(),
    ir = {
        registerPlugin: function() {
            [...arguments].forEach(function(e) {
                return Yt(e)
            })
        },
        timeline: function(e) {
            return new xn(e)
        },
        getTweensOf: function(e, t) {
            return B.getTweensOf(e, t)
        },
        getProperty: function(e, t, n, r) {
            A(e) && (e = Ot(e)[0]);
            var i = Ne(e || {}).get,
                a = n ? He : Ve;
            return n === `native` && (n = ``), e && (t ? a((De[t] && De[t].get || i)(e, t, n, r)) : function(t, n, r) {
                return a((De[t] && De[t].get || i)(e, t, n, r))
            })
        },
        quickSetter: function(e, t, n) {
            if (e = Ot(e), e.length > 1) {
                var r = e.map(function(e) {
                        return cr.quickSetter(e, t, n)
                    }),
                    i = r.length;
                return function(e) {
                    for (var t = i; t--;) r[t](e)
                }
            }
            e = e[0] || {};
            var a = De[t],
                o = Ne(e),
                s = o.harness && (o.harness.aliases || {})[t] || t,
                c = a ? function(t) {
                    var r = new a;
                    qt._pt = 0, r.init(e, n ? t + n : t, qt, 0, [e]), r.render(1, r), qt._pt && Un(1, qt)
                } : o.set(e, s);
            return a ? c : function(t) {
                return c(e, s, n ? t + n : t, o, 1)
            }
        },
        quickTo: function(e, t, n) {
            var r, i = cr.to(e, Ue((r = {}, r[t] = `+=0.1`, r.paused = !0, r.stagger = 0, r), n || {})),
                a = function(e, n, r) {
                    return i.resetTo(t, e, n, r)
                };
            return a.tween = i, a
        },
        isTweening: function(e) {
            return B.getTweensOf(e, !0).length > 0
        },
        defaults: function(e) {
            return e && e.ease && (e.ease = mn(e.ease, v.ease)), Ke(v, e || {})
        },
        config: function(e) {
            return Ke(_, e || {})
        },
        registerEffect: function(e) {
            var t = e.name,
                n = e.effect,
                r = e.plugins,
                i = e.defaults,
                a = e.extendTimeline;
            (r || ``).split(`,`).forEach(function(e) {
                return e && !De[e] && !fe[e] && _e(t + ` effect requires ` + e + ` plugin.`)
            }), Oe[t] = function(e, t, r) {
                return n(Ot(e), Ue(t || {}, i), r)
            }, a && (xn.prototype[t] = function(e, n, r) {
                return this.add(Oe[t](e, P(n) ? n : (r = n) && {}, this), r)
            })
        },
        registerEase: function(e, t) {
            W[e] = mn(t)
        },
        parseEase: function(e, t) {
            return arguments.length ? mn(e, t) : W
        },
        getById: function(e) {
            return B.getById(e)
        },
        exportRoot: function(e, t) {
            e === void 0 && (e = {});
            var n = new xn(e),
                r, i;
            for (n.smoothChildTiming = F(e.smoothChildTiming), B.remove(n), n._dp = 0, n._time = n._tTime = B._time, r = B._first; r;) i = r._next, (t || !(!r._dur && r instanceof G && r.vars.onComplete === r._targets[0])) && lt(n, r, r._start - r._delay), r = i;
            return lt(B, n, 0), n
        },
        context: function(e, t) {
            return e ? new nr(e, t) : x
        },
        matchMedia: function(e) {
            return new rr(e)
        },
        matchMediaRefresh: function() {
            return Yn.forEach(function(e) {
                var t = e.conditions,
                    n, r;
                for (r in t) t[r] && (t[r] = !1, n = 1);
                n && e.revert()
            }) || tr()
        },
        addEventListener: function(e, t) {
            var n = Xn[e] || (Xn[e] = []);
            ~n.indexOf(t) || n.push(t)
        },
        removeEventListener: function(e, t) {
            var n = Xn[e],
                r = n && n.indexOf(t);
            r >= 0 && n.splice(r, 1)
        },
        utils: {
            wrap: zt,
            wrapYoyo: Bt,
            distribute: jt,
            random: Pt,
            snap: Nt,
            normalize: Lt,
            getUnit: Ct,
            clamp: wt,
            splitColor: Qt,
            toArray: Ot,
            selector: kt,
            mapRange: Ht,
            pipe: Ft,
            unitize: It,
            interpolate: Ut,
            shuffle: At
        },
        install: he,
        effects: Oe,
        ticker: on,
        updateRoot: xn.updateRoot,
        plugins: De,
        globalTimeline: B,
        core: {
            PropTween: Jn,
            globals: ve,
            Tween: G,
            Timeline: xn,
            Animation: bn,
            getCache: Ne,
            _removeLinkedListItem: Ze,
            reverting: function() {
                return b
            },
            context: function(e) {
                return e && x && (x.data.push(e), e._ctx = x), x
            },
            suppressOverwrites: function(e) {
                return y = e
            }
        }
    };
Fe(`to,from,fromTo,delayedCall,set,killTweensOf`, function(e) {
    return ir[e] = G[e]
}), on.add(xn.updateRoot), qt = ir.to({}, {
    duration: 0
});
var ar = function(e, t) {
        for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) n = n._next;
        return n
    },
    or = function(e, t) {
        var n = e._targets,
            r, i, a;
        for (r in t)
            for (i = n.length; i--;) a = e._ptLookup[i][r], (a &&= a.d) && (a._pt && (a = ar(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r))
    },
    sr = function(e, t) {
        return {
            name: e,
            headless: 1,
            rawVars: 1,
            init: function(e, n, r) {
                r._onInit = function(e) {
                    var r, i;
                    if (A(n) && (r = {}, Fe(n, function(e) {
                            return r[e] = 1
                        }), n = r), t) {
                        for (i in r = {}, n) r[i] = t(n[i]);
                        n = r
                    }
                    or(e, n)
                }
            }
        }
    },
    cr = ir.registerPlugin({
        name: `attr`,
        init: function(e, t, n, r, i) {
            var a, o, s;
            for (a in this.tween = n, t) s = e.getAttribute(a) || ``, o = this.add(e, `setAttribute`, (s || 0) + ``, t[a], r, i, 0, 0, a), o.op = a, o.b = s, this._props.push(a)
        },
        render: function(e, t) {
            for (var n = t._pt; n;) b ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), n = n._next
        }
    }, {
        name: `endArray`,
        headless: 1,
        init: function(e, t) {
            for (var n = t.length; n--;) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1)
        }
    }, sr(`roundProps`, Mt), sr(`modifiers`), sr(`snap`, Nt)) || ir;
G.version = xn.version = cr.version = `3.15.0`, me = 1, I() && sn(), W.Power0, W.Power1, W.Power2, W.Power3, W.Power4, W.Linear, W.Quad, W.Cubic, W.Quart, W.Quint, W.Strong, W.Elastic, W.Back, W.SteppedEase, W.Bounce, W.Sine, W.Expo, W.Circ;
var lr, ur, dr, fr, pr, mr, hr, gr = function() {
        return typeof window < `u`
    },
    _r = {},
    vr = 180 / Math.PI,
    yr = Math.PI / 180,
    br = Math.atan2,
    xr = 1e8,
    Sr = /([A-Z])/g,
    Cr = /(left|right|width|margin|padding|x)/i,
    wr = /[\s,\(]\S/,
    Tr = {
        autoAlpha: `opacity,visibility`,
        scale: `scaleX,scaleY`,
        alpha: `opacity`
    },
    Er = function(e, t) {
        return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
    },
    Dr = function(e, t) {
        return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
    },
    Or = function(e, t) {
        return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
    },
    kr = function(e, t) {
        return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
    },
    Ar = function(e, t) {
        var n = t.s + t.c * e;
        t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t)
    },
    jr = function(e, t) {
        return t.set(t.t, t.p, e ? t.e : t.b, t)
    },
    Mr = function(e, t) {
        return t.set(t.t, t.p, e === 1 ? t.e : t.b, t)
    },
    Nr = function(e, t, n) {
        return e.style[t] = n
    },
    Pr = function(e, t, n) {
        return e.style.setProperty(t, n)
    },
    Fr = function(e, t, n) {
        return e._gsap[t] = n
    },
    Ir = function(e, t, n) {
        return e._gsap.scaleX = e._gsap.scaleY = n
    },
    Lr = function(e, t, n, r, i) {
        var a = e._gsap;
        a.scaleX = a.scaleY = n, a.renderTransform(i, a)
    },
    Rr = function(e, t, n, r, i) {
        var a = e._gsap;
        a[t] = n, a.renderTransform(i, a)
    },
    K = `transform`,
    zr = K + `Origin`,
    Br = function e(t, n) {
        var r = this,
            i = this.target,
            a = i.style,
            o = i._gsap;
        if (t in _r && a) {
            if (this.tfm = this.tfm || {}, t !== `transform`) t = Tr[t] || t, ~t.indexOf(`,`) ? t.split(`,`).forEach(function(e) {
                return r.tfm[e] = ai(i, e)
            }) : this.tfm[t] = o.x ? o[t] : ai(i, t), t === zr && (this.tfm.zOrigin = o.zOrigin);
            else return Tr.transform.split(`,`).forEach(function(t) {
                return e.call(r, t, n)
            });
            if (this.props.indexOf(K) >= 0) return;
            o.svg && (this.svgo = i.getAttribute(`data-svg-origin`), this.props.push(zr, n, ``)), t = K
        }(a || n) && this.props.push(t, n, a[t])
    },
    Vr = function(e) {
        e.translate && (e.removeProperty(`translate`), e.removeProperty(`scale`), e.removeProperty(`rotate`))
    },
    Hr = function() {
        for (var e = this.props, t = this.target, n = t.style, r = t._gsap, i = 0, a; i < e.length; i += 3) e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === `--` ? e[i] : e[i].replace(Sr, `-$1`).toLowerCase());
        if (this.tfm) {
            for (a in this.tfm) r[a] = this.tfm[a];
            r.svg && (r.renderTransform(), t.setAttribute(`data-svg-origin`, this.svgo || ``)), i = hr(), (!i || !i.isStart) && !n[K] && (Vr(n), r.zOrigin && n[zr] && (n[zr] += ` ` + r.zOrigin + `px`, r.zOrigin = 0, r.renderTransform()), r.uncache = 1)
        }
    },
    Ur = function(e, t) {
        var n = {
            target: e,
            props: [],
            revert: Hr,
            save: Br
        };
        return e._gsap || cr.core.getCache(e), t && e.style && e.nodeType && t.split(`,`).forEach(function(e) {
            return n.save(e)
        }), n
    },
    Wr, Gr = function(e, t) {
        var n = ur.createElementNS ? ur.createElementNS((t || `http://www.w3.org/1999/xhtml`).replace(/^https/, `http`), e) : ur.createElement(e);
        return n && n.style ? n : ur.createElement(e)
    },
    Kr = function e(t, n, r) {
        var i = getComputedStyle(t);
        return i[n] || i.getPropertyValue(n.replace(Sr, `-$1`).toLowerCase()) || i.getPropertyValue(n) || !r && e(t, Jr(n) || n, 1) || ``
    },
    qr = `O,Moz,ms,Ms,Webkit`.split(`,`),
    Jr = function(e, t, n) {
        var r = (t || pr).style,
            i = 5;
        if (e in r && !n) return e;
        for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(qr[i] + e in r););
        return i < 0 ? null : (i === 3 ? `ms` : i >= 0 ? qr[i] : ``) + e
    },
    Yr = function() {
        gr() && window.document && (lr = window, ur = lr.document, dr = ur.documentElement, pr = Gr(`div`) || {
            style: {}
        }, Gr(`div`), K = Jr(K), zr = K + `Origin`, pr.style.cssText = `border-width:0;line-height:0;position:absolute;padding:0`, Wr = !!Jr(`perspective`), hr = cr.core.reverting, fr = 1)
    },
    Xr = function(e) {
        var t = e.ownerSVGElement,
            n = Gr(`svg`, t && t.getAttribute(`xmlns`) || `http://www.w3.org/2000/svg`),
            r = e.cloneNode(!0),
            i;
        r.style.display = `block`, n.appendChild(r), dr.appendChild(n);
        try {
            i = r.getBBox()
        } catch {}
        return n.removeChild(r), dr.removeChild(n), i
    },
    Zr = function(e, t) {
        for (var n = t.length; n--;)
            if (e.hasAttribute(t[n])) return e.getAttribute(t[n])
    },
    Qr = function(e) {
        var t, n;
        try {
            t = e.getBBox()
        } catch {
            t = Xr(e), n = 1
        }
        return t && (t.width || t.height) || n || (t = Xr(e)), t && !t.width && !t.x && !t.y ? {
            x: +Zr(e, [`x`, `cx`, `x1`]) || 0,
            y: +Zr(e, [`y`, `cy`, `y1`]) || 0,
            width: 0,
            height: 0
        } : t
    },
    $r = function(e) {
        return !(!e.getCTM || e.parentNode && !e.ownerSVGElement || !Qr(e))
    },
    ei = function(e, t) {
        if (t) {
            var n = e.style,
                r;
            t in _r && t !== zr && (t = K), n.removeProperty ? (r = t.substr(0, 2), (r === `ms` || t.substr(0, 6) === `webkit`) && (t = `-` + t), n.removeProperty(r === `--` ? t : t.replace(Sr, `-$1`).toLowerCase())) : n.removeAttribute(t)
        }
    },
    ti = function(e, t, n, r, i, a) {
        var o = new Jn(e._pt, t, n, 0, 1, a ? Mr : jr);
        return e._pt = o, o.b = r, o.e = i, e._props.push(n), o
    },
    ni = {
        deg: 1,
        rad: 1,
        turn: 1
    },
    ri = {
        grid: 1,
        flex: 1
    },
    ii = function e(t, n, r, i) {
        var a = parseFloat(r) || 0,
            o = (r + ``).trim().substr((a + ``).length) || `px`,
            s = pr.style,
            c = Cr.test(n),
            l = t.tagName.toLowerCase() === `svg`,
            u = (l ? `client` : `offset`) + (c ? `Width` : `Height`),
            d = 100,
            f = i === `px`,
            p = i === `%`,
            m, h, g, _;
        if (i === o || !a || ni[i] || ni[o]) return a;
        if (o !== `px` && !f && (a = e(t, n, r, `px`)), _ = t.getCTM && $r(t), (p || o === `%`) && (_r[n] || ~n.indexOf(`adius`))) return m = _ ? t.getBBox()[c ? `width` : `height`] : t[u], V(p ? a / m * d : a / 100 * m);
        if (s[c ? `width` : `height`] = d + (f ? o : i), h = i !== `rem` && ~n.indexOf(`adius`) || i === `em` && t.appendChild && !l ? t : t.parentNode, _ && (h = (t.ownerSVGElement || {}).parentNode), (!h || h === ur || !h.appendChild) && (h = ur.body), g = h._gsap, g && p && g.width && c && g.time === on.time && !g.uncache) return V(a / g.width * d);
        if (p && (n === `height` || n === `width`)) {
            var v = t.style[n];
            t.style[n] = d + i, m = t[u], v ? t.style[n] = v : ei(t, n)
        } else(p || o === `%`) && !ri[Kr(h, `display`)] && (s.position = Kr(t, `position`)), h === t && (s.position = `static`), h.appendChild(pr), m = pr[u], h.removeChild(pr), s.position = `absolute`;
        return c && p && (g = Ne(h), g.time = on.time, g.width = h[u]), V(f ? m * a / d : m && a ? d / m * a : 0)
    },
    ai = function(e, t, n, r) {
        var i;
        return fr || Yr(), t in Tr && t !== `transform` && (t = Tr[t], ~t.indexOf(`,`) && (t = t.split(`,`)[0])), _r[t] && t !== `transform` ? (i = _i(e, r), i = t === `transformOrigin` ? i.svg ? i.origin : vi(Kr(e, zr)) + ` ` + i.zOrigin + `px` : i[t]) : (i = e.style[t], (!i || i === `auto` || r || ~(i + ``).indexOf(`calc(`)) && (i = ui[t] && ui[t](e, t, n) || Kr(e, t) || Pe(e, t) || +(t === `opacity`))), n && !~(i + ``).trim().indexOf(` `) ? ii(e, t, i, n) + n : i
    },
    oi = function(e, t, n, r) {
        if (!n || n === `none`) {
            var i = Jr(t, e, 1),
                a = i && Kr(e, i, 1);
            a && a !== n ? (t = i, n = a) : t === `borderColor` && (n = Kr(e, `borderTopColor`))
        }
        var o = new Jn(this._pt, e.style, t, 0, 1, Hn),
            s = 0,
            c = 0,
            l, u, d, f, p, m, h, g, v, y, b, x;
        if (o.b = n, o.e = r, n += ``, r += ``, r.substring(0, 6) === `var(--` && (r = Kr(e, r.substring(4, r.indexOf(`)`)))), r === `auto` && (m = e.style[t], e.style[t] = r, r = Kr(e, t) || r, m ? e.style[t] = m : ei(e, t)), l = [n, r], rn(l), n = l[0], r = l[1], d = n.match(ie) || [], x = r.match(ie) || [], x.length) {
            for (; u = ie.exec(r);) h = u[0], v = r.substring(s, u.index), p ? p = (p + 1) % 5 : (v.substr(-5) === `rgba(` || v.substr(-5) === `hsla(`) && (p = 1), h !== (m = d[c++] || ``) && (f = parseFloat(m) || 0, b = m.substr((f + ``).length), h.charAt(1) === `=` && (h = Ie(f, h) + b), g = parseFloat(h), y = h.substr((g + ``).length), s = ie.lastIndex - y.length, y || (y = y || _.units[t] || b, s === r.length && (r += y, o.e += y)), b !== y && (f = ii(e, t, m, y) || 0), o._pt = {
                _next: o._pt,
                p: v || c === 1 ? v : `,`,
                s: f,
                c: g - f,
                m: p && p < 4 || t === `zIndex` ? Math.round : 0
            });
            o.c = s < r.length ? r.substring(s, r.length) : ``
        } else o.r = t === `display` && r === `none` ? Mr : jr;
        return oe.test(r) && (o.e = 0), this._pt = o, o
    },
    si = {
        top: `0%`,
        bottom: `100%`,
        left: `0%`,
        right: `100%`,
        center: `50%`
    },
    ci = function(e) {
        var t = e.split(` `),
            n = t[0],
            r = t[1] || `50%`;
        return (n === `top` || n === `bottom` || r === `left` || r === `right`) && (e = n, n = r, r = e), t[0] = si[n] || n, t[1] = si[r] || r, t.join(` `)
    },
    li = function(e, t) {
        if (t.tween && t.tween._time === t.tween._dur) {
            var n = t.t,
                r = n.style,
                i = t.u,
                a = n._gsap,
                o, s, c;
            if (i === `all` || i === !0) r.cssText = ``, s = 1;
            else
                for (i = i.split(`,`), c = i.length; --c > -1;) o = i[c], _r[o] && (s = 1, o = o === `transformOrigin` ? zr : K), ei(n, o);
            s && (ei(n, K), a && (a.svg && n.removeAttribute(`transform`), r.scale = r.rotate = r.translate = `none`, _i(n, 1), a.uncache = 1, Vr(r)))
        }
    },
    ui = {
        clearProps: function(e, t, n, r, i) {
            if (i.data !== `isFromStart`) {
                var a = e._pt = new Jn(e._pt, t, n, 0, 0, li);
                return a.u = r, a.pr = -10, a.tween = i, e._props.push(n), 1
            }
        }
    },
    di = [1, 0, 0, 1, 0, 0],
    fi = {},
    pi = function(e) {
        return e === `matrix(1, 0, 0, 1, 0, 0)` || e === `none` || !e
    },
    mi = function(e) {
        var t = Kr(e, K);
        return pi(t) ? di : t.substr(7).match(re).map(V)
    },
    hi = function(e, t) {
        var n = e._gsap || Ne(e),
            r = e.style,
            i = mi(e),
            a, o, s, c;
        return n.svg && e.getAttribute(`transform`) ? (s = e.transform.baseVal.consolidate().matrix, i = [s.a, s.b, s.c, s.d, s.e, s.f], i.join(`,`) === `1,0,0,1,0,0` ? di : i) : (i === di && !e.offsetParent && e !== dr && !n.svg && (s = r.display, r.display = `block`, a = e.parentNode, (!a || !e.offsetParent && !e.getBoundingClientRect().width) && (c = 1, o = e.nextElementSibling, dr.appendChild(e)), i = mi(e), s ? r.display = s : ei(e, `display`), c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : dr.removeChild(e))), t && i.length > 6 ? [i[0], i[1], i[4], i[5], i[12], i[13]] : i)
    },
    gi = function(e, t, n, r, i, a) {
        var o = e._gsap,
            s = i || hi(e, !0),
            c = o.xOrigin || 0,
            l = o.yOrigin || 0,
            u = o.xOffset || 0,
            d = o.yOffset || 0,
            f = s[0],
            p = s[1],
            m = s[2],
            h = s[3],
            g = s[4],
            _ = s[5],
            v = t.split(` `),
            y = parseFloat(v[0]) || 0,
            b = parseFloat(v[1]) || 0,
            x, S, C, w;
        n ? s !== di && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S, w = y * (-p / S) + f / S * b - (f * _ - p * g) / S, y = C, b = w) : (x = Qr(e), y = x.x + (~v[0].indexOf(`%`) ? y / 100 * x.width : y), b = x.y + (~(v[1] || v[0]).indexOf(`%`) ? b / 100 * x.height : b)), r || r !== !1 && o.smooth ? (g = y - c, _ = b - l, o.xOffset = u + (g * f + _ * m) - g, o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0, o.xOrigin = y, o.yOrigin = b, o.smooth = !!r, o.origin = t, o.originIsAbsolute = !!n, e.style[zr] = `0px 0px`, a && (ti(a, o, `xOrigin`, c, y), ti(a, o, `yOrigin`, l, b), ti(a, o, `xOffset`, u, o.xOffset), ti(a, o, `yOffset`, d, o.yOffset)), e.setAttribute(`data-svg-origin`, y + ` ` + b)
    },
    _i = function(e, t) {
        var n = e._gsap || new yn(e);
        if (`x` in n && !t && !n.uncache) return n;
        var r = e.style,
            i = n.scaleX < 0,
            a = `px`,
            o = `deg`,
            s = getComputedStyle(e),
            c = Kr(e, zr) || `0`,
            l = u = d = m = h = g = v = y = b = 0,
            u, d, f = p = 1,
            p, m, h, g, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, ee, te;
        return n.svg = !!(e.getCTM && $r(e)), s.translate && ((s.translate !== `none` || s.scale !== `none` || s.rotate !== `none`) && (r[K] = (s.translate === `none` ? `` : `translate3d(` + (s.translate + ` 0 0`).split(` `).slice(0, 3).join(`, `) + `) `) + (s.rotate === `none` ? `` : `rotate(` + s.rotate + `) `) + (s.scale === `none` ? `` : `scale(` + s.scale.split(` `).join(`,`) + `) `) + (s[K] === `none` ? `` : s[K])), r.scale = r.rotate = r.translate = `none`), C = hi(e, n.svg), n.svg && (n.uncache ? (P = e.getBBox(), c = n.xOrigin - P.x + `px ` + (n.yOrigin - P.y) + `px`, N = ``) : N = !t && e.getAttribute(`data-svg-origin`), gi(e, N || c, !!N || n.originIsAbsolute, n.smooth !== !1, C)), x = n.xOrigin || 0, S = n.yOrigin || 0, C !== di && (D = C[0], O = C[1], k = C[2], A = C[3], l = j = C[4], u = M = C[5], C.length === 6 ? (f = Math.sqrt(D * D + O * O), p = Math.sqrt(A * A + k * k), m = D || O ? br(O, D) * vr : 0, v = k || A ? br(k, A) * vr + m : 0, v && (p *= Math.abs(Math.cos(v * yr))), n.svg && (l -= x - (x * D + S * k), u -= S - (x * O + S * A))) : (te = C[6], z = C[7], I = C[8], L = C[9], R = C[10], ee = C[11], l = C[12], u = C[13], d = C[14], w = br(te, R), h = w * vr, w && (T = Math.cos(-w), E = Math.sin(-w), N = j * T + I * E, P = M * T + L * E, F = te * T + R * E, I = j * -E + I * T, L = M * -E + L * T, R = te * -E + R * T, ee = z * -E + ee * T, j = N, M = P, te = F), w = br(-k, R), g = w * vr, w && (T = Math.cos(-w), E = Math.sin(-w), N = D * T - I * E, P = O * T - L * E, F = k * T - R * E, ee = A * E + ee * T, D = N, O = P, k = F), w = br(O, D), m = w * vr, w && (T = Math.cos(w), E = Math.sin(w), N = D * T + O * E, P = j * T + M * E, O = O * T - D * E, M = M * T - j * E, D = N, j = P), h && Math.abs(h) + Math.abs(m) > 359.9 && (h = m = 0, g = 180 - g), f = V(Math.sqrt(D * D + O * O + k * k)), p = V(Math.sqrt(M * M + te * te)), w = br(j, M), v = Math.abs(w) > 2e-4 ? w * vr : 0, b = ee ? 1 / (ee < 0 ? -ee : ee) : 0), n.svg && (N = e.getAttribute(`transform`), n.forceCSS = e.setAttribute(`transform`, ``) || !pi(Kr(e, K)), N && e.setAttribute(`transform`, N))), Math.abs(v) > 90 && Math.abs(v) < 270 && (i ? (f *= -1, v += m <= 0 ? 180 : -180, m += m <= 0 ? 180 : -180) : (p *= -1, v += v <= 0 ? 180 : -180)), t ||= n.uncache, n.x = l - ((n.xPercent = l && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-l) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + a, n.y = u - ((n.yPercent = u && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + a, n.z = d + a, n.scaleX = V(f), n.scaleY = V(p), n.rotation = V(m) + o, n.rotationX = V(h) + o, n.rotationY = V(g) + o, n.skewX = v + o, n.skewY = y + o, n.transformPerspective = b + a, (n.zOrigin = parseFloat(c.split(` `)[2]) || !t && n.zOrigin || 0) && (r[zr] = vi(c)), n.xOffset = n.yOffset = 0, n.force3D = _.force3D, n.renderTransform = n.svg ? Ti : Wr ? wi : bi, n.uncache = 0, n
    },
    vi = function(e) {
        return (e = e.split(` `))[0] + ` ` + e[1]
    },
    yi = function(e, t, n) {
        var r = Ct(t);
        return V(parseFloat(t) + parseFloat(ii(e, `x`, n + `px`, r))) + r
    },
    bi = function(e, t) {
        t.z = `0px`, t.rotationY = t.rotationX = `0deg`, t.force3D = 0, wi(e, t)
    },
    xi = `0deg`,
    Si = `0px`,
    Ci = `) `,
    wi = function(e, t) {
        var n = t || this,
            r = n.xPercent,
            i = n.yPercent,
            a = n.x,
            o = n.y,
            s = n.z,
            c = n.rotation,
            l = n.rotationY,
            u = n.rotationX,
            d = n.skewX,
            f = n.skewY,
            p = n.scaleX,
            m = n.scaleY,
            h = n.transformPerspective,
            g = n.force3D,
            _ = n.target,
            v = n.zOrigin,
            y = ``,
            b = g === `auto` && e && e !== 1 || g === !0;
        if (v && (u !== xi || l !== xi)) {
            var x = parseFloat(l) * yr,
                S = Math.sin(x),
                C = Math.cos(x),
                w;
            x = parseFloat(u) * yr, w = Math.cos(x), a = yi(_, a, S * w * -v), o = yi(_, o, -Math.sin(x) * -v), s = yi(_, s, C * w * -v + v)
        }
        h !== Si && (y += `perspective(` + h + Ci), (r || i) && (y += `translate(` + r + `%, ` + i + `%) `), (b || a !== Si || o !== Si || s !== Si) && (y += s !== Si || b ? `translate3d(` + a + `, ` + o + `, ` + s + `) ` : `translate(` + a + `, ` + o + Ci), c !== xi && (y += `rotate(` + c + Ci), l !== xi && (y += `rotateY(` + l + Ci), u !== xi && (y += `rotateX(` + u + Ci), (d !== xi || f !== xi) && (y += `skew(` + d + `, ` + f + Ci), (p !== 1 || m !== 1) && (y += `scale(` + p + `, ` + m + Ci), _.style[K] = y || `translate(0, 0)`
    },
    Ti = function(e, t) {
        var n = t || this,
            r = n.xPercent,
            i = n.yPercent,
            a = n.x,
            o = n.y,
            s = n.rotation,
            c = n.skewX,
            l = n.skewY,
            u = n.scaleX,
            d = n.scaleY,
            f = n.target,
            p = n.xOrigin,
            m = n.yOrigin,
            h = n.xOffset,
            g = n.yOffset,
            _ = n.forceCSS,
            v = parseFloat(a),
            y = parseFloat(o),
            b, x, S, C, w;
        s = parseFloat(s), c = parseFloat(c), l = parseFloat(l), l && (l = parseFloat(l), c += l, s += l), s || c ? (s *= yr, c *= yr, b = Math.cos(s) * u, x = Math.sin(s) * u, S = Math.sin(s - c) * -d, C = Math.cos(s - c) * d, c && (l *= yr, w = Math.tan(c - l), w = Math.sqrt(1 + w * w), S *= w, C *= w, l && (w = Math.tan(l), w = Math.sqrt(1 + w * w), b *= w, x *= w)), b = V(b), x = V(x), S = V(S), C = V(C)) : (b = u, C = d, x = S = 0), (v && !~(a + ``).indexOf(`px`) || y && !~(o + ``).indexOf(`px`)) && (v = ii(f, `x`, a, `px`), y = ii(f, `y`, o, `px`)), (p || m || h || g) && (v = V(v + p - (p * b + m * S) + h), y = V(y + m - (p * x + m * C) + g)), (r || i) && (w = f.getBBox(), v = V(v + r / 100 * w.width), y = V(y + i / 100 * w.height)), w = `matrix(` + b + `,` + x + `,` + S + `,` + C + `,` + v + `,` + y + `)`, f.setAttribute(`transform`, w), _ && (f.style[K] = w)
    },
    Ei = function(e, t, n, r, i) {
        var a = 360,
            o = A(i),
            s = parseFloat(i) * (o && ~i.indexOf(`rad`) ? vr : 1) - r,
            c = r + s + `deg`,
            l, u;
        return o && (l = i.split(`_`)[1], l === `short` && (s %= a, s !== s % (a / 2) && (s += s < 0 ? a : -a)), l === `cw` && s < 0 ? s = (s + a * xr) % a - ~~(s / a) * a : l === `ccw` && s > 0 && (s = (s - a * xr) % a - ~~(s / a) * a)), e._pt = u = new Jn(e._pt, t, n, r, s, Dr), u.e = c, u.u = `deg`, e._props.push(n), u
    },
    Di = function(e, t) {
        for (var n in t) e[n] = t[n];
        return e
    },
    Oi = function(e, t, n) {
        var r = Di({}, n._gsap),
            i = `perspective,force3D,transformOrigin,svgOrigin`,
            a = n.style,
            o, s, c, l, u, d, f, p;
        for (s in r.svg ? (c = n.getAttribute(`transform`), n.setAttribute(`transform`, ``), a[K] = t, o = _i(n, 1), ei(n, K), n.setAttribute(`transform`, c)) : (c = getComputedStyle(n)[K], a[K] = t, o = _i(n, 1), a[K] = c), _r) c = r[s], l = o[s], c !== l && i.indexOf(s) < 0 && (f = Ct(c), p = Ct(l), u = f === p ? parseFloat(c) : ii(n, s, c, p), d = parseFloat(l), e._pt = new Jn(e._pt, o, s, u, d - u, Er), e._pt.u = p || 0, e._props.push(s));
        Di(o, r)
    };
Fe(`padding,margin,Width,Radius`, function(e, t) {
    var n = `Top`,
        r = `Right`,
        i = `Bottom`,
        a = `Left`,
        o = (t < 3 ? [n, r, i, a] : [n + a, n + r, i + r, i + a]).map(function(n) {
            return t < 2 ? e + n : `border` + n + e
        });
    ui[t > 1 ? `border` + e : e] = function(e, t, n, r, i) {
        var a, s;
        if (arguments.length < 4) return a = o.map(function(t) {
            return ai(e, t, n)
        }), s = a.join(` `), s.split(a[0]).length === 5 ? a[0] : s;
        a = (r + ``).split(` `), s = {}, o.forEach(function(e, t) {
            return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0]
        }), e.init(t, s, i)
    }
});
var ki = {
    name: `css`,
    register: Yr,
    targetTest: function(e) {
        return e.style && e.nodeType
    },
    init: function(e, t, n, r, i) {
        var a = this._props,
            o = e.style,
            s = n.vars.startAt,
            c, l, u, d, f, p, m, h, g, v, y, b, x, S, C, w, T;
        for (m in fr || Yr(), this.styles = this.styles || Ur(e), w = this.styles.props, this.tween = n, t)
            if (m !== `autoRound` && (l = t[m], !(De[m] && Tn(m, t, n, r, e, i)))) {
                if (f = typeof l, p = ui[m], f === `function` && (l = l.call(n, r, e, i), f = typeof l), f === `string` && ~l.indexOf(`random(`) && (l = Vt(l)), p) p(this, e, m, l, n) && (C = 1);
                else if (m.substr(0, 2) === `--`) c = (getComputedStyle(e).getPropertyValue(m) + ``).trim(), l += ``, tn.lastIndex = 0, tn.test(c) || (h = Ct(c), g = Ct(l), g ? h !== g && (c = ii(e, m, c, g) + g) : h && (l += h)), this.add(o, `setProperty`, c, l, r, i, 0, 0, m), a.push(m), w.push(m, 0, o[m]);
                else if (f !== `undefined`) {
                    if (s && m in s ? (c = typeof s[m] == `function` ? s[m].call(n, r, e, i) : s[m], A(c) && ~c.indexOf(`random(`) && (c = Vt(c)), Ct(c + ``) || c === `auto` || (c += _.units[m] || Ct(ai(e, m)) || ``), (c + ``).charAt(1) === `=` && (c = ai(e, m))) : c = ai(e, m), d = parseFloat(c), v = f === `string` && l.charAt(1) === `=` && l.substr(0, 2), v && (l = l.substr(2)), u = parseFloat(l), m in Tr && (m === `autoAlpha` && (d === 1 && ai(e, `visibility`) === `hidden` && u && (d = 0), w.push(`visibility`, 0, o.visibility), ti(this, o, `visibility`, d ? `inherit` : `hidden`, u ? `inherit` : `hidden`, !u)), m !== `scale` && m !== `transform` && (m = Tr[m], ~m.indexOf(`,`) && (m = m.split(`,`)[0]))), y = m in _r, y) {
                        if (this.styles.save(m), T = l, f === `string` && l.substring(0, 6) === `var(--`) {
                            if (l = Kr(e, l.substring(4, l.indexOf(`)`))), l.substring(0, 5) === `calc(`) {
                                var E = e.style.perspective;
                                e.style.perspective = l, l = Kr(e, `perspective`), E ? e.style.perspective = E : ei(e, `perspective`)
                            }
                            u = parseFloat(l)
                        }
                        if (b || (x = e._gsap, x.renderTransform && !t.parseTransform || _i(e, t.parseTransform), S = t.smoothOrigin !== !1 && x.smooth, b = this._pt = new Jn(this._pt, o, K, 0, 1, x.renderTransform, x, 0, -1), b.dep = 1), m === `scale`) this._pt = new Jn(this._pt, x, `scaleY`, x.scaleY, (v ? Ie(x.scaleY, v + u) : u) - x.scaleY || 0, Er), this._pt.u = 0, a.push(`scaleY`, m), m += `X`;
                        else if (m === `transformOrigin`) {
                            w.push(zr, 0, o[zr]), l = ci(l), x.svg ? gi(e, l, 0, S, 0, this) : (g = parseFloat(l.split(` `)[2]) || 0, g !== x.zOrigin && ti(this, x, `zOrigin`, x.zOrigin, g), ti(this, o, m, vi(c), vi(l)));
                            continue
                        } else if (m === `svgOrigin`) {
                            gi(e, l, 1, S, 0, this);
                            continue
                        } else if (m in fi) {
                            Ei(this, x, m, d, v ? Ie(d, v + l) : l);
                            continue
                        } else if (m === `smoothOrigin`) {
                            ti(this, x, `smooth`, x.smooth, l);
                            continue
                        } else if (m === `force3D`) {
                            x[m] = l;
                            continue
                        } else if (m === `transform`) {
                            Oi(this, l, e);
                            continue
                        }
                    } else m in o || (m = Jr(m) || m);
                    if (y || (u || u === 0) && (d || d === 0) && !wr.test(l) && m in o) h = (c + ``).substr((d + ``).length), u ||= 0, g = Ct(l) || (m in _.units ? _.units[m] : h), h !== g && (d = ii(e, m, c, g)), this._pt = new Jn(this._pt, y ? x : o, m, d, (v ? Ie(d, v + u) : u) - d, !y && (g === `px` || m === `zIndex`) && t.autoRound !== !1 ? Ar : Er), this._pt.u = g || 0, y && T !== l ? (this._pt.b = c, this._pt.e = T, this._pt.r = kr) : h !== g && g !== `%` && (this._pt.b = c, this._pt.r = Or);
                    else if (m in o) oi.call(this, e, m, c, v ? v + l : l);
                    else if (m in e) this.add(e, m, c || e[m], v ? v + l : l, r, i);
                    else if (m !== `parseTransform`) {
                        ge(m, l);
                        continue
                    }
                    y || (m in o ? w.push(m, 0, o[m]) : typeof e[m] == `function` ? w.push(m, 2, e[m]()) : w.push(m, 1, c || e[m])), a.push(m)
                }
            }
        C && qn(this)
    },
    render: function(e, t) {
        if (t.tween._time || !hr())
            for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
        else t.styles.revert()
    },
    get: ai,
    aliases: Tr,
    getSetter: function(e, t, n) {
        var r = Tr[t];
        return r && r.indexOf(`,`) < 0 && (t = r), t in _r && t !== zr && (e._gsap.x || ai(e, `x`)) ? n && mr === n ? t === `scale` ? Ir : Fr : (mr = n || {}) && (t === `scale` ? Lr : Rr) : e.style && !N(e.style[t]) ? Nr : ~t.indexOf(`-`) ? Pr : zn(e, t)
    },
    core: {
        _removeProperty: ei,
        _getMatrix: hi
    }
};
cr.utils.checkPrefix = Jr, cr.core.getStyleSaver = Ur, (function(e, t, n, r) {
    var i = Fe(e + `,` + t + `,` + n, function(e) {
        _r[e] = 1
    });
    Fe(t, function(e) {
        _.units[e] = `deg`, fi[e] = 1
    }), Tr[i[13]] = e + `,` + t, Fe(r, function(e) {
        var t = e.split(`:`);
        Tr[t[1]] = i[t[0]]
    })
})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`, `rotation,rotationX,rotationY,skewX,skewY`, `transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`, `0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`), Fe(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`, function(e) {
    _.units[e] = `px`
}), cr.registerPlugin(ki);
var Ai = cr.registerPlugin(ki) || cr;
Ai.core.Tween;
var ji, Mi, Ni = typeof Symbol == `function` ? Symbol() : `_split`,
    Pi, Fi = () => Pi || ea.register(window.gsap),
    Ii = typeof Intl < `u` && `Segmenter` in Intl ? new Intl.Segmenter : 0,
    Li = e => e ? typeof e == `string` ? Li(document.querySelectorAll(e)) : `length` in e ? Array.from(e).reduce((e, t) => (typeof t == `string` ? e.push(...Li(t)) : e.push(t), e), []) : [e] : [],
    Ri = e => Li(e).filter(e => e && e.nodeType === 1),
    zi = [],
    Bi = function() {},
    Vi = {
        add: e => e()
    },
    Hi = /\s+/g,
    Ui = RegExp(`\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.`, `gu`),
    Wi = {
        left: 0,
        top: 0,
        width: 0,
        height: 0
    },
    Gi = (e, t) => {
        for (; ++t < e.length && e[t] === Wi;);
        return e[t] || Wi
    },
    Ki = ({
        element: e,
        html: t,
        ariaL: n,
        ariaH: r
    }) => {
        e.innerHTML = t, n ? e.setAttribute(`aria-label`, n) : e.removeAttribute(`aria-label`), r ? e.setAttribute(`aria-hidden`, r) : e.removeAttribute(`aria-hidden`)
    },
    qi = (e, t) => {
        if (t) {
            let n = new Set(e.join(``).match(t) || zi),
                r = e.length,
                i, a, o, s;
            if (n.size)
                for (; --r > -1;) {
                    a = e[r];
                    for (o of n)
                        if (o.startsWith(a) && o.length > a.length) {
                            for (i = 0, s = a; o.startsWith(s += e[r + ++i]) && s.length < o.length;);
                            if (i && s.length === o.length) {
                                e[r] = o, e.splice(r + 1, i);
                                break
                            }
                        }
                }
        }
        return e
    },
    Ji = e => window.getComputedStyle(e).display === `inline` && (e.style.display = `inline-block`),
    Yi = (e, t, n) => t.insertBefore(typeof e == `string` ? document.createTextNode(e) : e, n),
    Xi = (e, t, n) => {
        let r = t[e + `sClass`] || ``,
            {
                tag: i = `div`,
                aria: a = `auto`,
                propIndex: o = !1
            } = t,
            s = e === `line` ? `block` : `inline-block`,
            c = r.indexOf(`++`) > -1,
            l = t => {
                let l = document.createElement(i),
                    u = n.length + 1;
                return r && (l.className = r + (c ? ` ` + r + u : ``)), o && l.style.setProperty(`--` + e, u + ``), a !== `none` && l.setAttribute(`aria-hidden`, `true`), i !== `span` && (l.style.position = `relative`, l.style.display = s), l.textContent = t, n.push(l), l
            };
        return c && (r = r.replace(`++`, ``)), l.collection = n, l
    },
    Zi = (e, t, n, r) => {
        let i = Xi(`line`, n, r),
            a = window.getComputedStyle(e).textAlign || `left`;
        return (n, r) => {
            let o = i(``);
            for (o.style.textAlign = a, e.insertBefore(o, t[n]); n < r; n++) o.appendChild(t[n]);
            o.normalize()
        }
    },
    Qi = (e, t, n, r, i, a, o, s, c, l) => {
        var u;
        let d = Array.from(e.childNodes),
            f = 0,
            {
                wordDelimiter: p,
                reduceWhiteSpace: m = !0,
                prepareText: h
            } = t,
            g = e.getBoundingClientRect(),
            _ = g,
            v = !m && window.getComputedStyle(e).whiteSpace.substring(0, 3) === `pre`,
            y = 0,
            b = n.collection,
            x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
        for (typeof p == `object` ? (C = p.delimiter || p, S = p.replaceWith || ``) : S = p === `` ? `` : p || ` `, x = S !== ` `; f < d.length; f++)
            if (w = d[f], w.nodeType === 3) {
                for (F = w.textContent || ``, m ? F = F.replace(Hi, ` `) : v && (F = F.replace(/\n/g, S + `
`)), h && (F = h(F, e)), w.textContent = F, T = S || C ? F.split(C || S) : F.match(s) || zi, L = T[T.length - 1], O = x ? L.slice(-1) === ` ` : !L, L || T.pop(), _ = g, D = x ? T[0].charAt(0) === ` ` : !T[0], D && Yi(` `, e, w), T[0] || T.shift(), qi(T, c), a && l || (w.textContent = ``), k = 1; k <= T.length; k++)
                    if (I = T[k - 1], !m && v && I.charAt(0) === `
` && ((u = w.previousSibling) == null || u.remove(), Yi(document.createElement(`br`), e, w), I = I.slice(1)), !m && I === ``) Yi(S, e, w);
                    else if (I === ` `) e.insertBefore(document.createTextNode(` `), w);
                else {
                    if (x && I.charAt(0) === ` ` && Yi(` `, e, w), y && k === 1 && !D && b.indexOf(y.parentNode) > -1 ? (E = b[b.length - 1], E.appendChild(document.createTextNode(r ? `` : I))) : (E = n(r ? `` : I), Yi(E, e, w), y && k === 1 && !D && E.insertBefore(y, E.firstChild)), r)
                        for (j = Ii ? qi([...Ii.segment(I)].map(e => e.segment), c) : I.match(s) || zi, R = 0; R < j.length; R++) E.appendChild(j[R] === ` ` ? document.createTextNode(` `) : r(j[R]));
                    if (a && l) {
                        if (F = w.textContent = F.substring(I.length + 1, F.length), A = E.getBoundingClientRect(), A.top > _.top && A.left <= _.left) {
                            for (M = e.cloneNode(), N = e.childNodes[0]; N && N !== E;) P = N, N = N.nextSibling, M.appendChild(P);
                            e.parentNode.insertBefore(M, e), i && Ji(M)
                        }
                        _ = A
                    }(k < T.length || O) && Yi(k >= T.length ? ` ` : x && I.slice(-1) === ` ` ? ` ` + S : S, e, w)
                }
                e.removeChild(w), y = 0
            } else w.nodeType === 1 && (o && o.indexOf(w) > -1 ? (b.indexOf(w.previousSibling) > -1 && b[b.length - 1].appendChild(w), y = w) : (Qi(w, t, n, r, i, a, o, s, c, !0), y = 0), i && Ji(w))
    },
    $i = class e {
        constructor(e, t) {
            this.isSplit = !1, Fi(), this.elements = Ri(e), this.chars = [], this.words = [], this.lines = [], this.masks = [], this.vars = t, this.elements.forEach(e => {
                var n;
                t.overwrite !== !1 && ((n = e[Ni]) == null || n._data.orig.filter(({
                    element: t
                }) => t === e).forEach(Ki)), e[Ni] = this
            }), this._split = () => this.isSplit && this.split(this.vars);
            let n = [],
                r, i = () => {
                    let e = n.length,
                        t;
                    for (; e--;) {
                        t = n[e];
                        let r = t.element.offsetWidth;
                        if (r !== t.width) {
                            t.width = r, this._split();
                            return
                        }
                    }
                };
            this._data = {
                orig: n,
                obs: typeof ResizeObserver < `u` && new ResizeObserver(() => {
                    clearTimeout(r), r = setTimeout(i, 200)
                })
            }, Bi(this), this.split(t)
        }
        split(e) {
            return (this._ctx || Vi).add(() => {
                this.isSplit && this.revert(), this.vars = e = e || this.vars || {};
                let {
                    type: t = `chars,words,lines`,
                    aria: n = `auto`,
                    deepSlice: r = !0,
                    smartWrap: i,
                    onSplit: a,
                    autoSplit: o = !1,
                    specialChars: s,
                    mask: c
                } = this.vars, l = t.indexOf(`lines`) > -1, u = t.indexOf(`chars`) > -1, d = t.indexOf(`words`) > -1, f = u && !d && !l, p = s && (`push` in s ? RegExp(`(?:` + s.join(`|`) + `)`, `gu`) : s), m = p ? RegExp(p.source + `|` + Ui.source, `gu`) : Ui, h = !!e.ignore && Ri(e.ignore), {
                    orig: g,
                    animTime: _,
                    obs: v
                } = this._data, y;
                (u || d || l) && (this.elements.forEach((t, a) => {
                    g[a] = {
                        element: t,
                        html: t.innerHTML,
                        ariaL: t.getAttribute(`aria-label`),
                        ariaH: t.getAttribute(`aria-hidden`)
                    }, n === `auto` ? t.setAttribute(`aria-label`, (t.textContent || ``).trim()) : n === `hidden` && t.setAttribute(`aria-hidden`, `true`);
                    let o = [],
                        s = [],
                        c = [],
                        _ = u ? Xi(`char`, e, o) : null,
                        v = Xi(`word`, e, s),
                        y, b, x, S;
                    if (Qi(t, e, v, _, f, r && (l || f), h, m, p, !1), l) {
                        let n = Li(t.childNodes),
                            r = Zi(t, n, e, c),
                            i, a = [],
                            o = 0,
                            s = n.map(e => e.nodeType === 1 ? e.getBoundingClientRect() : Wi),
                            l = Wi,
                            u;
                        for (y = 0; y < n.length; y++) i = n[y], i.nodeType === 1 && (i.nodeName === `BR` ? ((!y || n[y - 1].nodeName !== `BR`) && (a.push(i), r(o, y + 1)), o = y + 1, l = Gi(s, y)) : (u = s[y], y && u.top > l.top && u.left < l.left + l.width - 1 && (r(o, y), o = y), l = u));
                        o < y && r(o, y), a.forEach(e => e.parentNode ?.removeChild(e))
                    }
                    if (!d) {
                        for (y = 0; y < s.length; y++)
                            if (b = s[y], u || !b.nextSibling || b.nextSibling.nodeType !== 3) {
                                if (i && !l) {
                                    for (x = document.createElement(`span`), x.style.whiteSpace = `nowrap`; b.firstChild;) x.appendChild(b.firstChild);
                                    b.replaceWith(x)
                                } else b.replaceWith(...b.childNodes)
                            } else S = b.nextSibling, S && S.nodeType === 3 && (S.textContent = (b.textContent || ``) + (S.textContent || ``), b.remove());
                        s.length = 0, t.normalize()
                    }
                    this.lines.push(...c), this.words.push(...s), this.chars.push(...o)
                }), c && this[c] && this.masks.push(...this[c].map(e => {
                    let t = e.cloneNode();
                    return e.replaceWith(t), t.appendChild(e), e.className && (t.className = e.className.trim().split(` `).map(e => e + `-mask`).join(` `)), t.style.overflow = `clip`, t
                }))), this.isSplit = !0, Mi && l && o && Mi.addEventListener(`loadingdone`, this._split), (y = a && a(this)) && y.totalTime && (this._data.anim = _ ? y.totalTime(_) : y), l && o && this.elements.forEach((e, t) => {
                    g[t].width = e.offsetWidth, v && v.observe(e)
                })
            }), this
        }
        kill() {
            let {
                obs: e
            } = this._data;
            e && e.disconnect(), Mi ?.removeEventListener(`loadingdone`, this._split)
        }
        revert() {
            var e, t;
            if (this.isSplit) {
                let {
                    orig: n,
                    anim: r
                } = this._data;
                this.kill(), n.forEach(Ki), this.chars.length = this.words.length = this.lines.length = n.length = this.masks.length = 0, this.isSplit = !1, r && (this._data.animTime = r.totalTime(), r.revert()), (t = (e = this.vars).onRevert) == null || t.call(e, this)
            }
            return this
        }
        static create(t, n) {
            return new e(t, n)
        }
        static register(e) {
            ji = ji || e || window.gsap, ji && (Li = ji.utils.toArray, Bi = ji.core.context || Bi), !Pi && window.innerWidth > 0 && (Mi = document.fonts, Pi = !0)
        }
    };
$i.version = `3.15.0`;
var ea = $i,
    ta = `#version 300 es
in vec2 a;
out vec2 vUv;
uniform vec2 uRes;         // viewport in css px
uniform vec4 uRect;        // unrotated quad: x, y (top-left), w, h in css px
uniform vec2 uPivot;       // plate centre in css px
uniform float uAngle;      // pose rotation, radians, clockwise
uniform float uS;          // pose scale
uniform vec2 uT;           // pose translation in css px
void main(){
  vUv = a * .5 + .5;
  vec2 p = uRect.xy + vec2(vUv.x, 1. - vUv.y) * uRect.zw;
  vec2 d = (p - uPivot) * uS;
  float c = cos(uAngle), s = sin(uAngle);
  p = uPivot + vec2(c * d.x - s * d.y, s * d.x + c * d.y) + uT;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`,
    na = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uTex;
uniform float uP;          // develop progress 0..1
uniform vec2 uSize;        // quad size in device px
uniform vec2 uMouse;       // pointer in quad px (or far away)
uniform float uLoupe;      // loupe radius in device px
uniform float uCell;       // dither cell in device px
uniform vec2 uScale;       // texture window size (uv)
uniform vec2 uOffset;      // texture window position (uv): cover-centred, or scrolled for pages
uniform vec3 uLo, uHi;     // print tones

float bayer4(vec2 p){
  ivec2 i = ivec2(mod(p, 4.));
  int idx = i.x + i.y * 4;
  int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
  return (float(m[idx]) + .5) / 16.;
}

void main(){
  vec2 uv = vec2(vUv.x, 1. - vUv.y) * uScale + uOffset;
  vec2 px = vUv * uSize;
  vec2 cellPx = floor(px / uCell);
  // sample the cell centre so the dither reads as a print, not noise
  vec2 cc = (cellPx + .5) * uCell / uSize;
  vec2 cuv = vec2(cc.x, 1. - cc.y) * uScale + uOffset;
  vec3 rgb = texture(uTex, uv, -.5).rgb;   // bias toward the sharper mip
  vec3 crgb = texture(uTex, cuv).rgb;

  float d = length(px - uMouse);
  float loupe = 1. - smoothstep(uLoupe - 1.5, uLoupe, d);
  float p = clamp(max(uP, loupe), 0., 1.);

  float lum = dot(crgb, vec3(.2126, .7152, .0722));
  float levels = mix(1., 7., smoothstep(.0, .55, p));
  float th = bayer4(cellPx) - .5;
  float q = clamp(floor(lum * levels + .5 + th) / levels, 0., 1.);
  vec3 print = mix(uLo, uHi, q);

  float lumF = dot(rgb, vec3(.2126, .7152, .0722));
  vec3 gray = vec3(lumF);
  vec3 dev = mix(gray, rgb, smoothstep(.55, 1., p));
  vec3 col = mix(print, dev, smoothstep(.35, .8, p));
  // loupe rim: one hairline in signal red
  float rim = (1. - smoothstep(.6, 1.8, abs(d - uLoupe - 1.))) * (1. - smoothstep(.9, 1., uP)) * smoothstep(6., 24., uLoupe);
  col = mix(col, vec3(.039), rim * .95);
  // feather the outer pixel so tilted prints have clean edges
  float edge = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float a = clamp(edge + .5, 0., 1.);
  o = vec4(col * a, a);
}`,
    ra = `(min-width: 900px) and (min-aspect-ratio: 1/1) and (min-height: 520px)`,
    ia = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    aa = e => e instanceof HTMLVideoElement ? [e.videoWidth, e.videoHeight] : [e.naturalWidth, e.naturalHeight],
    oa = class e {
        canvas;
        gl;
        prog;
        items = [];
        u = {};
        mouse = {
            x: -1e5,
            y: -1e5
        };
        lens = {
            x: -1e5,
            y: -1e5,
            r: 0
        };
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        vertical = !1;
        frame = 0;
        lost = !1;
        onLost = () => {};
        paused = !1;
        W = 0;
        H = 0;
        CH = 0;
        M = 0;
        vw = 0;
        inDoc = !1;
        top = NaN;
        sig = ``;
        queue = [];
        lastMove = 0;
        dwell = 0;
        pose = () => ({
            x: 0,
            y: 0,
            s: 1,
            r: 0
        });
        hover = null;
        wantSample = !1;
        sample = null;
        px = new Uint8Array(4);
        static create(t) {
            let n = t.getContext(`webgl2`, {
                antialias: !1,
                alpha: !0,
                premultipliedAlpha: !0,
                powerPreference: `high-performance`
            });
            if (!n) return null;
            try {
                return new e(t, n)
            } catch {
                return null
            }
        }
        constructor(e, t) {
            this.canvas = e, this.gl = t;
            let n = (e, n) => {
                    let r = t.createShader(e);
                    if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS)) throw Error(t.getShaderInfoLog(r) || `shader`);
                    return r
                },
                r = t.createProgram();
            if (t.attachShader(r, n(t.VERTEX_SHADER, ta)), t.attachShader(r, n(t.FRAGMENT_SHADER, na)), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS)) throw Error(`link`);
            this.prog = r, t.useProgram(r);
            let i = t.createBuffer();
            t.bindBuffer(t.ARRAY_BUFFER, i), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW);
            let a = t.getAttribLocation(r, `a`);
            t.enableVertexAttribArray(a), t.vertexAttribPointer(a, 2, t.FLOAT, !1, 0, 0);
            for (let e of [`uTex`, `uP`, `uSize`, `uMouse`, `uLoupe`, `uCell`, `uScale`, `uOffset`, `uLo`, `uHi`, `uRes`, `uRect`, `uPivot`, `uAngle`, `uS`, `uT`]) this.u[e] = t.getUniformLocation(r, e);
            t.uniform1i(this.u.uTex, 0), this.items = [...document.querySelectorAll(`.develop`)].map(e => {
                let t = e.querySelector(`video`),
                    n = e.closest(`.plate`),
                    r = n.classList.contains(`is-bleed`);
                return {
                    el: e,
                    fig: n,
                    img: t || e.querySelector(`img`),
                    video: !!t,
                    page: e.hasAttribute(`data-page`),
                    tex: null,
                    ready: !1,
                    loading: !1,
                    used: 0,
                    off: {
                        x: 0,
                        y: 0,
                        w: 0,
                        h: 0
                    },
                    pose: {
                        x: 0,
                        y: 0,
                        s: 1,
                        r: 0
                    },
                    bleed: r,
                    dom: r && !matchMedia(`(min-width: 900px) and (min-aspect-ratio: 1/1) and (min-height: 520px)`).matches
                }
            }), this.inDoc = !!e.parentElement ?.classList.contains(`develop-clip`) && getComputedStyle(e).position === `absolute`, this.M = this.inDoc ? 240 : 0, this.measure(), this.resize(), addEventListener(`resize`, () => {
                this.stale() && this.resize()
            });
            for (let e of this.items) e.video && e.fig.addEventListener(`click`, () => {
                if (!this.paused) return;
                let t = e.img;
                e.held = !!t.paused, t.paused ? t.play().catch(() => {}) : t.pause()
            });
            e.addEventListener(`webglcontextlost`, e => {
                e.preventDefault(), this.lost = !0, document.documentElement.classList.remove(`gl`), this.onLost()
            }), addEventListener(`pointermove`, e => {
                this.mouse.x = e.clientX, this.mouse.y = e.clientY
            }, {
                passive: !0
            }), document.documentElement.addEventListener(`pointerleave`, () => {
                this.mouse.x = this.mouse.y = -1e5
            }), document.documentElement.classList.add(`gl`)
        }
        stale() {
            return this.inDoc ? innerWidth !== this.vw || Math.abs(innerHeight - this.H) >= this.M : this.canvas.clientHeight !== this.H || this.canvas.clientWidth !== this.W
        }
        resize() {
            this.dpr = Math.min(window.devicePixelRatio || 1, 2), this.vw = innerWidth, this.W = this.canvas.clientWidth || innerWidth, this.H = this.inDoc ? innerHeight : this.canvas.clientHeight || innerHeight, this.CH = this.H + 2 * this.M, this.inDoc && (this.canvas.style.height = `${this.CH}px`), this.canvas.width = Math.round(this.W * this.dpr), this.canvas.height = Math.round(this.CH * this.dpr), this.top = NaN, this.sig = ``, this.measure()
        }
        measure() {
            let e = [...document.querySelectorAll(`.swing`)],
                t = e.map(e => e.style.transform);
            e.forEach(e => e.style.transform = ``);
            for (let e of this.items) {
                let t = e.fig.getBoundingClientRect(),
                    n = e.el.getBoundingClientRect();
                e.off = {
                    x: n.left - t.left,
                    y: n.top - t.top,
                    w: n.width,
                    h: n.height
                }
            }
            e.forEach((e, n) => e.style.transform = t[n])
        }
        local(e, t, n) {
            let r = e.fr,
                i = e.pose,
                a = r.left + r.width / 2,
                o = r.top + r.height / 2,
                s = Math.cos(-i.r),
                c = Math.sin(-i.r),
                l = t - i.x - a,
                u = n - i.y - o,
                d = a + (s * l - c * u) / i.s,
                f = o + (c * l + s * u) / i.s;
            return {
                x: d - (r.left + e.off.x),
                y: f - (r.top + e.off.y)
            }
        }
        upload(e) {
            if (e.loading) return;
            e.loading = !0;
            let t = t => {
                    if (this.lost) return;
                    let n = this.gl,
                        r = n.createTexture();
                    n.bindTexture(n.TEXTURE_2D, r), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, n.NONE);
                    try {
                        n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t || e.img)
                    } catch {
                        e.el.classList.add(`no-gl`);
                        return
                    }
                    e.video || e.img instanceof HTMLImageElement && e.img.dataset.poster ? n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR) : (n.generateMipmap(n.TEXTURE_2D), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR_MIPMAP_LINEAR)), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), e.tex = r, e.ready = !0
                },
                n = () => this.queue.push(() => t()),
                r = e.img;
            if (r instanceof HTMLVideoElement) {
                e.unloaded && (e.srcs.forEach(e => r.append(e)), e.unloaded = !1, r.load()), r.preload = `auto`;
                let i = new Image;
                i.crossOrigin = `anonymous`, i.dataset.poster = `1`, i.src = r.poster, i.decode().then(() => this.queue.push(() => {
                    if (!e.tex) {
                        e.iw = i.naturalWidth, e.ih = i.naturalHeight;
                        let n = e.img;
                        e.img = i, t(), e.img = n
                    }
                }), () => {
                    r.readyState >= 2 ? n() : r.addEventListener(`loadeddata`, n, {
                        once: !0
                    })
                });
                return
            }
            r.loading = `eager`;
            let i = () => r.decode().catch(() => {}).then(() => this.fitted(r, e.off.w)).then(e => this.queue.push(() => t(e)), n);
            r.complete && r.naturalWidth ? i() : r.addEventListener(`load`, i, {
                once: !0
            })
        }
        async fitted(e, t) {
            let n = Math.ceil(t * this.dpr * 1.1),
                r = await createImageBitmap(e);
            if (!n || r.width <= n * 1.3) return r;
            let i = await createImageBitmap(r, {
                resizeWidth: n,
                resizeHeight: Math.round(r.height / r.width * n),
                resizeQuality: `high`
            });
            return r.close(), i
        }
        evict() {
            let e = e => {
                    this.gl.deleteTexture(e.tex), e.tex = null, e.ready = !1, e.loading = !1, e.lastT = void 0
                },
                t = e => {
                    let t = e.img;
                    !e.video || e.unloaded || e.dom || (t.pause(), e.srcs = [...t.querySelectorAll(`source`)], e.srcs.forEach(e => e.remove()), t.removeAttribute(`src`), t.load(), e.unloaded = !0, e.away = !0)
                },
                n = this.W,
                r = this.H;
            for (let i of this.items) {
                if (!i.tex || !i.fr) continue;
                let a = i.fr;
                (a.right < -3 * n || a.left > 4 * n || a.bottom < -3 * r || a.top > 4 * r) && (e(i), t(i))
            }
            let i = matchMedia(`(pointer: coarse)`).matches ? 12 : 24,
                a = this.items.filter(e => e.tex);
            a.length > i && a.sort((e, t) => e.used - t.used).slice(0, a.length - i).forEach(e)
        }
        render(e, t = 1, n = 1, r = 0) {
            if (this.lost) return;
            let i = e => 1 - (1 - e) ** n,
                a = performance.now();
            r > .3 && (this.lastMove = a);
            let o = a - this.lastMove > 220;
            this.dwell += (+!!o - this.dwell) * i(o ? .07 : .2), Math.abs(+!!o - this.dwell) < .002 && (this.dwell = +!!o), this.stale() && this.resize();
            let s = this.gl,
                c = this.dpr,
                l = this.W,
                u = this.H;
            this.frame++, this.queue.shift() ?.();
            let d = 0;
            if (this.inDoc) {
                let e = window.scrollY,
                    t = Math.round((e - this.M) * c) / c;
                t !== this.top && (this.top = t, this.canvas.style.transform = `translate3d(0, ${t}px, 0)`), d = e - t
            }
            let f = null;
            for (let e of this.items) e.fr = e.fig.getBoundingClientRect(), e.pose = this.pose(e.fig), e.bleed && (e.off = {
                x: 0,
                y: 0,
                w: e.fr.width,
                h: e.fr.height
            });
            for (let e of this.items) {
                if (!e.ready || e.dom) continue;
                let t = this.local(e, this.mouse.x, this.mouse.y);
                if (t.x >= 0 && t.y >= 0 && t.x <= e.off.w && t.y <= e.off.h) {
                    f = e;
                    break
                }
            }
            this.hover = f;
            let p = Math.min(l, u) * .15;
            this.lens.x < -1e4 && (this.lens.x = this.mouse.x, this.lens.y = this.mouse.y), this.lens.x += (this.mouse.x - this.lens.x) * i(.22), this.lens.y += (this.mouse.y - this.lens.y) * i(.22), this.lens.r += ((f ? p : 0) - this.lens.r) * i(f ? .12 : .18), Math.hypot(this.mouse.x - this.lens.x, this.mouse.y - this.lens.y) < .25 && (this.lens.x = this.mouse.x, this.lens.y = this.mouse.y), Math.abs((f ? p : 0) - this.lens.r) < .25 && (this.lens.r = f ? p : 0);
            let m = [],
                h = `${this.top}|${Math.round(this.lens.x*4)},${Math.round(this.lens.y*4)},${Math.round(this.lens.r*4)}|${this.dwell.toFixed(3)}|${t.toFixed(3)}`,
                g = !1,
                _ = -d,
                v = this.CH - d;
            for (let e of this.items) {
                let n = e.fr,
                    r = n.right > -l * .6 && n.left < l * 1.6 && n.bottom > -u * .6 - this.M && n.top < u * 1.6 + this.M,
                    i = this.vertical ? Math.min(n.bottom, u) - Math.max(n.top, 0) > n.height * .25 : Math.min(n.right, l) - Math.max(n.left, 0) > n.width * .25,
                    a = !this.paused || !!e.held;
                if (e.dom) {
                    let o = e.img;
                    r && (o.preload = `auto`), i && o.paused && a && o.play().catch(() => {}), !i && !o.paused && o.pause();
                    let s = this.vertical ? (n.top + n.height / 2 - u / 2) / (u * .55) : (n.left + n.width / 2 - l / 2) / (l * .62),
                        c = (Math.max(1 - Math.min(1, Math.max(0, Math.abs(s) - .12) / .88), this.dwell) * t).toFixed(2);
                    e.el.style.getPropertyValue(`--p`) !== c && e.el.style.setProperty(`--p`, c);
                    continue
                }
                if (e.video) {
                    let t = e.img;
                    i && t.paused && e.loading && a && (t.hasAttribute(`data-restart`) && e.away && (t.currentTime = 0), e.away = !1, t.play().catch(() => {})), !i && !t.paused && t.pause(), r || (e.away = !0)
                }
                if (!r) continue;
                if (!e.tex) {
                    this.upload(e);
                    continue
                }
                e.used = this.frame;
                let o = Math.max(n.width, n.height) * .1;
                if (n.right < -o || n.left > l + o || n.bottom < _ - o || n.top > v + o || e.off.w < 2) continue;
                m.push(e);
                let c = e.pose;
                if (h += `|${n.left.toFixed(1)},${n.top.toFixed(1)},${c.x.toFixed(1)},${c.y.toFixed(1)},${c.s.toFixed(4)},${c.r.toFixed(4)}`, e.video) {
                    let t = e.img,
                        n = t.currentTime;
                    t.readyState >= 2 && (e.lastT === void 0 || n < e.lastT || n - e.lastT > .03) && (e.lastT = n, s.bindTexture(s.TEXTURE_2D, e.tex), s.texImage2D(s.TEXTURE_2D, 0, s.RGBA, s.RGBA, s.UNSIGNED_BYTE, t), g = !0)
                }
            }
            if (!g && h === this.sig) {
                this.frame % 120 == 0 && this.evict();
                return
            }
            this.sig = h, s.viewport(0, 0, this.canvas.width, this.canvas.height), s.disable(s.SCISSOR_TEST), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA), s.uniform3f(this.u.uLo, .039, .039, .039), s.uniform3f(this.u.uHi, .906, .906, .898), s.uniform1f(this.u.uCell, Math.max(2, Math.round(2 * c))), s.uniform1f(this.u.uLoupe, Math.max(.001, this.lens.r * c)), s.uniform2f(this.u.uRes, l, this.CH);
            for (let e of m) {
                let n = e.fr,
                    r = n.left + e.off.x + e.off.w / 2,
                    i = n.top + e.off.y + e.off.h / 2,
                    a = this.vertical ? (i - u * .5) / (u * .55) : (r - l * .5) / (l * .62),
                    o = 1 - Math.min(1, Math.max(0, Math.abs(a) - .12) / .88);
                if (o = Math.max(o * o * (3 - 2 * o), this.dwell), e.bleed) {
                    let e = Math.max(0, Math.min(n.right, l) - Math.max(n.left, 0)) * Math.max(0, Math.min(n.bottom, u) - Math.max(n.top, 0)) / (l * u);
                    o = Math.max(o, Math.min(1, Math.max(0, (e - .25) / .35)))
                }
                o *= t;
                let f = Math.round(e.off.w * c),
                    p = Math.round(e.off.h * c);
                s.uniform4f(this.u.uRect, n.left + e.off.x - .75, n.top + d + e.off.y - .75, e.off.w + 1.5, e.off.h + 1.5), s.uniform2f(this.u.uPivot, n.left + n.width / 2, n.top + d + n.height / 2), s.uniform1f(this.u.uAngle, e.pose.r), s.uniform1f(this.u.uS, e.pose.s), s.uniform2f(this.u.uT, e.pose.x, e.pose.y);
                let [m, h] = aa(e.img);
                (!m || !h) && ([m, h] = [e.iw || e.off.w, e.ih || e.off.h]);
                let g = m / h,
                    _ = e.off.w / e.off.h;
                if (e.page) {
                    let t = Math.min(1, _ === 0 ? 1 : e.off.h / e.off.w / (h / m)),
                        r = this.vertical ? (n.top + n.height / 2) / u : (n.left + n.width / 2) / l,
                        i = Math.min(1, Math.max(0, (.56 - r) / .62));
                    i = i * i * (3 - 2 * i), s.uniform2f(this.u.uScale, 1, t), s.uniform2f(this.u.uOffset, 0, i * (1 - t))
                } else {
                    let e = g > _ ? _ / g : 1,
                        t = g > _ ? 1 : g / _;
                    s.uniform2f(this.u.uScale, e, t), s.uniform2f(this.u.uOffset, (1 - e) / 2, (1 - t) / 2)
                }
                s.uniform1f(this.u.uP, o), e.p = o, s.uniform2f(this.u.uSize, f, p);
                let v = this.local(e, this.lens.x, this.lens.y);
                s.uniform2f(this.u.uMouse, v.x * c, (e.off.h - v.y) * c), s.bindTexture(s.TEXTURE_2D, e.tex), s.drawArrays(s.TRIANGLE_STRIP, 0, 4)
            }
            if (f && this.wantSample && (this.frame % 4 == 0 || this.lens.x === this.mouse.x && this.lens.y === this.mouse.y)) {
                let e = Math.round(this.mouse.x * c),
                    t = Math.round((this.CH - this.mouse.y - d) * c);
                e >= 0 && t >= 0 && e < this.canvas.width && t < this.canvas.height && (s.readPixels(e, t, 1, 1, s.RGBA, s.UNSIGNED_BYTE, this.px), this.sample = [this.px[0], this.px[1], this.px[2]])
            }
            this.frame % 120 == 0 && this.evict()
        }
    };

function sa(e, t = () => !1) {
    let n = [...document.querySelectorAll(`.develop`)],
        r = !ia();
    return () => {
        let i = innerWidth,
            a = innerHeight;
        for (let o of n) {
            let n = o.getBoundingClientRect(),
                s = o.querySelector(`video`);
            if (s) {
                let o = e ? Math.min(n.bottom, a) - Math.max(n.top, 0) > n.height * .25 : Math.min(n.right, i) - Math.max(n.left, 0) > n.width * .25;
                o && s.paused && r && !t() && (s.preload = `auto`, s.play().catch(() => {})), !o && !s.paused && s.pause()
            }
            if (n.right < -50 || n.left > i + 50 || n.bottom < -50 || n.top > a + 50) continue;
            let c = e ? (n.top + n.height / 2 - a / 2) / (a * .55) : (n.left + n.width / 2 - i / 2) / (i * .62),
                l = 1 - Math.min(1, Math.max(0, Math.abs(c) - .12) / .88);
            o.style.setProperty(`--p`, l.toFixed(3))
        }
    }
}
var ca = 11.6,
    la = () => ({
        v: 0,
        w: 0
    }),
    ua = class {
        items = [];
        enabled = !0;
        vertical = !1;
        dir = 1;
        lastS = 0;
        constructor() {
            this.items = [...document.querySelectorAll(`.plate:not(.is-bleed)`)].map(e => ({
                fig: e,
                swing: e.querySelector(`.swing`),
                x: la(),
                y: la(),
                s: la(),
                r: la(),
                armed: !0,
                full: e.classList.contains(`is-lead`)
            }))
        }
        poseOf(e) {
            let t = this.items.find(t => t.fig === e);
            return t ? {
                x: t.x.v,
                y: t.y.v,
                s: 1 + this.sc(t),
                r: t.r.v
            } : {
                x: 0,
                y: 0,
                s: 1,
                r: 0
            }
        }
        sc(e) {
            return e.full && this.vertical ? Math.max(0, e.s.v) : e.s.v
        }
        deal(e) {
            let t = innerHeight;
            e.y.v = this.vertical ? this.dir * t * .09 : -t * .11, e.y.w = 0, e.x.v = this.vertical ? 0 : this.dir * innerWidth * .035, e.x.w = 0, e.s.v = .07, e.s.w = 0, e.r.v = e.full && this.vertical ? 0 : -this.dir * .035, e.r.w = 0
        }
        step(e, t) {
            if (!this.enabled) return;
            t = Math.min(t, 1 / 30), e !== this.lastS && (this.dir = e > this.lastS ? 1 : -1), this.lastS = e;
            let n = innerWidth,
                r = innerHeight;
            for (let e of this.items) {
                let i = e.fig.getBoundingClientRect(),
                    a = this.vertical ? this.dir > 0 ? i.top : i.bottom : this.dir > 0 ? i.left : i.right,
                    o = this.vertical ? r : n;
                if (this.vertical ? i.bottom < -r * .1 || i.top > r * 1.1 : i.right < -n * .1 || i.left > n * 1.1) {
                    e.armed = !0, e.x.v = e.y.v = e.s.v = e.r.v = 0, e.x.w = e.y.w = e.s.w = e.r.w = 0, e.swing.style.transform && (e.swing.style.transform = ``);
                    continue
                }
                let s = this.vertical ? this.dir > 0 ? i.top < r * 1.04 && i.bottom > r : i.bottom > -r * .04 && i.top < 0 : this.dir > 0 ? a < o * .97 : a > o * .03;
                e.armed && s && (e.armed = !1, this.deal(e));
                let c = !1;
                for (let n of [e.x, e.y, e.s, e.r]) n.w += (-120 * n.v - ca * n.w) * t, n.v += n.w * t, Math.abs(n.v) < 1e-4 && Math.abs(n.w) < .001 ? (n.v = 0, n.w = 0) : c = !0;
                e.swing.style.transform = c ? `translate3d(${e.x.v.toFixed(2)}px, ${e.y.v.toFixed(2)}px, 0) rotate(${e.r.v.toFixed(4)}rad) scale(${(1+this.sc(e)).toFixed(4)})` : ``
            }
        }
        blast(e, t, n = 1) {
            if (this.enabled)
                for (let r of this.items) {
                    let i = r.fig.getBoundingClientRect(),
                        a = i.left + i.width / 2,
                        o = i.top + i.height / 2,
                        s = Math.hypot(a - e, o - t),
                        c = Math.max(0, 1 - s / (innerWidth * .7));
                    if (c <= 0) continue;
                    let l = n * c * c;
                    r.y.w -= 900 * l, r.x.w += Math.sign(a - e || 1) * 520 * l, r.s.w += 1.1 * l, r.full && this.vertical || (r.r.w += Math.sign(a - e || 1) * .5 * l)
                }
        }
    },
    da = 30 / 200,
    fa = {
        pen: {
            src: `/cursor/pen.png`,
            hx: 13 * da,
            hy: 180 * da
        },
        add: {
            src: `/cursor/pen.png`,
            hx: 13 * da,
            hy: 180 * da
        },
        drop: {
            src: `/cursor/dropper.png`,
            hx: 8 * da,
            hy: 179 * da
        },
        hand: {
            src: `/cursor/drag.png`,
            hx: 76 * da,
            hy: 30 * da
        }
    },
    pa = class {
        el;
        swatch;
        hex;
        ctx;
        canvas;
        tool = `pen`;
        x = -100;
        y = -100;
        pts = [];
        rings = [];
        dpr = Math.min(devicePixelRatio || 1, 2);
        fine = false; // Custom pen/eyedropper cursor disabled - normal cursor restored
        trail = false;
        signal = `#ffffff`;
        W = 0;
        H = 0;
        dirty = !0;
        lastHex = ``;
        constructor() {
            this.canvas = document.querySelector(`.ink`) || document.createElement(`canvas`), this.ctx = this.canvas.getContext(`2d`), this.el = document.querySelector(`.cursor`), this.swatch = this.el.querySelector(`.cursor-swatch i`), this.hex = this.el.querySelector(`.cursor-swatch b`), this.el.querySelector(`.cursor-tools`).innerHTML = Object.keys(fa).map(e => `<span class="cursor-tool" data-tool="${e}" style="--hx:${fa[e].hx.toFixed(2)}px;--hy:${fa[e].hy.toFixed(2)}px;--icon:url(${fa[e].src})"><i></i></span>`).join(``), this.resize(), addEventListener(`resize`, () => this.resize()), this.fine && (document.documentElement.classList.add(`has-cursor`), addEventListener(`pointermove`, e => {
                e.pointerType === `mouse` && (this.x = e.clientX, this.y = e.clientY, this.el.style.transform = `translate3d(${this.x}px, ${this.y}px, 0)`, this.el.classList.add(`is-on`), this.tool === `pen` && this.trail && this.pts.push({
                    x: this.x,
                    y: this.y,
                    t: performance.now()
                }))
            }, {
                passive: !0
            }), document.documentElement.addEventListener(`pointerleave`, () => this.el.classList.remove(`is-on`))), this.set(`pen`)
        }
        resize() {
            this.W = this.canvas.clientWidth || innerWidth, this.H = this.canvas.clientHeight || innerHeight, this.canvas.width = Math.round(this.W * this.dpr), this.canvas.height = Math.round(this.H * this.dpr), this.dirty = !0
        }
        set(e) {
            e === this.tool && this.el.dataset.tool || (this.tool = e, this.el.dataset.tool = e, e !== `pen` && (this.pts.length = 0))
        }
        setSample(e) {
            if (!e) return;
            let t = `#` + e.map(e => e.toString(16).padStart(2, `0`)).join(``).toUpperCase();
            t !== this.lastHex && (this.lastHex = t, this.swatch.style.background = t, this.hex.textContent = t)
        }
        ring(e, t, n = 1) {
            this.rings.length >= 3 && this.rings.shift(), this.rings.push({
                x: e,
                y: t,
                t: performance.now(),
                power: n
            })
        }
        draw() {
            let e = this.ctx,
                t = this.dpr,
                n = performance.now();
            for (; this.pts.length && n - this.pts[0].t > 520;) this.pts.shift();
            if (this.rings = this.rings.filter(e => n - e.t < 900), !this.pts.length && !this.rings.length) {
                this.dirty &&= (e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, this.canvas.width, this.canvas.height), !1);
                return
            }
            this.dirty = !0, e.setTransform(t, 0, 0, t, 0, 0), e.clearRect(0, 0, this.W, this.H), this.pts.length > 160 && this.pts.splice(0, this.pts.length - 160);
            let r = this.pts;
            if (r.length > 2) {
                e.lineWidth = 1.25, e.lineCap = `round`;
                for (let t = 1; t < r.length - 1; t++) {
                    let i = r[t - 1],
                        a = r[t],
                        o = r[t + 1],
                        s = (i.x + a.x) / 2,
                        c = (i.y + a.y) / 2,
                        l = (a.x + o.x) / 2,
                        u = (a.y + o.y) / 2;
                    e.globalAlpha = Math.max(0, 1 - (n - a.t) / 520) * .9, e.strokeStyle = this.signal, e.beginPath(), e.moveTo(s, c), e.quadraticCurveTo(a.x, a.y, l, u), e.stroke()
                }
                let t = 0,
                    i = !0;
                for (let a = r.length - 1; a > 0; a--) {
                    if (t += Math.hypot(r[a].x - r[a - 1].x, r[a].y - r[a - 1].y), t < 72) continue;
                    t = 0;
                    let o = r[a],
                        s = Math.max(0, 1 - (n - o.t) / 520);
                    if (i) {
                        let t = r[Math.min(r.length - 1, a + 2)],
                            n = r[Math.max(0, a - 2)],
                            c = t.x - n.x,
                            l = t.y - n.y,
                            u = Math.hypot(c, l) || 1;
                        c /= u, l /= u, e.globalAlpha = s * .9, e.lineWidth = 1, e.strokeStyle = this.signal, e.beginPath(), e.moveTo(o.x - c * 22, o.y - l * 22), e.lineTo(o.x + c * 22, o.y + l * 22), e.stroke();
                        for (let t of [-1, 1]) e.beginPath(), e.arc(o.x + c * 22 * t, o.y + l * 22 * t, 2.4, 0, Math.PI * 2), e.fillStyle = this.signal, e.fill();
                        i = !1
                    }
                    e.globalAlpha = s, e.fillStyle = `#000`, e.strokeStyle = this.signal, e.lineWidth = 1.2, e.fillRect(o.x - 3, o.y - 3, 6, 6), e.strokeRect(o.x - 3, o.y - 3, 6, 6)
                }
            }
            for (let t of this.rings) {
                for (let [r, i] of [
                        [0, 1],
                        [90, .56]
                    ]) {
                    let a = Math.min(1, Math.max(0, (n - t.t - r) / 760));
                    if (a <= 0 || a >= 1) continue;
                    let o = 1 - (1 - a) ** 4;
                    e.globalAlpha = (1 - a) * .95, e.strokeStyle = this.signal, e.lineWidth = 2.6 * (1 - a) + .6, e.beginPath(), e.arc(t.x, t.y, 6 + o * 190 * i * (.7 + .3 * t.power), 0, Math.PI * 2), e.stroke()
                }
                let r = Math.min(1, (n - t.t) / 380);
                r < 1 && (e.globalAlpha = 1, e.fillStyle = this.signal, e.beginPath(), e.arc(t.x, t.y, 10 * (1 - r) * (1 - r) + .01, 0, Math.PI * 2), e.fill())
            }
            e.globalAlpha = 1
        }
    },
    ma = null,
    ha = null,
    ga = null,
    _a = `gray.sound`,
    va = {
        get on() {
            try {
                return localStorage.getItem(_a) !== `off`
            } catch {
                return !0
            }
        },
        set on(e) {
            try {
                localStorage.setItem(_a, e ? `on` : `off`)
            } catch {}
        }
    };

function ya() {
    if (ma) return ma;
    let e = window.AudioContext || window.webkitAudioContext;
    if (!e) return null;
    ma = new e;
    let t = ma.createWaveShaper(),
        n = new Float32Array(1024);
    for (let e = 0; e < n.length; e++) {
        let t = e / (n.length - 1) * 2 - 1;
        n[e] = Math.tanh(t * 2.4) / Math.tanh(2.4)
    }
    t.curve = n;
    let r = ma.createDynamicsCompressor();
    r.threshold.value = -10, r.knee.value = 6, r.ratio.value = 8, r.attack.value = .002, r.release.value = .2, ha = ma.createGain(), ha.gain.value = .55, t.connect(r).connect(ha).connect(ma.destination), ha._in = t, ga = ma.createBuffer(1, Math.floor(ma.sampleRate * .2), ma.sampleRate);
    let i = ga.getChannelData(0);
    for (let e = 0; e < i.length; e++) i[e] = (Math.random() * 2 - 1) * (1 - e / i.length) ** 3;
    return ma
}

function ba() {
    va.on && ya()
}

function xa() {
    if (!va.on) return;
    let e = ya();
    e && e.state === `suspended` && e.resume()
}

function Sa(e = 1) {
    if (!va.on) return;
    let t = ya();
    if (!t || !ha) return;
    t.state === `suspended` && t.resume();
    let n = t.currentTime + .005,
        r = ha._in,
        i = .94 + Math.random() * .12,
        a = t.createOscillator(),
        o = t.createGain();
    a.type = `sine`, a.frequency.setValueAtTime(150 * i, n), a.frequency.exponentialRampToValueAtTime(38 * i, n + .42), o.gain.setValueAtTime(1e-4, n), o.gain.exponentialRampToValueAtTime(1 * e, n + .008), o.gain.exponentialRampToValueAtTime(1e-4, n + .85), a.connect(o).connect(r), a.start(n), a.stop(n + .9);
    let s = t.createOscillator(),
        c = t.createGain();
    s.type = `triangle`, s.frequency.setValueAtTime(240 * i, n), s.frequency.exponentialRampToValueAtTime(70 * i, n + .18), c.gain.setValueAtTime(1e-4, n), c.gain.exponentialRampToValueAtTime(.45 * e, n + .004), c.gain.exponentialRampToValueAtTime(1e-4, n + .3), s.connect(c).connect(r), s.start(n), s.stop(n + .32);
    let l = t.createBufferSource();
    l.buffer = ga;
    let u = t.createBiquadFilter();
    u.type = `bandpass`, u.frequency.value = 1800, u.Q.value = .7;
    let d = t.createGain();
    d.gain.setValueAtTime(.5 * e, n), d.gain.exponentialRampToValueAtTime(1e-4, n + .09), l.connect(u).connect(d).connect(r), l.start(n), l.stop(n + .12)
}
Ai.registerPlugin(ea);
var q = (e, t = document) => t.querySelector(e),
    Ca = (e, t = document) => [...t.querySelectorAll(e)],
    wa = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)),
    Ta = (e, t, n) => e + (t - e) * n,
    Ea = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2,
    J = document.documentElement,
    Da = matchMedia(ra),
    Y = Da.matches,
    X = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    Oa = matchMedia(`(pointer: coarse)`).matches,
    ka = 0;
Da.addEventListener(`change`, () => {
    try {
        sessionStorage.setItem(`gray.at`, String(ka))
    } catch {}
    location.reload()
});
var Aa = q(`#reel`),
    ja = q(`.track`),
    Ma = q(`.period`),
    Na = q(`.rail-line`),
    Pa = q(`.loader`),
    Fa = q(`.loader-line`),
    Ia = q(`.wm-hero .wm-dot`),
    La = q(`.wm-clone .wm-dot`),
    Ra = q(`.hero-clone`),
    za = q(`.hero`),
    Ba = Ca(`.panel`); {
    let e = new IntersectionObserver(e => {
        for (let t of e) t.isIntersecting && (ka = Math.max(0, Ba.indexOf(t.target)) % (Ba.length - 1))
    }, {
        root: Y ? Aa : null,
        rootMargin: Y ? `0px -50% 0px -50%` : `-50% 0px -50% 0px`
    });
    Ba.forEach(t => e.observe(t))
}

function Va() {
    for (let e of Ca(`.split`)) ea.create(e, {
        type: `lines`,
        mask: `lines`,
        linesClass: `line`,
        autoSplit: !0,
        aria: `none`,
        onSplit(e) {
            e.lines.forEach((e, t) => e.style.setProperty(`--i`, String(t))), e.lines.forEach(e => e.querySelectorAll(`a`).forEach(e => {
                e.textContent ?.trim() || e.remove()
            }))
        }
    })
}
var Ha = Ca(`.wm-hero .ch`),
    Ua = Ca(`.wordmark`),
    Wa = {
        ra: .043,
        ay: .02
    },
    Ga = () => {
        let e = getComputedStyle(J);
        return {
            fam: e.getPropertyValue(`--font-display`).trim() || `Geist`,
            w: parseFloat(e.getPropertyValue(`--wd`)) || 700
        }
    },
    Ka = 900;

function qa() {
    let e = Ga();
    Ka = e.w;
    let t = innerWidth / 100,
        n = (Y ? 2.5 : 5) * t,
        r = document.createElement(`canvas`).getContext(`2d`);
    r.font = `${e.w} 100px ${e.fam}`;
    let i = e => r.measureText(e),
        a = Math.max(0, i(`W`).actualBoundingBoxLeft * -1),
        o = `Who are we`;
    for (let e of Ca(`.wm-word`)) {
        let t = Ca(`.ch-m`, e);
        for (let e = 0; e < o.length - 1; e++) {
            if (!t[e]) break;
            let n = o[e] + o[e + 1],
                r = (i(n).width - i(o[e]).width - i(o[e + 1]).width) / 100 + (Wa[n] || 0);
            t[e].style.setProperty(`--kern`, `${r.toFixed(4)}em`)
        }
    }
    za.style.setProperty(`--wm`, `100px`), Ua.forEach(t => t.style.setProperty(`--vw8`, String(e.w))), Bo = e.w, Vo = e.w;
    let s = q(`.wm-hero`).getBoundingClientRect().width - a,
        c = (innerWidth - 2 * n) / s * 100,
        l = i(`W`).actualBoundingBoxAscent / 100,
        u = i(`e`).actualBoundingBoxDescent / 100,
        d, f;
    let topNavClearance = 130;
    if (Y) {
        let e = q(`.ct-role`);
        let roleBottom = (e && e.offsetHeight > 0) ? (e.offsetTop + e.offsetHeight) : 0;
        d = Math.max(topNavClearance, roleBottom + n);
        f = Math.min(Na ? Na.getBoundingClientRect().top - n : innerHeight * 0.85, innerHeight * 0.85);
    } else {
        d = Math.max(topNavClearance, (q(`.chrome-top`)?.offsetHeight || 0) + n);
        f = (q(`.hero-role`, za)?.offsetTop || innerHeight * 0.85) - n * .8;
    }
    let maxFontSize = Math.min(innerHeight * 0.58, 480);
    let p = Math.min(c, (f - d) / (l + u), maxFontSize) * 0.72,
        textHeight = (l + u) * p,
        topOffset = d + Math.max(0, ((f - d) - textHeight) / 2),
        m = topOffset + l * p;
    for (let e of [za, Ra]) if (e) { e.style.setProperty(`--wm`, `${p}px`); e.style.setProperty(`--ob`, `${a*p/100}px`); e.style.removeProperty(`--hb`); }
    let h = Ja(Ia) - za.getBoundingClientRect().top,
        g = parseFloat(getComputedStyle(q(`.hero-mark`, za)).bottom);
    for (let e of [za, Ra]) if (e) { e.style.setProperty(`--hb`, `${(g+(h-m)).toFixed(2)}px`); }
    if (Y) {
        let e = q(`.outro`);
        if (e && q(`.outro-dot`)) { e.style.setProperty(`--to-hero`, `0px`); e.style.setProperty(`--to-hero`, `${(Ja(Ia)-Ja(q(`.outro-dot`))).toFixed(2)}px`); }
    }
    $o();
    for (let t of Ca(`.set-title, .statement-big, .clients-big, .d-title, .outro-big`)) {
        let n = parseFloat(getComputedStyle(t).fontSize);
        r.font = `${e.w} ${n}px ${e.fam}`;
        let i = (t.textContent || ``).trim()[0] || `A`;
        t.style.marginLeft = `${Math.min(0,r.measureText(i).actualBoundingBoxLeft)}px`
    }
}

function Ja(e) {
    return e.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(e).top) || 0)
}
var Z = new m(Y ? {
    wrapper: Aa,
    content: ja,
    orientation: `horizontal`,
    gestureOrientation: `both`,
    lerp: X ? 1 : .075,
    wheelMultiplier: 2.2,
    smoothWheel: !0,
    infinite: !1,
    syncTouch: !0,
    syncTouchLerp: X ? 1 : .08,
    virtualScroll: e => {
        let t = e.event;
        return `touches` in t && t.touches.length > 1 ? !1 : (t.type.startsWith(`touch`) && Math.abs(e.deltaY) > Math.abs(e.deltaX) && (e.deltaY *= 1.5), !0)
    }
} : {
    lerp: X ? 1 : .1,
    smoothWheel: !X,
    allowNestedScroll: !0
});
// Z.stop() removed so Lenis runs synchronously with GSAP ticker (Ai.ticker.add)
var Ya = () => Y ? ja.scrollWidth - innerWidth : (Ra ? Ra.offsetTop : (ja ? ja.scrollHeight - innerHeight : 0)),
    Xa = q(`.develop-canvas`),
    Q = oa.create(Xa);
Q && (Q.vertical = !Y);
var Za = !1,
    Qa = Q ? null : sa(!Y, () => Za);
Q && (Q.onLost = () => {
    Qa = sa(!Y, () => Za), as = 1
});
var $a = new ua;
$a.enabled = !X, $a.vertical = !Y, Q && (Q.pose = e => $a.poseOf(e));
var eo = new pa,
    to = q(`.cursor-note`);
eo.trail = false;
var no = !1,
    ro = q(`.ct-sound`),
    io = () => {
        ro && (ro.textContent = va.on ? `Sound on` : `Sound off`, ro.setAttribute(`aria-pressed`, String(va.on)));
    };
io(), ro.addEventListener(`click`, e => {
    e.stopPropagation(), va.on = !va.on, io(), va.on && Sa(.6)
});
var ao = !1,
    oo = 0;
Y && (addEventListener(`pointermove`, e => {
    e.pointerType === `mouse` && !e.buttons && (e.movementX || e.movementY) && J.classList.add(`is-pointing`)
}, {
    passive: !0
}), addEventListener(`wheel`, () => J.classList.contains(`is-pointing`) && J.classList.remove(`is-pointing`), {
    passive: !0
})), addEventListener(`pointerdown`, () => ao = !1, !0), addEventListener(`pointerdown`, xa, {
    once: !0,
    capture: !0
}), addEventListener(`click`, e => {
    if (ao) {
        ao = !1;
        return
    }
    if (e.detail === 0 || e.target.closest(`input,textarea,select,label,button,.modal,.index,.chrome-top`)) return;
    let t = !!e.target.closest(`a`),
        n = performance.now(),
        r = n - oo < 140;
    oo = n, Sa(r ? .3 : t ? 1 : .8), X || eo.ring(e.clientX, e.clientY, r ? .4 : t ? 1 : .8), $a.blast(e.clientX, e.clientY, r ? .35 : t ? 1 : .85)
}, !0);
var so = Ca(`video[data-sound]`).map(e => ({
        v: e,
        vol: 0,
        gain: +(e.dataset.gain || 1),
        bleed: !!e.closest(`.is-bleed`)
    })),
    co = 0;

function lo(e) {
    let t = va.on && !Oa && navigator.userActivation ?.hasBeenActive === !0 && document.visibilityState === `visible`,
        n = null,
        r = 0,
        i = innerWidth,
        a = innerHeight;
    for (let e of so) {
        let t = e.v.getBoundingClientRect(),
            o = Y ? (t.left + t.width / 2 - i / 2) / (i * .55) : (t.top + t.height / 2 - a / 2) / (a * .55),
            s = 1 - Math.min(1, Math.max(0, Math.abs(o) - .08) / .75);
        s = s * s * (3 - 2 * s), e.p = s, s > r && (r = s, n = e)
    }
    for (let r of so) {
        let i = r.bleed ? co ** .7 : r.p,
            a = t && (r === n || r.bleed) && !r.v.paused && !J.classList.contains(`is-modal`) ? .9 * r.gain * i : 0;
        if (r.vol += (a - r.vol) * e(a > r.vol ? .06 : .12), r.vol < .01) {
            r.v.muted || (r.v.muted = !0);
            continue
        }
        r.v.muted && (r.v.muted = !1), r.v.volume = Math.min(1, r.vol)
    }
}
var uo = new IntersectionObserver(e => e.forEach(e => {
        e.isIntersecting && (e.target.classList.add(`is-in`), uo.unobserve(e.target))
    }), {
        root: Y ? Aa : null,
        rootMargin: Y ? `0px -18% 0px 0px` : `0px 0px -14% 0px`,
        threshold: 0
    }),
    fo = () => Ca(`.statement, .set-head, .disciplines li, .clients, .outro`);

function po() {
    J.classList.add(`is-rearm`);
    let e = innerWidth,
        t = innerHeight;
    for (let n of fo()) {
        if (!n.classList.contains(`is-in`)) continue;
        let r = n.getBoundingClientRect();
        r.right > 0 && r.left < e && r.bottom > 0 && r.top < t || (n.classList.remove(`is-in`), uo.observe(n))
    }
    requestAnimationFrame(() => requestAnimationFrame(() => J.classList.remove(`is-rearm`)))
}
var mo = q(`.ix-films`),
    ho = () => {
        try {
            let e = localStorage.getItem(`gray.films`);
            return e ? e === `off` : X
        } catch {
            return X
        }
    },
    go = () => {
        let e = ho();
        Za = e, Q && (Q.paused = e), mo && (mo.textContent = e ? `Play films` : `Pause films`, mo.setAttribute(`aria-pressed`, String(e)), e && Ca(`video`).forEach(e => e.pause()));
    };
go(), mo.addEventListener(`click`, () => {
    try {
        localStorage.setItem(`gray.films`, ho() ? `on` : `off`)
    } catch {}
    go()
});
var _o = q(`#index`),
    vo = q(`.ct-index`),
    yo = null;

function bo(e) {
    e && (yo = document.activeElement), _o.hidden = !e, _o.classList.toggle(`is-open`, e), J.classList.toggle(`is-index`, e), vo.setAttribute(`aria-expanded`, String(e)), vo && (vo.textContent = e ? `Close` : `Index`), Aa.inert = e, q(`.rail`).inert = e, e ? Z.stop() : Z.start(), e ? setTimeout(() => q(`a`, _o) ?.focus({
        preventScroll: !0
    }), 50) : yo ?.focus({
        preventScroll: !0
    })
}
vo.addEventListener(`click`, () => bo(!_o.classList.contains(`is-open`))), q(`.ix-close`, _o).addEventListener(`click`, () => bo(!1)), addEventListener(`keydown`, e => {
    e.key === `Escape` && !_o.hidden && bo(!1)
}), Ca(`.index-list li`).forEach((e, t) => e.style.setProperty(`--n`, String(t))), document.addEventListener(`click`, e => {
    let t = e.target.closest(`[data-goto]`);
    if (!t) return;
    e.preventDefault();
    let n = t.dataset.goto,
        r = () => {
            let e = document.getElementById(n);
            e && (Z.scrollTo(n === `top` ? 0 : e, {
                duration: 1.8,
                easing: e => 1 - (1 - e) ** 4
            }), history.replaceState(null, ``, n === `top` ? location.pathname : `#${n}`))
        };
    _o.hidden ? r() : (bo(!1), setTimeout(r, 120))
});
var xo = q(`#contact-modal`),
    So = q(`.modal-form`, xo),
    Co = q(`.modal-status`, xo),
    wo = q(`.modal-send`, xo),
    To = null;

function Eo(e) {
    e && (To = document.activeElement), xo.hidden = !e, J.classList.toggle(`is-modal`, e);
    for (let t of [Aa, q(`.chrome-top`), q(`.rail`), _o]) t.inert = e;
    e ? Z.stop() : Z.start(), e ? setTimeout(() => (eo.fine ? q(`input[name="name"]`, xo) : Do).focus({
        preventScroll: !0
    }), 60) : To ?.focus({
        preventScroll: !0
    }), e && Oo === null && ko()
}
var Do = q(`.modal-t`, xo);
Do.tabIndex = -1;
var Oo = null;
async function ko() {
    try {
        let e = await fetch(`/api/contact`);
        Oo = e.ok && (await e.json()).ready === !0
    } catch {
        Oo = !1
    }
    Oo || (wo.firstChild.textContent = `Open in mail`)
}
var Ao = e => `mailto:${Mo.dataset.email}?subject=${encodeURIComponent(`Hello from ${e.name}`)}&body=${encodeURIComponent(`${e.message}\n\n${e.name}\n${e.email}`)}`,
    jo = e => {
        Co.innerHTML = ``, Co.append(`Your mail app should open with this filled in. If it doesn’t, write to `, Object.assign(document.createElement(`a`), {
            href: Ao(e),
            textContent: Mo.dataset.email
        }), `.`)
    };
document.addEventListener(`click`, e => {
    e.target.closest(`[data-contact]`) && (e.preventDefault(), _o.hidden || bo(!1), Eo(!0))
}), Ca(`[data-close]`, xo).forEach(e => e.addEventListener(`click`, () => Eo(!1))), addEventListener(`keydown`, e => {
    e.key === `Escape` && !xo.hidden && Eo(!1)
});
var Mo = q(`.modal-copy`, xo);
Mo.addEventListener(`click`, async () => {
    let e = q(`span`, Mo);
    try {
        await navigator.clipboard.writeText(Mo.dataset.email), e.textContent = `Copied`, Co.textContent = `Email address copied.`
    } catch {
        e.textContent = `Select to copy`
    }
    setTimeout(() => e.textContent = `Copy`, 1800)
});
var No = [{
        name: `name`,
        ok: e => !!e.trim(),
        why: `Your name, please`
    }, {
        name: `email`,
        ok: e => /^\S+@\S+\.\S+$/.test(e),
        why: `An email I can reply to`
    }, {
        name: `message`,
        ok: e => !!e.trim(),
        why: `A line about the project`
    }].map(e => {
        let t = q(`[name="${e.name}"]`, So),
            n = q(`span`, t.closest(`label`)),
            r = n.innerHTML;
        return t.addEventListener(`input`, () => {
            t.getAttribute(`aria-invalid`) === `true` && e.ok(t.value) && (t.removeAttribute(`aria-invalid`), n.innerHTML = r)
        }), { ...e,
            input: t,
            label: n,
            text: r
        }
    }),
    Po = !1;
So.addEventListener(`submit`, async e => {
    if (e.preventDefault(), Po) return;
    let t = Object.fromEntries(new FormData(So)),
        n = No.filter(e => !e.ok(t[e.name] || ``));
    for (let e of No) n.includes(e) ? (e.input.setAttribute(`aria-invalid`, `true`), e.label.textContent = e.why) : (e.input.removeAttribute(`aria-invalid`), e.label.innerHTML = e.text);
    if (n.length) {
        Co.textContent = ``, n[0].input.focus();
        return
    }
    if (!Oo) {
        location.href = Ao(t), jo(t);
        return
    }
    Po = !0, wo.setAttribute(`aria-disabled`, `true`), Co.classList.remove(`is-ok`), Co.textContent = `Sending…`;
    try {
        let e = await fetch(`/api/contact`, {
            method: `POST`,
            headers: {
                "content-type": `application/json`
            },
            body: JSON.stringify(t)
        });
        if (!e.ok) throw Error(String(e.status));
        Co.textContent = `Sent. Talk soon.`, Co.classList.add(`is-ok`), So.reset()
    } catch {
        Co.innerHTML = ``, Co.append(`That didn’t send. `, Object.assign(document.createElement(`a`), {
            href: Ao(t),
            textContent: `Open it in your mail app`
        }), ` instead.`)
    } finally {
        Po = !1, wo.removeAttribute(`aria-disabled`)
    }
});
var Fo = Object.assign(document.createElement(`p`), {
    className: `sr`
});
if (Fo.setAttribute(`aria-live`, `polite`), document.body.append(Fo), document.addEventListener(`click`, async e => {
        let t = e.target.closest(`[data-copy]`);
        if (!t) return;
        e.preventDefault();
        let n = t.textContent;
        try {
            await navigator.clipboard.writeText(Mo.dataset.email), t.textContent = `Copied`, Fo.textContent = `Email address copied.`
        } catch {
            location.href = t.href;
            return
        }
        setTimeout(() => t.textContent = n, 1800)
    }), Y && addEventListener(`keydown`, e => {
        if (!_o.hidden || !xo.hidden || e.target.closest ?.(`input,textarea`) || (e.key === ` ` || e.key === `Enter`) && e.target.closest ?.(`a,button`)) return;
        if (e.key === `Home` || e.key === `End`) {
            e.preventDefault(), Z.scrollTo(e.key === `Home` ? 0 : q(`.outro`).offsetLeft, {
                duration: 1.6,
                easing: e => 1 - (1 - e) ** 4
            });
            return
        }
        let t = {
            ArrowRight: .45,
            ArrowDown: .45,
            PageDown: .9,
            " ": .9,
            ArrowLeft: -.45,
            ArrowUp: -.45,
            PageUp: -.9
        }[e.key];
        if (t === void 0) return;
        e.preventDefault();
        let n = innerWidth * t * (e.shiftKey && e.key === ` ` ? -1 : 1);
        if (Yo) {
            let e = Z.scroll,
                t = [Yo.offsetLeft + $.uA + $.G, Yo.offsetLeft + Yo.offsetWidth];
            for (let r of n > 0 ? t : [...t].reverse())
                if (n > 0 ? e < r - 4 && e + n > r + 4 : e > r + 4 && e + n < r - 4) {
                    n = r - e;
                    break
                }
        }
        Z.scrollTo(Z.targetScroll + n, {
            duration: .9,
            easing: e => 1 - (1 - e) ** 3
        })
    }), Y) {
    let e = !1,
        t = !1,
        n = 0,
        r = 0,
        i = 0,
        a = 0,
        o = 0;
    Aa.addEventListener(`pointerdown`, s => {
        s.pointerType !== `mouse` || s.button !== 0 || s.target.closest(`a,button`) || (e = !0, t = !1, no = !0, n = i = s.clientX, r = Z.animatedScroll, a = 0, o = performance.now())
    }), addEventListener(`pointermove`, s => {
        if (!e) return;
        let c = s.clientX - n;
        if (Math.abs(c) > 4 && !t && (t = !0, no = !0, J.classList.add(`is-dragging`)), !t) return;
        let l = performance.now();
        a = a * .6 + (s.clientX - i) / Math.max(1, l - o) * .4, i = s.clientX, o = l, Z.scrollTo(r - c, {
            immediate: !0
        })
    }), addEventListener(`pointerup`, () => {
        e && (performance.now() - o > 60 && (a = 0), e = !1, no = !1, J.classList.remove(`is-dragging`), t && (ao = !0), t && Z.scrollTo(Z.animatedScroll - a * 1e3 * .35, {
            duration: 1.05,
            easing: e => 1 - (1 - e) ** 3
        }))
    })
}
Y && Aa.addEventListener(`focusin`, e => {
    let t = e.target;
    if (!t.matches(`:focus-visible`)) return;
    let n = t.closest(`.panel`);
    if (!n) return;
    let r = t.closest(`.plate`),
        i = r ? n.offsetLeft + r.offsetLeft + r.offsetWidth / 2 - innerWidth / 2 : n.offsetLeft;
    Aa.scrollLeft = Z.scroll, Z.scrollTo(i, X ? {
        immediate: !0
    } : {
        duration: .9,
        easing: e => 1 - (1 - e) ** 3
    })
});
var Io = [];

function Lo() {
    if (!Y) return;
    Io.forEach(e => e.el.remove()), Io.length = 0;
    let e = Math.max(1, Ya());
    for (let t of Ca(`.set`)) {
        let n = document.createElement(`i`);
        n.className = `rail-tick`;
        let r = t.nextElementSibling,
            i = r ?.classList.contains(`bleed`) ? r : t,
            a = t.offsetLeft / e,
            o = (i.offsetLeft + i.offsetWidth) / e;
        n.style.left = `${(a*100).toFixed(3)}%`, Na.appendChild(n), Io.push({
            el: n,
            at: a,
            end: o
        })
    }
}
var Ro = {
        x: 0,
        y: 0,
        s: 10,
        w: 1
    },
    zo = 0,
    Bo = 900,
    Vo = 900,
    Ho = ``,
    Uo = 0,
    Wo = 0,
    Go = q(`.chrome-top`);

function Ko(e) {
    let t = e.getBoundingClientRect();
    return {
        x: t.left + t.width / 2,
        y: t.top + t.height / 2,
        s: t.width
    }
}

function qo(e) {
    let t = innerWidth,
        n = innerHeight,
        r = Na.getBoundingClientRect(),
        i = {
            x: r.left + e * r.width,
            y: r.top + .5,
            s: 9
        },
        a = Ko(Ia),
        o = Ko(La),
        s = (Y ? Math.abs(o.x - t * .5) < Math.abs(a.x - t * .5) : Math.abs(o.y - n * .5) < Math.abs(a.y - n * .5)) ? o : a,
        c = (s === o ? Ra : q(`.hero`)).getBoundingClientRect(),
        l = wa((Y ? Math.abs(c.left) / t : Math.abs(c.top) / n) / .42),
        u = Ea(wa(l * 1.8)),
        d = Ea(wa((l - .35) / .65)),
        f = Ta(s.x, i.x, d),
        p = Ta(s.y, i.y, u),
        m = Ta(s.s, i.s, u);
    Ro.w > 0 && (f = Ta(f, Ro.x, Ro.w), p = Ta(p, Ro.y, Ro.w), m = Ta(m, Ro.s, Ro.w)), Ma.style.transform = `translate3d(${f.toFixed(2)}px, ${p.toFixed(2)}px, 0)`, Ma.style.setProperty(`--ps`, `${m.toFixed(2)}px`), Jo.x = f, Jo.y = p, Jo.s = m
}
var Jo = {
        x: 0,
        y: 0,
        s: 0
    },
    Yo = document.querySelector(`.bleed`),
    Xo = Yo ?.querySelector(`.is-bleed`) ?? null,
    Zo = Yo ?.querySelector(`.bleed-stage`) ?? null,
    $ = {
        w0: 0,
        h0: 0,
        x0: 0,
        y0: 0,
        uA: 0,
        G: 1,
        hold: 0,
        uE: 0,
        key: ``,
        k: -1
    },
    Qo = 1.06;

function $o() {
    if (!Yo || !Xo) return;
    let e = innerWidth,
        t = innerHeight,
        n = q(`.plate:not(.is-bleed)`).getBoundingClientRect().height;
    if (Y) $.w0 = n * 16 / 9, $.h0 = n, $.x0 = 0, $.y0 = (t - $.h0) / 2, $.uA = -(e - $.w0) / 2, $.G = 1.5 * (e * Qo - $.w0), $.hold = X ? 0 : 1 * e, $.uE = $.uA + $.G + $.hold, Yo.style.setProperty(`--bleed-len`, `${Math.round(X?e:e+$.uE)}px`);
    else {
        let n = e * .05,
            r = q(`.chrome-top`).offsetHeight;
        $.w0 = Math.min(e - 2 * n, (t - 2 * r) * 16 / 9), $.h0 = $.w0 * 9 / 16, $.x0 = (e - $.w0) / 2, $.y0 = e * .1, $.uA = 0, $.G = .55 * t, $.hold = X ? 0 : 1 * t, $.uE = $.G + $.hold, Yo.style.setProperty(`--bleed-len`, `${Math.round(Zo.offsetHeight+(X?0:$.uE))}px`)
    }
    $.key = ``, $.k = -1
}

function es() {
    if (!Yo || !Xo || !Zo) return null;
    let e = Yo.getBoundingClientRect(),
        t = innerWidth,
        n = innerHeight,
        r, i, a, o, s;
    if (Y) {
        let c = -e.left;
        if (c < $.uA || X) s = 0, a = $.w0, o = $.h0, r = e.left, i = $.y0;
        else if (c < $.uE) {
            s = 1 - (1 - wa((c - $.uA) / $.G)) ** 3;
            let e = 1 + .05 * wa((c - $.uA - $.G) / $.hold);
            a = Ta($.w0, t * Qo, s) * e, o = Ta($.h0, n * Qo, s) * e, r = (t - a) / 2, i = (n - o) / 2
        } else s = 1, a = t * Qo * 1.05, o = n * Qo * 1.05, r = (t - a) / 2 - (c - $.uE), i = (n - o) / 2
    } else {
        let c = -e.top,
            l = wa(c / $.G);
        s = X || c <= 0 ? 0 : 1 - (1 - l) ** 2;
        let u = t / n < 16 / 9 ? t : n * 16 / 9,
            d = u * 9 / 16;
        a = Ta($.w0, u, s), o = Ta($.h0, d, s);
        let f = Zo.getBoundingClientRect();
        r = Ta($.x0, (t - u) / 2, s), i = f.top + Ta($.y0, (n - d) / 2, s)
    }
    let c = Zo.getBoundingClientRect(),
        l = `${r.toFixed(1)}|${i.toFixed(1)}|${a.toFixed(1)}|${o.toFixed(1)}`;
    l !== $.key && ($.key = l, Object.assign(Xo.style, {
        width: `${a}px`,
        height: `${o}px`,
        left: `${r-c.left}px`,
        top: `${i-c.top}px`
    })), !Y && s !== $.k && Zo.style.setProperty(`--k`, Math.min(1, s * 1.8).toFixed(3)), $.k = s;
    let u = Math.max(0, Math.min(r + a, t) - Math.max(r, 0)) * Math.max(0, Math.min(i + o, n) - Math.max(i, 0)),
        d = u / (t * n);
    if (!Y) {
        let t = -e.top >= 0 && d > .1 && e.bottom > n * .5;
        t !== J.classList.contains(`is-cinema`) && J.classList.toggle(`is-cinema`, t)
    }
    return {
        x: r,
        y: i,
        w: a,
        h: o,
        on: s > 0 && u > 0,
        cover: d
    }
}
var ts = Y ? [q(`.ct-role`), ...Ca(`.ct-nav > *`), q(`.rail`)] : [],
    ns = [],
    rs = !1;

function is(e) {
    if (!Y) return;
    let t = !!e && e.on;
    if (!t && !rs) return;
    rs = t, ns.length || (ns = ts.map(e => e.getBoundingClientRect()));
    let n = (n, r, i, a) => t && n >= e.x + 2 && i <= e.x + e.w - 2 && r >= e.y + 2 && a <= e.y + e.h - 2;
    ts.forEach((e, t) => {
        let r = ns[t];
        e.classList.toggle(`on-film`, n(r.left, r.top, r.right, r.bottom))
    });
    let r = Jo.s / 2;
    Ma.classList.toggle(`on-film`, n(Jo.x - r, Jo.y - r, Jo.x + r, Jo.y + r))
}
addEventListener(`resize`, () => {
    ns = []
});
var as = 0;
Ai.ticker.lagSmoothing(0), Ai.ticker.add(e => {
    Z.raf(e * 1e3);
    let t = Math.max(1, Ya()),
        n = wa((Y ? Z.scroll : window.scrollY) / t),
        r = Y ? Z.scroll : window.scrollY;
    Math.abs(r - Uo) > t / 2 && (po(), Wo = 4, zo = 0), Uo = r;
    let i = Ai.ticker.deltaRatio(),
        a = e => 1 - (1 - e) ** i,
        o = Wo > 0 ? (Wo--, 0) : Math.abs(Z.velocity || 0) / Math.max(.25, i);
    zo = Ta(zo, o, a(.12));
    let s = X ? Ka : wa(Ka - zo * 9, Math.max(300, Ka - 420), Ka);
    Bo = Ta(Bo, s, a(.14)), Math.round(Bo) !== Vo && (Vo = Math.round(Bo), Ua.forEach(e => e.style.setProperty(`--vw8`, String(Vo))));
    let c = es();
    co = c ? c.cover : 0, qo(n), is(c), lo(a);
    for (let e of Io) e.el.classList.toggle(`is-on`, n >= e.at - .002 && n < e.end - .002); {
        let e = q(`.hero`).getBoundingClientRect(),
            t = Ra.getBoundingClientRect(),
            n = Y ? Math.min(Math.abs(e.left), Math.abs(t.left)) / innerWidth : Math.min(Math.abs(e.top), Math.abs(t.top)) / innerHeight,
            r = Math.max(0, 1 - n / .35).toFixed(3);
        r !== Ho && (Ho = r, Go.style.setProperty(`--role`, r))
    }
    if (!Y && !J.classList.contains(`is-loading`)) {
        let e = Math.min(Ra.offsetTop, document.documentElement.scrollHeight - innerHeight) - 1;
        window.scrollY >= e && window.scrollTo(0, Math.max(0, window.scrollY - Ra.offsetTop))
    }
    if ($a.step(Y ? Z.animatedScroll : window.scrollY, Ai.ticker.deltaRatio() / 60), Q && !Q.lost ? (Q.wantSample = eo.tool === `drop`, Q.render(0, as, i, o)) : Qa(), eo.fine) {
        let e = document.elementFromPoint(eo.x, eo.y),
            t = e ?.closest(`input,textarea`) ? `none` : no ? `hand` : e ?.closest(`a,button,[data-goto],[data-contact],[data-close]`) ? `add` : Q ?.hover ? `drop` : `pen`;
        eo.set(t), t === `drop` && Q && eo.setSample(Q.sample);
        let n = va.on && co > .3 && navigator.userActivation ?.hasBeenActive === !1 ? `Click for sound` : ``;
        to.textContent !== n && (to.textContent = n)
    }
    eo.draw()
});
var os = 0;
[`pointerdown`, `wheel`, `keydown`, `touchstart`].forEach(e => addEventListener(e, () => os = performance.now(), {
    passive: !0,
    capture: !0
})), addEventListener(`scroll`, () => os = performance.now(), {
    passive: !0
});

function ss(e = 0) {
    !va.on || e > 40 || (window.requestIdleCallback ?? (e => setTimeout(e, 200)))(() => {
        if (performance.now() - os < 600 || Z.isScrolling || Math.abs(Z.velocity) > .01) return setTimeout(() => ss(e + 1), 500);
        ba()
    }, {
        timeout: 3e3
    })
}
async function cs() {
    let e = performance.now(),
        t = q(`.set .develop video`),
        n = t ? new Promise(e => {
            if (t.readyState >= 3) return e(0);
            t.addEventListener(`canplay`, e, {
                once: !0
            }), t.preload = `auto`, t.networkState !== HTMLMediaElement.NETWORK_LOADING && t.load()
        }) : Promise.resolve(),
        r = null;
    try {
        let e = sessionStorage.getItem(`gray.at`);
        e !== null && (r = +e, sessionStorage.removeItem(`gray.at`))
    } catch {} {
        let e = Ga();
        await document.fonts.load(`${e.w} 100px ${e.fam}`).catch(() => {})
    }
    qa(), Lo(), document.fonts.addEventListener(`loadingdone`, qa);
    let i = 0,
        a = innerWidth;
    addEventListener(`resize`, () => {
        (Y || innerWidth !== a) && (a = innerWidth, clearTimeout(i), i = window.setTimeout(() => {
            qa(), Lo()
        }, 120))
    }), Ai.set(Ha, {
        yPercent: 104
    });
    let o = Ia.getBoundingClientRect(),
        s = q(`.wm-hero`).getBoundingClientRect().left,
        c = Ja(Ia),
        l = o.width,
        u = o.left + o.width / 2,
        d = s + l / 2;
    Object.assign(Fa.style, {
        left: `${s}px`,
        top: `${c-1}px`,
        width: `${u-s}px`
    });
    let [f, p] = Ca(`.ld-anchor`), m = q(`.ld-handle`);
    Object.assign(f.style, {
        left: `${s}px`,
        top: `${c-.5}px`
    }), Object.assign(p.style, {
        left: `${u}px`,
        top: `${c-.5}px`
    }), Object.assign(m.style, {
        left: `${u}px`,
        top: `${c-.5}px`
    }), Ai.to(f, {
        scale: 1,
        duration: .35,
        ease: `back.out(3)`
    }), Ai.set(Fa, {
        scaleX: 0,
        transformOrigin: `left center`
    }), Ro.x = d, Ro.y = o.top + l / 2, Ro.s = 0, Ro.w = 1, J.classList.add(`is-ready`);
    let h = !sessionStorage.getItem(`gray.seen`);
    sessionStorage.setItem(`gray.seen`, `1`);
    let g = {
            p: 0
        },
        _ = () => {
            Ai.set(Fa, {
                scaleX: g.p
            }), Ro.x = d + (u - d) * g.p
        };
    Ai.to(Ro, {
        s: l,
        duration: .5,
        ease: `back.out(2.2)`
    });
    let v = 1,
        y = [0, .22, .58, .84, 1],
        b = () => {
            v++;
            let e = y.filter(e => e <= v / 2 + .001).pop();
            Ai.to(g, {
                p: Math.max(g.p, e * .9),
                duration: .9,
                ease: `power3.inOut`,
                overwrite: !0,
                onUpdate: _
            })
        };
    b(), v--, await Promise.race([n.then(b), new Promise(t => setTimeout(t, Math.max(0, 1800 - (performance.now() - e))))]), await new Promise(t => setTimeout(t, Math.max(0, (h ? 1100 : 400) - (performance.now() - e)))), performance.mark(`gray:loaded`), Va(), J.classList.add(`reveal`), fo().forEach(e => uo.observe(e));
    let x = Ai.timeline({
        onComplete: () => {
            performance.mark(`gray:intro-done`), J.classList.remove(`is-loading`), J.classList.add(`is-settled`), Z.start(), C(), ss()
        }
    });
    x.to(g, {
        p: 1,
        duration: .5,
        ease: `power3.out`,
        overwrite: !0,
        onUpdate: _
    }).to(p, {
        scale: 1,
        duration: .3,
        ease: `back.out(3)`
    }, `-=0.12`).to(m, {
        scale: `1 1`,
        duration: .38,
        ease: `expo.out`
    }, `<0.06`).to({}, {
        duration: .18
    }).to(Ha, {
        yPercent: 0,
        duration: 1.05,
        stagger: .06,
        ease: `expo.out`
    }).fromTo(Ca(`.wm-hero .ch-m`), {
        clipPath: `inset(-0.2em -0.1em 0.26em -0.1em)`
    }, {
        clipPath: `inset(-0.2em -0.1em 0em -0.1em)`,
        duration: .22,
        stagger: .06,
        ease: `power2.out`
    }, `<0.39`).to(m, {
        scale: `0 1`,
        duration: .4,
        ease: `expo.in`
    }, `<0.01`).to(Fa, {
        scaleX: 0,
        transformOrigin: `right center`,
        duration: .7,
        ease: `expo.inOut`
    }, `-=0.55`).to([f, p], {
        scale: 0,
        duration: .3,
        ease: `power2.in`,
        stagger: .12
    }, `<`).add(() => {
        J.classList.add(`is-arrived`), q(`.hero`).classList.add(`is-in`)
    }, `-=0.3`).to(Ro, {
        w: 0,
        duration: .01
    }).add(() => Ai.to({
        v: 0
    }, {
        v: 1,
        duration: 1.2,
        ease: `power2.out`,
        onUpdate() {
            as = this.targets()[0].v
        }
    })).set(Pa, {
        display: `none`
    }), x.timeScale(h ? 1.2 : 1.8);
    let S = () => x.timeScale(5),
        C = () => [`wheel`, `pointerdown`, `keydown`, `touchstart`].forEach(e => removeEventListener(e, S));
    if ([`wheel`, `pointerdown`, `keydown`, `touchstart`].forEach(e => addEventListener(e, S, {
            passive: !0
        })), X && x.progress(1), r !== null && r > 0 && Ba[r]) {
        x.progress(1);
        let e = Ba[r];
        Y ? Z.scrollTo(e, {
            immediate: !0,
            force: !0
        }) : window.scrollTo(0, e.offsetTop)
    }
    if (location.hash.length > 1) {
        let e = document.getElementById(location.hash.slice(1));
        e && x.add(() => Z.scrollTo(e, {
            immediate: !0
        }), .1)
    }
}
Q || (as = 1), cs();

var hasInitScroll = false;

window.addEventListener('message', function(e) {
  if (e.data && e.data.type === 'SEEK') {
    var p = Math.max(0, Math.min(1, e.data.progress));
    var maxS = Ya ? Ya() : (ja ? (ja.scrollWidth - innerWidth) : 0);
    if (Z && maxS > 0) {
      var target = p * maxS;
      if (!hasInitScroll) {
        hasInitScroll = true;
        Z.scrollTo(target, { immediate: true });
      } else {
        Z.scrollTo(target, { programmatic: false, lerp: 0.08 });
      }
    }
  }
});
window.addEventListener('wheel', function(e) {
  try {
    window.parent.scrollBy({ top: e.deltaY, behavior: 'auto' });
  } catch(err) {}
}, { passive: true });
