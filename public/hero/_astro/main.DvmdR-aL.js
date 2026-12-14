var e = ``;
gsap.registerPlugin(ScrollTrigger, CustomEase);
var t = {
        "index.html": `/socle/logotype/icone`,
        "typographie.html": `/socle/typographie`,
        "couleurs.html": `/socle/couleurs`,
        "iconographie.html": `/socle/iconographie`,
        "generosite.html": `/offres/generosite`,
        "sport.html": `/offres/sport`,
        "culture.html": `/offres/culture`
    },
    n = e => t[e.split(`/`).pop().split(/[?#]/)[0]] || `/`,
    r = e => {
        location.assign(n(e))
    },
    i = matchMedia(`(hover: none)`).matches;
gsap.config({
    force3D: !i || `auto`
}), history.scrollRestoration = `manual`, scrollTo(0, 0), addEventListener(`beforeunload`, () => {
    ho(), scrollTo(0, 0), document.documentElement.classList.remove(`is-ready`)
}), addEventListener(`pageshow`, e => {
    if (e.persisted) {
        try {
            sessionStorage.setItem(`ha-intro-retour`, `1`)
        } catch {}
        location.reload()
    }
}), addEventListener(`pagehide`, () => document.documentElement.classList.remove(`is-ready`));
var a = {
    variant: `pixels`,
    ease: `premium`,
    easeRev: 2,
    scrub: .8,
    snap: !0,
    hover: `flip3d`,
    sortie: `rabat`,
    sortieRev: 5,
    click: `ouverture`,
    logoMode: `separes`,
    logoRev: 2,
    logoEnd: `fondu`,
    logoShape: `exact`,
    eases: {},
    perso: `0.625, 0.05, 0, 1`,
    palTap: .69,
    palRev: 3,
    palFlip: 1.1,
    palHold: 1.1
};
CustomEase.create(`ha-sig`, `0.625, 0.05, 0, 1`), CustomEase.create(`ha-out`, `0.19, 1, 0.22, 1`);
var o = {
        premium: {
            main: `ha-sig`,
            move: `ha-sig`,
            pop: `ha-out`,
            rise: `ha-out`,
            hoverOut: `power3.in`,
            hoverIn: `ha-out`,
            hoverSlide: `ha-out`,
            drift: `sine.out`,
            flip: `power3.inOut`,
            soft: `power3.out`
        },
        doux: {
            main: `power3.inOut`,
            move: `power4.inOut`,
            pop: `back.out(1.4)`,
            rise: `power3.out`,
            hoverOut: `power2.in`,
            hoverIn: `back.out(1.6)`,
            hoverSlide: `expo.out`,
            drift: `power2.out`,
            flip: `power3.inOut`,
            soft: `power2.out`
        },
        nerveux: {
            main: `expo.inOut`,
            move: `expo.inOut`,
            pop: `back.out(2.2)`,
            rise: `expo.out`,
            hoverOut: `power3.in`,
            hoverIn: `back.out(2.2)`,
            hoverSlide: `expo.out`,
            drift: `power3.out`,
            flip: `expo.inOut`,
            soft: `expo.out`
        },
        lineaire: {
            main: `none`,
            move: `none`,
            pop: `none`,
            rise: `none`,
            hoverOut: `none`,
            hoverIn: `none`,
            hoverSlide: `none`,
            drift: `none`,
            flip: `none`,
            soft: `none`
        }
    },
    s = [{
        group: `Intro jouée`,
        key: `introPop`,
        role: `pop`,
        label: `Carré qui naît de son coin`
    }, {
        group: `Intro jouée`,
        key: `introOpen`,
        role: `main`,
        label: `Bloc qui s'étire (→ 01)`
    }, {
        group: `01 → 02`,
        key: `blockRise`,
        role: `main`,
        label: `Rabat : le bloc remonte en bandeau`
    }, {
        group: `01 → 02`,
        key: `letters`,
        role: `soft`,
        label: `Arrivée des lettres Jivadaya (avec le bandeau)`
    }, {
        group: `01 → 02`,
        key: `blockShrink`,
        role: `main`,
        label: `Ancien : bloc qui se rétracte`
    }, {
        group: `01 → 02`,
        key: `flipRight`,
        role: `flip`,
        label: `Ancien : retournement vers la droite`
    }, {
        group: `02 → 03`,
        key: `flipDown`,
        role: `flip`,
        label: `Le carré se rabat / se retourne vers le bas`
    }, {
        group: `02 → 03`,
        key: `blockLay`,
        role: `main`,
        label: `Ancien : bloc qui se couche`
    }, {
        group: `02 → 03`,
        key: `blockGrow`,
        role: `main`,
        label: `Ancien : bloc qui s'étend`
    }, {
        group: `02 → 03`,
        key: `holeSquare`,
        role: `move`,
        label: `Ancien : encoche qui suit le carré`
    }, {
        group: `03 → 04`,
        key: `gridFlip`,
        role: `hoverIn`,
        label: `Flip : la case d'accueil arrive`
    }, {
        group: `03 → 04`,
        key: `gridPixels`,
        role: `rise`,
        label: `Pixels : cases qui s'ouvrent`
    }, {
        group: `03 → 04`,
        key: `gridIris`,
        role: `move`,
        label: `Iris : fenêtre qui s'ouvre`
    }, {
        group: `03 → 04`,
        key: `cardOut`,
        role: `hoverOut`,
        label: `Flip : la tranche de 03 part`
    }, {
        group: `04 → 05`,
        key: `gridZoom`,
        role: `main`,
        label: `Dézoom : la grille recule`
    }, {
        group: `04 → 05`,
        key: `logoForm`,
        role: `main`,
        label: `Fin du dézoom : les cases se morphent en logo`
    }, {
        group: `04 → sous-marque`,
        key: `brandGrow`,
        role: `main`,
        label: `Clic picto : la case devient le bloc (picto qui glisse)`
    }, {
        group: `04 → sous-marque`,
        key: `brandTitle`,
        role: `rise`,
        label: `Clic picto : le titre monte`
    }, {
        group: `04 → sous-marque`,
        key: `brandOut`,
        role: `hoverOut`,
        label: `Clic picto : la case d'accueil part`
    }, {
        group: `04 → sous-marque`,
        key: `brandIn`,
        role: `hoverIn`,
        label: `Clic picto : la case de la sous-marque arrive`
    }, {
        group: `04 · survol`,
        key: `hoverOut`,
        role: `hoverOut`,
        label: `Flip 3D : ancienne face part`
    }, {
        group: `04 · survol`,
        key: `hoverIn`,
        role: `hoverIn`,
        label: `Flip 3D : nouvelle face arrive`
    }, {
        group: `04 · survol`,
        key: `hoverSlide`,
        role: `hoverSlide`,
        label: `Glisse`
    }, {
        group: `04 → 05 · clic`,
        key: `chOpen`,
        role: `move`,
        label: `Case qui se déploie / visuel`
    }, {
        group: `04 → 05 · clic`,
        key: `chRecede`,
        role: `main`,
        label: `Grille qui recule`
    }, {
        group: `04 → 05 · clic`,
        key: `chWave`,
        role: `rise`,
        label: `Onde : cases qui se retournent`
    }, {
        group: `04 → 05 · clic`,
        key: `chTitle`,
        role: `rise`,
        label: `Titre lettre par lettre`
    }, {
        group: `04 → 05 · clic`,
        key: `chPop`,
        role: `pop`,
        label: `Bouton retour`
    }, {
        group: `04 → 05 · clic`,
        key: `chPhoto`,
        role: `drift`,
        label: `Zoom lent de la photo`
    }],
    c = {};
(window.HA_EASINGS || []).forEach(e => {
    let t = e.id.slice(5);
    e.curve && (t = `ha-${e.id.replace(/[^a-z0-9]+/gi,`-`)}`, CustomEase.create(t, Array.isArray(e.curve) ? e.curve.join(`,`) : e.curve)), c[e.id] = { ...e,
        name: t
    }
});

function l(e) {
    try {
        return CustomEase.create(`ha-perso`, e.trim()), gsap.parseEase(`ha-perso`)(.5), !0
    } catch {
        return !1
    }
}
l(a.perso) || l(a.perso = `0.625, 0.05, 0, 1`);

function u(e) {
    return e === `perso` ? `ha-perso` : e.startsWith(`raw:`) ? e.slice(4) : c[e] ? c[e].name : null
}

function d() {
    if (o[a.ease]) return o[a.ease];
    let e = u(a.ease) || `power3.inOut`;
    return Object.fromEntries(Object.keys(o.doux).map(t => [t, e]))
}
var f = Object.fromEntries(s.map(e => [e.key, e.role]));

function p(e) {
    let t = a.eases && a.eases[e];
    return t && u(t) || d()[f[e]]
}
var m = e => 24 + e * 174.25,
    h = e => 24 + e * 180.5,
    g = 172.25,
    _ = 178.5,
    v = 1,
    y = 5,
    b = h(3) - 2 - 24,
    x = {
        rabat: {
            block: {
                s1: [24, 24, 1392, 720],
                s2: [24, 24, 1392, 720],
                s3: [24, 24, 1392, 720]
            },
            hole: {
                s2: [m(y), h(v)],
                s3: [m(y), h(v)]
            },
            square: {
                s1: [m(y), h(v)],
                s2: [m(y), h(v)],
                s3: [m(y), h(v)]
            }
        },
        flip: {
            block: {
                s1: [24, 24, 1392, 720],
                s2: [24, 24, m(y) - 2 - 24, 720],
                s3: [24, 24, 1392, b]
            },
            hole: {
                s2: [m(4), h(2)],
                s3: [m(y), h(2)]
            },
            square: {
                s1: [m(4), h(2)],
                s2: [m(y), h(2)],
                s3: [m(y), h(3)]
            }
        }
    },
    S = x[a.sortie] || x.rabat;
h(3);
var C = S.block.s1,
    w = ([e, t, n, r]) => ({
        x: e - C[0],
        y: t - C[1],
        scaleX: n / C[2],
        scaleY: r / C[3]
    }),
    T = ([e, t]) => ({
        x: e,
        y: t
    }),
    E = (e, t = document) => t.querySelector(e),
    D = (e, t = document) => [...t.querySelectorAll(e)],
    O = E(`.stage`),
    k = E(`.block`),
    A = E(`.hole`),
    j = E(`.square`),
    ee = !/(^#|&)bord=0(&|$)/.test(e);
E(`.viewport`).classList.toggle(`cell-border`, ee);
var M = E(`.square .roll`),
    N = E(`.square .cube`),
    P = D(`.wm .letter`),
    te = E(`.grid`),
    ne = [k, A, j, E(`.wm`)],
    re = 6,
    ie = 3,
    ae = 232,
    oe = 240,
    se = 128,
    ce = 104,
    le = {
        "0,4": `aa`,
        "1,2": `bell`,
        "2,0": `bell`,
        "2,2": `aa`,
        "2,4": `rose`
    },
    ue = (e, t) => `${-t*ae-se}px ${-e*oe-ce}px`;

function de(e, t, n) {
    let r = document.createElement(`div`);
    return r.className = `layer`, e === `photo` ? (r.classList.add(`layer--photo`), r.style.backgroundPosition = ue(t, n)) : e === `bell` ? (r.classList.add(`layer--vert`), r.innerHTML = `<img src="/intro/assets/bell.svg" alt="">`) : e === `aa` ? (r.classList.add(`layer--sahara`), r.innerHTML = `<span class="aa">Aa</span>`) : r.classList.add(`layer--${e}`), r
}
var fe = [];
for (let e = 0; e < ie; e++)
    for (let t = 0; t < re; t++) {
        let n = document.createElement(`div`);
        n.className = `cell`, n.style.left = `${t*ae}px`, n.style.top = `${e*oe}px`, n.innerHTML = `<div class="card"><div class="face back"></div><div class="face front"></div></div>`, E(`.back`, n).style.backgroundPosition = `${-(24+t*ae)}px ${-(24+e*oe)}px`;
        let r = le[`${e},${t}`] || `photo`;
        E(`.front`, n).classList.add(`layer--photo`), E(`.front`, n).style.backgroundPosition = ue(e, t);
        let i = de(r, e, t);
        E(`.front`, n).appendChild(i), te.appendChild(n), fe.push({
            el: n,
            card: E(`.card`, n),
            front: E(`.front`, n),
            base: i,
            r: e,
            c: t,
            initial: r,
            cur: r,
            shown: r,
            busy: !1,
            dirty: !1
        })
    }
var pe = fe.map(e => e.card),
    me = fe.filter(e => e.initial !== `photo`).map(e => e.base),
    he = 8,
    ge = 4,
    F = 174.25,
    I = 172.25;

function _e(e, t) {
    let n = null,
        r = e >= 600 && e >= t;
    for (let i of e < 600 ? [4] : [8, 9, 10, 11, 12, 13, 14]) {
        let a = e / (i * F - 2);
        for (let e of r ? [5] : [Math.max(ge, Math.round((t / a + 2) / 180.5))]) {
            let o = (t / a + 2) / e,
                s = Math.abs(Math.log(o / (r ? 186.35425252238167 : 180.5)));
            (!n || s < n.off - .02) && (n = {
                n: i,
                m: e,
                s: a,
                hpy: o,
                off: s
            })
        }
        if (n.off < (r ? .3 : .12)) break
    }
    return n
}
var ve = _e(innerWidth, innerHeight),
    L = ve.hpy,
    R = L - 2,
    ye = 2 * (180.5 - L),
    be = (() => {
        let e = Math.round(he / 2 - ve.n / 2);
        return {
            c0: e,
            r0: 0,
            cx: e * F + (ve.n * F - 2) / 2,
            cy: 0 * L + (ve.m * L - 2) / 2
        }
    })(),
    z = {
        r0: be.r0,
        r1: be.r0 + ve.m - 1,
        c0: be.c0,
        c1: be.c0 + ve.n - 1
    };
O.style.setProperty(`--hh`, `${R}px`), O.style.setProperty(`--hk`, Math.max(1, (R + 22.5) / 208.07).toFixed(4)), O.style.setProperty(`--hpy`, `${L}px`), O.style.setProperty(`--oy`, `${ye}px`);
var xe = {
        "0,0": {
            bg: `var(--vert)`,
            type: `icon`
        },
        "0,3": {
            bg: `var(--gen-foret)`,
            icon: [`icon-home-coeur.svg`, 18.75, 22, 134],
            brand: `generosite`
        },
        "1,5": {
            bg: `var(--cult-rouge)`,
            icon: [`icon-home-masque.svg`, .75, 4.5, 170],
            brand: `culture`
        },
        "2,7": {
            type: `bell`
        },
        "3,2": {
            bg: `var(--sport-fluo)`,
            icon: [`icon-home-coureur.svg`, 15.5, 18.5, 142],
            brand: `sport`
        }
    },
    Se = .64,
    Ce = {
        "icon-home-coeur.svg": [134, 3.01, 13.98, 132.64, 122.83],
        "icon-home-coureur.svg": [142, 21.69, .5, 120.81, 141.64],
        "icon-home-masque.svg": [170, 31.42, 23.17, 141.62, 146.74]
    };
Object.values(xe).forEach(e => {
    if (!e.icon) return;
    let [t, , , n] = e.icon, r = n * Se, [i, a, o, s, c] = Ce[t], l = r / i;
    e.icon = [t, I / 2 - (a + s) / 2 * l, R / 2 - (o + c) / 2 * l, r]
}), innerWidth < 600 && (xe[`3,4`] = xe[`0,3`], delete xe[`0,3`], xe[`0,2`] = xe[`0,0`], delete xe[`0,0`]);
var we = new Set(Object.keys(xe)),
    Te = e => Object.values(xe).find(t => t.brand === e).icon,
    Ee = {
        rose: `var(--rose)`,
        lila: `var(--lila)`,
        vert: `var(--vert)`,
        sahara: `var(--sahara)`,
        prune: `var(--prune)`,
        vanille: `var(--vanille)`,
        cuir: `var(--cuir)`
    },
    De = [
        [`billet`, 90.17, 78.25, 0],
        [`personne`, 70.87, 108.34, 0],
        [`cloche`, 80.15, 100, 0],
        [`calendrier`, 102.85, 87.89, -5.71],
        [`micro`, 25.59, 91.56, 25.77]
    ],
    Oe = 1.4 * .64,
    ke = {
        cloche: [2.74, -.46],
        calendrier: [.92, -.84]
    },
    Ae = e => `url(/intro/assets/icono/${e}.svg)`;

function je(e, t = Math.random, n) {
    let r = De.filter(e => e[0] !== n),
        [i, a, o, s] = r[Math.floor(t() * r.length)],
        c = a * Oe,
        l = o * Oe,
        [u, d] = ke[i] || [0, 0];
    return `<i class="hico" data-icon="${i}" style="width:${c}px;height:${l}px;margin:${-l/2}px 0 0 ${-c/2}px;translate:${u}% ${d}%;rotate:${s}deg;background:${e};-webkit-mask-image:${Ae(i)};mask-image:${Ae(i)}"></i>`
}
var Me = {
        "0,0": [`grille-repas.webp`, 1600, 1067],
        "0,1": [`sport-rugby.webp`, 1760, 1328],
        "1,0": [`grille-foule.webp`, 1600, 1067],
        "1,1": [`cult-bibliotheque.webp`, 1200, 1600]
    },
    Ne = Math.max(2, Math.min(4, z.r1 - 1)),
    Pe = Math.min(5, Math.max(4, z.r1 + 1));

function Fe(e, t) {
    if (e >= 0 && e < Pe && t >= 0 && t < 8) {
        let n = e < Ne,
            r = n ? 4 : 5,
            i = t < r;
        return {
            key: `${+!n},${+!i}`,
            c0: i ? 0 : r,
            cols: i ? r : 8 - r,
            r0: n ? 0 : Ne,
            rows: n ? Ne : Pe - Ne
        }
    }
    let n = Math.floor(t / 4),
        r = Math.floor(e / 3);
    return {
        key: `${r},${n}`,
        c0: n * 4,
        cols: 4,
        r0: r * 3,
        rows: 3
    }
}
var Ie = {
        "grille-repas.webp": .56,
        "grille-foule.webp": .6
    },
    Le = {
        "grille-repas.webp": .3,
        "sport-rugby.webp": .45,
        "grille-foule.webp": .25,
        "cult-bibliotheque.webp": .6
    };

function Re([e, t, n], r, i) {
    let a = Fe(r, i),
        o = e === `grille-repas.webp` ? a.rows <= 2 ? 1.5 : 1.2 : e === `grille-foule.webp` ? 1.4 : 1,
        s = a.cols * F,
        c = a.rows * L,
        l = Math.max(s / t, c / n) * o,
        u = Math.max(0, Math.min(t * l - s, (Ie[e] ?? .5) * t * l - s / 2)),
        d = Math.max(a.r0, z.r0),
        f = Math.min(a.r0 + a.rows - 1, z.r1),
        p = f >= d ? ((d + f + 1) / 2 - a.r0) * L : c / 2,
        m = Math.max(0, Math.min(n * l - c, (Le[e] ?? .5) * n * l - p));
    return {
        photo: e,
        size: `${t*l}px ${n*l}px`,
        pos: `${-u-(i-a.c0)*F}px ${-m-(r-a.r0)*L}px`
    }
}
var ze = {
        px: 72.2,
        py: 77.2,
        c: 5,
        r: 2
    },
    Be = [
        [`bb-sport-spontaneite-1.webp`, 794, 311, 213, 303, [-18.86, -7.14, 132, 123.64]],
        [`sport-rugby.webp`, 1, 232, 355, 306, [-.03, .02, 100.05, 99.98]],
        [`mos-distribution.webp`, -29, 538, 317, 341, [-.04, -24.05, 100.08, 124.05]],
        [`grille-foule.webp`, 289, 540, 358, 228, [-3.35, -.16, 103.35, 108.22]],
        [`bb-dp-officielles-1.webp`, 649, 540, 142, 228, [-20.42, -.19, 120.42, 100.38]],
        [`dp-portrait-8.webp`, 794, 618, 213, 150, [-21.05, -38.59, 142.1, 251.19]],
        [`bb-dp-individus-4.webp`, 722, 0, 285, 306, [.02, .03, 100.18, 154]],
        [`cult-bibliotheque.webp`, 361, 310, 285, 228, [-19.94, -113.77, 156.94, 260.94]],
        [`mos-softball.webp`, 1010, 154, 289, 228, [-10.66, .05, 121.13, 102.32]],
        [`bb-sport-contraste-4.webp`, 1297, -1, 197, 263, null, 532, 712],
        [`dp-portrait-6.webp`, 1010, -14, 143, 167, [-24.69, -20.13, 138.51, 147.44]],
        [`bb-cult-parole-1.webp`, 1152, -4, 145, 155, [0, -5.18, 100, 125.2]],
        [`dp-portrait-3.webp`, 1277, 221, 204, 238, [-48.75, -5.11, 197.49, 210.23]],
        [`mos-danse.webp`, 650.36, 311.02, 140.27, 227.31, [-93.36, -17.1, 307.32, 137.38]],
        [`photo-benevoles.webp`, 361, 154, 357, 153, [-6.32, -30.34, 140.58, 184.51]],
        [`grille-repas.webp`, 1, -10, 356, 237, null, 1600, 1067],
        [`bb-sport-cadrage-7.webp`, 1012, 387, 285, 381, null, 532, 712],
        [`bb-dp-individus-1.webp`, 1300, 464, 227, 304, null, 532, 712],
        [`bb-sport-spontaneite-2.webp`, 356, -41, 218, 191, [-.04, -12.72, 100.08, 152.88]],
        [`bb-sport-energie-2.webp`, 574, -1, 144, 151, [0, -.24, 100, 127.63]]
    ],
    Ve = {
        px: 144.74,
        py: 154.63,
        c: 0,
        r: 0,
        cols: 8,
        rows: 5
    },
    He = [
        [`bb-sport-spontaneite-1.webp`, 604, 310, 582, 458, [7.04, -9.28, 97.12, 164.45]],
        [`grille-repas.webp`, 292.27, -312.1, 426.48, 301.76, [-9.27, -2.8, 109.09, 102.93]],
        [`bb-dp-individus-4.webp`, 581, -157, 574, 458, [.17, -15.32, 99.86, 187.87]],
        [`cult-bibliotheque.webp`, -259, 309.52, 863.03, 458.67, [0, -113.82, 104.2, 260.78]],
        [`mos-softball.webp`, 1163.35, -157.2, 573.34, 462.7, [-10.53, -.02, 121.05, 100.03]],
        [`mos-danse.webp`, 433, 308, 287, 460, [-93.36, -18.38, 307.32, 138.87]],
        [`photo-benevoles.webp`, 0, -10, 573, 313, [-33.17, -28.12, 176.09, 181.33]]
    ],
    Ue = {
        "bb-sport-spontaneite-1.webp": .7472,
        "sport-rugby.webp": 1.1609,
        "mos-distribution.webp": .75,
        "grille-foule.webp": 1.4995,
        "bb-dp-officielles-1.webp": .747,
        "dp-portrait-8.webp": .8054,
        "bb-dp-individus-4.webp": .6667,
        "cult-bibliotheque.webp": .7499,
        "mos-softball.webp": 1.4995,
        "bb-sport-contraste-4.webp": .747,
        "dp-portrait-6.webp": .8054,
        "bb-cult-parole-1.webp": .747,
        "dp-portrait-3.webp": .8054,
        "mos-danse.webp": 1.3841,
        "grille-repas.webp": 1.4995,
        "bb-sport-cadrage-7.webp": .747,
        "bb-dp-individus-1.webp": .6667,
        "bb-sport-spontaneite-2.webp": .747,
        "bb-sport-energie-2.webp": .747,
        "bb-dp-individus-2.webp": .747,
        "bb-dp-individus-3.webp": .747,
        "photo-benevoles.webp": 1.7778
    },
    We = new Set([`photo-benevoles.webp`, `bb-cult-parole-1.webp`, `bb-dp-individus-1.webp`, `bb-dp-individus-2.webp`, `bb-dp-individus-3.webp`, `bb-dp-individus-4.webp`, `bb-dp-officielles-1.webp`, `bb-sport-cadrage-7.webp`, `bb-sport-contraste-4.webp`, `bb-sport-energie-2.webp`, `bb-sport-spontaneite-1.webp`, `bb-sport-spontaneite-2.webp`, `cult-bibliotheque.webp`, `dp-portrait-3.webp`, `dp-portrait-6.webp`, `dp-portrait-8.webp`, `mos-danse.webp`, `sport-rugby.webp`]),
    Ge = null;

function Ke() {
    if (!Ge) {
        Ge = new Set;
        for (let e = 0; e < Ve.rows; e++)
            for (let t = 0; t < Ve.cols; t++) {
                let n = Qe(e, t);
                n && Ge.add(n.file)
            }
    }
    return Ge
}
var qe = 13;
ze.edge = e => (e <= qe ? e : e - 1) - ze.c, ze.col = e => e + ze.c < qe ? e + ze.c : e + ze.c + 1, Ve.edge = e => e - Ve.c, Ve.col = e => e + Ve.c;

function Je(e, t) {
    let [n, r, i, a, o, s, c, l] = e, u = t.edge(Math.round(r / t.px)) * F, d = (Math.round(i / t.py) - t.r) * L, f = t.edge(Math.round((r + a + 4) / t.px)) * F - 2, p = (Math.round((i + o + 4) / t.py) - t.r) * L - 2, m = Math.max((f - u) / a, (p - d) / o), h = s;
    if (!h) {
        let e = Math.max(a / c, o / l),
            t = c * e / a * 100,
            n = l * e / o * 100;
        h = [(100 - t) / 2, (100 - n) / 2, t, n]
    }
    let g = h[2] / 100 * a * m,
        _ = h[3] / 100 * o * m,
        v = .25,
        y = (u + f) / 2 + ((h[0] + h[2] / 2) / 100 * a - a / 2) * m,
        b = d + v * (p - d) + ((h[1] + h[3] / 2) / 100 * o - v * o) * m,
        x = Ue[n];
    x && (_ = g / x);
    let S = Math.max(1, (y - u) / (g / 2), (f - y) / (g / 2), (b - d) / (_ / 2), (p - b) / (_ / 2));
    return g *= S, _ *= S, {
        file: n,
        IX: y - g / 2,
        IY: b - _ / 2,
        IW: g,
        IH: _
    }
}
var Ye = (e, t, n) => ({
        photo: We.has(e.file) ? `../hd/${e.file}` : e.file,
        file: e.file,
        size: `${e.IW}px ${e.IH}px`,
        pos: `${e.IX-n*F}px ${e.IY-t*L}px`
    }),
    Xe = [
        [`dp-portrait-8.webp`, 6, 5, 2, 3],
        [`bb-dp-individus-2.webp`, 5, -2, 2, 2],
        [`bb-dp-individus-3.webp`, 7, -2, 1, 2]
    ],
    Ze = {
        "dp-portrait-8.webp": [720, 894],
        "bb-dp-individus-2.webp": [800, 1071],
        "bb-dp-individus-3.webp": [800, 1071]
    };

function Qe(e, t) {
    let n = e >= 0 && e < Ve.rows && t >= 0 && t < Ve.cols;
    if (!n) {
        let n = Xe.find(([, n, r, i, a]) => t >= n && t < n + i && e >= r && e < r + a);
        if (n) {
            let [r, i, a, o, s] = n, [c, l] = Ze[r], u = o * F - 2, d = s * L - 2, f = Math.max(u / c, d / l), p = c * f, m = l * f;
            return Ye({
                file: r,
                IX: i * F - (p - u) / 2,
                IY: a * L - (m - d) * .3,
                IW: p,
                IH: m
            }, e, t)
        }
    }
    let r = n ? Ve : ze,
        i = n ? He : Be,
        a = r.px - 4,
        o = r.py - 4,
        s = r.col(t) * r.px + a / 2,
        c = (e + r.r) * r.py + o / 2,
        l = null;
    return i.forEach(e => {
        s >= e[1] && s < e[1] + e[3] && c >= e[2] && c < e[2] + e[4] && (l = e)
    }), !l || !n && Ke().has(l[0]) ? null : Ye(Je(l, r), e, t)
}
var $e = (e, t) => Qe(e, t) || Re(Me[Fe(e, t).key], e, t);

function et(e, t, n, r) {
    if (typeof e == `object`) return qt(e, r);
    let i = document.createElement(`div`);
    i.className = `hlayer`;
    let a = Object.values(xe).find(t => t.brand === e);
    /* Jivadaya: no foreign pictogram / colour-swatch tiles - every such tile shows a Jivadaya photo instead */
    if (typeof t == `number` && typeof n == `number` && (e === `bell` || e === `icon` || e === `aa` || a || Ee[e])) e = `photo`;
    if (e === `photo`) {
        i.classList.add(`hlayer--photo`);
        let e = $e(t, n);
        i.style.background = `url(/intro/assets/sm/${e.photo}) no-repeat ${e.pos}`, i.style.backgroundSize = e.size
    } else if (e === `bell`) i.style.background = `var(--blanc)`, i.innerHTML = je(`var(--noir)`, Math.random, r);
    else if (e === `aa`) i.style.background = `var(--sahara)`, i.innerHTML = `<span class="haa">Aa</span>`;
    else if (e === `icon`) i.style.background = `var(--blanc)`, i.innerHTML = `<img class="hicon" src="/intro/assets/sm/icon-app-logo.svg" alt="">`;
    else if (a) {
        let [e, t, n, r] = a.icon;
        i.style.background = `var(--blanc)`, i.innerHTML = `<img class="hpicto" src="/intro/assets/sm/${e}" alt="" style="position:absolute;left:${t}px;top:${n}px;width:${r}px;height:${r}px">`
    } else i.style.background = Ee[e], i.innerHTML = Kt(e);
    return i
}
var tt = Object.keys(Ee),
    nt = e => e.more ? !!(e.cur && e.cur.photo && !e.cur.portrait) : e.cur === `photo`,
    rt = new Map,
    it = e => e.r >= z.r0 && e.r <= z.r1 && e.c >= z.c0 && e.c <= z.c1,
    at = e => tt[Math.max(0, Rt.indexOf(e)) % tt.length],
    ot = 2.5,
    st = 1e3,
    ct = null,
    lt = [],
    ut = null,
    dt = new Map,
    ft = new Map,
    pt = (e, t) => Math.hypot(e.r - t.r, e.c - t.c),
    mt = e => e.more ? !!(e.initial && e.initial.photo && !e.initial.portrait) : e.initial === `photo`;

function ht() {
    let e = [...V, ...U].filter(e => it(e) && mt(e)),
        t = {
            r: (z.r0 + z.r1) / 2,
            c: (z.c0 + z.c1) / 2
        },
        n = [];
    for (; n.length < Math.min(Rt.length, e.length);) {
        let r = e.filter(e => !n.includes(e)),
            i = e => n.length ? Math.min(...n.map(t => pt(e, t))) : -pt(e, t);
        n.push(r.reduce((e, t) => i(t) > i(e) ? t : e))
    }
    return new Map(n.map((e, t) => [e, Rt[t]]))
}

function gt(e) {
    let t = performance.now(),
        n = new Set([...V, ...U].filter(t => t !== e && t.shown).map(e => e.shown.photo));
    for (let [e, r] of ft) t - r < st && n.add(e.photo);
    let r = new Map([...ct].map(([e, t]) => [t, e])),
        i = t => !n.has(t.photo) && (!r.get(t) || r.get(t) === e || pt(r.get(t), e) >= ot);
    lt.length || (lt = [...Rt].sort(() => Math.random() - .5), lt[0] === ut && lt.push(lt.shift()));
    let a = lt.find(i);
    return a ? lt.splice(lt.indexOf(a), 1) : a = Rt.filter(i).sort((e, t) => (dt.get(e) || 0) - (dt.get(t) || 0))[0] || Rt.filter(e => !n.has(e.photo))[0] || Rt[0], dt.set(a, t), ut = a, a
}

function _t(e) {
    if (!it(e)) return null;
    ct ||= ht();
    let t = ct.get(e) || gt(e),
        n = new Set([...V, ...U].filter(t => t !== e && t.shown).map(e => rt.get(e))),
        r = tt.indexOf(at(t));
    for (let e = 0; e < tt.length && n.has(tt[r]); e++) r = (r + 1) % tt.length;
    return rt.set(e, tt[r]), t
}
var vt = e => {
        if (e.cur && e.cur.portrait) return e.initial;
        if (nt(e)) return _t(e) || e.cur;
        if (e.more) {
            let t = e.cur;
            if (t && t.bg && !t.photo && !t.bell && !t.aa && !t.icon) {
                let e = Vt().filter(e => e.bg !== t.bg);
                return e[Math.floor(Math.random() * e.length)]
            }
            return t
        }
        if (tt.includes(e.cur)) {
            let t = tt.filter(t => t !== e.cur);
            return t[Math.floor(Math.random() * t.length)]
        }
        return e.cur
    },
    B = document.createElement(`div`);
B.className = `home`, te.after(B);
var V = [];
for (let e = 0; e < ge; e++)
    for (let t = 0; t < he; t++) {
        let n = xe[`${e},${t}`],
            r = document.createElement(`div`);
        r.className = `hcell`, r.style.left = `${t*F}px`, r.style.top = `${e*L}px`;
        let i = document.createElement(`div`);
        i.className = `hcard`;
        let a = n ? n.type || n.brand : `photo`;
        i.appendChild(et(a, e, t));
        let o = document.createElement(`div`);
        o.className = `hback`;
        let s = document.createElement(`div`);
        s.className = `hcover`, r.append(s, o, i), B.appendChild(r);
        let c = {
            el: r,
            card: i,
            back: o,
            cover: s,
            r: e,
            c: t,
            brand: n && n.brand,
            initial: a,
            cur: a,
            busy: !1
        };
        c.brand && (r.classList.add(`hcell--link`), r.setAttribute(`role`, `button`), r.setAttribute(`aria-label`, `Ouvrir ${c.brand}`)), V.push(c)
    }
var yt = V.map(e => e.back),
    bt = V.map(e => e.cover);
V.filter(e => e.cur !== `photo`).forEach(e => {
    let t = $e(e.r, e.c),
        n = document.createElement(`div`);
    n.className = `hphoto`, Object.assign(n.style, {
        background: `url(/intro/assets/sm/${t.photo}) no-repeat ${t.pos}`,
        backgroundSize: t.size
    }), e.el.appendChild(n), e.photoCover = n
});
var xt = e => !!e.photoCover && getComputedStyle(e.photoCover).visibility !== `hidden`,
    St = .45;

function Ct(e, t) {
    let n = Math.min(e / 1440, t / 768),
        r = Math.max(1, t / n / 768);
    return +(.4 * Math.min(2, r ** St)).toFixed(3)
}

function wt(t, n) {
    let r = _e(t, n),
        i = Math.min(t / 1440, n / 768),
        a = Ct(t, n);
    if (/(^#|&)debord=1(&|$)/.test(e)) return {
        scale: a,
        sx: a,
        sy: a,
        K: 0,
        L: 0,
        dx: 0,
        dy: 0
    };
    let o = r.hpy,
        s = (e, t) => t ? s(t, e % t) : e,
        c = s(r.n, r.m),
        l = t >= 600 && t >= n ? 10 / r.m : r.s / (a * i),
        u = Math.max(1 + 1 / c, Math.round(l * c) / c),
        d = Math.round(u * r.n),
        f = Math.round(u * r.m),
        p = t / (d * F - 2) / i,
        m = n / (f * o - 2) / i,
        h = d >= 20 ? F : 0;
    return {
        scale: +p.toFixed(6),
        sx: p,
        sy: m,
        K: d,
        L: f,
        dx: h + (d % 2 ? F / 2 : 0),
        dy: o + (f % 2 ? o / 2 : 0)
    }
}
var Tt = wt(innerWidth, innerHeight),
    H = {
        scale: Tt.scale,
        dur: 1.6
    },
    Et = {
        x: 696 - Tt.dx * Tt.sx / (1 - Tt.sx),
        y: 360 - ye - Tt.dy * Tt.sy / (1 - Tt.sy)
    },
    Dt = (e, t) => [Et.x + (696 + (e - 696) * H.scale - Et.x) / Tt.sx, ye + Et.y + (360 + (t - 360) * H.scale - ye - Et.y) / Tt.sy],
    Ot = innerWidth,
    kt = innerHeight,
    At = (e, t) => {
        let n = _e(e, t);
        return `${n.n},${n.m},${n.s.toFixed(3)},${wt(e,t).scale}`
    },
    jt = At(Ot, kt),
    Mt = 0;

function Nt() {
    if (clearTimeout(Mt), !(Yn && innerWidth === Ot && Math.abs(innerHeight - kt) < 160) && At(innerWidth, innerHeight) !== jt) {
        if (location.pathname !== `/` || Vr) {
            Mt = setTimeout(Nt, 600);
            return
        }
        try {
            sessionStorage.setItem(`ha-intro-retour`, `1`)
        } catch {}
        location.reload()
    }
}
addEventListener(`resize`, () => {
    clearTimeout(Mt), Mt = setTimeout(Nt, 350)
});
var Pt = innerHeight > innerWidth,
    Ft = (() => {
        let e = Math.min(innerWidth / 1440, innerHeight / 768),
            t = innerWidth / e / 2 / H.scale,
            n = innerHeight / e / 2 / H.scale,
            r = (e, t) => Pt ? e : Math.min(e, t),
            i = (e, t) => Pt ? e : Math.max(e, t),
            a = 696 + Tt.dx,
            o = 360 + Tt.dy;
        return {
            c0: r(Math.floor((a - t) / F) - 1, -10),
            c1: i(Math.ceil((a + t) / F) + 1, 17),
            r0: r(Math.floor((o - n) / L) - 1, -6),
            r1: i(Math.ceil((o + n) / L) + 1, 9)
        }
    })(),
    It = [
        [`grille-repas.webp`, 1600, 1067],
        [`sport-rugby.webp`, 1760, 1328],
        [`grille-foule.webp`, 1600, 1067],
        [`cult-bibliotheque.webp`, 1200, 1600],
        [`mos-softball.webp`, 1600, 1067],
        [`mos-distribution.webp`, 1200, 1600],
        [`mos-danse.webp`, 1600, 1156]
    ],
    Lt = [{
        bg: `var(--rose)`
    }, {
        bg: `var(--lila)`
    }, {
        bg: `var(--vert)`
    }, {
        bg: `var(--sahara)`
    }, {
        bg: `var(--prune)`
    }, {
        bg: `var(--vanille)`
    }, {
        bg: `var(--cuir)`
    }, {
        bg: `var(--gen-foret)`
    }, {
        bg: `var(--sport-fluo)`
    }, {
        bg: `var(--cult-rouge)`
    }, {
        bg: `var(--noir)`
    }, {
        bg: `var(--cloche)`
    }, {
        bg: `#e9f5ef`
    }, {
        bg: `#504e44`
    }, {
        bg: `var(--vert)`,
        bell: `../bell.svg`
    }, {
        bg: `#dcfaee`,
        bell: `gen-cloche.svg`
    }, {
        bg: `#e7e6e0`,
        bell: `sport-cloche.svg`
    }, {
        bg: `var(--blanc)`,
        bell: `cult-cloche.svg`
    }, {
        bg: `var(--sahara)`,
        aa: `var(--noir)`
    }, {
        bg: `#504e44`,
        aa: `var(--sport-fluo)`
    }, {
        bg: `var(--noir)`,
        aa: `var(--blanc)`
    }, {
        bg: `var(--gen-foret)`,
        icon: Te(`generosite`)
    }, {
        bg: `var(--sport-fluo)`,
        icon: Te(`sport`)
    }, {
        bg: `var(--cult-rouge)`,
        icon: Te(`culture`)
    }],
    Rt = [
        [`dp-portrait-1.webp`, `50% 5%`],
        [`dp-portrait-2.webp`, `50% 25%`],
        [`dp-portrait-3.webp`, `50% 25%`],
        [`dp-portrait-4.webp`, `50% 25%`],
        [`dp-portrait-5.webp`, `50% 25%`],
        [`dp-portrait-6.webp`, `50% 25%`],
        [`dp-portrait-7.webp`, `50% 25%`],
        [`dp-portrait-8.webp`, `50% 25%`]
    ].map(([e, t]) => ({
        photo: e,
        size: `cover`,
        pos: t,
        portrait: !0
    })),
    zt = 7,
    Bt = () => ((zt = zt * 16807 % 2147483647) - 1) / 2147483646;

function Vt() {
    return Lt.filter(e => !e.photo && !e.bell && !e.aa && !e.icon)
}
var Ht = {
        "var(--rose)": `rose`,
        "var(--lila)": `lila`,
        "var(--vert)": `vert`,
        "var(--sahara)": `sahara`,
        "var(--prune)": `prune`,
        "var(--vanille)": `vanille`,
        "var(--cuir)": `cuir`
    },
    Ut = `<svg viewBox="0 0 15.9372 13.9451" width="15.94" height="13.95" fill="none" aria-hidden="true"><path d="M7.35521 11.5102L12.5814 6.28405L7.31641 1.01904M12.5814 6.28405L2.41572 6.2658" stroke="currentColor" stroke-width="1.86146"/></svg>`,
    Wt = new Set([`vert`, `sahara`, `prune`, `cuir`]),
    Gt = `<span class="harrow"><span class="harrow__o">${Ut}</span><span class="harrow__i">${Ut}</span></span>`,
    Kt = e => Ee[e] ? `<span class="hlabel${Wt.has(e)?` hlabel--light`:``}">Couleurs${Gt}</span>` : ``;

function qt(e, t) {
    let n = document.createElement(`div`);
    /* Jivadaya: swap pictogram / colour-swatch faces for a Jivadaya photo */
    if (!e.photo && typeof rn != `undefined` && rn && rn.length) {
        let jv = rn[Math.floor(Math.random() * rn.length)];
        e = { photo: jv.photo, size: jv.size, pos: jv.pos, portrait: jv.portrait }
    }
    if (n.className = `hlayer`, n.style.background = e.bg || ``, !e.photo && !e.bell && !e.aa && !e.icon && Ht[e.bg] && (n.innerHTML = Kt(Ht[e.bg])), e.photo) n.style.background = `url(/intro/assets/sm/${e.photo}) no-repeat ${e.pos}`, n.style.backgroundSize = e.size;
    else if (e.bell) n.innerHTML = je(e.bg === `var(--vert)` ? `var(--cloche)` : `var(--noir)`, t ? Math.random : Bt, t);
    else if (e.aa) n.innerHTML = `<span class="haa" style="color:${e.aa}">Aa</span>`;
    else if (e.icon) {
        let [t, r, i, a] = e.icon;
        n.innerHTML = `<img src="/intro/assets/sm/${t}" alt="" style="position:absolute;left:${r}px;top:${i}px;width:${a}px;height:${a}px">`
    }
    return n
}
var Jt = document.createElement(`div`);
Jt.className = `more`, B.before(Jt);
var U = [],
    Yt = {},
    Xt = {},
    Zt = new Set,
    Qt = (() => {
        let t = new URLSearchParams(e.slice(1)).get(`mosaique`);
        return [`formats`, `editorial`, `planche`, `zones`].includes(t) ? t : `editorial`
    })(),
    $t = [533, 502, 420, 420, 450, 450, 432, 450].map((e, t) => [`dp-portrait-${t+1}.webp`, 360, e]),
    en = `dp-individus-1.dp-individus-2.dp-individus-3.dp-individus-4.sport-cadrage-3.sport-cadrage-6.sport-cadrage-7.sport-lumiere-1.sport-lumiere-2.sport-energie-2.sport-spontaneite-1.sport-spontaneite-2.sport-contraste-3.sport-contraste-4.sport-flash-1.sport-flash-3.sport-flash-4.cult-parole-1.cult-parole-4.cult-evenement-6.cult-evenement-7.cult-regard-3.cult-regard-5.cult-regard-6.cult-regard-7.cult-regard-8.dp-officielles-1.dp-officielles-4.dp-spontanees-2.sport-cadrage-1.sport-lumiere-3.sport-lumiere-4.sport-energie-1.sport-energie-3.sport-contraste-1.cult-parole-2.cult-parole-3.cult-evenement-1.cult-evenement-3.cult-public-1.cult-regard-1`.split(`.`).map(e => [`bb-${e}.webp`, 532, 712]),
    tn = [],
    nn = e => new Set(tn.filter(t => t.includes(e)).flat().filter(t => t !== e)),
    rn = [...Rt, ...en.map(([e]) => ({
        photo: e,
        size: `cover`,
        pos: `50% 35%`,
        portrait: !0
    }))],
    an = {
        formats: [
            [1, 1, 3],
            [1, 2, 2],
            [2, 1, 2],
            [2, 2, 3],
            [2, 3, 2],
            [3, 2, 2],
            [3, 3, 1],
            [2, 4, 1],
            [3, 4, 1],
            [1, 3, 1]
        ],
        planche: [
            [1, 1, 8],
            [2, 2, 2],
            [1, 2, 1],
            [2, 1, 1]
        ],
        zones: [
            [3, 4, 1]
        ]
    },
    on = {},
    sn = (e, t) => {
        let n = `${e},${t}`;
        return n in on || (on[n] = !!Qe(e, t)), on[n]
    },
    cn = (e, t) => e >= 0 && t >= 0 && t < 8 && e < Pe || sn(e, t),
    ln = {},
    un = new Set([...Object.values(Me).map(e => e[0]), ...Be.map(e => e[0]), ...Xe.map(e => e[0])]);
(() => {
    let e = e => {
            for (let t = e.r0; t < e.r0 + e.rows; t++)
                for (let n = e.c0; n < e.c0 + e.cols; n++) ln[`${t},${n}`] = e
        },
        t = Ne,
        n = Pe - Ne,
        r = () => [
            [0, 0, t, 4, `0,0`],
            [t, 0, n, 5, `1,0`],
            [0, 4, t, 4, `0,1`],
            [t, 5, n, 3, `1,1`]
        ].forEach(([t, n, r, i, a]) => e({
            r0: t,
            c0: n,
            rows: r,
            cols: i,
            photo: Me[a],
            home: !0
        })),
        i = [
            [
                [
                    [4, 3, 4],
                    [3, 2, 2],
                    [4, 4, 1]
                ],
                [
                    [4, 3, 4],
                    [3, 2, 2]
                ],
                [
                    [3, 2, 3],
                    [4, 3, 2],
                    [2, 2, 1]
                ]
            ],
            [
                [
                    [4, 3, 4],
                    [4, 4, 1]
                ],
                [
                    [4, 3, 4],
                    [3, 2, 1]
                ],
                [
                    [4, 3, 3],
                    [3, 2, 1]
                ]
            ],
            [
                [
                    [5, 4, 2],
                    [4, 3, 2]
                ],
                [
                    [5, 4, 2],
                    [4, 3, 2]
                ],
                [
                    [4, 3, 2],
                    [5, 4, 1]
                ]
            ],
            [
                [
                    [5, 4, 1],
                    [6, 4, 1]
                ],
                [
                    [5, 4, 1],
                    [6, 4, 1]
                ],
                [
                    [5, 4, 1],
                    [4, 3, 1]
                ]
            ]
        ],
        a = [
            [4, 3],
            [3, 3],
            [3, 2],
            [2, 2],
            [2, 1],
            [1, 1],
            [1, 2]
        ],
        o = (e, t, n) => {
            if (Qt !== `editorial`) return an[Qt];
            let r = Math.hypot(t * F + F / 2 - 696, e * L + L / 2 - 360);
            return i[n][r < 1500 ? 0 : r < 2600 ? 1 : 2]
        },
        s = (e, t, n, r) => {
            for (let i = e; i < e + n; i++)
                for (let e = t; e < t + r; e++)
                    if (ln[`${i},${e}`] || cn(i, e)) return !1;
            return !0
        },
        c = (e, t, n, r) => {
            if (e < 0 && t + r > 0 && t < 8) {
                let t = e + n;
                if (t !== 0 && t > -2) return !1
            }
            if (t < 0 && e + n > 0 && e < Pe) {
                let e = t + r;
                if (e !== 0 && e > -2) return !1
            }
            return !0
        },
        l = [...It, ...en, ...$t],
        u = l.filter(e => !un.has(e[0])).length,
        d, f = null;
    for (let t = 0; t < i.length; t++) {
        Object.keys(ln).forEach(e => delete ln[e]), r(), d = [];
        for (let n = Ft.r0; n <= Ft.r1; n++)
            for (let r = Ft.c0; r <= Ft.c1; r++) {
                if (ln[`${n},${r}`] || cn(n, r)) continue;
                let i = o(n, r, t).filter(([e, t]) => s(n, r, e, t) && c(n, r, e, t)),
                    l = a.find(([e, t]) => s(n, r, e, t) && c(n, r, e, t)) || a.find(([e, t]) => s(n, r, e, t)) || [1, 1];
                if (i.length) {
                    let e = Bt() * i.reduce((e, t) => e + t[2], 0);
                    l = i.find(t => (e -= t[2]) < 0) || i[0]
                }
                let u = {
                    r0: n,
                    c0: r,
                    rows: l[0],
                    cols: l[1]
                };
                e(u), d.push(u)
            }
        if ((!f || d.length < f.rects.length) && (f = {
                rects: d,
                owner: { ...ln
                }
            }), d.length <= u || Qt !== `editorial`) break
    }
    f && f.rects !== d && (Object.keys(ln).forEach(e => delete ln[e]), Object.assign(ln, f.owner), d = f.rects);
    let p = e => e.filter(e => !un.has(e[0])),
        m = p;
    [...d].sort((e, t) => t.rows * t.cols - e.rows * e.cols).forEach(e => {
        let {
            rows: t,
            cols: n
        } = e, r = n * F / (t * L), i = t * n <= 2 && t >= n, a = new Set;
        for (let r = e.r0 - 1; r <= e.r0 + t; r++)
            for (let t = e.c0 - 1; t <= e.c0 + n; t++) {
                let n = ln[`${r},${t}`];
                n && n !== e && n.photo && nn(n.photo[0]).forEach(e => a.add(e))
            }
        m = e => p(e).filter(e => !a.has(e[0]));
        let o = e => e[1] / e[2] > 1 == r > 1,
            s = m([...It, ...en, ...i ? $t : []].filter(o));
        if (s.length || (s = m([...It, ...en])), s.length || (s = m(l)), !s.length) {
            let r = new Set;
            for (let i = e.r0 - 1; i <= e.r0 + t; i++)
                for (let t = e.c0 - 1; t <= e.c0 + n; t++) {
                    let e = ln[`${i},${t}`];
                    e && e.photo && r.add(e.photo[0])
                }
            let i = l.filter(e => !r.has(e[0]));
            s = i.length ? i : l
        }
        e.photo = s[Math.floor(Bt() * s.length)], un.add(e.photo[0])
    })
})();

function dn(e, t) {
    let n = ln[`${e},${t}`],
        [r, i, a] = n.photo,
        o = n.cols * F,
        s = n.rows * L,
        c = Math.max(o / i, s / a),
        l = (i * c - o) / 2,
        u = (a * c - s) / 2;
    return {
        photo: r,
        size: `${i*c}px ${a*c}px`,
        pos: `${-l-(t-n.c0)*F}px ${-u-(e-n.r0)*L}px`
    }
}
for (let t = Ft.r0; t <= Ft.r1; t++)
    for (let n = Ft.c0; n <= Ft.c1; n++) {
        if (t >= 0 && t < ge && n >= 0 && n < he) continue;
        let r = Qe(t, n) || (cn(t, n) ? Re(Me[Fe(t, n).key], t, n) : dn(t, n));
        Yt[`${t},${n}`] = r;
        let i = document.createElement(`div`);
        i.className = `hcell`, i.style.left = `${n*F}px`, i.style.top = `${t*L}px`;
        let a = document.createElement(`div`);
        a.className = `hcard`, a.appendChild(qt(r)), i.appendChild(a), Jt.appendChild(i);
        let o = {
            el: i,
            card: a,
            r: t,
            c: n,
            more: !0,
            initial: r,
            cur: r,
            busy: !1,
            jitter: Bt()
        };
        if (!(t >= z.r0 && t <= z.r1 && n >= z.c0 && n <= z.c1) && Bt() < .35) {
            let r = document.createElement(`div`);
            r.className = `hphoto`;
            let a = [-1, 0, 1].some(e => [-1, 0, 1].some(r => Zt.has(`${t+e},${n+r}`) || we.has(`${t+e},${n+r}`))),
                s = new Set;
            for (let e = -1; e <= 1; e++)
                for (let r = -1; r <= 1; r++) {
                    let i = `${t+e},${n+r}`,
                        a = ln[i],
                        o = Xt[i];
                    a && a.photo && nn(a.photo[0]).forEach(e => s.add(e)), o && nn(o).forEach(e => s.add(e))
                }
            let c = rn.filter(e => !un.has(e.photo) && !s.has(e.photo));
            if (Bt() < .4 && !a && /(^#|&)icones=1(&|$)/.test(e)) {
                let e = document.createElement(`div`);
                if (e.className = `hlayer`, e.style.background = `var(--blanc)`, Bt() < .33) {
                    let [t, n, r, i] = Te([`generosite`, `sport`, `culture`][Math.floor(Bt() * 3)]);
                    e.innerHTML = `<img class="hpicto" src="/intro/assets/sm/${t}" alt="" style="position:absolute;left:${n}px;top:${r}px;width:${i}px;height:${i}px">`
                } else e.innerHTML = je(`var(--noir)`, Bt);
                r.appendChild(e), Zt.add(`${t},${n}`)
            } else if (c.length) {
                let e = c[Math.floor(Bt() * c.length)];
                un.add(e.photo), Xt[`${t},${n}`] = e.photo, r.appendChild(qt(e))
            }
            r.firstChild && (i.appendChild(r), o.flipFace = r)
        }
        i.addEventListener(`mouseenter`, e => $n(o, e)), U.push(o)
    }
var W = {
    w: 944 / H.scale,
    cells: Pt ? 220 : 300,
    gap: /(^#|&)quadrille=1(&|$)/.test(e) ? .14 : -.01,
    dot: (() => {
        let t = new URLSearchParams(e.slice(1)).get(`mini`);
        return t && t !== `0` ? +t : 0
    })(),
    pointShrink: .3,
    pointEase: `power2.out`,
    imgAt: .75,
    imgEnd: .92,
    dotFade: .4,
    lead: -.15,
    dur: .7,
    spread: .7,
    tint: !1,
    hold: 0,
    ink: (() => {
        let t = new URLSearchParams(e.slice(1)).get(`gris`);
        return t && t !== `0` ? `#` + t.replace(`#`, ``) : `#101010`
    })(),
    fuse: .05,
    swap: .05,
    pauseGrid: -.6,
    spreadWrite: 2.2,
    flightEase: `power2.in`,
    depart: .12,
    morph: .12,
    swapLead: .2,
    rtl: !0,
    inkFlight: .3,
    flyColor: `#101010`
};
document.documentElement.style.setProperty(`--logo-ink`, W.ink);
var fn = [24, 512, 1071.19, 232],
    pn = W.w * fn[3] / fn[2],
    mn = document.createElement(`div`);
mn.className = `logo-final`, mn.innerHTML = `<svg viewBox="${fn.join(` `)}" width="${W.w}" height="${pn}" style="position:absolute;left:${696-W.w/2}px;top:${360-pn/2}px" aria-label="Jivadaya"><g fill="${W.ink}">${D(`.wm .letter`).map(e=>`<path d="${e.getAttribute(`d`)}"/>`).join(``)}</g></svg>`, B.after(mn);
var hn = mn.querySelector(`svg`);
hn.style.background = `rgba(255, 255, 255, 0.99)`;
var gn = 696 - W.w / 2,
    _n = 360 - pn / 2,
    vn = W.gap < 0,
    yn = !/(^#|&)depart=morceau(&|$)/.test(e),
    bn = document.createElement(`div`);
bn.className = `logo-tiles`, B.after(bn);
var xn = D(`.wm .letter`).map(e => {
        let t = {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        };
        try {
            t = e.getBBox()
        } catch {}
        return {
            d: e.getAttribute(`d`),
            x0: t.x,
            y0: t.y,
            x1: t.x + t.width,
            y1: t.y + t.height
        }
    }),
    Sn = [`mask-image`, `mask-size`, `mask-position`, `mask-repeat`, `mask-composite`];

function Cn(e, t, n, r, i) {
    let a = `${t}|${n}|${r}|${i}`;
    if (e._maskKey === a) {
        Sn.forEach(t => {
            e.style.setProperty(t, e._maskV[t]), e.style.setProperty(`-webkit-${t}`, t === `mask-composite` ? `source-over` : e._maskV[t])
        });
        return
    }
    let [o, s] = G.toGlyph(t, n), c = r / G.k, l = i / G.k, u = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o} ${s} ${c} ${l}" preserveAspectRatio="none">${xn.filter(e=>!(e.x1>e.x0)||e.x1>o&&e.x0<o+c&&e.y1>s&&e.y0<s+l).map(e=>`<path d="${e.d}"/>`).join(``)}</svg>`, d = 0, f = 0, p = 0;
    for (let e = 0; e < 16; e++)
        for (let t = 0; t < 16; t++) G.inside(o + (t + .5) * c / 16, s + (e + .5) * l / 16) && (d += (t + .5) / 16, f += (e + .5) / 16, p++);
    let m = p ? `${(100*d/p).toFixed(1)}% ${(100*f/p).toFixed(1)}%` : `50% 50%`,
        h = {
            "mask-image": `url("data:image/svg+xml,${encodeURIComponent(u)}"), linear-gradient(#000, #000)`,
            "mask-size": `100% 100%, calc(var(--mf) * 100%) calc(var(--mf) * 100%)`,
            "mask-position": `0 0, ${m}`,
            "mask-repeat": `no-repeat`,
            "mask-composite": `add`
        };
    Sn.forEach(t => {
        e.style.setProperty(t, h[t]), e.style.setProperty(`-webkit-${t}`, t === `mask-composite` ? `source-over` : h[t])
    }), e._maskKey = a, e._maskV = h
}

function wn(e) {
    Sn.forEach(t => {
        e.style.removeProperty(t), e.style.removeProperty(`-webkit-${t}`)
    }), e.style.removeProperty(`--mf`)
}
var Tn = e => e.piece || (e.piece = Object.assign(document.createElement(`div`), {
        className: `lpiece`
    }), e.el.appendChild(e.piece), e.piece),
    En = /[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/g;

function Dn(e, t, n, r, i) {
    let a = e.match(En) || [],
        o = [],
        s = 0,
        c = ``,
        l = e => (+e).toFixed(2),
        u = e => l((+e - t) * r),
        d = e => l((+e - n) * i),
        f = e => l(+e * r),
        p = e => l(+e * i);
    for (; s < a.length;) {
        if (/[a-zA-Z]/.test(a[s]) && (c = a[s++], o.push(c), /[zZ]/.test(c))) continue;
        let e = c === c.toLowerCase(),
            t = e ? f : u,
            n = e ? p : d;
        switch (c.toUpperCase()) {
            case `H`:
                o.push(t(a[s++]));
                break;
            case `V`:
                o.push(n(a[s++]));
                break;
            case `M`:
            case `L`:
            case `T`:
                o.push(t(a[s++]), n(a[s++]));
                break;
            case `S`:
            case `Q`:
                o.push(t(a[s++]), n(a[s++]), t(a[s++]), n(a[s++]));
                break;
            case `C`:
                o.push(t(a[s++]), n(a[s++]), t(a[s++]), n(a[s++]), t(a[s++]), n(a[s++]));
                break;
            case `A`:
                o.push(f(a[s++]), p(a[s++]), a[s++], a[s++], a[s++], t(a[s++]), n(a[s++]));
                break;
            default:
                s++
        }
    }
    return o.join(` `)
}

function On(e, t, n, r, i) {
    let a = `${t}|${n}|${r}|${i}`;
    if (e._clipKey !== a) {
        let [o, s] = G.toGlyph(t, n), c = r / G.k, l = i / G.k, u = I / c, d = R / l, f = xn.filter(e => !(e.x1 > e.x0) || e.x1 > o && e.x0 < o + c && e.y1 > s && e.y0 < s + l).map(e => Dn(e.d, o, s, u, d)).join(` `);
        e._clipKey = a, e._clipV = `path("${f}")`
    }
    e.style.clipPath = e._clipV
}

function kn(e) {
    e.style.removeProperty(`clip-path`)
}
var An = document.createElement(`div`);
An.className = `logo-steps`, mn.appendChild(An);
var jn = [`actuel`, `flux`, `ecriture`, `separes`, `retournement`, `grille`],
    G = (() => {
        let e = new Path2D;
        D(`.wm .letter`).forEach(t => e.addPath(new Path2D(t.getAttribute(`d`))));
        let t = document.createElement(`canvas`).getContext(`2d`),
            [n, r, i, a] = fn,
            o = W.w / i,
            s = n + i / 2,
            c = r + a / 2,
            l = (n, r) => t.isPointInPath(e, n, r);
        return {
            k: o,
            inside: l,
            sample: e => {
                let t = [];
                for (let o = r + e / 2; o < r + a; o += e)
                    for (let r = n + e / 2; r < n + i; r += e) l(r, o) && t.push([r, o]);
                return t
            },
            toFrame: (e, t) => [696 + (e - s) * o, 360 + (t - c) * o],
            toGlyph: (e, t) => [s + (e - 696) / o, c + (t - 360) / o]
        }
    })(),
    Mn = e => e.veil || (e.veil = Object.assign(document.createElement(`div`), {
        className: `lveil`
    }), e.el.appendChild(e.veil), e.veil),
    Nn = e => e.jitter == null ? (e.r * 7 + e.c * 3) % 10 / 10 : e.jitter,
    Pn = {};

function Fn(e) {
    return An.replaceChildren(), [e / 2, e / 4].map(e => {
        let t = G.sample(e).map(([t, n]) => `<rect x="${(t-e/2).toFixed(2)}" y="${(n-e/2).toFixed(2)}" width="${(e*1.02).toFixed(2)}" height="${(e*1.02).toFixed(2)}"/>`).join(``),
            n = document.createElement(`div`);
        return n.className = `logo-step`, n.innerHTML = `<svg viewBox="${fn.join(` `)}" width="${W.w}" height="${pn}" style="position:absolute;left:${696-W.w/2}px;top:${360-pn/2}px"><g fill="${W.ink}">${t}</g></svg>`, An.appendChild(n), n
    })
}

function In(e) {
    let t = [];
    for (let n = _n; n < _n + pn - .01; n += e)
        for (let r = gn; r < gn + W.w - .01; r += e) {
            let i = !1;
            for (let t = 0; t < 5 && !i; t++)
                for (let a = 0; a < 5 && !i; a++) i = G.inside(...G.toGlyph(r + (a + .5) * e / 5, n + (t + .5) * e / 5));
            i && t.push([r, n])
        }
    return t
}

function Ln(e, t) {
    let n = G.k,
        r, i, a;
    if (t === `exact`) {
        let e = 20,
            t = 400;
        for (let n = 0; n < 24; n++) {
            let n = (e + t) / 2;
            In(n).length > W.cells ? e = n : t = n
        }
        let o = t,
            s = o * W.gap / 2;
        r = o / n, i = o * (1 - W.gap), a = In(o).map(([e, t]) => ({
            x: e + s,
            y: t + s,
            cx: e + o / 2,
            cy: t + o / 2
        }))
    } else {
        let e = 4,
            t = 80;
        for (let n = 0; n < 24; n++) {
            let n = (e + t) / 2;
            G.sample(n).length > W.cells ? e = n : t = n
        }
        r = t, i = r * n * (1 - W.gap), a = G.sample(r).map(([e, t]) => {
            let [n, r] = G.toFrame(e, t);
            return {
                x: n - i / 2,
                y: r - i / 2,
                cx: n,
                cy: r
            }
        })
    }
    a = a.map(e => {
        let [t, n] = Dt(e.x, e.y), [r, i] = Dt(e.cx, e.cy);
        return {
            x: t,
            y: n,
            cx: r,
            cy: i,
            o: e
        }
    });
    let [o, s] = Dt(696, 360), c = [...V, ...U].map(e => ({
        h: e,
        x: e.c * F,
        y: ye + e.r * L,
        cx: e.c * F + I / 2,
        cy: ye + e.r * L + R / 2
    })), l;
    if (e === `actuel`) {
        a.sort((e, t) => Math.hypot(e.cx - o, e.cy - s) - Math.hypot(t.cx - o, t.cy - s));
        let e = new Set;
        l = a.map(t => {
            let n = null,
                r = 1 / 0;
            for (let i of c)
                if (!e.has(i)) {
                    let e = (i.x - t.x) ** 2 + (i.y - t.y) ** 2;
                    e < r && (r = e, n = i)
                }
            return e.add(n), {
                p: n,
                t
            }
        })
    } else {
        let e = [...c].sort((e, t) => Math.hypot((e.cx - o) / 2.4, e.cy - s) - Math.hypot((t.cx - o) / 2.4, t.cy - s)).slice(0, a.length),
            t = (e, t) => e.cx - t.cx || e.cy - t.cy,
            n = [...a].sort(t),
            i = [...e].sort(t),
            u = Math.round(fn[2] / r),
            d = Math.max(1, Math.ceil(n.length / u));
        l = [];
        for (let e = 0; e < n.length; e += d) {
            let t = n.slice(e, e + d).sort((e, t) => e.cy - t.cy),
                r = i.slice(e, e + d).sort((e, t) => e.cy - t.cy);
            t.forEach((e, t) => l.push({
                p: r[t],
                t: e
            }))
        }
    }
    let u = new Set(l.map(e => e.p.h));
    return {
        q: r,
        P: i,
        Pf: r * n,
        pairs: l.map(({
            p: e,
            t
        }) => ({
            h: e.h,
            dx: t.x - e.x,
            dy: t.y - e.y,
            tx0: t.o.x,
            ty0: t.o.y,
            d: Math.hypot(t.o.cx - 696, t.o.cy - 360),
            tx: t.o.cx
        })),
        rest: c.filter(e => !u.has(e.h)).map(e => e.h)
    }
}

function Rn() {
    let e = [],
        t = [];
    return [...V, ...U].forEach(n => {
        let r = n.c * F,
            i = ye + n.r * L,
            a = !1;
        for (let e = 0; e < 7 && !a; e++)
            for (let t = 0; t < 7 && !a; t++) a = G.inside(...G.toGlyph(r + (t + .5) * I / 7, i + (e + .5) * R / 7));
        (a ? e : t).push({
            h: n,
            X: r
        })
    }), {
        q: F / G.k,
        ink: e,
        off: t
    }
}
var zn = () => {},
    Bn = 1 / 0;

function Vn(e, t) {
    let n = jn.includes(a.logoMode) ? a.logoMode : `actuel`,
        r = n === `grille` ? `exact` : a.logoShape === `carre` ? `carre` : `exact`,
        i = `${n}|${r}`,
        o = Pn[i] || (Pn[i] = n === `grille` ? Rn() : Ln(n, r)),
        s = vn && n !== `grille` && r === `exact`,
        c = null;
    if (bn.replaceChildren(), s) {
        let e = o.Pf,
            t = (t, n) => `${Math.round(t/e*4)}|${Math.round(n/e*4)}`,
            n = new Set(o.pairs.map(e => t(e.tx0, e.ty0))),
            r = o.pairs.map(r => {
                let i = (i, a) => n.has(t(r.tx0 + i * e, r.ty0 + a * e)) ? 0 : e,
                    a = i(-1, 0),
                    s = i(1, 0),
                    c = i(0, -1),
                    l = i(0, 1);
                return [r.tx0 - a - gn, r.ty0 - c - _n, o.P + a + s, o.P + c + l]
            }),
            i = document.createElement(`canvas`),
            a = Math.min(2, window.devicePixelRatio || 1),
            s = Math.max(.5, H.scale * 1.25) * a * (innerWidth / 1440 > 1 ? innerWidth / 1440 : 1);
        i.width = Math.ceil(W.w * s), i.height = Math.ceil(pn * s), Object.assign(i.style, {
            position: `absolute`,
            left: `${gn}px`,
            top: `${_n}px`,
            width: `${W.w}px`,
            height: `${pn}px`
        }), bn.appendChild(i);
        let l = i.getContext(`2d`),
            u = D(`.wm .letter`).map(e => new Path2D(e.getAttribute(`d`))),
            d = o.pairs.map(e => {
                let [t, n] = G.toGlyph(e.tx0, e.ty0), r = o.P / G.k, i = new Set;
                for (let e = 0; e < 9; e++)
                    for (let a = 0; a < 9; a++) u.forEach((o, s) => {
                        !i.has(s) && l.isPointInPath(o, t + (a + .5) * r / 9, n + (e + .5) * r / 9) && i.add(s)
                    });
                return i.size || xn.forEach((e, a) => {
                    e.x0 < t + r && e.x1 > t && e.y0 < n + r && e.y1 > n && i.add(a)
                }), [...i]
            }),
            f = G.k * s,
            [p, m] = fn,
            h = -1;
        c = (e, t, n, a) => o => {
            let c = 0;
            for (; c < t.length && t[c] <= o + 1e-6;) c++;
            let g = c;
            for (; g < t.length && t[g] - n < o;) g++;
            let _ = c;
            if (a)
                for (; _ < t.length && t[_] - a.dur < o;) _++;
            let v = c * 1e5 + g + _ * .001 + (g > c || _ > c ? o : 0);
            if (v === h) return;
            h = v, l.setTransform(1, 0, 0, 1, 0, 0), l.clearRect(0, 0, i.width, i.height), l.fillStyle = W.ink;
            let y = (t, n) => u.forEach((i, a) => {
                let o = t.filter(t => d[e[t]].includes(a));
                if (o.length) {
                    l.save(), l.globalAlpha = n, l.beginPath();
                    for (let t of o) {
                        let [n, i, a, o] = r[e[t]];
                        l.rect(n * s, i * s, a * s, o * s)
                    }
                    l.clip(), l.setTransform(f, 0, 0, f, -p * f, -m * f), l.fill(i), l.restore()
                }
            });
            c && y([...Array(c).keys()], 1);
            for (let e = c; e < g; e++) y([e], Math.min(1, Math.max(0, (o - (t[e] - n)) / n)));
            for (let n = c; n < _; n++) {
                let i = Math.min(1, Math.max(0, (o - (t[n] - a.dur)) / a.dur)),
                    c = a.from + (1 - a.from) * a.ease(i),
                    [h, g] = a.anchor(e[n]),
                    _ = h * s,
                    v = g * s;
                u.forEach((t, i) => {
                    if (!d[e[n]].includes(i)) return;
                    let [a, o, u, h] = r[e[n]];
                    l.save(), l.setTransform(c, 0, 0, c, _ - c * _, v - c * v), l.beginPath(), l.rect(a * s, o * s, u * s, h * s), l.clip(), l.transform(f, 0, 0, f, -p * f, -m * f), l.fill(t), l.restore()
                })
            }
        }
    }
    let l = [],
        u = s && W.dot > 0,
        d = W.dot / (H.scale * Math.max(innerWidth / 1440, innerHeight / 768));
    [...V, ...U].forEach(e => {
        wn(e.el), e.piece && kn(e.piece), e.card.style.visibility = ``
    });
    let f = [`separes`, `retournement`, `grille`].includes(n),
        m = f ? t + W.pauseGrid : t - W.lead;
    e.addLabel(`grille`, f ? t + W.pauseGrid * .5 : t), Bn = m - .02;
    let h, g;
    if (n === `grille`) {
        let t = [...o.ink, ...o.off].map(e => e.X),
            n = Math.min(...t),
            r = Math.max(...t) - n || 1,
            i = 1.1,
            a = .7;
        o.ink.forEach(t => {
            let o = m + i * (t.X - n) / r;
            Cn(t.h.el, t.h.c * F, ye + t.h.r * L, I, R), e.fromTo(t.h.el, {
                "--mf": 1
            }, {
                "--mf": 0,
                duration: a,
                ease: p(`logoForm`),
                immediateRender: !1
            }, o)
        }), o.off.forEach(t => e.to(t.h.el, {
            clipPath: `inset(50% 50% 50% 50%)`,
            duration: a * .7,
            ease: p(`logoForm`),
            immediateRender: !1
        }, m + i * (t.X - n) / r)), h = m + i + a, e.addLabel(`mosaique`, h), h += W.hold + .2, g = o.ink.map(e => Mn(e.h)), e.to(g, {
            opacity: 1,
            duration: W.fuse,
            ease: `power2.inOut`,
            immediateRender: !1
        }, h)
    } else {
        let {
            P: t,
            Pf: i,
            pairs: a,
            rest: f
        } = o, _ = Math.max(...a.map(e => e.d)) || 1, v = a.map(e => e.tx), y = Math.min(...v), b = Math.max(...v) - y || 1, x = n !== `actuel` && n !== `flux`, S = x ? W.spreadWrite : W.spread, C = e => W.rtl ? 1 - (e.tx - y) / b : (e.tx - y) / b, w = m + S - (x ? W.swap : 0), T = e => Math.min(w, m + (x ? S * (.88 * C(e) + .12 * Nn(e.h) + W.depart) : S * (.7 * e.d / _ + .3 * Nn(e.h))));
        h = m + S + W.dur, a.forEach((i, a) => {
            let o = T(i),
                c = i.h;
            if (c.landAt = o, u) {
                if (!i.anchor) {
                    let e = 0,
                        n = 0,
                        r = 0;
                    for (let a = 0; a < 7; a++)
                        for (let o = 0; o < 7; o++) {
                            let s = i.tx0 + (o + .5) * t / 7,
                                c = i.ty0 + (a + .5) * t / 7;
                            G.inside(...G.toGlyph(s, c)) && (e += s - i.tx0, n += c - i.ty0, r++)
                        }
                    i.anchor = r ? [e / r, n / r] : [t / 2, t / 2]
                }
                let n = i.anchor[0] - d / 2,
                    r = i.anchor[1] - d / 2,
                    s = o + W.dur,
                    u = Mn(c);
                e.to(c.el, {
                    x: i.dx + n,
                    y: i.dy + r,
                    scaleX: d / I,
                    scaleY: d / R,
                    transformOrigin: `0 0`,
                    duration: W.dur,
                    ease: W.flightEase,
                    immediateRender: !1
                }, o), u.style.backgroundColor = W.flyColor, e.fromTo(u, {
                    opacity: 0
                }, {
                    opacity: 1,
                    duration: W.dur * (W.imgEnd - W.imgAt),
                    ease: `power1.inOut`,
                    immediateRender: !1
                }, o + W.dur * W.imgAt), e.set(c.el, {
                    visibility: `hidden`
                }, s), l[a] = s;
                return
            }
            if (yn && s) {
                if (!i.anchor) {
                    let e = 0,
                        n = 0,
                        r = 0;
                    for (let a = 0; a < 7; a++)
                        for (let o = 0; o < 7; o++) {
                            let s = i.tx0 + (o + .5) * t / 7,
                                c = i.ty0 + (a + .5) * t / 7;
                            G.inside(...G.toGlyph(s, c)) && (e += s - i.tx0, n += c - i.ty0, r++)
                        }
                    i.anchor = r ? [e / r, n / r] : [t / 2, t / 2]
                }
                let n = i.anchor[0] - d / 2,
                    r = i.anchor[1] - d / 2,
                    s = W.dur * W.pointShrink,
                    u = W.dur - s,
                    f = o + u,
                    p = o + W.dur,
                    m = Mn(c);
                m.style.backgroundColor = W.flyColor, e.to(c.el, {
                    x: i.dx + n,
                    y: i.dy + r,
                    scaleX: d / I,
                    scaleY: d / R,
                    transformOrigin: `0 0`,
                    duration: u,
                    ease: W.flightEase,
                    immediateRender: !1
                }, o), e.fromTo(m, {
                    opacity: 0
                }, {
                    opacity: 1,
                    duration: u * .2,
                    ease: `power1.inOut`,
                    immediateRender: !1
                }, o + u * .65), e.set(c.el, {
                    visibility: `hidden`
                }, f), l[a] = p;
                return
            }
            e.to(c.el, {
                x: i.dx,
                y: i.dy,
                scaleX: t / I,
                scaleY: t / R,
                transformOrigin: `0 0`,
                duration: W.dur,
                ease: W.flightEase,
                immediateRender: !1
            }, o);
            let f = o + W.dur,
                m = Math.min(W.morph, W.dur),
                h = f - m,
                g = Tn(c),
                _ = m ? h : f - .01,
                v = m || .01;
            if (e.call(() => {
                    e.time() >= h ? (r === `exact` ? On(g, i.tx0, i.ty0, t, t) : kn(g), c.card.style.visibility = `hidden`) : (kn(g), c.card.style.visibility = ``)
                }, null, h), e.fromTo(g, {
                    opacity: 0
                }, {
                    opacity: 1,
                    duration: .001,
                    ease: `none`,
                    immediateRender: !1
                }, _), s && (l[a] = f, e.set(g, {
                    visibility: `hidden`
                }, f)), n === `retournement` && (e.set(c.card, {
                    backfaceVisibility: `visible`
                }, o), e.fromTo(c.card, {
                    rotationY: 0
                }, {
                    rotationY: 360,
                    duration: W.dur,
                    ease: p(`flipDown`),
                    immediateRender: !1
                }, o)), W.tint) e.to(Mn(c), {
                backgroundColor: `#4a8100`,
                opacity: 1,
                duration: W.dur * .55,
                ease: `power2.inOut`,
                immediateRender: !1
            }, o + W.dur * .35);
            else if (W.inkFlight) {
                let t = Mn(c);
                t.style.backgroundColor = W.flyColor;
                let n = 1 - m / W.dur - .02,
                    r = .16;
                e.fromTo(t, {
                    opacity: 0
                }, {
                    opacity: 1,
                    duration: W.dur * r,
                    ease: `power1.inOut`,
                    immediateRender: !1
                }, o + W.dur * (n - r)), e.to(t, {
                    opacity: 0,
                    duration: .001,
                    ease: `none`,
                    immediateRender: !1
                }, _ + v * .5)
            }
        });
        let E = m + (S + W.dur) / 2;
        if (f.forEach(t => {
                t.restAt = E - W.dur * .3 + (Nn(t) - .5) * .4, e.to(t.el, {
                    scale: 0,
                    transformOrigin: `50% 50%`,
                    duration: W.dur * .6,
                    ease: p(`logoForm`),
                    immediateRender: !1
                }, t.restAt)
            }), s) {
            let t = l.map((e, t) => t).sort((e, t) => l[e] - l[t]),
                n = t.map(e => l[e]),
                r = u ? W.dur * W.dotFade : 0,
                i = yn ? {
                    dur: W.dur * W.pointShrink,
                    ease: gsap.parseEase(W.pointEase),
                    from: d / o.P,
                    anchor: e => [a[e].tx0 + a[e].anchor[0] - gn, a[e].ty0 + a[e].anchor[1] - _n]
                } : null,
                s = c(t, n, r, i),
                f = n[0] - Math.max(r, i ? i.dur : 0) - .005,
                p = n[n.length - 1] + .005;
            s(-1 / 0), zn = () => s(e.time()), e.to({}, {
                duration: p - f,
                onUpdate: () => s(e.time()),
                immediateRender: !1
            }, f), e.call(() => s(e.time()), null, p + .001)
        }
        e.addLabel(`mosaique`, h), h += W.hold, r === `carre` && a.forEach(n => e.to(n.h.el, {
            x: n.dx - (i - t) / 2,
            y: n.dy - (i - t) / 2,
            scaleX: i / I,
            scaleY: i / R,
            duration: W.fuse,
            ease: p(`logoForm`),
            immediateRender: !1
        }, h)), g = a.map(e => Tn(e.h)), e.to(g, {
            opacity: 1,
            duration: W.fuse,
            ease: `none`,
            immediateRender: !1
        }, h)
    }
    e.addLabel(`fusion`, h + W.fuse);
    let _ = n === `grille` ? [...V, ...U].map(e => e.el) : o.pairs.map(e => e.h.el);
    if (a.logoEnd === `net` && r === `carre`) {
        let t = Fn(o.q),
            n = h + W.fuse,
            r = .16;
        return e.set(mn, {
            visibility: `visible`,
            opacity: 1
        }, n), e.set(hn, {
            visibility: `hidden`
        }, n), e.set(_, {
            autoAlpha: 0
        }, n + .01), t.forEach((t, i) => {
            e.set(t, {
                visibility: `visible`
            }, n + i * r), e.set(t, {
                visibility: `hidden`
            }, n + (i + 1) * r)
        }), e.set(hn, {
            visibility: `visible`
        }, n + t.length * r), n + t.length * r + .2
    }
    if (An.replaceChildren(), s) return h;
    let v = h - W.swap;
    return e.set(mn, {
        visibility: `visible`
    }, v), e.fromTo(mn, {
        opacity: 0
    }, {
        opacity: 1,
        duration: W.swap,
        ease: `none`,
        immediateRender: !1
    }, v), h
}
var Hn = 1400,
    Un = 900,
    Wn = e => function() {
        this.targets().forEach(t => {
            let n = Math.abs(Math.sin(gsap.getProperty(t, `rotationY`) * Math.PI / 180)) * (I / 2),
                r = Math.abs(Math.sin(gsap.getProperty(t, `rotationX`) * Math.PI / 180)) * (R / 2);
            gsap.set(t, {
                scale: e / (e + Math.max(r, n))
            })
        })
    },
    Gn = Wn(Hn),
    Kn = null,
    qn = {
        x: -1,
        y: -1
    };
addEventListener(`pointermove`, e => {
    qn.x = e.clientX, qn.y = e.clientY, Kn && Math.hypot(e.clientX - Kn.x, e.clientY - Kn.y) > 4 && (Kn = null)
}, {
    passive: !0
});
var Jn = new URLSearchParams(e.slice(1)),
    Yn = Jn.has(`mobile`) ? Jn.get(`mobile`) !== `0` : matchMedia(`(hover: none)`).matches,
    Xn = Jn.has(`flip`) ? parseFloat(Jn.get(`flip`)) || 0 : Yn ? 3.5 : 0,
    Zn = 1,
    Qn = () => Math.random() < .5 ? {
        xPercent: Math.random() < .5 ? 100 : -100,
        yPercent: 0
    } : {
        xPercent: 0,
        yPercent: Math.random() < .5 ? 100 : -100
    };

function $n(e, t) {
    if (Yn || Kn || !ya || e.initial === `icon` || tr(e) || xt(e) || e.flipFace) return;
    let n = Na(t, e.el);
    nr(n), e.busy && (e.pendingSide = n), rr(e, n)
}
var er = [],
    tr = e => er.some(t => t.a === e || t.b === e);

function nr(e) {
    let t = n => {
            if (n && !tr(n)) {
                if (n.busy) {
                    gsap.delayedCall(.1, () => t(n));
                    return
                }
                n.cur !== n.initial && (rr(n, e, n.initial), !n.busy && n.cur !== n.initial && gsap.delayedCall(.3, () => t(n)))
            }
        },
        n = er;
    er = [], n.forEach(e => {
        e.b && e.b.el.classList.remove(`is-duo`), t(e.a), t(e.b)
    })
}
document.documentElement.addEventListener(`mouseleave`, () => er.length && nr(Qn()));

function rr(e, t, n) {
    if (kr || !va || hr || e.busy || X && X.time() > Bn) return;
    e.busy = !0;
    let r = n || vt(e);
    if (e.shown && !(r && r.portrait) && ft.set(e.shown, performance.now()), e.shown = r && r.portrait ? r : null, r && r.portrait) {
        let n = {
            a: e,
            b: null
        };
        er.push(n), ar(e, t, n)
    }
    let i = [...e.card.children],
        a = E(`.hico`, e.card),
        o = et(r, e.r, e.c, a ? a.dataset.icon : void 0);
    e.card.appendChild(o);
    let s = t.xPercent ? `rotationY` : `rotationX`,
        c = (t.xPercent || t.yPercent) > 0 ? 1 : -1,
        l = s === `rotationY` ? -90 * c : 90 * c;
    gsap.set(i, {
        transformPerspective: Un
    }), gsap.set(o, {
        [s]: -l,
        transformPerspective: Un,
        visibility: `hidden`
    }), e.hoverTl = gsap.timeline({
        onComplete: () => {
            i.forEach(e => e.remove()), gsap.set(o, {
                clearProps: `visibility,transform`
            }), e.cur = r, e.busy = !1, e.hoverTl = null, e.flips = (e.flips || 0) + 1;
            let t = e.pendingSide;
            if (e.pendingSide = null, t && !Yn && !tr(e)) {
                let n = document.elementFromPoint(qn.x, qn.y);
                if (n && e.el.contains(n)) {
                    if (e.cur && e.cur.portrait) {
                        nr(t);
                        let n = {
                            a: e,
                            b: null
                        };
                        er.push(n), ar(e, t, n)
                    } else gsap.delayedCall(.02, () => {
                        tr(e) || (nr(t), rr(e, t))
                    })
                }
            }
        }
    }).to(i, {
        [s]: l,
        duration: .24,
        ease: p(`hoverOut`),
        onUpdate: Wn(Un)
    }).set(i, {
        visibility: `hidden`
    }).set(o, {
        visibility: `visible`
    }).to(o, {
        [s]: 0,
        duration: .6,
        ease: p(`hoverIn`),
        onUpdate: Wn(Un)
    })
}
var ir = null;

function ar(e, t, n) {
    ir ||= new Map([...V, ...U].map(e => [`${e.r},${e.c}`, e]));
    let r = t.xPercent ? -Math.sign(t.xPercent) : 0,
        i = t.yPercent ? -Math.sign(t.yPercent) : 0,
        a = (r ? [
            [0, r],
            [1, 0],
            [-1, 0],
            [0, -r]
        ] : [
            [i, 0],
            [0, 1],
            [0, -1],
            [-i, 0]
        ]).map(([t, n]) => ir.get(`${e.r+t},${e.c+n}`)).filter(e => e && !tr(e) && mt(e)),
        o = e => {
            let t = e.el.getBoundingClientRect();
            return t.left >= -2 && t.top >= -2 && t.right <= innerWidth + 2 && t.bottom <= innerHeight + 2
        };
    if (a.some(o) && a.splice(0, a.length, ...a.filter(o)), !a.length) return;
    let s = a.filter(e => !e.busy && !e.flipFace && nt(e)),
        c = (s.length ? s : a)[0],
        l = c.more ? Vt().filter(e => Ht[e.bg]) : tt,
        u = rt.get(e);
    u && (l = c.more ? l.filter(e => Ht[e.bg] === u) : [u]), n.b = c, c.el.classList.add(`is-duo`);
    let d = () => {
        if (er.includes(n)) {
            if (c.busy) {
                gsap.delayedCall(.1, d);
                return
            }
            rr(c, t, l[Math.floor(Math.random() * l.length)])
        }
    };
    gsap.delayedCall(.08, d)
}

function or() {
    er = [], D(`.hcell.is-duo`).forEach(e => e.classList.remove(`is-duo`)), [...V, ...U].forEach(e => {
        (e.cur !== e.initial || e.busy) && (e.hoverTl && e.hoverTl.kill(), e.card.replaceChildren(et(e.initial, e.r, e.c)), Object.assign(e, {
            cur: e.initial,
            busy: !1,
            hoverTl: null,
            shown: null
        }))
    })
}

function sr(e, t, n, r, i) {
    return Math.hypot(e - n, (t - r) * .97) / Math.hypot(3, 7) * i
}
var cr = `brandbook/`,
    lr = {
        generosite: `generosite.html`,
        sport: `sport.html`,
        culture: `culture.html`
    },
    ur = {
        generosite: {
            name: `Générosité`,
            block: 0,
            color: `#2e5b46`,
            ink: `#ffffff`,
            title: [40, 620, `bottom:15px`],
            icon: [`icon-gen-coeur.svg`, 381, 22, 283, 283],
            photo: [`gen-distribution.webp`, 694, -322, 704, 1252],
            tiles: {
                "0,7": {
                    pal: [`#2e5b46`, `#bdd4ee`, `#dcfaee`, `#f8f899`]
                },
                "1,5": {
                    bg: `#f8f899`,
                    aa: `#101010`,
                    glyph: `G`
                },
                "1,6": {
                    say: !0
                },
                "2,4": {
                    disp: `disp-generosite.svg`
                },
                "3,7": {
                    cta: `gen-fleche.svg`
                }
            },
            back: `gen-fleche.svg`
        },
        sport: {
            name: `Sport`,
            block: 0,
            color: `#d7e103`,
            ink: `#101010`,
            title: [323, 321, `top:30px`],
            icon: [`icon-sport-coureur.svg`, 28, 395, 290, 290],
            photo: [`sport-softball.webp`, 660, -4, 1100, 729],
            tiles: {
                "0,5": {
                    pal: [`#d7e103`, `#101010`, `#504e44`, `#e7e6e0`]
                },
                "0,6": {
                    bg: `#504e44`,
                    aa: `#d7e103`,
                    glyph: `S`
                },
                "1,5": {
                    say: !0
                },
                "2,4": {
                    disp: `disp-sport.svg`
                },
                "3,7": {
                    cta: `sport-fleche.svg`
                }
            },
            back: `sport-fleche.svg`
        },
        culture: {
            name: `Culture`,
            block: 4,
            color: `#f0393c`,
            ink: `#ffffff`,
            title: [39, 441, `bottom:9px`],
            icon: [`icon-cult-masque.svg`, 348.5, 0, 347, 358],
            photo: [`cult-danse.webp`, 0, -247, 695, 1235],
            tiles: {
                "0,1": {
                    say: !0
                },
                "0,3": {
                    pal: [`#ffffff`, `#f0393c`, `#101010`]
                },
                "2,0": {
                    disp: `disp-culture.svg`
                },
                "1,2": {
                    bg: `#101010`,
                    aa: `#ffffff`,
                    glyph: `C`
                },
                "3,0": {
                    cta: `cult-fleche.svg`
                }
            },
            back: `cult-fleche.svg`
        }
    },
    K = document.createElement(`div`);
K.className = `brand`, K.setAttribute(`aria-hidden`, `true`), B.after(K);
var dr = {
    generosite: {
        home: [3.01, 13.98, 132.64],
        block: [6.86, 30.03, 280.63]
    },
    sport: {
        home: [21.69, .5, 120.81],
        block: [44.23, 1.27, 246.29]
    },
    culture: {
        home: [30.54, 23.17, 141.62],
        block: [58.82, 48.8, 292.75]
    }
};
Object.values(dr).forEach(e => {
    e.home = e.home.map(e => e * Se)
});
var fr = {};

function pr(e) {
    if (fr[e.name]) return fr[e.name];
    let t = document.createElement(`p`);
    t.className = `bblock__title`, t.style.visibility = `hidden`, t.textContent = e.name, K.appendChild(t);
    let n = Math.min(1, e.title[1] / t.getBoundingClientRect().width * parseFloat(getComputedStyle(O).getPropertyValue(`--s`) || 1));
    return t.remove(), fr[e.name] = +n.toFixed(4)
}

function mr(e) {
    let t = ur[e];
    K.innerHTML = ``, K.dataset.brand = e;
    let r = t.block * F,
        i = z.r0 * L,
        a = (z.r1 - z.r0 + 1) * L - 2,
        o = `${z.r0},${t.block}`,
        [s, c, l, u, d] = t.icon,
        [f, p, m] = t.title,
        h = document.createElement(`div`);
    h.className = `bmorph`, Object.assign(h.style, {
        left: `${r+1}px`,
        top: `${i+1}px`,
        width: `${4*F-4}px`,
        height: `${a-2}px`,
        background: t.color
    });
    let g = document.createElement(`div`);
    g.className = `bcontent`, Object.assign(g.style, {
        left: `${r}px`,
        top: `${i}px`,
        height: `${a}px`
    }), g.innerHTML = `<img class="bblock__icon" src="/intro/assets/sm/${s}" alt="" style="left:${c}px;top:${l}px;width:${u}px;height:${d}px"><div class="btitle" style="left:${f}px;${m}"><p class="bblock__title" style="position:relative;color:${t.ink};transform:scaleX(${pr(t)})">${t.name}</p></div>`, K.append(h, g);
    let _ = [],
        [v, y, b, x, S] = t.photo,
        C = [];
    for (let e = z.c0; e <= z.c1; e++)(e < t.block || e >= t.block + 4) && C.push(e);
    let w = Math.min(...C) * F,
        T = (Math.max(...C) + 1) * F,
        D = i,
        O = i + a + 2,
        k = y + x / 2,
        A = b + S / 2,
        j = Math.max(1, 2 * (k - w) / x, 2 * (T - k) / x, 2 * (A - D) / S, 2 * (O - A) / S),
        ee = [v, k - x * j / 2, A - S * j / 2, x * j, S * j],
        M = {};
    Object.entries(t.tiles).forEach(([e, t]) => {
        if (!t.cta) return void(M[e] = t);
        M[`${z.r1},${+e.split(`,`)[1]==0?z.c0:z.c1}`] = t
    });
    for (let r = z.r0; r <= z.r1; r++)
        for (let i = z.c0; i <= z.c1; i++) {
            let a = `${r},${i}`;
            if (i >= t.block && i < t.block + 4 && a !== o) continue;
            let s = document.createElement(`div`);
            s.className = `bcell`;
            let c = i * F,
                l = r * L,
                u = document.createElement(a in M && M[a].cta ? `a` : `div`);
            if (u.className = `bcard`, a === o) u.classList.add(`bcard--notch`), u.innerHTML = `<button class="bback" type="button" aria-label="Retour à l'accueil (Échap)" style="background:${t.color}"><img src="/intro/assets/sm/${t.back}" alt=""></button><span class="hlabel hlabel--back">${Ut}Retour à l'accueil</span>`;
            else if (a in M) {
                let r = M[a];
                r.cta ? (u.classList.add(`bcard--cta`), u.href = n(lr[e] || `index.html`), u.style.background = t.color, u.style.color = t.ink, u.innerHTML = `<span class="bcta"><span>Découvrir plus</span><img src="/intro/assets/sm/${r.cta}" alt=""></span>`) : r.famille ? (u.style.background = `var(--rose)`, u.innerHTML = `<div class="bfamille"><img src="/intro/assets/sm/${r.famille}" alt=""></div>`) : r.coureur ? (u.style.background = `var(--rose)`, u.innerHTML = `<div class="bcoureur"><img src="/intro/assets/sm/${r.coureur}" alt=""></div>`) : (u.style.background = r.bg, r.aa && (u.innerHTML = `<span class="baa" style="color:${r.aa}">${r.glyph||`Aa`}</span>`), r.bell && (u.innerHTML = `<img class="bbell" src="/intro/assets/sm/${r.bell}" alt="">`), r.pal && (u.classList.add(`bpal`), u.style.background = `linear-gradient(90deg, ${r.pal.map((e,t,n)=>`${e} ${t/n.length*100}% ${(t+1)/n.length*100}%`).join(`, `)})`), r.disp && (u.classList.add(`bdisp`), u.style.background = `#fff url(/intro/assets/sm/${r.disp}) center / cover no-repeat`), r.say && (u.style.background = `#ffffff`, u.innerHTML = `<span class="bsay">«»</span>`))
            } else {
                let [e, t, n, r, i] = ee;
                u.style.background = `url(/intro/assets/sm/${e}) ${t-c}px ${n-l}px / ${r}px ${i}px no-repeat`
            }
            if (Object.assign(s.style, {
                    left: `${c}px`,
                    top: `${l}px`
                }), s.appendChild(u), K.appendChild(s), a !== o && !(M[a] && M[a].cta)) {
                let t = M[a] || {},
                    n = {
                        couleurs: `Couleurs`,
                        typographie: `Typographie`,
                        "display-graphique": `Display graphique`,
                        "display-graphique/mix-media": `Mix média`,
                        "direction-photographique": `Direction photo`,
                        "identite-verbale": `Identité verbale`
                    }[Er(e, u).split(`/`).slice(3).join(`/`)],
                    r = t.aa ? t.aa : t.say || t.disp && e !== `sport` || t.pal && /^#(d7e103|ffffff)$/i.test(t.pal[0]) ? `var(--noir)` : `var(--blanc)`,
                    i = t.disp || !(t.bg || t.pal || t.say || t.aa);
                n && u.insertAdjacentHTML(`beforeend`, i ? `<span class="hlabel hlabel--plate">${n}${Ut}</span>` : `<span class="hlabel" style="color:${r}">${n}${Ut}</span>`)
            }
            _.push({
                el: s,
                card: u,
                r,
                c: i,
                id: a
            })
        }
    let N = document.createElementNS(`http://www.w3.org/2000/svg`, `svg`);
    N.setAttribute(`class`, `bgrid`);
    let P = (z.c1 + 1) * F - 2,
        te = z.c0 * F,
        ne = r,
        re = r + 4 * F - 2;
    Object.assign(N.style, {
        left: `${te}px`,
        top: `${i}px`,
        width: `${P-te}px`,
        height: `${a}px`
    }), N.setAttribute(`viewBox`, `${te} ${i} ${P-te} ${a}`);
    let ie = ``;
    for (let e = z.c0; e < z.c1; e++) {
        if (e >= t.block && e < t.block + 3) continue;
        let n = e * F + I - .5;
        ie += `<rect x="${n}" y="${i-1}" width="3" height="${a+2}"/>`
    }
    let ae = [
        [te, ne - 2],
        [re, P]
    ].filter(([e, t]) => t > e);
    for (let e = z.r0; e < z.r1; e++) ae.forEach(([t, n]) => {
        ie += `<rect x="${t}" y="${e*L+R-.5}" width="${n-t}" height="3"/>`
    });
    N.innerHTML = ie, K.appendChild(N);
    let oe = E(`.bcard--notch`, K);
    return oe.classList.add(`bcard--link`), oe.addEventListener(`click`, ui), {
        cells: _,
        morph: h,
        icon: E(`.bblock__icon`, g),
        title: E(`.bblock__title`, g),
        bx: r,
        by: i,
        BH: a
    }
}
var q = null,
    hr = !1;

function gr(e, t = e) {
    if (hr || qa || !(ya || gi())) return;
    let n = !ya;
    hr = !0, io(!0);
    let r = Z && Z.getTween(!0);
    r && r.kill(), Ri(!0), [...V, ...U].forEach(e => e.hoverTl && e.hoverTl.progress(1));
    let i = e.brand,
        a = ur[i],
        {
            cells: o,
            morph: s,
            icon: c,
            title: l,
            bx: u,
            by: d,
            BH: f
        } = mr(i);
    K.setAttribute(`aria-hidden`, `false`);
    let m = n ? gsap.getProperty(B, `scaleX`) : 1,
        h = Et.x + (t.c * F - Et.x) * m,
        g = Et.y + (t.r * L - Et.y) * m,
        _ = (g + (R * m - R) / 2) / L,
        v = (h + (I * m - I) / 2) / F,
        y = 4 * F - 2,
        b = {
            x: h + m - (u + 1),
            y: g + m - (d + 1),
            scaleX: 170.25 * m / 693,
            scaleY: (R - 2) * m / (f - 2)
        },
        [x, S, C] = xe[`${e.r},${e.c}`].icon,
        w = dr[i],
        T = (w.home[2] - w.home[0]) / (w.block[2] - w.block[0]),
        [, D, O] = a.icon,
        k = {
            x: h + (S + w.home[0]) * m - u - (D + T * m * w.block[0]),
            y: g + (C + w.home[1]) * m - d - (O + T * m * w.block[1]),
            scale: T * m
        };
    q = gsap.timeline({
        onReverseComplete: di
    }), q.set(K, {
        visibility: `visible`
    }, 0), q.set(t.card, {
        visibility: `hidden`
    }, 0), q.fromTo(s, { ...b,
        transformOrigin: `0 0`
    }, {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 1,
        ease: p(`brandGrow`)
    }, 0), q.set(s, {
        outline: `1px solid #fff`
    }, 1), q.fromTo(c, { ...k,
        transformOrigin: `0 0`
    }, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 1,
        ease: p(`brandGrow`)
    }, 0), q.fromTo(s, {
        backgroundColor: `#ffffff`
    }, {
        backgroundColor: a.color,
        duration: .6,
        ease: `power2.inOut`
    }, 0), a.ink !== `#101010` && q.fromTo(c, {
        filter: `brightness(0)`
    }, {
        filter: `brightness(1)`,
        duration: .6,
        ease: `power2.inOut`
    }, 0), q.fromTo(l, {
        yPercent: 140
    }, {
        yPercent: 0,
        duration: .7,
        ease: p(`brandTitle`)
    }, .75);
    let A = `${z.r0},${a.block}`,
        j = h - u,
        ee = u + y - (h + I - 2),
        M = g - d,
        N = d + f - (g + R - 2);
    n || q.set(B, {
        clipPath: `inset(0px)`
    }, 0), n || q.set(V.map(e => e.el), {
        clipPath: `none`
    }, 0), V.forEach(t => {
        if (t === e || n) return;
        let r = t.c === e.c ? {
            y: t.r < e.r ? -M : N,
            x: ee >= j ? -j : ee
        } : {
            x: t.c < e.c ? -j : ee
        };
        q.to(t.card, { ...r,
            duration: 1,
            ease: p(`brandGrow`)
        }, 0)
    }), q.set(o.map(e => e.card), {
        rotationY: -90,
        visibility: `hidden`
    }, 0), o.forEach(e => {
        let t = e.id === A ? .55 : .45 + sr(e.r, e.c, _, v, .6);
        q.set(e.el, {
            backgroundColor: `#fff`,
            outline: `${e.id===A?1:2}px solid #fff`
        }, t), q.set(e.card, {
            visibility: `visible`
        }, t), q.to(e.card, {
            rotationY: 0,
            duration: .6,
            ease: p(`brandIn`),
            onUpdate: Gn
        }, t)
    }), q.set([B, Jt], {
        visibility: `hidden`
    }), q.set(E(`.bgrid`, K), {
        visibility: `visible`
    });
    let P = E(`.bcard--cta`, K);
    if (P && lr[i]) {
        let e = cr + lr[i];
        P.addEventListener(`click`, t => {
            t.preventDefault(), q && q.progress() === 1 && Fr(e, o, c, l, o.find(e => e.card === P), s, a)
        }), o.forEach(e => {
            e.card !== P && e.id !== A && (e.card.classList.add(`bcard--link`), e.card.addEventListener(`click`, () => {
                q && q.progress() === 1 && window.HAIntro && Kr(i, o, c, l, e, s, a, Er(i, e.card))
            }))
        }), s.classList.add(`bcard--link`), s.addEventListener(`click`, () => P.click())
    }
}
var _r = {
        w: 2272,
        h: 1212,
        capTop: 83,
        base: 1128,
        left: {
            C: 37,
            U: 765,
            L: 1535,
            T: 1960
        }
    },
    vr = {
        C: {
            d: `M446 420C440 508 427 677 247 677C57 677 30 463 30 330C30 113 94 -10 243 -10C424 -10 437 174 441 233L325 242C316 138 298 109 246 109C217 109 202 123 191 150C175 192 175 273 175 324C175 363 175 466 193 514C205 546 220 558 250 558C315 558 323 478 325 410Z`,
            pts: [
                [446, 420],
                [247, 677],
                [30, 330],
                [243, -10],
                [441, 233],
                [325, 242],
                [246, 109],
                [191, 150],
                [175, 324],
                [193, 514],
                [250, 558],
                [325, 410]
            ]
        },
        U: {
            d: `M45 667V238C45 67 89 -10 241 -10C425 -10 432 131 432 249V667H316V249C316 171 315 112 250 112C189 112 182 159 182 242V667Z`,
            pts: [
                [45, 667],
                [45, 238],
                [241, -10],
                [432, 249],
                [432, 667],
                [316, 667],
                [316, 249],
                [250, 112],
                [182, 242],
                [182, 667]
            ]
        },
        L: {
            d: `M51 0H357V123H188V667H51Z`,
            pts: [
                [51, 0],
                [357, 0],
                [357, 123],
                [188, 123],
                [188, 667],
                [51, 667]
            ]
        },
        T: {
            d: `M246 541H358V667H0V541H109V0H246Z`,
            pts: [
                [246, 541],
                [358, 541],
                [358, 667],
                [0, 667],
                [0, 541],
                [109, 541],
                [109, 0],
                [246, 0]
            ]
        }
    },
    yr = {
        C: {
            on: [
                [446, 420],
                [247, 677],
                [30, 330],
                [243, -10],
                [441, 233],
                [325, 242],
                [246, 109],
                [191, 150],
                [175, 324],
                [193, 514],
                [250, 558],
                [325, 410]
            ],
            h: [
                [
                    [446, 420],
                    [440, 508]
                ],
                [
                    [247, 677],
                    [427, 677]
                ],
                [
                    [247, 677],
                    [57, 677]
                ],
                [
                    [30, 330],
                    [30, 463]
                ],
                [
                    [30, 330],
                    [30, 113]
                ],
                [
                    [243, -10],
                    [94, -10]
                ],
                [
                    [243, -10],
                    [424, -10]
                ],
                [
                    [441, 233],
                    [437, 174]
                ],
                [
                    [325, 242],
                    [316, 138]
                ],
                [
                    [246, 109],
                    [298, 109]
                ],
                [
                    [246, 109],
                    [217, 109]
                ],
                [
                    [191, 150],
                    [202, 123]
                ],
                [
                    [191, 150],
                    [175, 192]
                ],
                [
                    [175, 324],
                    [175, 273]
                ],
                [
                    [175, 324],
                    [175, 363]
                ],
                [
                    [193, 514],
                    [175, 466]
                ],
                [
                    [193, 514],
                    [205, 546]
                ],
                [
                    [250, 558],
                    [220, 558]
                ],
                [
                    [250, 558],
                    [315, 558]
                ],
                [
                    [325, 410],
                    [323, 478]
                ]
            ]
        },
        U: {
            on: [
                [45, 667],
                [45, 238],
                [241, -10],
                [432, 249],
                [432, 667],
                [316, 667],
                [316, 249],
                [250, 112],
                [182, 242],
                [182, 667]
            ],
            h: [
                [
                    [45, 238],
                    [45, 67]
                ],
                [
                    [241, -10],
                    [89, -10]
                ],
                [
                    [241, -10],
                    [425, -10]
                ],
                [
                    [432, 249],
                    [432, 131]
                ],
                [
                    [316, 249],
                    [316, 171]
                ],
                [
                    [250, 112],
                    [315, 112]
                ],
                [
                    [250, 112],
                    [189, 112]
                ],
                [
                    [182, 242],
                    [182, 159]
                ]
            ]
        },
        L: {
            on: [
                [51, 0],
                [357, 0],
                [357, 123],
                [188, 123],
                [188, 667],
                [51, 667]
            ],
            h: []
        },
        T: {
            on: [
                [246, 541],
                [358, 541],
                [358, 667],
                [0, 667],
                [0, 541],
                [109, 541],
                [109, 0],
                [246, 0]
            ],
            h: []
        }
    },
    br = {
        C: 30,
        U: 45,
        L: 51,
        T: 0
    },
    xr = { ...Object.fromEntries(Object.keys(vr).map(e => [e, {
            d: vr[e].d,
            ...yr[e]
        }])),
        S: {
            d: `M388 524C377 562 343 677 206 677C88 677 24 575 24 474C24 432 36 391 54 363C83 317 124 298 208 256C234 244 264 225 264 180C264 164 258 110 196 110C148 110 125 137 109 208L0 170C12 105 44 -10 196 -10C325 -10 398 77 398 201C398 328 312 368 271 388C173 433 152 443 152 492C152 503 155 557 210 557C239 557 270 544 286 479Z`,
            on: [
                [388, 524],
                [206, 677],
                [24, 474],
                [54, 363],
                [208, 256],
                [264, 180],
                [196, 110],
                [109, 208],
                [0, 170],
                [196, -10],
                [398, 201],
                [271, 388],
                [152, 492],
                [210, 557],
                [286, 479]
            ],
            h: [
                [
                    [388, 524],
                    [377, 562]
                ],
                [
                    [206, 677],
                    [343, 677]
                ],
                [
                    [206, 677],
                    [88, 677]
                ],
                [
                    [24, 474],
                    [24, 575]
                ],
                [
                    [24, 474],
                    [24, 432]
                ],
                [
                    [54, 363],
                    [36, 391]
                ],
                [
                    [54, 363],
                    [83, 317]
                ],
                [
                    [208, 256],
                    [124, 298]
                ],
                [
                    [208, 256],
                    [234, 244]
                ],
                [
                    [264, 180],
                    [264, 225]
                ],
                [
                    [264, 180],
                    [264, 164]
                ],
                [
                    [196, 110],
                    [258, 110]
                ],
                [
                    [196, 110],
                    [148, 110]
                ],
                [
                    [109, 208],
                    [125, 137]
                ],
                [
                    [0, 170],
                    [12, 105]
                ],
                [
                    [196, -10],
                    [44, -10]
                ],
                [
                    [196, -10],
                    [325, -10]
                ],
                [
                    [398, 201],
                    [398, 77]
                ],
                [
                    [398, 201],
                    [398, 328]
                ],
                [
                    [271, 388],
                    [312, 368]
                ],
                [
                    [271, 388],
                    [173, 433]
                ],
                [
                    [152, 492],
                    [152, 443]
                ],
                [
                    [152, 492],
                    [152, 503]
                ],
                [
                    [210, 557],
                    [155, 557]
                ],
                [
                    [210, 557],
                    [239, 557]
                ],
                [
                    [286, 479],
                    [270, 544]
                ]
            ]
        },
        P: {
            d: `M51 0L185 0L185 246L225 246C259 246 318 246 362 278C407 312 431 381 431 455C431 508 420 561 390 604C347 667 281 667 218 667L51 667ZM185 562L218 562C275 562 289 520 289 466C289 379 264 363 218 363L185 363Z`,
            on: [
                [51, 0],
                [185, 0],
                [185, 246],
                [225, 246],
                [362, 278],
                [431, 455],
                [390, 604],
                [218, 667],
                [51, 667],
                [185, 562],
                [218, 562],
                [289, 466],
                [218, 363],
                [185, 363]
            ],
            h: [
                [
                    [225, 246],
                    [259, 246]
                ],
                [
                    [362, 278],
                    [318, 246]
                ],
                [
                    [362, 278],
                    [407, 312]
                ],
                [
                    [431, 455],
                    [431, 381]
                ],
                [
                    [431, 455],
                    [431, 508]
                ],
                [
                    [390, 604],
                    [420, 561]
                ],
                [
                    [390, 604],
                    [347, 667]
                ],
                [
                    [218, 667],
                    [281, 667]
                ],
                [
                    [218, 562],
                    [275, 562]
                ],
                [
                    [289, 466],
                    [289, 520]
                ],
                [
                    [289, 466],
                    [289, 379]
                ],
                [
                    [218, 363],
                    [264, 363]
                ]
            ]
        },
        O: {
            d: `M240 677C83 677 30 545 30 341C30 234 43 136 86 66C94 53 133 -10 237 -10C402 -10 447 132 447 329C447 531 401 677 240 677ZM237 558C263 558 278 548 289 515C302 475 302 381 302 340C302 331 302 214 294 168C288 133 277 109 240 109C206 109 194 131 187 158C175 205 175 270 175 327C175 411 177 483 189 516C200 546 216 558 237 558Z`,
            on: [
                [240, 677],
                [30, 341],
                [86, 66],
                [237, -10],
                [447, 329],
                [237, 558],
                [289, 515],
                [302, 340],
                [294, 168],
                [240, 109],
                [187, 158],
                [175, 327],
                [189, 516]
            ],
            h: [
                [
                    [240, 677],
                    [83, 677]
                ],
                [
                    [30, 341],
                    [30, 545]
                ],
                [
                    [30, 341],
                    [30, 234]
                ],
                [
                    [86, 66],
                    [43, 136]
                ],
                [
                    [86, 66],
                    [94, 53]
                ],
                [
                    [237, -10],
                    [133, -10]
                ],
                [
                    [237, -10],
                    [402, -10]
                ],
                [
                    [447, 329],
                    [447, 132]
                ],
                [
                    [447, 329],
                    [447, 531]
                ],
                [
                    [240, 677],
                    [401, 677]
                ],
                [
                    [237, 558],
                    [263, 558]
                ],
                [
                    [289, 515],
                    [278, 548]
                ],
                [
                    [289, 515],
                    [302, 475]
                ],
                [
                    [302, 340],
                    [302, 381]
                ],
                [
                    [302, 340],
                    [302, 331]
                ],
                [
                    [294, 168],
                    [302, 214]
                ],
                [
                    [294, 168],
                    [288, 133]
                ],
                [
                    [240, 109],
                    [277, 109]
                ],
                [
                    [240, 109],
                    [206, 109]
                ],
                [
                    [187, 158],
                    [194, 131]
                ],
                [
                    [187, 158],
                    [175, 205]
                ],
                [
                    [175, 327],
                    [175, 270]
                ],
                [
                    [175, 327],
                    [175, 411]
                ],
                [
                    [189, 516],
                    [177, 483]
                ],
                [
                    [189, 516],
                    [200, 546]
                ],
                [
                    [237, 558],
                    [216, 558]
                ]
            ]
        },
        R: {
            d: `M51 0L185 0L185 262L228 262L303 0L447 0L346 289C377 308 433 343 433 469C433 494 433 573 371 631C336 663 295 667 223 667L51 667ZM185 562L223 562C267 562 297 539 297 470C297 407 276 372 223 372L185 372Z`,
            on: [
                [51, 0],
                [185, 0],
                [185, 262],
                [228, 262],
                [303, 0],
                [447, 0],
                [346, 289],
                [433, 469],
                [371, 631],
                [223, 667],
                [51, 667],
                [185, 562],
                [223, 562],
                [297, 470],
                [223, 372],
                [185, 372]
            ],
            h: [
                [
                    [346, 289],
                    [377, 308]
                ],
                [
                    [433, 469],
                    [433, 343]
                ],
                [
                    [433, 469],
                    [433, 494]
                ],
                [
                    [371, 631],
                    [433, 573]
                ],
                [
                    [371, 631],
                    [336, 663]
                ],
                [
                    [223, 667],
                    [295, 667]
                ],
                [
                    [223, 562],
                    [267, 562]
                ],
                [
                    [297, 470],
                    [297, 539]
                ],
                [
                    [297, 470],
                    [297, 407]
                ],
                [
                    [223, 372],
                    [276, 372]
                ]
            ]
        },
        G: {
            d: `M442 352L240 352L240 241L323 241C322 126 289 109 250 109C192 109 171 158 171 318C171 371 172 467 187 511C198 541 214 558 249 558C309 558 317 504 328 430L441 451C434 526 409 677 248 677C66 677 30 479 30 325C30 127 84 -10 234 -10C317 -10 344 32 367 80L383 0L442 0Z`,
            on: [
                [442, 352],
                [240, 352],
                [240, 241],
                [323, 241],
                [250, 109],
                [171, 318],
                [187, 511],
                [249, 558],
                [328, 430],
                [441, 451],
                [248, 677],
                [30, 325],
                [234, -10],
                [367, 80],
                [383, 0],
                [442, 0]
            ],
            h: [
                [
                    [323, 241],
                    [322, 126]
                ],
                [
                    [250, 109],
                    [289, 109]
                ],
                [
                    [250, 109],
                    [192, 109]
                ],
                [
                    [171, 318],
                    [171, 158]
                ],
                [
                    [171, 318],
                    [171, 371]
                ],
                [
                    [187, 511],
                    [172, 467]
                ],
                [
                    [187, 511],
                    [198, 541]
                ],
                [
                    [249, 558],
                    [214, 558]
                ],
                [
                    [249, 558],
                    [309, 558]
                ],
                [
                    [328, 430],
                    [317, 504]
                ],
                [
                    [441, 451],
                    [434, 526]
                ],
                [
                    [248, 677],
                    [409, 677]
                ],
                [
                    [248, 677],
                    [66, 677]
                ],
                [
                    [30, 325],
                    [30, 479]
                ],
                [
                    [30, 325],
                    [30, 127]
                ],
                [
                    [234, -10],
                    [84, -10]
                ],
                [
                    [234, -10],
                    [317, -10]
                ],
                [
                    [367, 80],
                    [344, 32]
                ]
            ]
        },
        é: {
            d: `M365 225C365 268 365 350 342 403C320 454 280 503 197 503C54 503 20 364 20 243C20 90 68 -10 198 -10C312 -10 355 79 360 161L255 170C248 121 240 89 202 89C154 89 146 138 148 225ZM147 306C149 347 153 413 200 413C231 413 245 383 246 306ZM317 648L260 714L123 583L163 540Z`,
            on: [
                [365, 225],
                [342, 403],
                [197, 503],
                [20, 243],
                [198, -10],
                [360, 161],
                [255, 170],
                [202, 89],
                [148, 225],
                [147, 306],
                [200, 413],
                [246, 306],
                [317, 648],
                [260, 714],
                [123, 583],
                [163, 540]
            ],
            h: [
                [
                    [365, 225],
                    [365, 268]
                ],
                [
                    [342, 403],
                    [365, 350]
                ],
                [
                    [342, 403],
                    [320, 454]
                ],
                [
                    [197, 503],
                    [280, 503]
                ],
                [
                    [197, 503],
                    [54, 503]
                ],
                [
                    [20, 243],
                    [20, 364]
                ],
                [
                    [20, 243],
                    [20, 90]
                ],
                [
                    [198, -10],
                    [68, -10]
                ],
                [
                    [198, -10],
                    [312, -10]
                ],
                [
                    [360, 161],
                    [355, 79]
                ],
                [
                    [255, 170],
                    [248, 121]
                ],
                [
                    [202, 89],
                    [240, 89]
                ],
                [
                    [202, 89],
                    [154, 89]
                ],
                [
                    [148, 225],
                    [146, 138]
                ],
                [
                    [147, 306],
                    [149, 347]
                ],
                [
                    [200, 413],
                    [153, 413]
                ],
                [
                    [200, 413],
                    [231, 413]
                ],
                [
                    [246, 306],
                    [245, 383]
                ]
            ]
        },
        n: {
            d: `M38 0L166 0L166 335C166 367 169 398 207 398C246 398 246 370 246 335L246 0L374 0L374 345C374 417 374 503 263 503C196 503 172 465 152 420L152 493L38 493Z`,
            on: [
                [38, 0],
                [166, 0],
                [166, 335],
                [207, 398],
                [246, 335],
                [246, 0],
                [374, 0],
                [374, 345],
                [263, 503],
                [152, 420],
                [152, 493],
                [38, 493]
            ],
            h: [
                [
                    [166, 335],
                    [166, 367]
                ],
                [
                    [207, 398],
                    [169, 398]
                ],
                [
                    [207, 398],
                    [246, 398]
                ],
                [
                    [246, 335],
                    [246, 370]
                ],
                [
                    [374, 345],
                    [374, 417]
                ],
                [
                    [263, 503],
                    [374, 503]
                ],
                [
                    [263, 503],
                    [196, 503]
                ],
                [
                    [152, 420],
                    [172, 465]
                ]
            ]
        }
    },
    Sr = {
        culture: {
            u: (_r.base - _r.capTop) / 667,
            base: _r.base,
            guides: [68.5, 1144.5, 36.5],
            letters: [`C`, `U`, `L`, `T`].map(e => [e, _r.left[e] - br[e] * (_r.base - _r.capTop) / 667])
        },
        sport: {
            u: 1.5313,
            base: 1099.19,
            guides: [62.5, 1114.5, 30.5],
            letters: [
                [`S`, 31],
                [`P`, 658],
                [`O`, 1337],
                [`R`, 2067.5]
            ]
        },
        generosite: {
            u: 1.456,
            base: 1109.5,
            guides: [69.5, 1124.5, 65.5],
            letters: [
                [`G`, 22],
                [`é`, 716.5],
                [`n`, 1262.5],
                [`é`, 1858]
            ]
        }
    },
    Cr = {
        line: `#5f8fd0`,
        hatch: `#3a64a0`
    },
    J = {
        gd: .95,
        lead: -.2,
        ult: 0,
        trace: .7,
        tstep: .16,
        pts: .6,
        hat: -.1,
        sweep: 1.1,
        line: .35,
        gap: 6.6,
        hw: 1.4,
        relay: .3
    };

function wr(e, {
    target: t,
    from: n,
    J: r
}, i = `culture`) {
    let a = Sr[i],
        o = n.card,
        s = E(`.baa`, o),
        c = o.getBoundingClientRect(),
        l = t.getBoundingClientRect(),
        u = r.layer(),
        d = (e, t = {}) => {
            let n = document.createElementNS(`http://www.w3.org/2000/svg`, e);
            return Object.entries(t).forEach(([e, t]) => n.setAttribute(e, t)), n
        },
        f = l.width / 1116.28,
        p = document.createElement(`div`);
    Object.assign(p.style, {
        position: `fixed`,
        left: `${l.left}px`,
        top: `${l.top}px`,
        width: `${l.width}px`,
        height: `${l.height}px`,
        pointerEvents: `none`,
        visibility: `hidden`,
        background: getComputedStyle(o).backgroundColor || `#101010`,
        transformOrigin: `0 0`
    });
    let m = d(`svg`, {
        width: innerWidth,
        height: innerHeight,
        viewBox: `0 0 ${innerWidth} ${innerHeight}`
    });
    Object.assign(m.style, {
        position: `fixed`,
        left: 0,
        top: 0,
        overflow: `visible`,
        pointerEvents: `none`,
        visibility: `hidden`,
        maxWidth: `none`
    });
    let h = l.width / _r.w,
        g = a.u * h,
        _ = l.top + a.base * h,
        v = d(`defs`),
        y = d(`clipPath`, {
            id: `ha-cult-cadre`
        });
    y.append(d(`rect`, {
        x: l.left,
        y: l.top,
        width: l.width,
        height: l.height
    })), v.append(y), m.append(v);
    let b = d(`g`, {
        "clip-path": `url(#ha-cult-cadre)`
    });
    m.append(b);
    let x = l.top + a.guides[0] * h,
        S = l.top + a.guides[1] * h,
        C = l.left + a.guides[2] * h,
        w = l.right + 4,
        T = [
            [C, x, w, x],
            [C, S, w, S],
            [C, x, C, S]
        ].map(([e, t, n, r]) => d(`line`, {
            x1: e,
            y1: t,
            x2: n,
            y2: r,
            stroke: Cr.line,
            "stroke-width": 1.2 * f,
            pathLength: 1,
            "stroke-dasharray": `1 1`,
            "stroke-dashoffset": 1
        }));
    b.append(...T);
    let D = getComputedStyle(s).color || `#ffffff`,
        O = a.letters.map(([e, t], n) => {
            let r = d(`g`),
                i = n === 0,
                a = d(`path`, {
                    d: xr[e].d,
                    transform: `scale(1,-1)`,
                    fill: D,
                    "fill-opacity": +!!i,
                    stroke: Cr.line,
                    "stroke-width": 1.6 * f / g,
                    "stroke-opacity": +!i,
                    pathLength: 1
                });
            i || (a.setAttribute(`stroke-dasharray`, `1 1`), a.setAttribute(`stroke-dashoffset`, 1)), r.append(a);
            let o = [],
                s = [],
                c = 3.3 * f / g,
                u = 1.6 * f / g;
            xr[e].h.forEach(([e, t]) => {
                let n = d(`line`, {
                        x1: e[0],
                        y1: -e[1],
                        x2: t[0],
                        y2: -t[1],
                        stroke: `#7d8fa8`,
                        "stroke-width": f / g,
                        pathLength: 1,
                        "stroke-dasharray": `1 1`,
                        "stroke-dashoffset": 1
                    }),
                    i = d(`circle`, {
                        cx: t[0],
                        cy: -t[1],
                        r: u,
                        fill: `#8fb6ec`
                    });
                s.push(n, i), r.append(n, i)
            }), xr[e].on.forEach(([e, t]) => {
                let n = d(`circle`, {
                    cx: e,
                    cy: -t,
                    r: c,
                    fill: `#daf1ff`,
                    stroke: `#4f81c9`,
                    "stroke-width": f,
                    "vector-effect": `non-scaling-stroke`
                });
                o.push(n), r.append(n)
            }), (i ? m : b).append(r);
            let p = l.left + t * h;
            return gsap.set(r, {
                x: p,
                y: _,
                scale: g,
                svgOrigin: `0 0`
            }), {
                g: r,
                line: a,
                X: p,
                dots: o,
                hands: s,
                ch: e
            }
        }),
        k = d(`clipPath`, {
            id: `ha-cult-lettres`
        });
    O.forEach(e => k.append(d(`path`, {
        d: xr[e.ch].d,
        transform: `translate(${e.X} ${_}) scale(${g} ${-g})`
    }))), v.append(k);
    let A = d(`g`, {
        "clip-path": `url(#ha-cult-lettres)`
    });
    b.insertBefore(A, b.firstChild);
    let j = J.gap * f * Math.SQRT2,
        ee = [];
    for (let e = l.left + l.top; e <= l.right + l.bottom; e += j) {
        let t = d(`line`, {
            x1: e - l.bottom,
            y1: l.bottom,
            x2: e - l.top,
            y2: l.top,
            stroke: Cr.hatch,
            "stroke-width": J.hw * f,
            pathLength: 1,
            "stroke-dasharray": `1 1`,
            "stroke-dashoffset": 1
        });
        A.append(t), ee.push(t)
    }
    let M = document.createElement(`div`);
    M.append(p, m), u.append(M), Y = p, p._extra = [m, M];
    let N = document.createRange();
    N.selectNodeContents(s);
    let P = N.getBoundingClientRect(),
        te = getComputedStyle(s),
        ne = parseFloat(te.fontSize) * (s.getBoundingClientRect().width / (s.offsetWidth || 1)),
        re = document.createElement(`canvas`).getContext(`2d`);
    re.font = `${te.fontWeight} ${ne}px ${te.fontFamily}`;
    let ie = P.top + re.measureText(O[0].ch).fontBoundingBoxAscent,
        ae = ne / 1e3,
        oe = Nr,
        se = J.gd,
        ce = oe + se;
    e.set([p, m], {
        visibility: `visible`
    }, 0), e.set(s, {
        visibility: `hidden`
    }, 0), e.set(t, {
        visibility: `hidden`
    }, 0), e.fromTo(p, {
        x: c.left - l.left,
        y: c.top - l.top,
        scaleX: c.width / l.width,
        scaleY: c.height / l.height
    }, {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: se,
        ease: `ha-sig`,
        immediateRender: !0
    }, oe), e.to(p, {
        backgroundColor: `#000000`,
        duration: se,
        ease: `none`
    }, oe), e.fromTo(O[0].g, {
        x: P.left,
        y: ie,
        scale: ae
    }, {
        x: O[0].X,
        y: _,
        scale: g,
        duration: se,
        ease: `ha-sig`,
        immediateRender: !0
    }, oe), e.to(O[0].line, {
        attr: {
            "fill-opacity": 0,
            "stroke-opacity": 1
        },
        duration: se * .5,
        ease: `power2.inOut`
    }, oe + se * .3);
    let le = ce + J.lead;
    T.forEach((t, n) => e.to(t, {
        attr: {
            "stroke-dashoffset": 0
        },
        duration: J.trace,
        ease: `power2.inOut`
    }, le - .15 + n * .06));
    let ue = le + J.ult;
    O.slice(1).forEach((t, n) => e.to(t.line, {
        attr: {
            "stroke-dashoffset": 0
        },
        duration: J.trace,
        ease: `power2.inOut`
    }, ue + n * J.tstep)), O.forEach((t, n) => {
        let r = n === 0 ? le - .1 : ue + (n - 1) * J.tstep + J.trace * .55;
        gsap.set(t.dots, {
            scale: 0,
            transformOrigin: `50% 50%`
        }), e.to(t.dots, {
            scale: 1,
            duration: .35,
            ease: `back.out(2.2)`,
            stagger: J.pts / Math.max(1, t.dots.length)
        }, r);
        let i = t.hands.filter(e => e.tagName === `line`),
            a = t.hands.filter(e => e.tagName === `circle`);
        a.length && (gsap.set(a, {
            scale: 0,
            transformOrigin: `50% 50%`
        }), e.to(i, {
            attr: {
                "stroke-dashoffset": 0
            },
            duration: .4,
            ease: `power2.out`,
            stagger: .03
        }, r + .15), e.to(a, {
            scale: 1,
            duration: .3,
            ease: `power2.out`,
            stagger: .03
        }, r + .35))
    });
    let de = le + J.hat;
    e.to(ee, {
        attr: {
            "stroke-dashoffset": 0
        },
        duration: J.line,
        ease: `power2.out`,
        stagger: {
            amount: J.sweep
        }
    }, de);
    let fe = de + J.sweep + J.line + .15;
    return e.set(t, {
        visibility: `visible`
    }, fe), e.to(M, {
        opacity: 0,
        duration: J.relay,
        ease: `power1.inOut`
    }, fe), e.set([p, m], {
        visibility: `hidden`
    }, fe + J.relay + .02), fe + J.relay
}
var Tr = {
    "/offres/culture/typographie": {
        find: () => {
            let e = document.querySelector(`.page__hero .media`);
            return e ? (document.addEventListener(`helloasso:intro-build`, () => {
                delete e.dataset.reveal, e.querySelectorAll(`img`).forEach(e => e.style.animation = `none`)
            }, {
                once: !0
            }), e) : null
        },
        play: wr
    }
};
[`sport`, `generosite`].forEach(e => {
    Tr[`/offres/${e}/typographie`] = {
        find: Tr[`/offres/culture/typographie`].find,
        play: (t, n) => wr(t, n, e)
    }
});

function Er(e, t) {
    let n = Gr[e];
    return t.querySelector(`.baa`) ? `${n}/typographie` : t.querySelector(`.bbell`) || t.classList.contains(`bdisp`) ? `${n}/display-graphique` : t.querySelector(`.bsay`) ? `${n}/identite-verbale` : t.classList.contains(`bpal`) ? `${n}/couleurs` : t.querySelector(`.bfamille, .bcoureur`) || /url\(/.test(t.style.background) ? e === `generosite` ? `${n}/display-graphique/mix-media` : `${n}/direction-photographique` : `${n}/couleurs`
}
var Dr = null,
    Or = null,
    kr = null,
    Y = null,
    Ar = null,
    jr = 0,
    Mr = .45,
    Nr = .3,
    Pr = 1.25;
async function Fr(e, t, n, i, a, o, s) {
    let c = Object.keys(lr).find(t => e.endsWith(lr[t]));
    return c && window.HAIntro ? Kr(c, t, n, i, a, o, s) : r(e)
}
var Ir = {
    icon: [`index.html`, `icon`],
    bell: [`iconographie.html`, ``],
    aa: [`typographie.html`, ``],
    rose: [`couleurs.html`, ``],
    lila: [`couleurs.html`, ``],
    vert: [`couleurs.html`, ``],
    sahara: [`couleurs.html`, ``],
    prune: [`couleurs.html`, ``],
    vanille: [`couleurs.html`, ``],
    cuir: [`couleurs.html`, ``]
};
async function Lr(e) {
    let t = pi(e);
    if (!Ir[t] || !gi()) return;
    let [n, i] = Ir[t];
    return `` + n, li[t] && window.HAIntro ? Rr(e, t) : r(n)
}
async function Rr(e, t) {
    let n = li[t];
    [...V, ...U].forEach(e => e.hoverTl && e.hoverTl.progress(1));
    let i = n.fly.source(e);
    if (!i || i.rect.width < 1) return r(Ir[t][0]);
    let a = hi(),
        o = a.time() > a.labels.s4 + .01 ? U.filter(e => !/50%/.test(e.el.style.clipPath || ``)) : [];
    e.more && !o.includes(e) && o.push(e);
    let s = [...V, ...o],
        c = Math.max(1, ...s.map(t => Math.hypot(t.r - e.r, (t.c - e.c) * .97))),
        l = Math.hypot(3, 7) / c,
        u = document.createElement(`div`);
    u.className = `bleave`;
    let d = s.map(e => {
        let t = document.createElement(`div`);
        t.className = `bwhite`, Object.assign(t.style, {
            left: `${e.c*F}px`,
            top: `${e.r*L}px`
        }), t.innerHTML = `<div class="bflip"><div class="bface bface--front"></div><div class="bface bface--back"></div></div>`;
        let n = E(`.bface--front`, t);
        return Object.assign(n.style, {
            width: `${I}px`,
            height: `${R}px`
        }), n.appendChild(e.card.cloneNode(!0)), u.appendChild(t), {
            el: E(`.bflip`, t),
            r: e.r,
            c: e.c,
            h: e
        }
    });
    return B.appendChild(u), Wr({
        route: n.route,
        targetKey: typeof n.target == `function` ? n.target(e) : n.target,
        layer: u,
        hide: s.map(e => e.card),
        wave: (t, r) => d.forEach(i => {
            t.fromTo(i.el, {
                rotationY: 0
            }, {
                rotationY: 180,
                duration: r,
                ease: `power3.inOut`,
                onUpdate: Gn
            }, (n.fly.waveAt || 0) + sr(i.r, i.c, e.r, e.c, Mr * l))
        }),
        waveAt: n.fly.waveAt || 0,
        fly: (r, a, o) => n.fly.play(r, {
            h: e,
            key: t,
            src: i,
            target: a,
            layer: u,
            flips: d,
            J: o
        }),
        findTarget: n.find || null
    })
}
var zr = new Set([` `, `PageUp`, `PageDown`, `Home`, `End`, `ArrowUp`, `ArrowDown`]);

function Br(e) {
    e.target && e.target.closest && e.target.closest(`select, input, textarea, [contenteditable]`) || (e.type !== `keydown` || zr.has(e.key)) && (e.preventDefault(), e.stopImmediatePropagation())
}
var Vr = !1;

function Hr(e) {
    if (e === Vr) return;
    Vr = e;
    let t = e ? `addEventListener` : `removeEventListener`;
    [`wheel`, `touchmove`, `keydown`].forEach(e => window[t](e, Br, {
        capture: !0,
        passive: !1
    }))
}
var Ur = 1.2;
async function Wr({
    route: e,
    targetKey: t,
    layer: n,
    hide: r,
    wave: i,
    waveAt: a = 0,
    fly: o,
    before: s = () => {},
    after: c = () => {},
    waveOnly: l = !1,
    findTarget: u = null
}) {
    ho();
    let d = window.HAIntro,
        f = kr = gsap.timeline({
            paused: !0
        }),
        p = 0;
    Ar = `site`;
    let m = eo;
    io(!0);
    let h = Z && Z.getTween(!0);
    h && h.kill(), Ri(!1);
    let g = scrollY,
        _ = hi().time();
    ScrollTrigger.getAll().forEach(e => e.disable(!1)), io(!1), Hr(!0);
    let v = E(`.viewport`),
        y = [v.parentNode, v.nextSibling];
    v.style.background = `var(--blanc)`, gsap.set(Ya, {
        visibility: `hidden`
    }), await d.go(e, t, v, {
        back: () => new Promise(e => {
            Hr(!0), d.unland(t), f.pause().time(p + .05), f.eventCallback(`onReverseComplete`, e), f.timeScale(Ur).reverse()
        }),
        restore: () => {
            f.kill(), document.documentElement.classList.add(`is-ready`), y[0].insertBefore(v, y[1]), v.style.removeProperty(`background`), v.style.removeProperty(`display`), n.remove(), gsap.set(r, {
                clearProps: `visibility`
            }), gsap.set(Ya, {
                clearProps: `visibility`
            }), Y && (Y._extra || []).forEach(e => e.remove()), Y && Y.remove(), Y = null, kr = null, Ar = null, c();
            let e = hi(),
                t = (e.labels.s5 - _) / ji();
            ao(Z && t >= 0 && t <= 1 ? Z.start + (Z.end - Z.start) * t : g), ScrollTrigger.getAll().forEach(e => e.enable(!1)), ScrollTrigger.refresh(), Z && t >= 0 && t <= 1 ? (Z.update(), Ri(!1), Ei.progress(t)) : e.time(_), Ni = !0, Kn = { ...qn
            }, io(m), Hr(!1)
        }
    });
    let b = u ? u() : d.target(t);
    if (!b && !l) {
        d.build(t), d.done(t), Hr(!1);
        return
    }
    let x = .6,
        S = a + Mr + x * .55;
    return s(f), p = b ? o(f, b, d) : S + .35, f.set(n, {
        visibility: `visible`
    }, 0), f.set(r, {
        visibility: `hidden`
    }, 0), i(f, x), f.call(() => {
        f.reversed() ? v.style.removeProperty(`display`) : (d.build(t), v.style.display = `none`)
    }, null, S), f.call(() => {
        f.reversed() ? d.unland(t) : (d.done(t), Hr(!1))
    }, null, p + .02), f.set({}, {}, p + .1), f.play()
}
var Gr = {
    generosite: `/offres/generosite`,
    sport: `/offres/sport`,
    culture: `/offres/culture`
};
async function Kr(e, t, n, i, a, o, s, c = null) {
    if (kr) return kr;
    let l = n.getBoundingClientRect();
    if (l.width < 1 && !c) return r(lr[e]);
    K.classList.add(`is-leaving`);
    let u = document.createElement(`div`);
    u.className = `bleave`;
    let d = [];
    for (let e = z.r0; e <= z.r1; e++)
        for (let n = z.c0; n <= z.c1; n++) {
            let r = document.createElement(`div`);
            r.className = `bwhite`, Object.assign(r.style, {
                left: `${n*F}px`,
                top: `${e*L}px`
            }), r.innerHTML = `<div class="bflip"><div class="bface bface--front"></div><div class="bface bface--back"></div></div>`;
            let i = E(`.bface--front`, r),
                a = t.find(t => t.r === e && t.c === n);
            if (a) Object.assign(i.style, {
                width: `${I}px`,
                height: `${R}px`
            }), i.appendChild(a.card.cloneNode(!0));
            else {
                let t = n === s.block + 3,
                    r = e === z.r1;
                Object.assign(i.style, {
                    width: `${t?I:F}px`,
                    height: `${r?R:L}px`,
                    background: s.color
                }), i.classList.add(`bslice`)
            }
            u.appendChild(r), d.push({
                el: E(`.bflip`, r),
                r: e,
                c: n
            })
        }
    K.appendChild(u);
    let f = null;
    if (c) {
        f = n.cloneNode(!0);
        let e = n.offsetLeft + n.parentElement.offsetLeft,
            t = n.offsetTop + n.parentElement.offsetTop;
        Object.assign(f.style, {
            left: `${e}px`,
            top: `${t}px`,
            zIndex: 1
        }), u.appendChild(f);
        let r = Math.min(z.r1, Math.floor((t + n.offsetHeight / 2) / L)),
            i = Math.min(z.c1, Math.floor((e + n.offsetWidth / 2) / F));
        f._at = jr + sr(r, i, a.r, a.c, Mr) + .12
    }
    let p = c && Tr[c];
    return Wr({
        route: c || Gr[e],
        targetKey: c ? `section` : `offre-picto`,
        layer: u,
        waveOnly: !!c,
        findTarget: p ? p.find : null,
        hide: [o, n, E(`.bgrid`, K), ...t.map(e => e.card)],
        before: e => {
            e.to(i, {
                yPercent: 140,
                duration: .45,
                ease: `ha-sig`
            }, 0), f && e.to(f, {
                autoAlpha: 0,
                duration: .3,
                ease: `power2.in`
            }, f._at)
        },
        after: () => K.classList.remove(`is-leaving`),
        wave: (e, t) => d.forEach(n => {
            e.fromTo(n.el, {
                rotationY: 0
            }, {
                rotationY: 180,
                duration: t,
                ease: `power3.inOut`,
                onUpdate: Gn
            }, jr + sr(n.r, n.c, a.r, a.c, Mr))
        }),
        fly: (t, r, i) => p ? p.play(t, {
            target: r,
            from: a,
            J: i
        }) : Zr(t, {
            S: l,
            iconSrc: n.src,
            target: r,
            J: i,
            frac: qr(e, `block`),
            ink: s.ink
        })
    })
}

function qr(e, t) {
    let n = dr[e][t],
        r = t === `block` ? ur[e].icon[3] : Object.values(xe).find(t => t.brand === e).icon[3];
    return [n[0] / r, n[1] / r, (n[2] - n[0]) / r]
}
var Jr = {
        lineAt: -1,
        lineDur: 1.6,
        lineStep: .08,
        rowGap: .3,
        greyAt: 0,
        greyDur: .75,
        pictoTraceAt: -.2,
        pictoTraceDur: .75,
        logoAt: 0,
        logoStep: .08,
        traceDur: .5,
        traceStep: .015,
        fillAt: .3,
        fillDur: .4,
        hold: .06
    },
    Yr = {};
setTimeout(() => [`culture`, `generosite`, `sport`].forEach(e => fetch(`/intro/assets/sm/offre-${e}.svg`).then(e => e.ok ? e.text() : ``).then(t => {
    t && (Yr[e] = t)
}).catch(() => {})), 1500);

function Xr(e, t, n, r, i) {
    let a = D(`path[stroke]`, t),
        o = D(`path[fill="#CECECE"]`, t),
        s = [];
    o.forEach(e => {
        let t = [...e.parentNode.children].find(e => e.getAttribute(`fill`) === `#E5E5E5`);
        if (!t) return;
        let n = t.cloneNode(!1);
        Object.entries({
            fill: `none`,
            stroke: `#CECECE`,
            "stroke-width": 1
        }).forEach(([e, t]) => n.setAttribute(e, t)), e.after(n), s.push(n)
    });
    let c = [...a, ...s];
    if (c.forEach(e => {
            e.setAttribute(`pathLength`, 1), e.setAttribute(`stroke-dasharray`, `1 1`)
        }), c.length && (e.fromTo(c, {
            attr: {
                "stroke-dashoffset": 1
            }
        }, {
            attr: {
                "stroke-dashoffset": 0
            },
            duration: r,
            ease: `sine.inOut`,
            stagger: i,
            immediateRender: !0
        }, n), e.fromTo(c, {
            attr: {
                "stroke-opacity": 0
            }
        }, {
            attr: {
                "stroke-opacity": 1
            },
            duration: r * .5,
            ease: `sine.out`,
            stagger: i,
            immediateRender: !0
        }, n)), o.length) {
        let t = n + r * .8 + i * (c.length - 1);
        e.fromTo(o, {
            autoAlpha: 0
        }, {
            autoAlpha: 1,
            duration: r * .4,
            ease: `sine.inOut`,
            immediateRender: !0
        }, t), s.length && e.to(s, {
            autoAlpha: 0,
            duration: r * .4,
            ease: `sine.inOut`
        }, t)
    }
}

function Zr(e, {
    S: t,
    iconSrc: n,
    target: r,
    J: i,
    frac: a,
    ink: o = `#ffffff`
}) {
    let s = r.getBoundingClientRect(),
        c = 1.55,
        l = Jr,
        u = 1 / 0,
        d = 1 / 0,
        f = -1 / 0;
    r.querySelectorAll(`path, polygon, rect, circle, ellipse`).forEach(e => {
        let t = e.getBoundingClientRect();
        t.width < .5 || (u = Math.min(u, t.left), d = Math.min(d, t.top), f = Math.max(f, t.right))
    });
    let p = isFinite(u) && s.width ? [(u - s.left) / s.width, (d - s.top) / s.width, (f - u) / s.width] : null,
        [m, h, g] = a && p ? a : [0, 0, 1],
        [_, v, y] = a && p ? p : [0, 0, 1],
        b = y / g,
        x = t.width / b,
        S = (_ - m * b) * x,
        C = (v - h * b) * x;
    Y = document.createElement(`div`), Y.className = `runfly`, Y.innerHTML = `<div class="runfly__card"><div class="runfly__face">${r.innerHTML}</div></div>`, Object.assign(Y.style, {
        width: `${x}px`,
        height: `${x*s.height/s.width}px`
    }), i.layer().appendChild(Y);
    let w = E(`.runfly__face svg`, Y);
    if (w && Object.assign(w.style, {
            maxWidth: `none`
        }), e.set(Y, {
            x: t.left - S,
            y: t.top - C,
            scale: 1,
            transformOrigin: `0 0`,
            visibility: `visible`
        }, 0), w) {
        let t = D(`path[fill="#E5E5E5"]`, w);
        t.length && e.fromTo(t, {
            attr: {
                fill: o
            }
        }, {
            attr: {
                fill: `#E5E5E5`
            },
            duration: Pr * l.greyDur,
            ease: `power2.out`,
            immediateRender: !0
        }, Nr + Pr * l.greyAt)
    }
    e.to(Y, {
        x: s.left,
        y: s.top,
        scale: s.width / x,
        duration: Pr,
        ease: `ha-sig`
    }, Nr);
    let T = r.closest(`.offre-thumbnail__layer`),
        O = r.closest(`figure`) ?.querySelector(`.media`),
        k = (r.closest(`.offre-thumbnail`) ?.className.match(/offre-thumbnail--(\w+)/) || [])[1],
        A = c;
    if (T && O && Yr[k]) {
        let t = T.getBoundingClientRect(),
            n = T.clientWidth / 1134,
            r = t.left + T.clientLeft - n,
            a = t.top + T.clientTop - n,
            o = s.left + s.width / 2,
            u = s.top + s.height / 2,
            d = document.createElement(`div`);
        Object.assign(d.style, {
            position: `fixed`,
            left: `${r}px`,
            top: `${a}px`,
            width: `${1136*n}px`,
            height: `${606*n}px`,
            clipPath: `inset(${n}px)`,
            pointerEvents: `none`,
            zIndex: 59,
            visibility: `hidden`
        }), d.innerHTML = Yr[k];
        let f = E(`svg`, d);
        Object.assign(f.style, {
            display: `block`,
            width: `100%`,
            height: `100%`,
            maxWidth: `none`
        }), i.layer().insertBefore(d, Y), (Y._extra = Y._extra || []).push(d);
        let [p, m] = ((e, t) => [(e - r) / n, (t - a) / n])(o, u), h = (t, n, r, i) => t.forEach((t, a) => e.fromTo(t, {
            [n]: 0,
            svgOrigin: `${p} ${m}`
        }, {
            [n]: 1,
            duration: l.lineDur,
            ease: `ha-sig`
        }, r + a * i)), g = c + l.lineAt, _ = e => D(`.ol-h[data-row="${e}"] line`, f), v = D(`.ol-v line`, f).sort((e, t) => Math.abs(+e.getAttribute(`x1`) - p) - Math.abs(+t.getAttribute(`x1`) - p));
        e.set(d, {
            visibility: `visible`
        }, 0), h(_(`mid`), `scaleX`, g, l.lineStep), h(v, `scaleY`, g + l.rowGap, l.lineStep), h([..._(`top`), ..._(`bottom`)], `scaleX`, g + 2 * l.rowGap, l.lineStep);
        let y = D(`.ol-logo`, f).map(e => {
            let t = e.getBBox();
            return {
                g: e,
                d: Math.hypot(t.x + t.width / 2 - p, t.y + t.height / 2 - m)
            }
        }).sort((e, t) => e.d - t.d);
        w && Xr(e, w, c + l.pictoTraceAt, l.pictoTraceDur, l.traceStep), y.forEach(({
            g: t
        }, n) => {
            let r = c + l.logoAt + n * l.logoStep,
                i = D(`path[fill="#E5E5E5"]`, t);
            Xr(e, t, r, l.traceDur, l.traceStep), i.length && e.fromTo(i, {
                attr: {
                    "fill-opacity": 0
                }
            }, {
                attr: {
                    "fill-opacity": 1
                },
                duration: l.fillDur,
                ease: `ha-out`,
                stagger: l.traceStep,
                immediateRender: !0
            }, r + l.fillAt)
        });
        let b = g + 2 * l.rowGap + (_(`top`).length + _(`bottom`).length - 1) * l.lineStep + l.lineDur;
        A = Math.max(c + l.logoAt + (y.length - 1) * l.logoStep + l.fillAt + l.fillDur, b) + l.hold, document.addEventListener(`helloasso:intro-build`, () => {
            delete O.dataset.reveal, O.querySelectorAll(`img`).forEach(e => e.style.animation = `none`)
        }, {
            once: !0
        }), e.set(O, {
            visibility: `hidden`
        }, 0), e.set(O, {
            visibility: `visible`
        }, A + .02), e.set(d, {
            visibility: `hidden`
        }, A + .02)
    }
    return e.set(Y, {
        visibility: `hidden`
    }, A + .02), A
}
async function Qr(e, t = e) {
    let n = e.brand;
    if (kr) return kr;
    if (!window.HAIntro) return r(lr[n]);
    [...V, ...U].forEach(e => e.hoverTl && e.hoverTl.progress(1));
    let i = E(`img`, t.card),
        a = i && i.getBoundingClientRect();
    if (!a || a.width < 1) return r(lr[n]);
    let o = hi(),
        s = o.time() > o.labels.s4 + .01 ? U.filter(e => !/50%/.test(e.el.style.clipPath || ``)) : [];
    t.more && !s.includes(t) && s.push(t);
    let c = [...V, ...s],
        l = Math.max(1, ...c.map(e => Math.hypot(e.r - t.r, (e.c - t.c) * .97))),
        u = Math.hypot(3, 7) / l,
        d = document.createElement(`div`);
    d.className = `bleave`;
    let f = c.map(e => {
        let t = document.createElement(`div`);
        t.className = `bwhite`, Object.assign(t.style, {
            left: `${e.c*F}px`,
            top: `${e.r*L}px`
        }), t.innerHTML = `<div class="bflip"><div class="bface bface--front"></div><div class="bface bface--back"></div></div>`;
        let n = E(`.bface--front`, t);
        return Object.assign(n.style, {
            width: `${I}px`,
            height: `${R}px`
        }), n.appendChild(e.card.cloneNode(!0)), d.appendChild(t), {
            el: E(`.bflip`, t),
            r: e.r,
            c: e.c,
            h: e
        }
    });
    B.appendChild(d);
    let p = f.find(e => e.h === t);
    return Wr({
        route: Gr[n],
        targetKey: `offre-picto`,
        layer: d,
        hide: c.map(e => e.card),
        wave: (e, n) => f.forEach(r => {
            e.fromTo(r.el, {
                rotationY: 0
            }, {
                rotationY: 180,
                duration: n,
                ease: `power3.inOut`,
                onUpdate: Gn
            }, sr(r.r, r.c, t.r, t.c, Mr * u))
        }),
        fly: (e, t, r) => (p && e.set(E(`img`, p.el), {
            visibility: `hidden`
        }, 0), Zr(e, {
            S: a,
            iconSrc: i.src,
            target: t,
            J: r,
            frac: qr(n, `home`),
            ink: `#101010`
        }))
    })
}
var $r = {
        source: e => {
            let t = E(`.hicon`, e.card);
            return t && {
                el: t,
                rect: t.getBoundingClientRect()
            }
        },
        play(e, {
            src: t,
            target: n,
            layer: r,
            J: i
        }) {
            let a = t.rect,
                o = n.getBoundingClientRect();
            Y = document.createElement(`div`), Y.className = `runfly runfly--app`, Y.innerHTML = `<div class="runfly__card"><div class="runfly__face"><div class="runfly__full" style="position:absolute;inset:0">${n.innerHTML}</div><img src="${t.el.src}" alt="" style="position:absolute;inset:0"></div></div>`, Object.assign(Y.style, {
                width: `${a.width}px`,
                height: `${a.height}px`
            }), i.layer().appendChild(Y), e.set(Y, {
                x: a.left,
                y: a.top,
                scale: 1,
                transformOrigin: `0 0`,
                visibility: `visible`
            }, 0), e.set(E(`.hicon`, r), {
                visibility: `hidden`
            }, 0), e.to(Y, {
                x: o.left,
                y: o.top,
                scale: o.width / a.width,
                duration: Pr,
                ease: `ha-sig`,
                force3D: !1
            }, Nr);
            let s = E(`.runfly__full svg`, Y);
            return s && Object.assign(s.style, {
                display: `block`,
                width: `100%`,
                height: `100%`,
                maxWidth: `none`
            }), e.fromTo(E(`.runfly__full`, Y), {
                opacity: 0
            }, {
                opacity: 1,
                duration: Pr * .4,
                ease: `power2.inOut`
            }, 1.05), e.set(Y, {
                visibility: `hidden`
            }, 1.57), 1.55
        }
    },
    ei = {
        l: .395,
        r: .611,
        t: .1615,
        b: .2535
    },
    ti = .8,
    ni = {
        source: $r.source,
        find: () => {
            let e = document.querySelector(`.page__hero .media`);
            return e ? (document.addEventListener(`helloasso:intro-build`, () => {
                delete e.dataset.reveal, e.querySelectorAll(`img`).forEach(e => e.style.animation = `none`)
            }, {
                once: !0
            }), e) : null
        },
        play(e, {
            src: t,
            target: n,
            layer: r,
            J: i
        }) {
            let a = t.rect,
                o = n.getBoundingClientRect(),
                s = {
                    x: o.left + n.clientLeft,
                    y: o.top + n.clientTop,
                    w: n.clientWidth,
                    h: n.clientHeight
                };
            E(`picture`, n) || E(`img`, n), e.set(E(`.hicon`, r), {
                visibility: `hidden`
            }, 0); {
                let r = {
                    x: s.x + s.w * (ei.l + ei.r) / 2,
                    y: s.y + s.h * (ei.t + ei.b) / 2,
                    h: s.h * (ei.b - ei.t)
                };
                Y = document.createElement(`div`), Y.className = `runfly runfly--app`, Y.innerHTML = `<img src="${t.el.src}" alt="" style="position:absolute;inset:0;width:100%;height:100%;max-width:none">`, Object.assign(Y.style, {
                    width: `${a.width}px`,
                    height: `${a.height}px`
                }), i.layer().appendChild(Y);
                let o = r.h * 1.15 / a.height;
                e.set(Y, {
                    x: a.left,
                    y: a.top,
                    scale: 1,
                    opacity: 1,
                    transformOrigin: `0 0`,
                    visibility: `visible`
                }, 0), e.to(Y, {
                    x: r.x - a.width * o / 2,
                    y: r.y - a.height * o / 2,
                    scale: o,
                    duration: Pr,
                    ease: `ha-sig`,
                    force3D: !1
                }, Nr), e.to(Y, {
                    opacity: 0,
                    duration: .3,
                    ease: `power1.inOut`
                }, 1.35), e.set(Y, {
                    visibility: `hidden`
                }, 1.67);
                let c = e => `${(e*100).toFixed(2)}%`,
                    l = `inset(${c(ei.t)} ${c(1-ei.r)} ${c(1-ei.b)} ${c(ei.l)})`;
                return e.set(n, {
                    visibility: `hidden`,
                    clipPath: l
                }, 0), e.set(n, {
                    visibility: `visible`
                }, 1.35), e.to(n, {
                    clipPath: `inset(0% 0% 0% 0%)`,
                    duration: ti,
                    ease: `ha-out`
                }, 1.55), e.set(n, {
                    clearProps: `clipPath`
                }, 2.36), 2.35
            }
        }
    },
    ri = {
        source: e => {
            let t = E(`.hico`, e.card);
            return t && {
                el: t,
                rect: t.getBoundingClientRect()
            }
        },
        target: e => {
            let t = E(`.hico`, e.card);
            return t ? `icon-${t.dataset.icon}` : `icon-cloche`
        },
        play(e, {
            h: t,
            src: n,
            target: r,
            flips: i,
            J: a
        }) {
            let o = n.el,
                s = t.card.getBoundingClientRect().width / t.card.offsetWidth,
                c = n.rect,
                l = r.getBoundingClientRect(),
                u = o.offsetWidth * s,
                d = o.offsetHeight * s,
                f = parseFloat(getComputedStyle(o).rotate) || 0,
                p = getComputedStyle(r).backgroundColor || `#101010`,
                m = o.style.maskImage || o.style.webkitMaskImage;
            Y = document.createElement(`div`), Y.className = `ifly`, Object.assign(Y.style, {
                position: `fixed`,
                left: `0`,
                top: `0`,
                width: `${u}px`,
                height: `${d}px`,
                background: getComputedStyle(o).backgroundColor,
                webkitMaskImage: m,
                maskImage: m,
                webkitMaskSize: `100% 100%`,
                maskSize: `100% 100%`,
                webkitMaskRepeat: `no-repeat`,
                maskRepeat: `no-repeat`,
                pointerEvents: `none`
            }), a.layer().appendChild(Y);
            let h = i.find(e => e.h === t);
            h && e.set(E(`.hico`, h.el), {
                visibility: `hidden`
            }, 0);
            let g = e => e.left + e.width / 2,
                _ = e => e.top + e.height / 2;
            e.set(Y, {
                x: g(c) - u / 2,
                y: _(c) - d / 2,
                scale: 1,
                rotation: f,
                transformOrigin: `50% 50%`,
                visibility: `visible`
            }, 0), e.to(Y, {
                x: g(l) - u / 2,
                y: _(l) - d / 2,
                scale: r.offsetWidth / o.offsetWidth / s,
                duration: Pr,
                ease: `ha-sig`
            }, Nr), e.to(Y, {
                backgroundColor: p,
                duration: Pr * .6,
                ease: `power2.inOut`
            }, Nr), e.set(Y, {
                visibility: `hidden`
            }, 1.57);
            let v = r.parentElement,
                y = D(`[data-intro-target^="icon-"]`, v),
                b = y.indexOf(r);
            return y.forEach((t, n) => {
                if (n === b) return;
                let r = 1.2000000000000002 + (Math.abs(n - b) - 1) * .1;
                e.set(t, {
                    visibility: `hidden`
                }, 0), e.set(t, {
                    visibility: `visible`
                }, r), e.fromTo(t, {
                    y: 36,
                    opacity: 0
                }, {
                    y: 0,
                    opacity: 1,
                    duration: .7,
                    ease: `ha-out`,
                    immediateRender: !1
                }, r)
            }), 1.55
        }
    },
    ii = {
        vert: [0, 0, 2],
        prune: [0, 1, 1],
        vanille: [1, 1, 1],
        lila: [0, 2, 2],
        sahara: [0, 3, 1],
        cuir: [1, 3, 1],
        rose: [0, 4, 2]
    },
    ai = {
        source: e => ({
            el: e.card,
            rect: e.card.getBoundingClientRect()
        }),
        play(e, {
            h: t,
            key: n,
            src: r,
            target: i,
            flips: a,
            J: o
        }) {
            let s = i.closest(`.color-vignette`),
                c = D(`[data-intro-target^="color-"]`, s),
                l = e => e.dataset.introTarget.slice(6),
                u = c.findIndex(e => l(e) === n),
                d = r.rect,
                f = s.getBoundingClientRect(),
                p = c.map(e => e.getBoundingClientRect()),
                m = Math.round(f.height * .18),
                h = f.left + (f.width - 2 * m) / 2,
                g = f.top + (f.height - 5 * m) / 2,
                _ = c.map(e => {
                    let [t, n, r] = ii[l(e)];
                    return {
                        left: h + t * m,
                        top: g + n * m,
                        width: r * m,
                        height: m
                    }
                });
            _.forEach(e => {
                e.right = e.left + e.width, e.bottom = e.top + e.height
            });
            let v = _[u];
            Y = document.createElement(`div`), Y.className = `cfly`, Y.classList.toggle(`cell-border`, ee), Y.innerHTML = `<div class="cfly_m"><div class="cfly_card"></div></div>` + c.map(() => `<div class="cfly_p"><div class="cfly_pi"></div></div>`).join(``), o.layer().appendChild(Y);
            let y = E(`.cfly_m`, Y),
                b = E(`.cfly_card`, Y),
                x = D(`.cfly_p`, Y);
            Object.assign(y.style, {
                width: `${d.width}px`,
                height: `${d.height}px`
            }), b.style.background = getComputedStyle(E(`.hlayer`, t.card)).backgroundColor, x.forEach((e, t) => {
                Object.assign(e.style, {
                    width: `${_[t].width}px`,
                    height: `${_[t].height}px`
                }), E(`.cfly_pi`, e).style.background = getComputedStyle(c[t]).backgroundColor
            });
            let S = 1.55,
                C = a.find(e => e.h === t);
            C && e.set(E(`.bface--front`, C.el), {
                background: `#fff`
            }, 0), C && e.set(E(`.bface--front > *`, C.el), {
                visibility: `hidden`
            }, 0), e.set(Y, {
                visibility: `visible`
            }, 0), e.set(x, {
                visibility: `hidden`
            }, 0), x.forEach((t, n) => e.set(t, {
                x: _[n].left,
                y: _[n].top,
                scaleX: 1,
                scaleY: 1,
                transformOrigin: `0 0`
            }, 0)), e.set(y, {
                x: d.left,
                y: d.top,
                scaleX: 1,
                scaleY: 1,
                transformOrigin: `0 0`,
                visibility: `visible`
            }, 0), e.to(y, {
                x: v.left,
                y: v.top,
                scaleX: v.width / d.width,
                scaleY: v.height / d.height,
                duration: Pr,
                ease: `ha-sig`
            }, Nr), e.set(x[u], {
                visibility: `visible`
            }, S), e.set(y, {
                visibility: `hidden`
            }, 1.57);
            let w = (e, t) => {
                    let n = Math.min(e.right, t.right) - Math.max(e.left, t.left),
                        r = Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top);
                    return n > 4 && Math.abs(r) < 3 ? e.top < t.top ? `down` : `up` : r > 4 && Math.abs(n) < 3 ? e.left < t.left ? `right` : `left` : null
                },
                T = .55,
                O = new Set([u]),
                k = [u],
                A = 0,
                j = S;
            for (; k.length;) {
                let t = [];
                A++, k.forEach(n => _.forEach((r, i) => {
                    if (O.has(i)) return;
                    let a = w(_[n], r);
                    if (!a) return;
                    O.add(i), t.push(i);
                    let o = 1.25 + (A - 1) * .16 + t.length * .04,
                        s = {
                            down: {
                                rotationX: -90,
                                transformOrigin: `50% 0%`
                            },
                            up: {
                                rotationX: 90,
                                transformOrigin: `50% 100%`
                            },
                            right: {
                                rotationY: 90,
                                transformOrigin: `0% 50%`
                            },
                            left: {
                                rotationY: -90,
                                transformOrigin: `100% 50%`
                            }
                        }[a];
                    e.set(x[i], {
                        visibility: `visible`
                    }, o), e.fromTo(E(`.cfly_pi`, x[i]), { ...s,
                        transformPerspective: 900
                    }, {
                        rotationX: 0,
                        rotationY: 0,
                        duration: T,
                        ease: `power3.out`,
                        immediateRender: !1
                    }, o), j = Math.max(j, o + T)
                })), k = t
            }
            let M = j - .1,
                N = .9;
            x.forEach((t, n) => e.to(t, {
                x: p[n].left,
                y: p[n].top,
                scaleX: p[n].width / _[n].width,
                scaleY: p[n].height / _[n].height,
                duration: N,
                ease: `ha-sig`
            }, M + Math.abs(n - u) * .03));
            let P = M + N + .18;
            ee && e.to(b, {
                outlineColor: `rgba(255,255,255,0)`,
                duration: Pr * .6,
                ease: `none`
            }, Nr);
            let te = D(`[data-intro-name]`, s);
            return e.set(c, {
                visibility: `hidden`
            }, 0), e.set(c, {
                visibility: `visible`
            }, P), e.set([Y, y, ...x], {
                visibility: `hidden`
            }, P + .02), e.fromTo(te, {
                opacity: 0
            }, {
                opacity: 1,
                duration: .35,
                ease: `power2.out`,
                stagger: .04
            }, P), P
        }
    },
    oi = {
        at: .04,
        grow: 1.3,
        tap: .55,
        del: [-.3, -.12],
        type: [.02, .14, .26],
        rest: .4,
        wave: .15
    },
    si = {
        title: [
            [.05, .5, 15],
            [.4, .5, 15],
            [.75, .2, 4]
        ],
        caption: [
            [1, .4, 15],
            [1.2, .4, 15]
        ]
    },
    ci = {
        waveAt: oi.wave,
        source: e => {
            let t = E(`.haa`, e.card);
            return t && {
                el: t,
                rect: e.card.getBoundingClientRect()
            }
        },
        play(e, {
            h: t,
            src: n,
            target: r,
            flips: i,
            J: a
        }) {
            let o = n.rect,
                s = r.getBoundingClientRect(),
                c = o.width / t.card.offsetWidth,
                l = E(`[data-intro-target="typo-title"]`, r),
                u = [...D(`.composition__text`, r)].find(e => e !== l),
                d = e => {
                    let t = getComputedStyle(e),
                        n = e.getBoundingClientRect(),
                        r = document.createElement(`div`);
                    Object.assign(r.style, {
                        position: `absolute`,
                        left: `${n.left}px`,
                        top: `${n.top}px`,
                        width: `${n.width}px`,
                        font: `${t.fontWeight} ${t.fontSize}/${t.lineHeight} ${t.fontFamily}`,
                        letterSpacing: t.letterSpacing,
                        textTransform: t.textTransform,
                        textAlign: t.textAlign,
                        color: t.color,
                        whiteSpace: `pre`
                    });
                    let i = e.cloneNode(!0);
                    return i.querySelectorAll(`br`).forEach(e => e.replaceWith(`
`)), r.innerHTML = i.textContent.split(`
`).map(e => `<span class="tl" style="display:inline-block">${e}</span>`).join(`
`), {
                        box: r,
                        lines: D(`.tl`, r),
                        cs: t,
                        R: n
                    }
                },
                f = d(l),
                p = u ? d(u) : null,
                m = parseFloat(f.cs.fontSize),
                h = parseFloat(f.cs.lineHeight);
            Y = document.createElement(`div`), Y.className = `tfly`, Y.classList.toggle(`cell-border`, ee), Y.innerHTML = `<div class="tfly_bg"></div><span class="tfly_itc"><b></b><i class="tfly_caret"></i></span>`, Y.append(f.box), p && Y.append(p.box), a.layer().appendChild(Y);
            let g = E(`.tfly_bg`, Y),
                _ = E(`.tfly_itc`, Y),
                v = E(`.tfly_caret`, Y);
            Object.assign(g.style, {
                width: `${o.width}px`,
                height: `${o.height}px`,
                background: getComputedStyle(E(`.hlayer`, t.card)).backgroundColor
            }), Object.assign(_.style, {
                font: `${f.cs.fontWeight} ${m}px/${h}px ${f.cs.fontFamily}`,
                color: getComputedStyle(n.el).color,
                textTransform: `none`
            }), E(`b`, _).textContent = `Aa`, _.style.letterSpacing = `-0.02em`;
            let y = E(`b`, _).getBoundingClientRect().width,
                b = parseFloat(getComputedStyle(n.el).fontSize) * c / m,
                x = o.left + (o.width - y * b) / 2,
                S = o.top + o.height / 2 - h * b / 2 - 4 * c,
                C = [`Aa`, `A`, ``, `I`, `IT`, `ITC`],
                w = e => {
                    E(`b`, _).textContent = C[e], _.style.letterSpacing = e <= 2 ? `-0.02em` : f.cs.letterSpacing
                };
            w(0);
            let T = i.find(e => e.h === t);
            T && e.set(E(`.bface--front`, T.el), {
                background: `#fff`
            }, 0), T && e.set(E(`.bface--front > *`, T.el), {
                visibility: `hidden`
            }, 0), e.set(g, {
                x: o.left,
                y: o.top,
                scaleX: 1,
                scaleY: 1,
                transformOrigin: `0 0`
            }, 0), e.set(_, {
                x,
                y: S,
                scale: b,
                transformOrigin: `0 0`
            }, 0), e.set(v, {
                visibility: `hidden`
            }, 0), e.set(f.lines[0], {
                visibility: `hidden`
            }, 0), e.set([...f.lines.slice(1), ...p ? p.lines : []], {
                clipPath: `inset(0 100% 0 0)`
            }, 0), e.set([l, u].filter(Boolean), {
                visibility: `hidden`
            }, 0), e.set(Y, {
                visibility: `visible`
            }, 0);
            let O = oi.at,
                k = O + oi.grow;
            e.to(g, {
                x: s.left,
                y: s.top,
                scaleX: s.width / o.width,
                scaleY: s.height / o.height,
                duration: oi.grow,
                ease: `ha-sig`
            }, O), e.to(_, {
                x: f.R.left,
                y: f.R.top,
                scale: 1,
                duration: oi.grow,
                ease: `ha-sig`
            }, O), ee && e.to(g, {
                outlineColor: `rgba(255,255,255,0)`,
                duration: .25,
                ease: `none`
            }, O), e.set(g, {
                backgroundColor: getComputedStyle(r).backgroundColor
            }, O + oi.tap), e.set(_, {
                color: f.cs.color
            }, O + oi.tap), e.set(v, {
                visibility: `visible`
            }, k - .45), [...oi.del, ...oi.type].forEach((t, n) => e.call(() => w(e.reversed() ? n : n + 1), null, k + t));
            let A = k + oi.rest;
            e.set(v, {
                visibility: `hidden`
            }, A);
            let j = A,
                M = (t, n) => t.forEach((t, r) => {
                    let [i, a, o] = n[Math.min(r, n.length - 1)];
                    e.to(t, {
                        clipPath: `inset(0 0% 0 0)`,
                        duration: a,
                        ease: `steps(${o})`
                    }, A + i), j = Math.max(j, A + i + a)
                });
            return M(f.lines.slice(1), si.title), p && M(p.lines, si.caption), e.set([l, u].filter(Boolean), {
                visibility: `visible`
            }, j), e.set(Y, {
                visibility: `hidden`
            }, j + .02), j
        }
    },
    li = {
        icon: /(^#|&)icone=architecture(&|$)/.test(e) ? {
            route: `/socle/architecture-de-marque`,
            target: `archi-hero`,
            fly: ni,
            find: ni.find
        } : {
            route: `/socle/logotype/icone`,
            target: `app-icon`,
            fly: $r
        },
        ...Object.fromEntries([`vert`, `prune`, `vanille`, `lila`, `sahara`, `cuir`, `rose`].map(e => [e, {
            route: `/socle/couleurs`,
            target: `color-${e}`,
            fly: ai
        }])),
        aa: {
            route: `/socle/typographie`,
            target: `typo-hero`,
            fly: ci
        },
        bell: {
            route: `/socle/iconographie`,
            target: ri.target,
            fly: ri
        }
    };
addEventListener(`popstate`, () => {
    if (Ar === `site` || !kr || kr.reversed() || kr.progress() < 1) return;
    let e = Dr.contentWindow,
        t = e.HB ? e.HB.leave() : 0;
    gsap.delayedCall(t, () => {
        Ar === `brand` && e.scrollTo(0, 0), e.HB && e.HB.reset(), kr.timeScale(1.15).reverse()
    })
});

function ui() {
    kr || q && !q.reversed() && q.timeScale(1.25).reverse()
}

function di() {
    q && q.kill(), q = null, K.innerHTML = ``, K.setAttribute(`aria-hidden`, `true`), gsap.set(K, {
        clearProps: `visibility`
    }), gsap.set(V.map(e => e.card), {
        clearProps: `transform,visibility`
    }), gsap.set(B, {
        clearProps: `clipPath`
    }), hr = !1, io(!1)
}
var fi = Object.fromEntries(V.filter(e => e.brand).map(e => [xe[`${e.r},${e.c}`].icon[0], e]));

function pi(e) {
    if (!e.more) return e.brand ? null : e.cur;
    let t = e.cur;
    return !t || t.photo || t.icon ? null : t.aa ? `aa` : t.bell ? `bell` : Ht[t.bg] || null
}
var mi = e => e.more ? e.cur && e.cur.icon && fi[e.cur.icon[0]] : e.brand ? e : null,
    hi = () => X,
    gi = () => va && !hr && !kr && !qa && X && X.time() <= Bn;

function _i(e) {
    if (!gi() || xt(e)) return;
    let t = mi(e);
    if (t) return Yn ? Qr(t, e) : gr(t, e);
    if (Ir[pi(e)]) return Lr(e);
    if (Yn && !tr(e)) {
        let t = Qn();
        nr(t), rr(e, t)
    }
}
V.forEach(e => {
    e.el.addEventListener(`mouseenter`, t => $n(e, t)), e.el.addEventListener(`click`, () => _i(e))
}), U.forEach(e => {
    e.el.addEventListener(`click`, () => _i(e)), it(e) && e.el.addEventListener(`mouseenter`, t => $n(e, t))
});
var vi = e => {
    let t = e.getBoundingClientRect();
    return t.right > 0 && t.left < innerWidth && t.bottom > 0 && t.top < innerHeight
};

function yi() {
    if (gsap.delayedCall(Xn * (.85 + Math.random() * .3), yi), document.hidden || !gi() || !ya) return;
    let e = gsap.utils.shuffle([...V, ...U].filter(e => !e.busy && e.initial !== `icon` && vi(e.el))),
        t = er.length > 0;
    nr(Qn()), gsap.delayedCall(t ? .9 : 0, () => {
        !document.hidden && gi() && ya && !er.length && e.filter(e => !e.busy).slice(0, Zn).forEach(e => rr(e, Qn()))
    })
}
Xn > 0 && gsap.delayedCall(Xn, yi);
var bi = () => Math.min(innerWidth / 1440, innerHeight / 768),
    xi = () => ve.s,
    Si = {
        k: 0
    },
    Ci = null;

function wi() {
    let e = bi(),
        t = Si.k,
        n = e + (xi() - e) * t;
    O.style.setProperty(`--s`, n), O.style.setProperty(`--dx`, `${(720-(24+be.cx))*n*t}px`), O.style.setProperty(`--dy`, `${(384-(24+ye+be.cy))*n*t}px`)
}

function Ti() {
    if (!X || Ci == null || xi() === bi()) return;
    let e = gsap.utils.clamp(0, 1, (Ci + H.dur - X.time()) / H.dur);
    e !== Si.k && (Si.k = e, wi())
}
addEventListener(`resize`, wi), wi(), gsap.ticker.add(Ti);
var X, Z, Ei, Q;

function Di() {
    la(!0), gsap.set([k, A, j, M, N, te, ...pe, ...P, ...me, ...ne], {
        clearProps: `all`
    }), gsap.set(fe.map(e => e.el), {
        clearProps: `clipPath`
    }), gsap.set([B, Jt, mn, bn], {
        clearProps: `all`
    }), gsap.set(U.map(e => e.el), {
        clearProps: `clipPath`
    }), gsap.set([...V, ...U].map(e => e.el), {
        clearProps: `transform,opacity,visibility`
    });
    let e = [...V, ...U].filter(e => e.veil).map(e => e.veil);
    e.length && gsap.set(e, {
        clearProps: `opacity,backgroundColor,clipPath`
    });
    let t = [...V, ...U].filter(e => e.piece).map(e => e.piece);
    t.length && gsap.set(t, {
        clearProps: `opacity,clipPath,visibility`
    }), [...V, ...U].forEach(e => {
        e.card.style.visibility = ``
    }), gsap.set([...V, ...U].map(e => e.card), {
        clearProps: `rotationY,backfaceVisibility,clipPath`
    }), gsap.set(V.map(e => e.el), {
        clearProps: `clipPath`
    }), gsap.set([hn, ...An.children], {
        clearProps: `visibility`
    }), gsap.set([...V.map(e => e.card), ...yt, ...bt], {
        clearProps: `transform,visibility`
    }), gsap.set(V.map(e => e.el), {
        clearProps: `clipPath`
    })
}

function Oi() {
    let e = d();
    X = gsap.timeline({
        paused: !0,
        defaults: {
            duration: 1
        }
    }), S = x[a.sortie] || x.rabat;
    let t = a.sortie in Wi ? a.sortie : `rabat`;
    X.addLabel(`s1`, 0), X.set(k, w(S.block.s1), 0).set(j, T(S.square.s1), 0).set(A, T(S.hole.s2), 0), X.set(P, {
        y: 240
    }, 0), X.set(A, {
        visibility: `hidden`
    }, 0), X.set(j, {
        perspective: Vi,
        perspectiveOrigin: `${g/2}px ${_/2}px`
    }, 0), X.set(N, {
        "--k": 0
    }, 0), X.set(M, {
        rotationY: 0,
        rotationX: 0,
        transformOrigin: `100% 50% 0px`
    }, 0);
    let n = Wi[t](X);
    X.addLabel(`s2`, n), X.addLabel(`s3`, Gi[t](X, n));
    let r = X.labels.s3 + .2;
    ha[a.variant](X, r, e), X.addLabel(`s4`, `+=0.3`), ki(X, X.labels.s4 + .05);
    let i = Vn(X, X.labels.s4 + .05 + H.dur);
    X.addLabel(`s5`, i), Ca.forEach(e => {
        let t = e.x && (e.x.restAt == null ? e.x.landAt : e.x.restAt);
        if (t != null && t - .08 > e.lo) {
            let n = t - .08;
            e.T = n - (n - e.lo) * e.u * e.u
        }
    }), X.fromTo(`.made-by__scroll`, {
        yPercent: 110
    }, {
        yPercent: 0,
        duration: .3,
        ease: `power2.out`
    }, i - .3), X.fromTo(`.logo-tag__scroll`, {
        yPercent: 110
    }, {
        yPercent: 0,
        duration: .3,
        ease: `power2.out`
    }, i - .3), X.to({}, {
        duration: .4
    }), a.variant === `flip` && Ai()
}

function ki(e, t) {
    Ci = t;
    let n = `none`,
        r = gsap.parseEase(n),
        i = `${Et.x}px ${Et.y}px`;
    e.set(Jt, {
        visibility: `visible`
    }, e.labels.s4);
    let a = innerWidth,
        o = innerHeight,
        s = bi(),
        c = xi(),
        l = (e, t) => {
            let n = 1 + (Tt.sx - 1) * r(t),
                i = 1 + (Tt.sy - 1) * r(t),
                l = 1 - t,
                u = s + (c - s) * l,
                d = (720 - (24 + be.cx)) * u * l,
                f = (384 - (24 + ye + be.cy)) * u * l,
                p = 24 + Et.x + (e.c * F - Et.x) * n,
                m = 24 + ye + Et.y + (e.r * L - Et.y) * i,
                h = a / 2 + d + (p - 720) * u,
                g = o / 2 + f + (m - 384) * u;
            return [h, g, h + I * n * u, g + R * i * u]
        },
        u = (e, t) => {
            let [n, r, i, s] = l(e, t);
            return i > -2 && n < a + 2 && s > -2 && r < o + 2
        },
        d = e => {
            for (let t = 0; t <= 200; t++)
                if (u(e, t / 200)) return t / 200;
            return null
        };
    e.fromTo([B, Jt], {
        scaleX: 1,
        scaleY: 1
    }, {
        scaleX: Tt.sx,
        scaleY: Tt.sy,
        transformOrigin: i,
        duration: H.dur,
        ease: n,
        immediateRender: !1
    }, t), e.fromTo([mn, bn], {
        scale: 1
    }, {
        scale: H.scale,
        transformOrigin: `696px 360px`,
        duration: H.dur,
        ease: n,
        immediateRender: !1
    }, t);
    let f = .4;
    Ca.forEach(e => e.tw && e.tw.progress(1)), Ca = [], V.filter(e => e.photoCover).sort((e, t) => (t.initial === `icon`) - (e.initial === `icon`) || e.c - t.c || e.r - t.r).forEach((e, n) => Ca.push({
        h: e,
        A: e.photoCover,
        B: e.card,
        T: t + .03,
        i: n,
        state: null,
        delay: n * wa,
        slow: Ta
    })), U.filter(e => e.flipFace).forEach((e, n) => {
        let r = d(e);
        if (r === null) return;
        let i = Math.max(r + .08, .05),
            a = .97;
        if (i >= a) return;
        let o = e.jitter * 7919 % 1,
            s = a - (a - i) * o * o;
        Ca.push({
            A: e.card,
            B: e.flipFace,
            T: t + s * H.dur,
            i: n,
            state: null,
            x: e,
            lo: t + i * H.dur,
            u: o
        })
    }), U.forEach(n => {
        let r = d(n);
        if (r * H.dur < .65 || r === null) return;
        let i = t + Math.max(0, r * H.dur - f - .05 - n.jitter * .2);
        e.fromTo(n.el, {
            clipPath: `inset(50% 50% 50% 50%)`
        }, {
            clipPath: `inset(0% 0% 0% 0%)`,
            duration: f,
            ease: p(`gridPixels`),
            immediateRender: !1
        }, i)
    })
}

function Ai() {
    let e = X.time();
    X.time(X.labels.s3, !1);
    let t = document.createElement(`div`);
    t.className = `s3snap`, [E(`.wm`), k, A, j].forEach(e => t.appendChild(e.cloneNode(!0))), X.time(e, !1), D(`.face`, t).forEach(e => e.style.setProperty(`--sh`, 0)), V.forEach((e, n) => {
        let r = t.cloneNode(!0);
        D(`[id]`, r).forEach(e => e.id = `${e.id}-b${n}`), D(`[clip-path]`, r).forEach(e => e.setAttribute(`clip-path`, e.getAttribute(`clip-path`).replace(/#([\w-]+)/, `#$1-b${n}`))), r.style.left = `${-(24+e.c*F)}px`, r.style.top = `${-(24+e.r*L)}px`, e.back.replaceChildren(r)
    })
}

function ji() {
    return X.labels.s5 - X.labels.s4
}

function Mi(e) {
    return (X.labels.s5 - X.labels[e]) / ji()
}
var Ni = !1;
for (let e of [`wheel`, `touchstart`, `keydown`, `pointerdown`]) addEventListener(e, () => {}, {
    passive: !0
});

function Pi() {
    Ri(!1), Ei = X.tweenFromTo(`s5`, `s4`, {
        paused: !0,
        ease: `none`
    }), E(`.scroller`).style.height = `${100+520*ji()/(X.duration()-X.labels.s3)}vh`, Z = ScrollTrigger.create({
        trigger: `.scroller`,
        start: `top top`,
        end: `bottom bottom`,
        snap: !1,
        onUpdate: e => Li(e.progress)
    })
}
var Fi = {
        px: 30,
        ease: `power3.out`,
        get dur() {
            return $.has(`lisse`) ? parseFloat($.get(`lisse`)) : .6
        }
    },
    Ii = null;

function Li(e) {
    let t = Math.abs(e - Ei.progress()) * (Z ? Z.end - Z.start : 0);
    if (!Fi.dur || t < Fi.px && !(Ii && Ii.isActive())) {
        Ii && Ii.kill(), Ii = null, Ei.progress(e), Aa();
        return
    }
    Ii = gsap.to(Ei, {
        progress: e,
        duration: Fi.dur,
        ease: Fi.ease,
        overwrite: !0,
        onUpdate: Aa,
        onComplete: () => {
            Ii = null
        }
    })
}

function Ri(e) {
    Ii &&= (e ? Ii.progress(1) : Ii.kill(), null)
}

function zi() {
    Oi(), Pi()
}
var Bi = 1.3,
    Vi = 2.5 * _,
    Hi = {
        hold: .35,
        rise: 1.3,
        lettersAt: .55,
        letterDur: .9,
        letterGap: .05,
        flip: 1.1
    },
    Ui = () => Hi.lettersAt + Hi.letterGap * (P.length - 1) + Hi.letterDur,
    Wi = {
        rabat(e) {
            return e.to(k, {
                scaleY: S.block.s2[3] / C[3],
                ease: p(`blockRise`),
                duration: Hi.rise
            }, Hi.hold), e.to(P, {
                y: 0,
                ease: p(`letters`),
                duration: Hi.letterDur,
                stagger: Hi.letterGap
            }, Hi.lettersAt), Hi.hold + Hi.rise
        },
        flip(e) {
            e.set(A, {
                visibility: `visible`
            }, .15);
            let t = 2.05;
            return e.to(k, {
                scaleX: S.block.s2[2] / C[2],
                ease: p(`blockShrink`),
                duration: .8
            }, .15), e.to(M, {
                rotationY: 180,
                ease: p(`flipRight`),
                duration: Bi
            }, .75), e.set(j, {
                x: S.square.s2[0]
            }, t).set(M, {
                rotationY: 0
            }, t), 2.5
        }
    },
    Gi = {
        rabat(e) {
            let t = Ui(),
                n = t - Hi.flip;
            return e.set(A, {
                visibility: `visible`
            }, n), e.set(M, {
                transformOrigin: `50% 50% 0px`
            }, n), e.to(M, {
                rotationX: -180,
                ease: p(`flipDown`),
                duration: Hi.flip
            }, n), t + .15
        },
        flip(e, t) {
            e.to(k, {
                scaleY: S.block.s3[3] / C[3],
                ease: p(`blockLay`),
                duration: .9
            }, t);
            let n = t + .75,
                r = n + Bi;
            e.set(M, {
                transformOrigin: `50% 100% 0px`
            }, n), e.to(M, {
                rotationX: -180,
                ease: p(`flipDown`),
                duration: Bi
            }, n), e.to(j, {
                y: S.square.s3[1] - _,
                ease: p(`flipDown`),
                duration: Bi
            }, n), e.set(j, {
                y: S.square.s3[1]
            }, r).set(M, {
                rotationX: 0
            }, r);
            let i = r - .35;
            e.to(A, { ...T(S.hole.s3),
                ease: p(`holeSquare`),
                duration: .9
            }, i), e.to(k, {
                scaleX: S.block.s3[2] / C[2],
                ease: p(`blockGrow`),
                duration: .9
            }, i);
            let a = r - .15;
            return e.to(P, {
                y: 0,
                ease: p(`letters`),
                duration: .9,
                stagger: .05
            }, a), a + .9 + .05 * (P.length - 1) + .1
        }
    },
    Ki = D(`.square .face`),
    qi = ``;

function Ji() {
    let e = gsap.getProperty(M, `rotationY`) || 0,
        t = (gsap.getProperty(M, `rotationX`) || 0) + (gsap.getProperty(N, `rotationX`) || 0),
        n = `${e.toFixed(2)}|${t.toFixed(2)}`;
    if (n === qi) return;
    qi = n;
    let r = (.15 * Math.max(Math.abs(Math.sin(e * Math.PI / 180)), Math.abs(Math.sin(t * Math.PI / 180)))).toFixed(3);
    Ki.forEach(e => e.style.setProperty(`--sh`, r))
}
gsap.ticker.add(Ji);
var Yi = {
        vert: `#4a8100`,
        prune: `#572a37`,
        sahara: `#b38806`,
        cuir: `#644a02`,
        lila: `#f1edff`,
        vanille: `#fdffc6`,
        rose: `#fba2ec`,
        noir: `#101010`,
        blanc: `#ffffff`
    },
    Xi = {
        vert: [`vanille`, `rose`, `lila`, `noir`, `blanc`],
        vanille: [`vert`, `prune`, `sahara`, `rose`, `cuir`, `noir`],
        sahara: [`prune`, `vanille`, `rose`, `cuir`, `lila`, `noir`],
        prune: [`vert`, `sahara`, `vanille`, `rose`, `lila`, `blanc`],
        rose: [`vert`, `sahara`, `vanille`, `prune`, `cuir`, `lila`, `noir`],
        lila: [`vert`, `sahara`, `prune`, `rose`, `cuir`, `noir`],
        cuir: [`vert`, `sahara`, `vanille`, `prune`, `rose`, `lila`, `blanc`]
    },
    Zi = {
        vert: [`blanc`, `vanille`, `lila`],
        prune: [`blanc`, `vanille`, `lila`],
        cuir: [`blanc`, `vanille`, `lila`, `rose`],
        sahara: [`noir`, `prune`],
        vanille: [`noir`, `prune`, `cuir`, `vert`],
        lila: [`noir`, `prune`, `cuir`, `vert`],
        rose: [`noir`, `cuir`]
    },
    Qi = [
        [`vert`, `noir`, `blanc`],
        [`prune`, `rose`, `vanille`],
        [`vanille`, `sahara`, `prune`],
        [`cuir`, `lila`, `vanille`],
        [`rose`, `vert`, `noir`],
        [`lila`, `prune`, `vert`],
        [`sahara`, `vanille`, `prune`],
        [`cuir`, `blanc`, `rose`],
        [`rose`, `cuir`, `noir`],
        [`prune`, `vanille`, `lila`],
        [`lila`, `sahara`, `cuir`],
        [`vert`, `blanc`, `lila`],
        [`sahara`, `rose`, `noir`],
        [`vanille`, `cuir`, `vert`],
        [`vert`, `lila`, `vanille`],
        [`rose`, `noir`, `cuir`],
        [`cuir`, `sahara`, `blanc`],
        [`lila`, `vert`, `prune`],
        [`sahara`, `cuir`, `noir`],
        [`prune`, `lila`, `blanc`],
        [`vanille`, `noir`, `prune`],
        [`vert`, `rose`, `blanc`],
        [`cuir`, `prune`, `vanille`]
    ];
Qi.forEach(([e, t, n]) => {
    Xi[e].includes(t) || console.warn(`association non permise : fond ${e} / carré ${t}`), Zi[e].includes(n) || console.warn(`texte non permis : fond ${e} / texte ${n}`)
});
var $i = E(`.square .f-front`),
    ea = E(`.square .f-back`),
    ta = E(`.wm g`),
    na = !1,
    ra = null,
    ia = null,
    aa = 0,
    oa = 0;

function sa() {
    aa = (aa + 1) % Qi.length, oa++;
    let [e, t, n] = Qi[aa];
    (oa % 2 ? $i : ea).style.background = Yi[t];
    let r = p(`flipDown`),
        i = a.palFlip;
    ra = gsap.timeline({
        onComplete: () => {
            ra = gsap.delayedCall(a.palHold, sa)
        }
    }).to(N, {
        rotationX: -180 * oa,
        duration: i,
        ease: r
    }, 0).set(k, {
        backgroundColor: Yi[e]
    }, i * a.palTap).set(ta, {
        fill: Yi[n]
    }, i * a.palTap)
}

function ca() {
    na || (na = !0, ia && ia.kill(), ia = null, aa = 0, oa = 0, gsap.set(N, {
        rotationX: 0
    }), $i.style.background = ea.style.background = ``, gsap.set(k, {
        backgroundColor: Yi.vert
    }), gsap.set(ta, {
        fill: Yi.blanc
    }), ra = gsap.delayedCall(a.palHold, sa))
}

function la(e) {
    if (!na) return;
    na = !1, ra && ra.kill(), ra = null;
    let t = oa % 2 ? $i : ea,
        n = () => {
            gsap.set(N, {
                rotationX: 0
            }), $i.style.background = ea.style.background = ``, gsap.set([k, ta], {
                clearProps: `backgroundColor,fill`
            }), ia = null
        };
    if (e) return n();
    ia = gsap.timeline({
        onComplete: n
    }).to(N, {
        rotationX: -180 * Math.round((gsap.getProperty(N, `rotationX`) || 0) / -180),
        duration: .35,
        ease: `power2.out`
    }, 0).to(t, {
        backgroundColor: Yi.noir,
        duration: .35
    }, 0).to(k, {
        backgroundColor: Yi.vert,
        duration: .35
    }, 0).to(ta, {
        fill: Yi.blanc,
        duration: .35
    }, 0)
}
var ua = {
        dur: .4,
        step: .035,
        lead: .25
    },
    da = !/(^#|&)trame=0(&|$)/.test(e);

function fa(e, t) {
    D(`.trame`, B).forEach(e => e.remove());
    let n = document.createElement(`div`);
    n.className = `trame`, B.prepend(n);
    let r = 1392,
        i = 3 * L + R,
        a = `50% ${(pa*L+R/2)/i*100}%`,
        o = `${(ma*F+I/2)/r*100}% 50%`,
        s = e => {
            let t = document.createElement(`i`);
            return Object.assign(t.style, e), n.appendChild(t), t
        },
        c = e => e === 0 ? [0, 1] : e === he ? [1391, 1] : [e * F - 3, 4],
        l = e => e === 0 ? [0, 1] : e === ge ? [i - 1, 1] : [e * L - 3, 4];
    for (let n = 0; n <= he; n++) {
        let [r, o] = c(n), l = s({
            left: `${r}px`,
            top: `0px`,
            width: `${o}px`,
            height: `${i}px`
        });
        e.fromTo(l, {
            scaleY: 0,
            transformOrigin: a
        }, {
            scaleY: 1,
            duration: ua.dur,
            ease: `ha-sig`
        }, t + Math.abs(n - (ma + .5)) * ua.step)
    }
    for (let n = 0; n <= ge; n++) {
        let [i, a] = l(n), c = s({
            left: `0px`,
            top: `${i}px`,
            width: `${r}px`,
            height: `${a}px`
        });
        e.fromTo(c, {
            scaleX: 0,
            transformOrigin: o
        }, {
            scaleX: 1,
            duration: ua.dur,
            ease: `ha-sig`
        }, t + Math.abs(n - (pa + .5)) * ua.step)
    }
    return e.set(n, {
        visibility: `visible`
    }, t), ua.lead
}
var pa = v,
    ma = y,
    ha = {
        flip(e, t, n) {
            e.set(B, {
                visibility: `visible`
            }, t), e.set(V.map(e => e.card), {
                rotationY: -90,
                visibility: `hidden`
            }, 0), V.forEach(n => {
                let r = t + sr(n.r, n.c, pa, ma, .7);
                e.set([n.cover, n.back], {
                    visibility: `visible`
                }, r), e.fromTo(n.back, {
                    rotationY: 0
                }, {
                    rotationY: 90,
                    duration: .4,
                    ease: p(`cardOut`),
                    immediateRender: !1,
                    onUpdate: Gn
                }, r), e.set(n.back, {
                    visibility: `hidden`
                }, r + .4), e.set(n.card, {
                    visibility: `visible`
                }, r + .4), e.to(n.card, {
                    rotationY: 0,
                    duration: .6,
                    ease: p(`gridFlip`),
                    onUpdate: Gn
                }, r + .4)
            }), e.set(ne, {
                visibility: `hidden`
            }, t + 1.75), e.set([...yt, ...bt], {
                visibility: `hidden`
            }, t + 1.75)
        },
        pixels(e, t, n) {
            e.set(B, {
                visibility: `visible`
            }, t);
            let r = da ? fa(e, t) : 0;
            e.fromTo(V.map(e => e.el), {
                clipPath: `inset(50% 50% 50% 50%)`
            }, {
                clipPath: `inset(0% 0% 0% 0%)`,
                ease: p(`gridPixels`),
                duration: .5,
                stagger: {
                    each: .045,
                    from: `random`
                }
            }, t + r), e.set(ne, {
                visibility: `hidden`
            }, t + r + 1.95), da && e.set(E(`.trame`, B), {
                visibility: `hidden`
            }, t + r + 1.95)
        },
        iris(e, t, n) {
            e.set(B, {
                visibility: `visible`
            }, t);
            let r = m(y) - 24,
                i = h(v) - 24;
            e.fromTo(B, {
                clipPath: `inset(${i}px ${1392-r-g}px ${720-i-_}px ${r}px)`
            }, {
                clipPath: `inset(0px 0px 0px 0px)`,
                ease: p(`gridIris`),
                duration: 1.1,
                immediateRender: !1
            }, t), e.set(ne, {
                visibility: `hidden`
            }, t + 1.1)
        }
    };

function ga() {
    if (Q) {
        vo();
        return
    }
    Ja();
    let e = Z ? Z.progress : 0;
    Z && Z.kill(), X && X.kill(), Pa(), Di(), zi(), Ei.progress(e), ScrollTrigger.refresh()
}
var _a = !1,
    va = !1,
    ya = !1,
    ba = [`s5`, `s4`],
    xa = 0;

function Sa(e) {
    xa = e
}
var Ca = [],
    wa = (() => {
        let t = parseFloat(new URLSearchParams(e.slice(1)).get(`cascade`));
        return t >= 0 ? t : .09
    })(),
    Ta = (() => {
        let t = parseFloat(new URLSearchParams(e.slice(1)).get(`lent`));
        return t > 0 ? t : 1.6
    })();

function Ea(e, t) {
    if (e.state === t) return;
    if (e.tw) {
        e.pending = t;
        return
    }
    let n = t === `B` ? e.A : e.B,
        r = t === `B` ? e.B : e.A,
        i = e.state === null;
    if (e.state = t, i) {
        gsap.set(n, {
            visibility: `hidden`
        }), gsap.set(r, {
            visibility: `visible`
        });
        return
    }
    let a = e.i % 2 ? `rotationX` : `rotationY`,
        o = (e.i % 4 < 2 ? 1 : -1) * 90;
    gsap.set([n, r], {
        transformPerspective: Un
    }), gsap.set(r, {
        [a]: -o,
        visibility: `hidden`
    }), e.tw = gsap.timeline({
        delay: e.delay || 0,
        onComplete: () => {
            e.tw = null, gsap.set([n, r], {
                clearProps: `transform`
            }), e.state === `B` && e.h && Oa(e.h);
            let t = e.pending;
            e.pending = null, t && t !== e.state && Ea(e, t)
        }
    }).to(n, {
        [a]: o,
        duration: .24 * (e.slow || 1),
        ease: p(`hoverOut`),
        onUpdate: Wn(Un)
    }).set(n, {
        visibility: `hidden`
    }).set(r, {
        visibility: `visible`
    }).to(r, {
        [a]: 0,
        duration: .6 * (e.slow || 1),
        ease: p(`hoverIn`),
        onUpdate: Wn(Un)
    })
}

function Da() {
    if (!X) return;
    let e = X.time();
    Ca.forEach(t => Ea(t, e < t.T ? `B` : `A`))
}

function Oa(e) {
    [...e.card.children].forEach(e => e.replaceWith(e.cloneNode(!0)))
}

function ka() {
    [...V, ...U.filter(it)].forEach(e => {
        !e.busy && !e.hoverTl && Oa(e)
    })
}

function Aa() {
    if (zn(), !X) return;
    let e = X.time();
    Sa(Math.abs(e - X.labels.s5) <= Math.abs(e - X.labels.s4) ? 0 : 1, Z ? Z.progress : 0);
    let t = va,
        n = ya;
    if (va = e >= X.labels.s4 - .03, ya = Math.abs(e - X.labels.s4) < .05, ya && !n && ka(), n && !ya && va) {
        let e = {
            xPercent: 0,
            yPercent: 100
        };
        nr(e), V.forEach(t => {
            !t.busy && t.cur !== t.initial && !t.flipFace && rr(t, e, t.initial)
        })
    }
    t && !va && or(), Da(), va && !t && [...Object.values(li).map(e => e.route), ...Object.values(Gr)].forEach(e => window.HAIntro && window.HAIntro.prepare(e)), B.classList.toggle(`is-live`, va), !Q && a.sortie !== `flip` && Math.abs(e - X.labels.s3) < .02 ? ca() : la()
}
var ja = gsap.parseEase(`ha-sig`);

function Ma(e) {
    if (!qa && Z) {
        if (hr) {
            ui();
            return
        }
        if (e === `s1` || e === `s2`) {
            $a();
            return
        }
        ao(Z.start + (Z.end - Z.start) * Mi(e), {
            duration: 1.4,
            ease: ja
        })
    }
}
addEventListener(`keydown`, e => {
    if (e.target.closest && e.target.closest(`select, input`)) return;
    if (qa || !Z) {
        [` `, `ArrowDown`, `ArrowUp`].includes(e.key) && e.preventDefault();
        return
    }
    if (e.key === `Escape`) {
        hr && ui();
        return
    }
    if (hr) return;
    let t = ba,
        n = xa;
    [`ArrowDown`, `ArrowRight`, ` `].includes(e.key) && (e.preventDefault(), Ma(t[Math.min(t.length - 1, n + 1)])), [`ArrowUp`, `ArrowLeft`].includes(e.key) && (e.preventDefault(), Ma(t[Math.max(0, n - 1)]))
});

function Na(e, t) {
    let n = t.getBoundingClientRect(),
        r = (e.clientX - n.left) / n.width - .5,
        i = (e.clientY - n.top) / n.height - .5;
    return Math.abs(r) > Math.abs(i) ? {
        xPercent: r > 0 ? 100 : -100,
        yPercent: 0
    } : {
        xPercent: 0,
        yPercent: i > 0 ? 100 : -100
    }
}
fe.forEach(e => {
    e.el.addEventListener(`mouseenter`, e => {})
});

function Pa() {
    fe.forEach(e => {
        e.dirty && (gsap.killTweensOf(e.front.children), e.front.innerHTML = ``, gsap.set(e.base, {
            xPercent: 0,
            yPercent: 0,
            rotationX: 0,
            rotationY: 0
        }), e.front.style.backgroundImage = ``, e.front.appendChild(e.base), Object.assign(e, {
            cur: e.initial,
            shown: e.initial,
            busy: !1,
            dirty: !1
        }))
    })
}
var Fa = E(`.chapter`),
    Ia = E(`.chapter__bg`),
    La = E(`.chapter__pieces`),
    Ra = E(`.chapter__shade`),
    za = E(`.chapter__visual`),
    Ba = E(`.chapter__title`),
    Va = E(`.chapter__lead`),
    Ha = E(`.chapter__close`),
    Ua = E(`.scroll-after`),
    Wa = null,
    Ga = null,
    Ka = null,
    qa = !1;

function Ja() {
    Ga && Ga.kill(), Ka && Ka.kill(!1), Wa && Wa.kill(), Wa && gsap.set(pe, {
        scale: 1
    }), Wa = Ga = Ka = null, gsap.set([Fa, Ia, La, Ra, za, Va, Ha, Ba], {
        clearProps: `all`
    }), La.innerHTML = ``, Ba.innerHTML = ``, Fa.setAttribute(`aria-hidden`, `true`), qa && io(!1), qa = !1, Ua.offsetHeight && (Ua.style.height = `0px`, ScrollTrigger.refresh())
}
Ha.addEventListener(`click`, () => Ma(`s4`));
var Ya = E(`.cursor`),
    Xa = gsap.quickTo(Ya, `x`, {
        duration: .35,
        ease: `power3`
    }),
    Za = gsap.quickTo(Ya, `y`, {
        duration: .35,
        ease: `power3`
    }),
    Qa = !1;
addEventListener(`pointermove`, e => {
    if (!Qa) {
        Qa = !0, gsap.set(Ya, {
            x: e.clientX,
            y: e.clientY
        }), gsap.to(Ya, {
            opacity: 1,
            duration: .2
        });
        return
    }
    Xa(e.clientX), Za(e.clientY)
}), te.addEventListener(`pointerenter`, () => _a), te.addEventListener(`pointerleave`, () => gsap.to(Ya, {
    scale: 1,
    duration: .3
})), V.forEach(e => {
    e.brand && (e.el.addEventListener(`pointerenter`, () => gi() && gsap.to(Ya, {
        scale: 3,
        duration: .3
    })), e.el.addEventListener(`pointerleave`, () => gsap.to(Ya, {
        scale: 1,
        duration: .3
    })))
});

function $a() {
    ao(0), vo()
}
var eo = !1,
    to = null,
    no = new Set([` `, `ArrowDown`, `ArrowUp`, `PageDown`, `PageUp`, `Home`, `End`]);

function ro(e) {
    if (!(e.target && e.target.closest && e.target.closest(`[data-scroll-free], select, input, textarea`))) {
        if (e.type !== `keydown` && Q && !So) {
            let t = performance.now(),
                n = t - bo > 250 && t - yo > 400;
            if (bo = t, n && !(e.type === `wheel` && e.deltaY <= 0)) {
                To();
                return
            }
            e.preventDefault();
            return
        }(e.type !== `keydown` || no.has(e.key)) && e.preventDefault()
    }
}

function io(e) {
    if (e === eo) return;
    eo = e;
    let t = e ? `addEventListener` : `removeEventListener`;
    [`wheel`, `touchmove`].forEach(e => window[t](e, ro, {
        passive: !1
    })), window[t](`keydown`, ro), e && to && (to.kill(), to = null)
}

function ao(e, {
    duration: t = 0,
    ease: n = `none`
} = {}) {
    if (to && to.kill(), to = null, !t) {
        window.scrollTo(0, e);
        return
    }
    let r = {
        y: window.scrollY
    };
    to = gsap.to(r, {
        y: e,
        duration: t,
        ease: n,
        onUpdate: () => window.scrollTo(0, r.y),
        onComplete: () => {
            to = null
        }
    })
}
gsap.ticker.lagSmoothing(0);
var oo = {
        speed: .6,
        ink: `#4a8100`,
        grey: `#e5e5e5`,
        guideW: .5,
        guideAt: .15,
        guideDur: .75,
        guideStep: .08,
        traceAt: .55,
        traceDur: .85,
        traceStep: .07,
        fillAt: 1.25,
        fillDur: .45,
        fillStep: .06,
        inkAt: 2.05,
        inkDur: .45,
        inkStep: .035,
        outAt: 2.3,
        outDur: .55
    },
    so = !/(^#|&)doux=0(&|$)/.test(e),
    co = {
        scale: .82,
        outAt: 2.05,
        outDur: .9,
        outStep: .05,
        outEase: `sine.inOut`,
        fadeDur: 1,
        strokeDur: .9,
        rewind: !/(^#|&)envers=0(&|$)/.test(e),
        rwTrace: .5,
        zoomAt: 2.05,
        zoomDur: 1.1,
        zoomEase: `power2.inOut`
    },
    lo = `ha-intro-vue`,
    uo = `ha-intro-ou`,
    fo = (performance.getEntriesByType(`navigation`)[0] || {}).type;

function po(e) {
    try {
        return sessionStorage.getItem(e)
    } catch {
        return null
    }
}

function mo(e, t) {
    try {
        sessionStorage.setItem(e, t)
    } catch {}
}

function ho() {
    if (!X || !So) return;
    let e = X.time(),
        t = hr && V.find(e => e.brand && K.dataset.brand === e.brand);
    mo(uo, hr && t ? `brand:${t.brand}` : Math.abs(e - X.labels.s4) <= Math.abs(e - X.labels.s5) ? `home` : `logo`)
}
addEventListener(`pagehide`, () => {
    scrollY > 0 && ho()
});

function go() {
    let e = po(uo) || `logo`;
    Ja(), Pa(), Di(), Oi(), X.time(.001), X.time(X.labels.s5), Aa(), So = !0, Pi(), io(!1), e === `logo` ? (ao(0), X.time(X.labels.s5)) : (ao(Z.start + (Z.end - Z.start) * Mi(`s4`)), X.time(X.labels.s4)), Aa();
    let t = e.startsWith(`brand:`) && e.slice(6),
        n = t && V.find(e => e.brand === t);
    n && (gr(n), q.progress(1)), gsap.fromTo(E(`.viewport`), {
        opacity: 0
    }, {
        opacity: 1,
        duration: .45,
        ease: `power1.out`,
        clearProps: `opacity`
    })
}
var _o = null;

function vo() {
    Ja(), io(!0), Q && Q.kill(), Z && Z.kill(), X && X.kill(), Z = null, Pa(), Di(), ao(0), Oi(), X.time(.001), X.time(X.labels.s5), Aa(), _o && _o.remove();
    let e = W.w * H.scale / fn[2],
        t = fn[2] * e,
        n = fn[3] * e,
        r = 720 - t / 2,
        i = 384 - n / 2,
        a = t => r + (t - fn[0]) * e,
        o = t => i + (t - fn[1]) * e,
        s = xn,
        c = Math.min(...s.map(e => e.y0)),
        l = s[0].y1,
        u = s[1].y0,
        d = Math.min(...s.map(e => e.x0)),
        f = Math.max(...s.map(e => e.x1)),
        p = `http://www.w3.org/2000/svg`;
    _o = document.createElementNS(p, `svg`), _o.setAttribute(`class`, `construct`), _o.setAttribute(`viewBox`, `0 0 1440 768`), _o.innerHTML = `<rect x="-2000" y="-2000" width="5440" height="4768" fill="#fff"/><g class="cz"><g class="cg"></g><g class="cl" transform="translate(${r-fn[0]*e} ${i-fn[1]*e}) scale(${e})">` + s.map(t => `<path d="${t.d}" pathLength="1" fill="${oo.grey}" fill-opacity="0" stroke="${oo.ink}" stroke-width="${oo.guideW/e}" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join(``) + `</g></g>`, O.appendChild(_o), document.documentElement.classList.add(`is-ready`);
    let m = _o.querySelector(`.cg`),
        h = D(`.cl path`, _o),
        g = (e, t, n, r) => {
            let i = document.createElementNS(p, `line`);
            return Object.entries({
                x1: e,
                y1: t,
                x2: n,
                y2: r,
                stroke: oo.ink,
                "stroke-width": oo.guideW
            }).forEach(([e, t]) => i.setAttribute(e, t)), m.appendChild(i), i
        },
        _ = [c, u, l].map(e => g(-2e3, o(e), 3440, o(e))),
        v = [d, f].map(e => g(a(e), -2e3, a(e), 2768)),
        y = oo;
    if (So = !1, yo = performance.now(), Q = gsap.timeline({
            onComplete: wo
        }), _.forEach((e, t) => Q.fromTo(e, {
            scaleX: 0,
            svgOrigin: `720 384`
        }, {
            scaleX: 1,
            duration: y.guideDur,
            ease: `ha-sig`
        }, y.guideAt + t * y.guideStep)), v.forEach((e, t) => Q.fromTo(e, {
            scaleY: 0,
            svgOrigin: `720 384`
        }, {
            scaleY: 1,
            duration: y.guideDur,
            ease: `ha-sig`
        }, y.guideAt + (t + 1.5) * y.guideStep)), Q.to(h, {
            attr: {
                "stroke-dashoffset": 0
            },
            duration: y.traceDur,
            ease: `power2.inOut`,
            stagger: y.traceStep
        }, y.traceAt), Q.to(h, {
            attr: {
                "fill-opacity": 1
            },
            duration: y.fillDur,
            ease: `ha-out`,
            stagger: y.fillStep
        }, y.fillAt), Q.to(h, {
            attr: {
                fill: W.ink
            },
            duration: y.inkDur,
            ease: `ha-sig`,
            stagger: y.inkStep
        }, y.inkAt), so) {
        let e = co,
            t = _o.querySelector(`.cz`);
        if (Q.set(t, {
                scale: e.scale,
                svgOrigin: `720 384`
            }, 0), Q.to(t, {
                scale: 1,
                duration: e.zoomDur,
                ease: e.zoomEase
            }, e.zoomAt), e.rewind) {
            let t = h.length,
                n = (e.strokeDur - e.rwTrace) / Math.max(1, t - 1);
            Q.to(h.slice().reverse(), {
                attr: {
                    "stroke-dashoffset": 1
                },
                duration: e.rwTrace,
                ease: e.outEase,
                stagger: n
            }, e.outAt), Q.to(v.slice().reverse(), {
                scaleY: 0,
                duration: e.outDur,
                ease: e.outEase,
                stagger: e.outStep
            }, e.outAt), Q.to(_.slice().reverse(), {
                scaleX: 0,
                duration: e.outDur,
                ease: e.outEase,
                stagger: e.outStep
            }, e.outAt + 2 * e.outStep)
        } else Q.to(h, {
            attr: {
                "stroke-opacity": 0
            },
            duration: e.strokeDur,
            ease: `sine.inOut`
        }, e.outAt), Q.to(_, {
            scaleX: 0,
            duration: e.outDur,
            ease: e.outEase,
            stagger: e.outStep
        }, e.outAt), Q.to(v, {
            scaleY: 0,
            duration: e.outDur,
            ease: e.outEase,
            stagger: e.outStep
        }, e.outAt + e.outStep), Q.to([..._, ...v], {
            opacity: 0,
            duration: e.fadeDur,
            ease: `sine.inOut`,
            stagger: e.outStep * .2
        }, e.outAt)
    } else Q.to(h, {
        attr: {
            "stroke-opacity": 0
        },
        duration: y.outDur * .6,
        ease: `none`
    }, y.outAt), Q.to(_, {
        scaleX: 0,
        duration: y.outDur,
        ease: `ha-sig`,
        stagger: y.guideStep * .5
    }, y.outAt), Q.to(v, {
        scaleY: 0,
        duration: y.outDur,
        ease: `ha-sig`,
        stagger: y.guideStep * .5
    }, y.outAt);
    Q.call(Co, null, xo()), Q.fromTo(`.logo-tag__in`, {
        yPercent: 110
    }, {
        yPercent: 0,
        duration: 1.2,
        ease: `power3.out`
    }, xo() - 1.2 + .4), Q.fromTo(`.made-by__in`, {
        yPercent: 110
    }, {
        yPercent: 0,
        duration: 1.6,
        ease: `ha-sig`
    }, xo() - 1.3), Q.timeScale(y.speed)
}
var yo = 0,
    bo = 0,
    xo = () => Math.max(oo.inkAt + oo.inkDur + oo.inkStep * (xn.length - 1), so ? co.zoomAt + co.zoomDur : 0) + .01,
    So = !1;

function Co() {
    if (!So) {
        if (So = !0, mo(lo, `1`), _o) {
            let e = _o.querySelector(`rect`);
            e && e.setAttribute(`fill-opacity`, `0`), D(`.cl path`, _o).forEach(e => e.setAttribute(`fill-opacity`, `0`))
        }
        ao(0), X.time(X.labels.s5), Pi(), Aa(), io(!1)
    }
}

function wo() {
    Q = null, _o && _o.remove(), _o = null, Co()
}

function To() {
    Q && !So && (Q.seek(xo() + .001, !1), Q && Q.play())
}
var $ = new URLSearchParams(e.slice(1));
if ($.has(`clean`) && document.documentElement.classList.add(`is-capture`), $.has(`variant`) && (a.variant = $.get(`variant`)), $.has(`logo`) && (a.logoMode = $.get(`logo`)), $.has(`fin`) && (a.logoEnd = $.get(`fin`)), $.has(`forme`) && (a.logoShape = $.get(`forme`)), $.has(`vol`) && (W.flightEase = $.get(`vol`)), $.has(`f3d`) && gsap.config({
        force3D: $.get(`f3d`) !== `0` || `auto`
    }), $.has(`dur`) && (W.dur = parseFloat($.get(`dur`))), $.has(`cells`) && (W.cells = parseInt($.get(`cells`), 10)), $.has(`gris`) && (W.flyColor = $.get(`gris`) === `0` ? W.ink : `#` + $.get(`gris`).replace(`#`, ``)), [`depart`, `morph`, `swap`].forEach(e => {
        let t = {
            depart: `dep`,
            morph: `morph`,
            swap: `swap`
        }[e];
        $.has(t) && (W[e] = parseFloat($.get(t)))
    }), $.has(`intro`)) {
    vo();
    let e = parseFloat($.get(`intro`));
    isNaN(e) || Q.pause(e)
} else if ($.has(`chapter`)) Oi(), X.time(.001), X.time(X.labels.s4), Aa(), fe[parseInt($.get(`chapter`), 10)], Ga && Ga.kill(), Wa.time(parseFloat($.get(`ct`) || `0`));
else if ($.has(`t`)) {
    Oi(), X.time(.001);
    let e = $.get(`t`).replace(` `, `+`).match(/^([a-z]\w*)([+-][\d.]+)?$/);
    X.time(e ? X.labels[e[1]] + parseFloat(e[2] || 0) : parseFloat($.get(`t`))), Aa(), Ji(), $.has(`logodebug`) && gsap.set(mn, {
        visibility: `visible`,
        opacity: .25
    })
} else if ($.has(`brand`)) Oi(), X.time(.001), X.time(X.labels.s4), Aa(), gr(V.find(e => e.brand === $.get(`brand`))), q.pause($.has(`bt`) ? parseFloat($.get(`bt`)) : q.duration()), $.has(`go`) && E(`.bcard--cta`, K).click(), $.has(`lt`) && (E(`.bcard--cta`, K).click(), Or.then(() => requestAnimationFrame(() => {
    kr.pause(parseFloat($.get(`lt`))), D(`.bflip`).forEach(e => Gn.call({
        targets: () => [e]
    }))
})));
else if ($.has(`clic`)) {
    let e = $.get(`clic`),
        t = parseFloat($.get(`dz`) || `1.2`);
    zi(), io(!1), $.has(`scroll`) ? ao(Z.start + (Z.end - Z.start) * ((X.labels.s5 - (X.labels.s4 + t)) / ji())) : (X.time(X.labels.s4 + t), Aa()), setTimeout(() => {
        let t = t => !/50%/.test(t.el.style.clipPath || ``) && (mi(t) && mi(t).brand === e || pi(t) === e),
            n = e => {
                let t = e.el.getBoundingClientRect();
                return t.top < 0 || t.bottom > innerHeight || t.left < 0 || t.right > innerWidth ? 1e9 : Math.hypot(t.left + t.width / 2 - innerWidth / 2, t.top + t.height / 2 - innerHeight / 2)
            },
            r = e => e.filter(t).sort((e, t) => n(e) - n(t))[0],
            i = ($.has(`home`) ? null : r(U)) || r(V);
        if (console.log(`clic`, e, i ? i.more ? `more` : `home` : `aucune`, X.time().toFixed(2)), i && (_i(i), $.has(`ft`))) {
            let e = parseFloat($.get(`ft`)),
                t = () => {
                    let n = kr || hr && q;
                    n && n.duration() > .5 ? setTimeout(() => n.pause().time(e, !1), 30) : setTimeout(t, 30)
                };
            t()
        }
    }, 1500)
} else if (/(^|[?&])skipintro=1/.test(location.search)) {
    try {
        sessionStorage.removeItem(`ha-intro-retour`)
    } catch {}
    go()
} else vo();
document.documentElement.classList.add(`is-ready`), window.HA = {
    state: a,
    rebuild: ga,
    get tl() {
        return X
    },
    get chTl() {
        return Wa
    },
    get brandTl() {
        return q
    },
    get siteTl() {
        return kr
    },
    get frame() {
        return Dr
    },
    get st2() {
        return Ka
    },
    get introTl() {
        return Q
    },
    get introHanded() {
        return So
    },
    get scrollLocked() {
        return eo
    },
    get brandOpen() {
        return hr
    },
    homeCells: V,
    moreCells: U,
    goTo: Ma,
    scrollLock: io,
    flipHome: rr,
    get flips() {
        return Ca
    },
    get portraitHome() {
        return ct
    },
    get junctionLocked() {
        return Vr
    },
    mobile: Yn,
    flipEvery: Xn,
    get scale() {
        return parseFloat(O.style.getPropertyValue(`--s`))
    }
}, $.has(`diag`) && (() => {
    let e = document.createElement(`pre`);
    e.style.cssText = `position:fixed;left:16px;top:16px;z-index:70;margin:0;padding:10px 12px;background:rgba(16,16,16,.92);color:#fff;font:12px/1.4 ui-monospace,Menlo,monospace;border-radius:6px;pointer-events:none;white-space:pre;max-width:46vw`, document.body.appendChild(e);
    let t = [],
        n = [],
        r = 0,
        i = !1,
        a = performance.now(),
        o = null,
        s = ``;
    addEventListener(`wheel`, e => {
        o = e, r ||= performance.now(), i || t.push([+(performance.now() - r).toFixed(1), +e.deltaY.toFixed(2), e.deltaMode])
    }, {
        passive: !0
    }), addEventListener(`scroll`, () => {
        r ||= performance.now()
    }, {
        passive: !0
    });
    let c = () => {
            let e = n.filter(e => e[1] > 20),
                r = [...new Set(t.map(e => Math.abs(e[1])))],
                i = n.filter((e, t) => t && e[2] !== n[t - 1][2]).length,
                a = t.length && i > t.length * 1.5 ? `animés par Chrome (plusieurs images par cran)` : t.length ? `appliqués d'un bloc (une image par cran)` : `?`,
                o = t.length ? r.length <= 3 && r.every(e => e >= 40) ? `souris (crans réguliers)` : `trackpad (deltas variables)` : `?`;
            s = `BILAN 3 s — ${n.length} images, ${e.length} lentes > 20 ms (max ${Math.max(...n.map(e=>e[1])).toFixed(0)} ms)
wheel : ${t.length} événements, deltas ${r.slice(0,6).join(` / `)} (mode ${t[0]?t[0][2]:`?`}) -> ${o}
crans : ${a}
scroll : ${n[0]?n[0][2]:0} -> ${n[n.length-1]?n[n.length-1][2]:0} px, t ${n[0]?n[0][3]:`?`} -> ${n[n.length-1]?n[n.length-1][3]:`?`}
images lentes (ms @ scrollY) : ${e.slice(0,12).map(e=>`${e[1].toFixed(0)}@${e[2]}`).join(` `)||`aucune`}
-> détail : HA.diag() dans la console`, console.log(s + `
` + HA.diag())
        },
        l = u => {
            let d = u - a;
            a = u, r && !i && (n.push([+(u - r).toFixed(1), +d.toFixed(1), scrollY | 0, X ? +X.time().toFixed(3) : 0]), u - r > 3e3 && (i = !0, c()));
            let f = o ? `wheel  dY ${o.deltaY.toFixed(1)}  mode ${o.deltaMode}  (${t.length} evts)` : `wheel  — (aucun geste encore)`,
                p = (document.querySelector(`script[src^="main.js"]`) || {
                    src: ``
                }).src.split(`v=`)[1] || `?`;
            if (!e._gpu) try {
                let t = document.createElement(`canvas`).getContext(`webgl`),
                    n = t && t.getExtension(`WEBGL_debug_renderer_info`);
                e._gpu = n ? t.getParameter(n.UNMASKED_RENDERER_WEBGL) : `?`
            } catch {
                e._gpu = `?`
            }
            e.textContent = `main.js v${p}   GPU ${e._gpu}\n${f}\nimage  ${d.toFixed(1)} ms   scrollY ${scrollY|0}   t ${X?X.time().toFixed(3):`-`}   ${innerWidth}x${innerHeight} @${devicePixelRatio}\n${i?s:r?`enregistrement… (3 s)`:`au repos : fais UN geste de scroll vers le bas`}`, requestAnimationFrame(l)
        };
    requestAnimationFrame(l), HA.diag = () => `images (t ms, durée ms, scrollY, timeline) :
` + n.map(e => e.join(`	`)).join(`
`) + `
wheel (t ms, deltaY, mode) :
` + t.map(e => e.join(`	`)).join(`
`)
})();