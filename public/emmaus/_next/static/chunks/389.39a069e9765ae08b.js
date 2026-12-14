"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [389, 797], {
        1797: (e, t, o) => {
            o.d(t, {
                RoundedBoxGeometry: () => s
            });
            var i = o(4796);
            let n = new i.Vector3;

            function a(e, t, o, i, a, s) {
                let r = 2 * Math.PI * a / 4,
                    l = Math.max(s - 2 * a, 0),
                    d = Math.PI / 4;
                n.copy(t), n[i] = 0, n.normalize();
                let u = .5 * r / (r + l),
                    p = 1 - n.angleTo(e) / d;
                return 1 === Math.sign(n[o]) ? p * u : l / (r + l) + u + u * (1 - p)
            }
            class s extends i.BoxGeometry {
                constructor(e = 1, t = 1, o = 1, n = 2, s = .1) {
                    if (n = 2 * n + 1, s = Math.min(e / 2, t / 2, o / 2, s), super(1, 1, 1, n, n, n), 1 === n) return;
                    let r = this.toNonIndexed();
                    this.index = null, this.attributes.position = r.attributes.position, this.attributes.normal = r.attributes.normal, this.attributes.uv = r.attributes.uv;
                    let l = new i.Vector3,
                        d = new i.Vector3,
                        u = new i.Vector3(e, t, o).divideScalar(2).subScalar(s),
                        p = this.attributes.position.array,
                        c = this.attributes.normal.array,
                        h = this.attributes.uv.array,
                        y = p.length / 6,
                        w = new i.Vector3,
                        x = .5 / n;
                    for (let i = 0, n = 0; i < p.length; i += 3, n += 2) switch (l.fromArray(p, i), d.copy(l), d.x -= Math.sign(d.x) * x, d.y -= Math.sign(d.y) * x, d.z -= Math.sign(d.z) * x, d.normalize(), p[i + 0] = u.x * Math.sign(l.x) + d.x * s, p[i + 1] = u.y * Math.sign(l.y) + d.y * s, p[i + 2] = u.z * Math.sign(l.z) + d.z * s, c[i + 0] = d.x, c[i + 1] = d.y, c[i + 2] = d.z, Math.floor(i / y)) {
                        case 0:
                            w.set(1, 0, 0), h[n + 0] = a(w, d, "z", "y", s, o), h[n + 1] = 1 - a(w, d, "y", "z", s, t);
                            break;
                        case 1:
                            w.set(-1, 0, 0), h[n + 0] = 1 - a(w, d, "z", "y", s, o), h[n + 1] = 1 - a(w, d, "y", "z", s, t);
                            break;
                        case 2:
                            w.set(0, 1, 0), h[n + 0] = 1 - a(w, d, "x", "z", s, e), h[n + 1] = a(w, d, "z", "x", s, o);
                            break;
                        case 3:
                            w.set(0, -1, 0), h[n + 0] = 1 - a(w, d, "x", "z", s, e), h[n + 1] = 1 - a(w, d, "z", "x", s, o);
                            break;
                        case 4:
                            w.set(0, 0, 1), h[n + 0] = 1 - a(w, d, "x", "y", s, e), h[n + 1] = 1 - a(w, d, "y", "x", s, t);
                            break;
                        case 5:
                            w.set(0, 0, -1), h[n + 0] = a(w, d, "x", "y", s, e), h[n + 1] = 1 - a(w, d, "y", "x", s, t)
                    }
                }
            }
        },
        8389: (e, t, o) => {
            o.r(t), o.d(t, {
                buildFilm: () => S,
                disposeFilm: () => E
            });
            var i = o(4796),
                n = o(793),
                a = o(2780),
                s = o(1797);
            let r = {
                    jaune: 0xebc017,
                    bleu: 3368603,
                    gris: 1776411,
                    blanc: 0xf4f2ec,
                    creme: 0xe4dfd2,
                    kraft: 0xc9a36b,
                    kraftFonce: 0xa98652,
                    brique: 0xc4553b,
                    orange: 0xd98324,
                    rose: 0xd98697,
                    prune: 8017024,
                    turquoise: 3115915,
                    ciel: 8366284,
                    olive: 9083467
                },
                l = new Map,
                d = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        o = "".concat(e, "-").concat(JSON.stringify(t));
                    return l.has(o) || l.set(o, new i.MeshStandardMaterial({
                        color: e,
                        roughness: .72,
                        metalness: 0,
                        ...t
                    })), l.get(o)
                },
                u = function(e, t, o, n) {
                    let a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .06;
                    return new i.Mesh(new s.RoundedBoxGeometry(e, t, o, 3, Math.min(a, e / 2, t / 2, o / 2)), d(n))
                },
                p = function(e, t, o, n) {
                    let a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
                    return new i.Mesh(new i.CylinderGeometry(e, t, o, a), d(n))
                },
                c = function(e, t, o) {
                    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2 * Math.PI;
                    return new i.Mesh(new i.TorusGeometry(e, t, 10, 32, n), d(o))
                },
                h = null,
                y = new i.Vector3;

            function w(e) {
                let t = [];
                return {
                    add: function(o) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1.6,
                            a = new i.Mesh(new i.PlaneGeometry(n, n), (() => {
                                if (!h) {
                                    let e = document.createElement("canvas");
                                    e.width = 128, e.height = 128;
                                    let t = e.getContext("2d"),
                                        o = t.createRadialGradient(64, 64, 0, 64, 64, 64);
                                    o.addColorStop(0, "rgba(27,27,27,0.4)"), o.addColorStop(1, "rgba(27,27,27,0)"), t.fillStyle = o, t.fillRect(0, 0, 128, 128), h = new i.CanvasTexture(e)
                                }
                                return new i.MeshBasicMaterial({
                                    map: h,
                                    transparent: !0,
                                    depthWrite: !1
                                })
                            })());
                        a.rotation.x = -Math.PI / 2, a.position.y = .01, e.add(a), t.push({
                            shadow: a,
                            target: o
                        })
                    },
                    update: () => {
                        t.forEach(e => {
                            let {
                                shadow: t,
                                target: o
                            } = e, i = o.getWorldPosition(y);
                            t.position.x = i.x, t.position.z = i.z;
                            let n = Math.max(0, i.y);
                            t.scale.setScalar(1 + .16 * n), t.material.opacity = o.visible ? Math.max(0, 1 - .2 * n) : 0
                        })
                    }
                }
            }

            function x(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .6,
                    o = t / 2,
                    n = new i.Shape;
                n.moveTo(0, -(.9 * o)), n.bezierCurveTo(-(1.6 * o), .2 * o, -(.8 * o), 1.3 * o, 0, .55 * o), n.bezierCurveTo(.8 * o, 1.3 * o, 1.6 * o, .2 * o, 0, -(.9 * o));
                let a = new i.ExtrudeGeometry(n, {
                    depth: .1,
                    bevelEnabled: !0,
                    bevelSize: .03,
                    bevelThickness: .03,
                    bevelSegments: 3
                });
                return a.center(), new i.Mesh(a, d(e))
            }

            Object.assign(r, {
                marine: 0x24407a,
                rubis: 0x8f2d3a,
                foret: 0x2f6b52,
                safran: 0xe8891c,
                or: 0xd9a21b,
                peau: 0xe0b08a,
                noir: 0x2a2320
            });
            const SQ = Math.SQRT1_2;

            function sph(rad, color, sy) {
                let m_ = new i.Mesh(new i.SphereGeometry(rad, 26, 18), d(color));
                return sy && (m_.scale.y = sy), m_
            }
            /* heart that spins in and ends facing `finalY` (the camera) */
            function heart(color, size, finalY) {
                let h_ = x(color, size);
                return h_.userData.finalY = finalY, h_.rotation.y = finalY - 2 * Math.PI, h_.scale.setScalar(.001), h_
            }

            function popHeart(tl, h_, at, dur) {
                tl.to(h_.scale, {
                    x: 1,
                    y: 1,
                    z: 1,
                    duration: dur,
                    ease: "elastic.out(1, 0.5)"
                }, at).to(h_.rotation, {
                    y: h_.userData.finalY,
                    duration: dur + .1,
                    ease: "power2.out"
                }, at)
            }
            /* book standing on a shelf, spine towards +z */
            function bookUp(color, bw, bh, dp, emblem) {
                let g_ = new i.Group(),
                    spine = u(bw, bh, .07, color, .03);
                spine.position.set(0, bh / 2, dp / 2 - .035);
                let cL = u(.07, bh, dp, color, .03);
                cL.position.set(-bw / 2 + .035, bh / 2, 0);
                let cR = cL.clone();
                cR.position.x = bw / 2 - .035;
                let pages = u(bw - .13, bh - .07, dp - .08, r.creme, .02);
                pages.position.set(0, bh / 2, -.035), g_.add(spine, cL, cR, pages);
                [.17, .83].forEach(f_ => {
                    let band = u(bw + .012, .05, .09, r.or, .015);
                    band.position.set(0, bh * f_, dp / 2 - .035), g_.add(band)
                });
                let label = u(bw * .66, bh * .24, .095, r.creme, .02);
                label.position.set(0, bh * .5, dp / 2 - .035);
                let dash = u(bw * .4, .035, .105, r.noir, .01);
                if (dash.position.set(0, bh * .5, dp / 2 - .035), g_.add(label, dash), emblem) {
                    let plate = u(.02, bh * .5, dp * .6, r.or, .008);
                    plate.position.set(-bw / 2 - .004, bh * .58, 0);
                    let disc = p(.13, .13, .025, r.rubis, 28);
                    disc.rotation.z = Math.PI / 2, disc.position.set(-bw / 2 - .018, bh * .58, 0);
                    let ring = c(.17, .014, r.or);
                    ring.rotation.y = Math.PI / 2, ring.position.set(-bw / 2 - .03, bh * .58, 0), g_.add(plate, disc, ring)
                }
                return g_
            }
            /* closed book lying flat, spine on the -x side */
            function flatBook(color, bw, dp, th) {
                let g_ = new i.Group(),
                    bottom = u(bw, .05, dp, color, .02);
                bottom.position.y = .025;
                let top = u(bw, .05, dp, color, .02);
                top.position.y = th - .025;
                let spine = u(.07, th, dp, color, .025);
                spine.position.set(-bw / 2 + .035, th / 2, 0);
                let pages = u(bw - .1, th - .08, dp - .08, r.creme, .015);
                pages.position.set(.03, th / 2, 0);
                let plate = u(bw * .5, .012, dp * .34, r.or, .006);
                return plate.position.set(.04, th + .004, 0), g_.add(bottom, top, spine, pages, plate), g_
            }
            /* open book: spine along z at x = 0, each half is `hw` wide */
            function openBook(hw, dp, cover) {
                let g_ = new i.Group();
                [1, -1].forEach(sg => {
                    let half = new i.Group(),
                        cov = u(hw + .06, .05, dp + .06, cover, .02);
                    cov.position.set(sg * hw / 2, .025, 0);
                    let pg = u(hw, .1, dp, r.blanc, .03);
                    pg.position.set(sg * hw / 2, .1, 0), half.add(cov, pg);
                    for (let k = 0; k < 6; k++) {
                        let ln = u(hw * .7, .006, .035, 0x6a6558, .003);
                        ln.position.set(sg * hw / 2, .152, -dp / 2 + .24 + k * (dp - .48) / 5), half.add(ln)
                    }
                    half.rotation.z = -sg * .07, g_.add(half)
                });
                return g_
            }
            /* one loose page that can be flipped by rotating z from -.07 to PI + .07 */
            function sheetPivot(hw, dp) {
                let pv = new i.Group(),
                    pg = u(hw - .04, .012, dp - .08, r.blanc, .005);
                return pg.position.x = hw / 2, pv.add(pg), pv.rotation.z = -.07, pv
            }

            function person(color) {
                let g_ = new i.Group(),
                    body = p(.2, .36, 1, color, 28);
                body.position.y = .5;
                let head = sph(.27, r.peau);
                head.position.y = 1.28;
                let hair = new i.Mesh(new i.SphereGeometry(.285, 24, 12, 0, 2 * Math.PI, 0, .52 * Math.PI), d(r.noir));
                hair.position.set(0, 1.3, -.02), hair.rotation.x = -.35;
                let tilak = sph(.04, r.safran);
                tilak.position.set(0, 1.35, .26), g_.add(body, head, hair, tilak);
                [1, -1].forEach(sx => {
                    let arm = p(.07, .06, .62, color, 14);
                    arm.position.set(.33 * sx, .74, .06), arm.rotation.z = .35 * sx;
                    let hand = sph(.07, r.peau);
                    hand.position.set(.44 * sx, .45, .07), g_.add(arm, hand)
                });
                return g_
            }
            let G = {
                    /* 01 Choose your book: a bookcase fills up, one book slides out and is picked */
                    reception: function(scene, tl) {
                        let sh = w(scene),
                            root = new i.Group;
                        root.rotation.y = Math.PI / 4, scene.add(root);
                        let W = 4.6,
                            H = 3.4,
                            D = .95,
                            back = u(W, H, .1, r.kraftFonce, .02);
                        back.position.set(0, H / 2, -D / 2 + .05);
                        let sideL = u(.14, H, D, r.kraft, .03);
                        sideL.position.set(-W / 2 + .07, H / 2, 0);
                        let sideR = sideL.clone();
                        sideR.position.x = W / 2 - .07, root.add(back, sideL, sideR), [0, 1.1, 2.2, H - .12].forEach(yy => {
                            let bd = u(W, .12, D, r.kraft, .03);
                            bd.position.set(0, yy + .06, 0), root.add(bd)
                        }), sh.add(root, 5.6);
                        let rows = [{
                                y: .12,
                                books: [
                                    [.34, .86, r.marine],
                                    [.3, .74, r.rubis],
                                    [.42, .92, r.safran],
                                    [.28, .7, r.foret],
                                    [.36, .84, r.prune],
                                    [.3, .78, r.olive],
                                    [.4, .9, r.bleu]
                                ]
                            }, {
                                y: 1.22,
                                books: [
                                    [.3, .8, r.foret],
                                    [.36, .9, r.brique],
                                    [.3, .7, r.turquoise], "chosen",
                                    [.34, .84, r.marine],
                                    [.3, .76, r.prune],
                                    [.38, .9, r.rubis]
                                ]
                            }, {
                                y: 2.32,
                                books: [
                                    [.32, .76, r.olive],
                                    [.4, .88, r.bleu],
                                    [.3, .72, r.orange]
                                ]
                            }],
                            idx = 0,
                            chosen = null;
                        rows.forEach(row => {
                            let cx = -W / 2 + .24;
                            row.books.forEach(spec => {
                                let isC = "chosen" === spec,
                                    [bw, bh, col] = isC ? [.46, .98, r.safran] : spec,
                                    bk = bookUp(col, bw, bh, .66, isC);
                                bk.position.set(cx + bw / 2, row.y, -.04), cx += bw + .05, bk.scale.y = .001, root.add(bk), tl.to(bk.scale, {
                                    y: 1,
                                    duration: .42,
                                    ease: "back.out(1.8)"
                                }, .1 + .06 * idx++), isC && (chosen = bk)
                            })
                        });
                        let stackY = 2.32;
                        [
                            [r.rubis, 1.5, .9, .26, 0],
                            [r.marine, 1.4, .85, .24, .1],
                            [r.foret, 1.3, .8, .22, -.08]
                        ].forEach((sp, k) => {
                            let fb = flatBook(sp[0], sp[1], sp[2], sp[3]);
                            fb.position.set(1.15, stackY, -.02), fb.rotation.y = sp[4], fb.scale.y = .001, root.add(fb), stackY += sp[3], tl.to(fb.scale, {
                                y: 1,
                                duration: .4,
                                ease: "back.out(1.8)"
                            }, 1 + .12 * k)
                        });
                        let cx0 = chosen.position.x;
                        tl.to(chosen.position, {
                            z: 1.2,
                            duration: .6,
                            ease: "power2.inOut"
                        }, 2.3).to(chosen.rotation, {
                            y: Math.PI / 2,
                            duration: .8,
                            ease: "power2.inOut"
                        }, 2.6).to(chosen.position, {
                            y: 1.75,
                            duration: .5,
                            ease: "power2.out"
                        }, 2.75).to(chosen.position, {
                            y: 1.9,
                            duration: .28,
                            yoyo: !0,
                            repeat: 5,
                            ease: "sine.inOut"
                        }, 3.3), [
                            [-.85, 2.7],
                            [.9, 2.85],
                            [-1, 1.6],
                            [.95, 1.45]
                        ].forEach((q, k) => {
                            let sp = u(.13, .13, .05, r.jaune, .03);
                            sp.rotation.z = Math.PI / 4, sp.position.set(cx0 + q[0], q[1], 1.5), sp.scale.setScalar(.001), root.add(sp), tl.to(sp.scale, {
                                x: 1,
                                y: 1,
                                z: 1,
                                duration: .4,
                                ease: "back.out(3)"
                            }, 3.2 + .1 * k)
                        });
                        let hh = heart(r.jaune, .62, 0);
                        return hh.position.set(cx0, 3.85, 1), root.add(hh), popHeart(tl, hh, 3.95, .8), sh.update
                    },
                    /* 02 Read with devotion: a low table, an open book whose pages turn, a lamp and incense */
                    tri: function(scene, tl) {
                        let sh = w(scene),
                            tableG = new i.Group;
                        scene.add(tableG);
                        let top = u(3.6, .18, 2.3, r.kraft, .05);
                        top.position.y = .59, tableG.add(top), [
                            [-1.5, -.85],
                            [1.5, -.85],
                            [-1.5, .85],
                            [1.5, .85]
                        ].forEach(q => {
                            let lg = u(.18, .5, .18, r.kraftFonce, .03);
                            lg.position.set(q[0], .25, q[1]), tableG.add(lg)
                        }), sh.add(tableG, 4.6), tableG.scale.y = .001, tl.to(tableG.scale, {
                            y: 1,
                            duration: .5,
                            ease: "back.out(1.6)"
                        }, .05);
                        let TOP = .68,
                            bk = openBook(1.05, 1.5, r.rubis);
                        bk.position.set(-.35, 7, .05), bk.rotation.y = .25, scene.add(bk), tl.to(bk.position, {
                            y: TOP,
                            duration: .55,
                            ease: "power2.in"
                        }, .45).to(bk.scale, {
                            y: .92,
                            duration: .1,
                            yoyo: !0,
                            repeat: 1,
                            ease: "power2.out"
                        }, 1);
                        for (let k = 0; k < 4; k++) {
                            let sheet = sheetPivot(1.05, 1.5);
                            sheet.position.y = .165 + .009 * k, bk.add(sheet), tl.to(sheet.rotation, {
                                z: Math.PI + .07,
                                duration: .55,
                                ease: "power1.inOut"
                            }, 1.4 + .62 * k)
                        }
                        let diya = new i.Group,
                            bowl = p(.3, .17, .15, r.brique, 28);
                        bowl.position.y = .075;
                        let oil = p(.24, .24, .03, r.orange, 28);
                        oil.position.y = .15;
                        let flame = new i.Mesh(new i.SphereGeometry(.1, 20, 14), d(r.jaune, {
                            emissive: 0xebc017,
                            emissiveIntensity: .9
                        }));
                        flame.position.y = .3, flame.scale.setScalar(.001);
                        let glow = new i.Mesh(new i.SphereGeometry(.4, 20, 14), d(0xffe08a, {
                            transparent: !0,
                            opacity: .2,
                            depthWrite: !1
                        }));
                        glow.position.y = .32, glow.scale.setScalar(.001), diya.add(bowl, oil, flame, glow), diya.position.set(1.2, TOP, .55), diya.scale.setScalar(.001), scene.add(diya), tl.to(diya.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .45,
                            ease: "back.out(2)"
                        }, 1).to(flame.scale, {
                            x: 1,
                            y: 1.7,
                            z: 1,
                            duration: .4,
                            ease: "back.out(2)"
                        }, 1.4).to(glow.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .4,
                            ease: "power2.out"
                        }, 1.4).to(flame.scale, {
                            x: .8,
                            y: 2,
                            duration: .16,
                            yoyo: !0,
                            repeat: 17,
                            ease: "sine.inOut"
                        }, 1.85).to(glow.scale, {
                            x: 1.15,
                            y: 1.15,
                            z: 1.15,
                            duration: .32,
                            yoyo: !0,
                            repeat: 8,
                            ease: "sine.inOut"
                        }, 1.85);
                        let inc = new i.Group,
                            holder = p(.32, .36, .07, r.kraftFonce, 24);
                        holder.position.y = .035;
                        let stick = p(.016, .016, 1.1, r.gris, 8);
                        stick.position.y = .6, stick.rotation.z = -.2;
                        let ember = new i.Mesh(new i.SphereGeometry(.035, 12, 10), d(r.orange, {
                            emissive: 0xff6a00,
                            emissiveIntensity: .8
                        }));
                        ember.position.set(.109, 1.14, 0), inc.add(holder, stick, ember), inc.position.set(1.15, TOP, -.6), inc.scale.setScalar(.001), scene.add(inc), tl.to(inc.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .45,
                            ease: "back.out(2)"
                        }, 1.1), [1.3, 1.5, 1.65].forEach((st, k) => {
                            let mat = new i.MeshStandardMaterial({
                                    color: 0xf4f2ec,
                                    roughness: 1,
                                    transparent: !0,
                                    opacity: 0,
                                    depthWrite: !1
                                }),
                                puff = new i.Mesh(new i.SphereGeometry(.08, 14, 10), mat);
                            puff.position.set(1.26, 1.9, -.6), scene.add(puff), tl.to(puff.position, {
                                y: 3.1,
                                x: 1.55 + .1 * k,
                                duration: 1.1,
                                repeat: 2,
                                ease: "none"
                            }, st).to(puff.scale, {
                                x: 2.4,
                                y: 2.4,
                                z: 2.4,
                                duration: 1.1,
                                repeat: 2,
                                ease: "none"
                            }, st).to(mat, {
                                opacity: .55,
                                duration: .55,
                                yoyo: !0,
                                repeat: 5,
                                ease: "sine.inOut"
                            }, st)
                        });
                        let mala = c(.34, .04, r.prune);
                        mala.rotation.x = Math.PI / 2, mala.position.set(-1.45, TOP + .04, .85), mala.scale.setScalar(.001), scene.add(mala), tl.to(mala.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .45,
                            ease: "back.out(2)"
                        }, 2);
                        let hh = heart(r.jaune, .62, Math.PI / 4);
                        return hh.position.set(-.35, 2.95, .05), scene.add(hh), popHeart(tl, hh, 3.95, .8), sh.update
                    },
                    /* 03 Reflect & understand: notes get written, a lightbulb of understanding switches on */
                    reparation: function(scene, tl) {
                        let sh = w(scene),
                            tableG = new i.Group;
                        scene.add(tableG);
                        let top = u(4.6, .22, 2, r.kraft, .05);
                        top.position.y = .99, tableG.add(top), [
                            [-2, -.8],
                            [2, -.8],
                            [-2, .8],
                            [2, .8]
                        ].forEach(q => {
                            let lg = u(.16, .88, .16, r.kraftFonce, .03);
                            lg.position.set(q[0], .44, q[1]), tableG.add(lg)
                        }), sh.add(tableG, 5.2), tableG.scale.y = .001, tl.to(tableG.scale, {
                            y: 1,
                            duration: .5,
                            ease: "back.out(1.6)"
                        }, .05);
                        let TOP = 1.1,
                            nb = new i.Group,
                            cov = u(1.5, .1, 2, r.turquoise, .04);
                        cov.position.y = .05;
                        let pg = u(1.36, .07, 1.86, r.blanc, .03);
                        pg.position.y = .135, nb.add(cov, pg);
                        let lineZ = k => -.72 + .29 * k;
                        for (let k = 0; k < 6; k++) {
                            let pv = new i.Group;
                            pv.position.set(-.55, .176, lineZ(k));
                            let ln = u(1, .008, .05, 0x3b3a52, .003);
                            ln.position.x = .5, pv.add(ln), pv.scale.x = .001, nb.add(pv), tl.to(pv.scale, {
                                x: 1,
                                duration: .44,
                                ease: "none"
                            }, 1 + .46 * k)
                        }
                        let pencil = new i.Group,
                            tip = p(.05, 0, .16, r.kraft, 12);
                        tip.position.y = .08;
                        let pbody = p(.05, .05, .95, r.jaune, 6);
                        pbody.position.y = .635;
                        let band = p(.058, .058, .05, r.gris, 10);
                        band.position.y = 1.12;
                        let eraser = p(.055, .055, .1, r.rose, 10);
                        eraser.position.y = 1.2, pencil.add(tip, pbody, band, eraser), pencil.rotation.set(.35, 0, -.75), pencil.position.set(-.55, .18, lineZ(0)), nb.add(pencil);
                        for (let k = 0; k < 6; k++) {
                            let t0 = 1 + .46 * k;
                            tl.to(pencil.position, {
                                x: .45,
                                duration: .44,
                                ease: "none"
                            }, t0), k < 5 && tl.to(pencil.position, {
                                x: -.55,
                                z: lineZ(k + 1),
                                duration: .02,
                                ease: "none"
                            }, t0 + .44)
                        }
                        nb.position.set(.9, TOP, .15), nb.rotation.y = -.12, nb.scale.setScalar(.001), scene.add(nb), tl.to(nb.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .45,
                            ease: "back.out(1.8)"
                        }, .5);
                        let ob = openBook(.85, 1.2, r.marine);
                        ob.position.set(-1.35, TOP, .3), ob.rotation.y = .3, ob.scale.setScalar(.001), scene.add(ob), tl.to(ob.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .45,
                            ease: "back.out(1.8)"
                        }, .65);
                        let stack = new i.Group,
                            s1 = flatBook(r.rubis, 1.1, .8, .22),
                            s2 = flatBook(r.foret, 1, .75, .2);
                        s2.position.set(.05, .22, .03), s2.rotation.y = .18, stack.add(s1, s2), stack.position.set(-1.55, TOP, -.62), stack.scale.setScalar(.001), scene.add(stack), tl.to(stack.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .45,
                            ease: "back.out(1.8)"
                        }, .8);
                        let bulbG = new i.Group,
                            bulb = new i.Mesh(new i.SphereGeometry(.36, 28, 20), d(r.jaune, {
                                emissive: 0xffd54a,
                                emissiveIntensity: .7
                            })),
                            neck = p(.15, .22, .2, r.gris, 18);
                        neck.position.y = -.42;
                        let cap = p(.18, .18, .06, r.gris, 18);
                        cap.position.y = -.56, bulbG.add(bulb, neck, cap);
                        for (let k = 0; k < 8; k++) {
                            let a_ = k * Math.PI / 4,
                                ray = u(.07, .26, .04, r.jaune, .02);
                            ray.position.set(.7 * Math.cos(a_), .7 * Math.sin(a_), 0), ray.rotation.z = a_ - Math.PI / 2, ray.scale.setScalar(.001), bulbG.add(ray), tl.to(ray.scale, {
                                x: 1,
                                y: 1,
                                z: 1,
                                duration: .3,
                                ease: "back.out(3)"
                            }, 2.8 + .06 * k)
                        }
                        bulbG.position.set(-1.2, 3.3, .3), bulbG.rotation.y = Math.PI / 4, bulbG.scale.setScalar(.001), scene.add(bulbG), tl.to(bulbG.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .7,
                            ease: "elastic.out(1, 0.5)"
                        }, 2.3).to(bulbG.position, {
                            y: 3.45,
                            duration: .45,
                            yoyo: !0,
                            repeat: 3,
                            ease: "sine.inOut"
                        }, 3.1);
                        let hh = heart(r.jaune, .6, Math.PI / 4);
                        return hh.position.set(.9, 3.2, .15), scene.add(hh), popHeart(tl, hh, 3.95, .8), sh.update
                    },
                    /* 04 Apply & share: a book is handed from person to person, hearts bloom */
                    vente: function(scene, tl) {
                        let sh = w(scene),
                            P = (s_, b_) => [(s_ - b_) * SQ, 0, (-s_ - b_) * SQ],
                            figs = [{
                                s: -2.6,
                                b: 0,
                                col: r.safran,
                                sc: 1
                            }, {
                                s: -.9,
                                b: .6,
                                col: r.marine,
                                sc: 1
                            }, {
                                s: .9,
                                b: .6,
                                col: r.rose,
                                sc: 1
                            }, {
                                s: 2.5,
                                b: 0,
                                col: r.foret,
                                sc: .72
                            }].map((sp, k) => {
                                let g_ = new i.Group,
                                    pos = P(sp.s, sp.b);
                                g_.position.set(...pos);
                                let pad = p(.62 * sp.sc, .62 * sp.sc, .05, r.creme, 36);
                                pad.position.y = .025;
                                let per = person(sp.col);
                                return per.scale.setScalar(sp.sc), per.position.y = .05, per.rotation.y = Math.PI / 4, g_.add(pad, per), scene.add(g_), sh.add(g_, 1.7 * sp.sc), g_.scale.y = .001, tl.to(g_.scale, {
                                    y: 1,
                                    duration: .45,
                                    ease: "back.out(1.8)"
                                }, .1 + .14 * k), {
                                    g: g_,
                                    pos: pos,
                                    sc: sp.sc
                                }
                            }),
                            hold = f_ => [f_.pos[0] + .3, 1 === f_.sc ? .95 : .72, f_.pos[2] + .3],
                            bk = flatBook(r.safran, .6, .8, .14),
                            h0 = hold(figs[0]);
                        bk.position.set(h0[0], h0[1], h0[2]), bk.scale.setScalar(.001), scene.add(bk), tl.to(bk.scale, {
                            x: 1,
                            y: 1,
                            z: 1,
                            duration: .4,
                            ease: "back.out(2)"
                        }, .75);
                        for (let k = 0; k < 3; k++) {
                            let ts = 1 + .85 * k,
                                to_ = figs[k + 1],
                                A = hold(to_);
                            tl.to(bk.position, {
                                x: A[0],
                                z: A[2],
                                duration: .7,
                                ease: "power1.inOut"
                            }, ts).to(bk.position, {
                                y: 2.2,
                                duration: .35,
                                ease: "power2.out"
                            }, ts).to(bk.position, {
                                y: A[1],
                                duration: .35,
                                ease: "power2.in"
                            }, ts + .35).to(bk.rotation, {
                                y: (k + 1) * Math.PI * 2,
                                duration: .7,
                                ease: "power1.inOut"
                            }, ts).to(to_.g.scale, {
                                y: .93,
                                duration: .1,
                                yoyo: !0,
                                repeat: 1,
                                ease: "power2.out"
                            }, ts + .7);
                            let hh = heart([r.rose, r.safran, r.jaune][k], .34, Math.PI / 4);
                            hh.position.set(to_.pos[0], 1 === to_.sc ? 2.3 : 1.85, to_.pos[2]), scene.add(hh), popHeart(tl, hh, ts + .75, .6)
                        }
                        let big = heart(r.jaune, .8, Math.PI / 4),
                            mid = P(0, .6);
                        return big.position.set(mid[0], 2.8, mid[2]), scene.add(big), popHeart(tl, big, 4, .75), sh.update
                    }
                },
                k = {
                    reception: {
                        size: 3.5,
                        y: 1.9
                    },
                    tri: {
                        size: 3,
                        y: 1.45
                    },
                    reparation: {
                        size: 3.5,
                        y: 2
                    },
                    vente: {
                        size: 3.8,
                        y: 1.3
                    }
                };

            function S(e) {
                let t = new i.Scene;
                t.add(new i.HemisphereLight(0xffffff, 0xd8d2c4, 1.5));
                let o = new i.DirectionalLight(0xffffff, 1.9);
                o.position.set(4, 9, 6), t.add(o);
                let s = new i.DirectionalLight(0xffffff, .5);
                s.position.set(-6, 4, -4), t.add(s);
                let r = n.os.timeline({
                        paused: !0
                    }),
                    l = G[e](t, r);
                return r.to({}, {
                    duration: Math.max(.01, a.aA - r.duration())
                }), {
                    scene: t,
                    tl: r,
                    update: l,
                    frame: k[e]
                }
            }

            function E(e) {
                e.tl.kill();
                let t = new Set(l.values());
                e.scene.traverse(e => {
                    (e.isMesh || e.isInstancedMesh) && (e.geometry.dispose(), e.material && !t.has(e.material) && e.material.dispose())
                })
            }
        }
    }
]);
