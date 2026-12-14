/* Jivadaya bridge for the embedded Emmaus range. Loaded before the page's own scripts.
   - rAF gate: the page's animation loops (gsap/lenis/three) stop while the parent says the section is off screen.
   - forwards wheel / touch scrolling to the parent page (the parent owns the one real scroll position).
   - reports scrolls the page makes by itself (dragging the dial, clicking a year...) so the parent follows. */
(function () {
  if (!window.parent || window.parent === window) return;

  // ---- rAF gate -----------------------------------------------------------------------------
  var nativeRaf = window.requestAnimationFrame.bind(window);
  var nativeCaf = window.cancelAnimationFrame.bind(window);
  var paused = false;
  var pending = new Map();
  var live = new Map();
  var seq = 0;

  function run(id, cb) {
    live.set(id, nativeRaf(function (t) {
      live.delete(id);
      cb(t);
    }));
  }
  window.requestAnimationFrame = function (cb) {
    var id = ++seq;
    if (paused) pending.set(id, cb);
    else run(id, cb);
    return id;
  };
  window.cancelAnimationFrame = function (id) {
    if (pending.delete(id)) return;
    if (live.has(id)) {
      nativeCaf(live.get(id));
      live.delete(id);
    }
  };
  window.__jvSetActive = function (active) {
    if (active === !paused) return;
    paused = !active;
    if (active) {
      var items = Array.from(pending.entries());
      pending.clear();
      items.forEach(function (e) { run(e[0], e[1]); });
    }
  };

  // ---- scroll bridge ------------------------------------------------------------------------
  window.__jvLastSet = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (Math.abs(y - window.__jvLastSet) > 1.5) {
      window.__jvLastSet = y;
      window.parent.postMessage({ type: 'EMMAUS_SCROLL', y: y }, '*');
    }
  }, { passive: true });

  window.addEventListener('wheel', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    var k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    window.parent.postMessage({ type: 'IFRAME_WHEEL', deltaY: e.deltaY * k, deltaX: e.deltaX * k }, '*');
  }, { passive: false, capture: true });

  var touchY = null;
  var touchOnControl = false;
  window.addEventListener('touchstart', function (e) {
    touchY = e.touches[0].clientY;
    touchOnControl = !!(e.target.closest && e.target.closest('.activites__handle, .activites__track, [role="slider"]'));
  }, { passive: true, capture: true });
  window.addEventListener('touchmove', function (e) {
    if (touchY === null || touchOnControl) return;
    var y = e.touches[0].clientY;
    window.parent.postMessage({ type: 'IFRAME_WHEEL', deltaY: touchY - y, deltaX: 0 }, '*');
    touchY = y;
    if (e.cancelable) e.preventDefault();
  }, { passive: false, capture: true });
  window.addEventListener('touchend', function () { touchY = null; }, { passive: true, capture: true });
})();
