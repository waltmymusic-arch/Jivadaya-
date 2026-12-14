var e = e => getComputedStyle(document.documentElement).getPropertyValue(e).trim(),
    t = null;

function n(e) {
    return t || (t = document.createElement(`i`), t.hidden = !0), t.isConnected || document.body.append(t), t.style.transitionDuration = `var(${e})`, (parseFloat(getComputedStyle(t).transitionDuration) || 0) * 1e3
}
export {
    n,
    e as t
};