import {
    n as e,
    t
} from "./client.MmpQoSoH.js?dpl=dpl_21jMJg1M3SVnpfwnXrhZUoKMyCTh";
var n = null;

function r() {
    let e = document.querySelector(`[name="astro-view-transitions-fallback"]`);
    return e ? e.getAttribute(`content`) : `animate`
}

function i(e) {
    return e.dataset.astroReload !== void 0
}
var a = e => e.button && e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey;
(e || r() !== `none`) && (document.addEventListener(`click`, e => {
    let r = e.target;
    if (n = a(e) ? r : null, e.composed && (r = e.composedPath()[0]), r instanceof Element && (r = r.closest(`a, area`)), !(r instanceof HTMLAnchorElement) && !(r instanceof SVGAElement) && !(r instanceof HTMLAreaElement)) return;
    let o = r instanceof HTMLElement ? r.target : r.target.baseVal,
        s = r instanceof HTMLElement ? r.href : r.href.baseVal,
        c = new URL(s, location.href).origin;
    i(r) || r.hasAttribute(`download`) || !r.href || o && o !== `_self` || c !== location.origin || n || e.defaultPrevented || (e.preventDefault(), t(s, {
        history: r.dataset.astroHistory === `replace` ? `replace` : `auto`,
        sourceElement: r
    }))
}), document.addEventListener(`submit`, e => {
    let r = e.target,
        a = e.submitter,
        o = a && a === n;
    if (n = null, r.tagName !== `FORM` || e.defaultPrevented || i(r) || o) return;
    let s = r,
        c = new FormData(s, a),
        l = typeof s.action == `string` ? s.action : s.getAttribute(`action`),
        u = typeof s.method == `string` ? s.method : s.getAttribute(`method`),
        d = a ? .getAttribute(`formaction`) ? ? l ? ? location.pathname,
        f = a ? .getAttribute(`formmethod`) ? ? u ? ? `get`;
    if (f === `dialog` || location.origin !== new URL(d, location.href).origin) return;
    let p = {
        sourceElement: a ? ? s
    };
    if (f === `get`) {
        let e = new URLSearchParams(c),
            t = new URL(d);
        t.search = e.toString(), d = t.toString()
    } else p.formData = c;
    e.preventDefault(), t(d, p)
}));