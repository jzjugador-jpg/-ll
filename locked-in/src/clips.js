/* ===== src/clips.js =====
   Grabaciones de las cámaras de seguridad: R. haciendo cada verbo la noche anterior.
   Cada clip dura 3 s, va en bucle y su timeline GSAP es seek-safe (solo tweens de atributos y opacidad).
   Mismo código para la demo (bucle vivo) y para HyperFrames (render a MP4).
*/
(function (G) {
  const NS = 'http://www.w3.org/2000/svg';
  const C = { bg: '#0b120e', wall: '#16201a', wall2: '#1b2720', line: '#2a3a31', mid: '#4d6155', hi: '#9fb2a6', acc: '#ffb224', accD: '#a8741a' };
  const META = {
    look:   { cam: 'CAM 05', t: '23:12:4', word: 'LOOK', at: 1.05, place: 'READING ROOM' },
    turnon: { cam: 'CAM 05', t: '23:09:1', word: 'TURN ON', at: 1.0, place: 'READING ROOM' },
    push:   { cam: 'CAM 02', t: '23:20:3', word: 'PUSH', at: 1.15, place: 'EAST HALL' },
    take:   { cam: 'CAM 01', t: '23:35:0', word: 'TAKE', at: 1.1, place: 'FRONT DESK' },
    open:   { cam: 'CAM 03', t: '23:41:0', word: 'OPEN', at: 1.2, place: 'SECURITY' },
    hide:   { cam: 'CAM 01', t: '00:12:2', word: 'HIDE', at: 1.0, place: 'FRONT DESK' },
    run:    { cam: 'CAM 02', t: '00:31:5', word: 'RUN', at: 0.9, place: 'EAST HALL' },
    call:   { cam: 'CAM 06', t: '01:02:1', word: 'CALL', at: 1.3, place: 'BASEMENT' },
    live:   { cam: 'CAM 04', t: '02:28:4', word: '', at: 0, place: 'ARCHIVE · LIVE', live: true }
  };
  let n = 0;
  function el(tag, a, p) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, x, y, s, a) { const t = el('text', Object.assign({ x, y }, a || {}), p); t.textContent = s; return t; }

  /* ---------- fondos comunes ---------- */
  function room(L, u, o) {
    o = o || {};
    el('rect', { x: 0, y: 0, width: 1280, height: 720, fill: C.bg }, L);
    el('rect', { x: 0, y: 60, width: 1280, height: 540, fill: `url(#${u}wall)` }, L);
    // suelo con perspectiva
    el('rect', { x: 0, y: 600, width: 1280, height: 120, fill: C.wall }, L);
    for (let i = -6; i < 20; i++) el('line', { x1: i * 90, y1: 600, x2: i * 140 - 280, y2: 720, stroke: C.line, 'stroke-width': 1.5 }, L);
    el('line', { x1: 0, y1: 640, x2: 1280, y2: 640, stroke: C.line }, L);
    el('line', { x1: 0, y1: 600, x2: 1280, y2: 600, stroke: C.mid, 'stroke-width': 2 }, L);
    // fluorescentes apagados
    for (let i = 0; i < 4; i++) el('rect', { x: 120 + i * 300, y: 70, width: 150, height: 10, rx: 3, fill: C.line }, L);
    if (o.shelves) shelf(L, o.shelves[0], o.shelves[1], o.shelves[2] || 260);
  }
  function shelf(L, x, w, h) {
    const g = el('g', {}, L);
    el('rect', { x, y: 600 - h, width: w, height: h, fill: C.wall2, stroke: C.line, 'stroke-width': 3 }, g);
    const rows = Math.floor(h / 64);
    for (let r = 0; r < rows; r++) {
      const y = 600 - h + 14 + r * 64;
      let bx = x + 8;
      while (bx < x + w - 14) {
        const bw = 9 + ((bx * 7 + r * 13) % 11), bh = 34 + ((bx * 3 + r) % 16);
        el('rect', { x: bx, y: y + 44 - bh, width: bw, height: bh, fill: ((bx + r) % 3) ? C.line : C.mid, opacity: .9 }, g);
        bx += bw + 2;
      }
      el('rect', { x, y: y + 44, width: w, height: 6, fill: C.mid }, g);
    }
    return g;
  }

  /* ---------- props que lleva R. ---------- */
  function phoneProp(hand, u, withBeam) {
    const g = el('g', { opacity: 0 }, hand);
    if (withBeam) {
      const beam = el('path', { d: 'M-6,8 L-90,330 L90,330 L6,8 Z', fill: `url(#${u}beam)`, opacity: 0 }, g);
      g.beam = beam;
    }
    el('rect', { x: -7, y: -4, width: 14, height: 24, rx: 3, fill: '#222c26', stroke: C.hi, 'stroke-width': 1.5 }, g);
    const led = el('circle', { cx: 0, cy: 16, r: 2.5, fill: C.acc, opacity: 0 }, g); g.led = led;
    return g;
  }

  /* ---------- escenas ---------- */
  const S = {};
  S.look = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, { shelves: [80, 300, 300] });
    shelf(L.bg, 900, 300, 300);
    const book = el('g', { transform: 'translate(250 316) rotate(0)' }, L.props);
    el('rect', { x: -8, y: -22, width: 16, height: 44, fill: C.acc }, book);
    const wave = el('g', { opacity: 0, transform: 'translate(250 590)' }, L.props);
    [30, 55, 80].forEach(r => el('path', { d: `M${-r},0 a${r},${r * 0.45} 0 0,1 ${2 * r},0`, fill: 'none', stroke: C.acc, 'stroke-width': 3 }, wave));
    const ph = phoneProp(R.hand.R, u, true); ph.setAttribute('opacity', 1); ph.beam.setAttribute('opacity', .55);
    R.set({ x: 420, face: 1, shR: -60, elR: -20 });
    R.walk(560, { keep: true }, tl, 0);
    tl.to(book, { attr: { transform: 'translate(262 588) rotate(88)' }, duration: .35, ease: 'power2.in' }, .45);
    tl.to(wave, { opacity: 1, duration: .05 }, .8).to(wave, { opacity: 0, duration: .5 }, .95);
    R.to({ face: -1, torso: -6, neck: -10, shR: -80, elR: -10, hipL: 6, knL: 3, hipR: -6, knR: 3 }, .18, 'power3.out', tl, 1.0);
    R.to({ neck: 6, torso: 4 }, .8, 'sine.inOut', tl, 1.4);
    R.to({ neck: -4 }, .5, 'sine.inOut', tl, 2.2);
  };
  S.turnon = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, { shelves: [140, 340, 300] });
    shelf(L.bg, 820, 320, 300);
    const ph = phoneProp(R.hand.R, u, true); ph.setAttribute('opacity', 1);
    R.set({ x: 600, face: 1, shR: -50, elR: -70, neck: 14 });
    const dark = el('rect', { x: 0, y: 0, width: 1280, height: 720, fill: '#000', opacity: .86 }, L.fx);
    R.to({ elR: -64 }, .25, 'sine.inOut', tl, .3); R.to({ elR: -70 }, .25, 'sine.inOut', tl, .6);
    tl.set(ph.led, { opacity: 1 }, 1.0);
    tl.fromTo(ph.beam, { opacity: 0 }, { opacity: .8, duration: .08 }, 1.0);
    tl.to(dark, { opacity: .32, duration: .1 }, 1.0);
    R.to({ shR: -86, elR: -4, neck: 0, torso: -3 }, .25, 'back.out(2)', tl, 1.02);
    tl.to(ph.beam, { opacity: .55, duration: .06, yoyo: true, repeat: 3 }, 1.6);
    tl.to(dark, { opacity: .86, duration: .15 }, 2.65);
    tl.set(ph.led, { opacity: 0 }, 2.65); tl.to(ph.beam, { opacity: 0, duration: .15 }, 2.65);
  };
  S.push = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, {});
    // marco y puerta (bisagra a la derecha)
    el('rect', { x: 770, y: 236, width: 196, height: 364, fill: C.acc, opacity: .9 }, L.bg); // luz detrás
    el('rect', { x: 770, y: 236, width: 196, height: 364, fill: `url(#${u}glow)` }, L.bg);
    const door = el('g', { transform: 'translate(966 0) scale(1 1)' }, L.props);
    el('rect', { x: -196, y: 236, width: 196, height: 364, fill: C.wall2, stroke: C.hi, 'stroke-width': 4 }, door);
    el('rect', { x: -176, y: 260, width: 156, height: 150, fill: '#0f1713', stroke: C.mid, 'stroke-width': 2 }, door);
    el('rect', { x: -186, y: 430, width: 92, height: 34, rx: 4, fill: C.acc }, door);
    txt(door, -140, 455, 'PUSH', { 'text-anchor': 'middle', 'font-family': 'Inter,Arial,sans-serif', 'font-weight': 800, 'font-size': 22, fill: '#1a1205' });
    el('rect', { x: 760, y: 226, width: 216, height: 12, fill: C.mid }, L.props);
    R.set({ x: 430, face: 1 });
    R.walk(600, {}, tl, 0);
    R.to(Rig.POSES.pushPrep, .25, 'power2.out', tl, .7);
    R.to(Object.assign({ x: 612 }, Rig.POSES.pushHit), .2, 'power3.in', tl, .95);
    tl.to(door, { attr: { transform: 'translate(966 0) scale(0.18 1)' }, duration: .35, ease: 'power3.out' }, 1.15);
    R.walk(900, {}, tl, 1.35);
  };
  S.take = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, { shelves: [960, 260, 300] });
    R.set({ x: 560, face: 1 });
    const reach = Object.assign({}, Rig.POSES.reach, { shR: -78, elR: -10 });
    const hp = R.handAt('R', reach);
    const counter = el('g', {}, L.fg);
    el('rect', { x: 640, y: hp.y + 10, width: 340, height: 600 - hp.y - 10, fill: C.wall2, stroke: C.mid, 'stroke-width': 3 }, counter);
    el('rect', { x: 628, y: hp.y + 4, width: 364, height: 12, fill: C.mid }, counter);
    const key = el('g', { transform: `translate(${hp.x + 8} ${hp.y + 2})` }, L.props);
    const glow = el('circle', { cx: 0, cy: -6, r: 26, fill: C.acc, opacity: .25 }, key);
    keyShape(key);
    const inHand = el('g', { opacity: 0 }, R.hand.R); keyShape(inHand, -10);
    tl.to(glow, { attr: { r: 34 }, opacity: .1, duration: .5, yoyo: true, repeat: 1 }, 0);
    R.to(Object.assign({ neck: 14 }, Rig.POSES.idle), .3, 'sine.inOut', tl, .1);
    R.to(reach, .45, 'power2.inOut', tl, .55);
    tl.set(key, { opacity: 0 }, 1.08); tl.set(inHand, { opacity: 1 }, 1.08);
    const spark = el('g', { opacity: 0, transform: `translate(${hp.x} ${hp.y})` }, L.fx);
    for (let i = 0; i < 6; i++) el('line', { x1: 0, y1: -18, x2: 0, y2: -34, stroke: C.acc, 'stroke-width': 3, transform: `rotate(${i * 60})`, 'stroke-linecap': 'round' }, spark);
    tl.to(spark, { opacity: 1, duration: .04 }, 1.08).to(spark, { opacity: 0, duration: .3 }, 1.15);
    R.to({ torso: 0, shR: -30, elR: -110, neck: 10 }, .35, 'power2.out', tl, 1.2);
    R.to({ shR: 10, elR: -20, neck: 0 }, .35, 'power2.inOut', tl, 2.2);
    tl.set(inHand, { opacity: 0 }, 2.5);
  };
  function keyShape(g, dy) {
    dy = dy || 0;
    el('circle', { cx: 0, cy: -8 + dy, r: 9, fill: 'none', stroke: C.acc, 'stroke-width': 5 }, g);
    el('rect', { x: 7, y: -10 + dy, width: 24, height: 5, fill: C.acc }, g);
    el('rect', { x: 22, y: -6 + dy, width: 4, height: 8, fill: C.acc }, g);
    el('rect', { x: 28, y: -6 + dy, width: 3, height: 6, fill: C.acc }, g);
  }
  S.open = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, {});
    R.set({ x: 560, face: 1 });
    const lockers = el('g', {}, L.bg);
    for (let i = 0; i < 4; i++) {
      const x = 640 + i * 110;
      el('rect', { x, y: 230, width: 106, height: 370, fill: C.wall2, stroke: C.line, 'stroke-width': 3 }, lockers);
      for (let s = 0; s < 4; s++) el('rect', { x: x + 30, y: 250 + s * 9, width: 46, height: 4, fill: C.line }, lockers);
      txt(lockers, x + 53, 320, String(5 + i), { 'text-anchor': 'middle', 'font-family': 'Inter,Arial', 'font-weight': 700, 'font-size': 24, fill: i === 2 ? C.acc : C.mid });
    }
    // taquilla 7 = i 2 (x 860): interior con luz + puerta con bisagra a la izquierda
    el('rect', { x: 862, y: 232, width: 102, height: 366, fill: C.acc, opacity: .8 }, L.props);
    el('rect', { x: 862, y: 232, width: 102, height: 366, fill: `url(#${u}glow)` }, L.props);
    el('rect', { x: 880, y: 420, width: 60, height: 36, rx: 6, fill: '#2a1d08' }, L.props); // power bank
    const door = el('g', { transform: 'translate(860 0) scale(1 1)' }, L.props);
    el('rect', { x: 0, y: 230, width: 106, height: 370, fill: C.wall2, stroke: C.hi, 'stroke-width': 3 }, door);
    const det = el('g', {}, door);
    for (let s = 0; s < 4; s++) el('rect', { x: 30, y: 250 + s * 9, width: 46, height: 4, fill: C.line }, det);
    txt(det, 53, 320, '7', { 'text-anchor': 'middle', 'font-family': 'Inter,Arial', 'font-weight': 800, 'font-size': 26, fill: C.acc });
    el('circle', { cx: 18, cy: 420, r: 7, fill: C.hi }, det);
    tl.set(det, { opacity: 0 }, 1.3); tl.set(det, { opacity: 1 }, 2.6);
    const reach = { torso: 14, shR: -72, elR: -8 };
    R.walk(700, {}, tl, 0);
    const keyH = el('g', { opacity: 0 }, R.hand.R); keyShape(keyH, -6);
    tl.set(keyH, { opacity: 1 }, .55);
    R.to(reach, .35, 'power2.out', tl, .6);
    R.to({ elR: -2, shR: -76 }, .12, 'sine.inOut', tl, .98);
    tl.to(door, { attr: { transform: 'translate(860 0) scale(-0.7 1)' }, duration: .3, ease: 'back.out(1.6)' }, 1.2);
    R.to({ torso: -10, shR: -10, elR: -40, neck: -8 }, .25, 'power2.out', tl, 1.2);
    tl.set(keyH, { opacity: 0 }, 1.25);
    R.to({ torso: 10, neck: 10, shR: 0, elR: -12 }, .4, 'sine.inOut', tl, 1.7);
    tl.to(door, { attr: { transform: 'translate(860 0) scale(1 1)' }, duration: .25, ease: 'power2.in' }, 2.45);
  };
  S.hide = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, { shelves: [60, 260, 300] });
    R.set({ x: 520, face: 1 });
    const desk = el('g', {}, L.fg);
    el('rect', { x: 600, y: 372, width: 380, height: 18, fill: C.mid }, desk);
    el('rect', { x: 612, y: 390, width: 16, height: 210, fill: C.mid }, desk);
    el('rect', { x: 952, y: 390, width: 16, height: 210, fill: C.mid }, desk);
    el('rect', { x: 870, y: 390, width: 98, height: 120, fill: C.wall2, stroke: C.mid, 'stroke-width': 2 }, desk);
    el('rect', { x: 820, y: 312, width: 100, height: 60, fill: C.line }, desk); // monitor
    const beam = el('path', { d: 'M1290,330 L760,180 L760,520 Z', fill: `url(#${u}beamH)`, opacity: 0 }, L.fx);
    tl.to(beam, { opacity: .9, duration: .3 }, .2);
    tl.fromTo(beam, { attr: { d: 'M1290,330 L1080,170 L1080,520 Z' } }, { attr: { d: 'M1290,330 L560,150 L560,560 Z' }, duration: 2.2, ease: 'sine.inOut' }, .2);
    R.to({ face: 1, neck: -12, torso: -6, shR: -30, elR: -60, shL: -20, elL: -50 }, .15, 'power3.out', tl, .45);
    R.to(Object.assign({ x: 700 }, Rig.POSES.crouch, { torso: 48, neck: -30, shR: -20, elR: -80, shL: -14, elL: -86 }), .28, 'power3.inOut', tl, .8);
    R.to({ neck: -30 }, .3, 'sine.inOut', tl, 2.2);
    R.to({ neck: -20 }, .3, 'sine.inOut', tl, 2.5);
    tl.to(beam, { opacity: 0, duration: .3 }, 2.4);
  };
  S.run = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, {});
    el('rect', { x: 840, y: 250, width: 260, height: 350, fill: '#0d1511' }, L.bg);
    el('clipPath', { id: u + 'door' }, k.svg.querySelector('defs')).appendChild(el('rect', { x: 840, y: 250, width: 260, height: 350 }));
    const shutClip = el('g', { 'clip-path': `url(#${u}door)` }, L.fg);
    const shut = el('g', { transform: 'translate(0 -330)' }, shutClip);
    el('rect', { x: 840, y: 250, width: 260, height: 350, fill: C.wall2 }, shut);
    for (let i = 0; i < 12; i++) el('rect', { x: 840, y: 250 + i * 29, width: 260, height: 3, fill: C.line }, shut);
    const stripe = el('g', {}, shut);
    for (let i = 0; i < 9; i++) el('path', { d: `M${840 + i * 32},590 l18,0 l-18,10 l-18,0 z`, fill: C.acc }, stripe);
    el('rect', { x: 830, y: 236, width: 280, height: 16, fill: C.mid }, L.fg);
    const lamp = el('circle', { cx: 970, cy: 222, r: 10, fill: C.acc }, L.fg);
    tl.to(lamp, { opacity: .15, duration: .15, repeat: 9, yoyo: true }, 0);
    tl.to(shut, { attr: { transform: 'translate(0 0)' }, duration: 1.75, ease: 'none' }, 0);
    R.set({ x: 260, face: 1 });
    R.to({ torso: 10, shL: 30, elL: -80, shR: -30, elR: -80, hipL: -20, knL: 30, hipR: 20, knR: 20 }, .2, 'power2.in', tl, .6);
    R.walk(900, { run: true, keep: true }, tl, .85);
    R.to(Object.assign({ x: 1150 }, Rig.POSES.slide, { lift: -34 }), .3, 'power2.out', tl, 1.5);
    const thud = el('g', { opacity: 0 }, L.fx);
    [-40, 0, 40].forEach(dx => el('line', { x1: 970 + dx, y1: 612, x2: 970 + dx * 1.8, y2: 640, stroke: C.acc, 'stroke-width': 3 }, thud));
    tl.to(thud, { opacity: 1, duration: .03 }, 1.75).to(thud, { opacity: 0, duration: .3 }, 1.85);
  };
  S.call = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, {});
    el('rect', { x: 720, y: 290, width: 300, height: 70, fill: C.acc, opacity: .95 }, L.bg);
    txt(L.bg, 870, 320, 'IN AN EMERGENCY', { 'text-anchor': 'middle', 'font-family': 'Inter,Arial', 'font-weight': 700, 'font-size': 18, fill: '#1a1205' });
    txt(L.bg, 870, 348, 'CALL 4400', { 'text-anchor': 'middle', 'font-family': 'Inter,Arial', 'font-weight': 900, 'font-size': 26, fill: '#1a1205' });
    const box = el('g', {}, L.props);
    el('rect', { x: 800, y: 380, width: 70, height: 110, rx: 8, fill: C.wall2, stroke: C.hi, 'stroke-width': 3 }, box);
    for (let i = 0; i < 9; i++) el('rect', { x: 816 + (i % 3) * 14, y: 430 + Math.floor(i / 3) * 14, width: 9, height: 9, rx: 2, fill: C.mid }, box);
    const rec = el('g', {}, L.props);
    el('rect', { x: 782, y: 388, width: 18, height: 70, rx: 7, fill: C.acc }, rec);
    const cord = el('path', { d: 'M792,458 q-10,30 6,50 q14,20 2,40', fill: 'none', stroke: C.mid, 'stroke-width': 3 }, L.props);
    R.set({ x: 620, face: 1 });
    const recH = el('g', { opacity: 0 }, R.hand.R);
    el('rect', { x: -9, y: -40, width: 18, height: 64, rx: 7, fill: C.acc }, recH);
    R.walk(700, {}, tl, 0);
    R.to({ shR: -60, elR: -50, torso: 4 }, .3, 'power2.out', tl, .55);
    tl.set(rec, { opacity: 0 }, .85); tl.set(recH, { opacity: 1 }, .85);
    R.to(Rig.POSES.phoneEar, .35, 'power2.inOut', tl, .9);
    const waves = el('g', { opacity: 0 }, L.fx);
    [20, 38, 56].forEach(r => el('path', { d: `M${0},${-r} a${r},${r} 0 0,1 0,${2 * r}`, fill: 'none', stroke: C.acc, 'stroke-width': 4, 'stroke-linecap': 'round' }, waves));
    const hp = R.handAt('R', Object.assign({}, R.st));
    waves.setAttribute('transform', `translate(${hp.x + 22} ${hp.y - 28})`);
    tl.to(waves, { opacity: 1, duration: .1, repeat: 5, yoyo: true }, 1.3);
    R.to({ shR: -60, elR: -50 }, .3, 'power2.inOut', tl, 2.45);
    tl.set(recH, { opacity: 0 }, 2.75); tl.set(rec, { opacity: 1 }, 2.75);
    R.to({ shR: -6, elR: -12, torso: 0 }, .2, 'power2.out', tl, 2.76);
  };

  S.live = function (k) {
    const { L, R, tl, u } = k;
    room(L.bg, u, { shelves: [80, 280, 380] });
    shelf(L.bg, 880, 320, 380);
    R.set(Object.assign({ x: 620, face: 1 }, { hipL: -100, knL: 150, hipR: -96, knR: 146, torso: 22, neck: 18, shL: -40, elL: -110, shR: -36, elR: -112, lift: -2 }));
    R.st.y = null;
    const paper = el('g', { transform: 'translate(720 590) rotate(-8)' }, L.props);
    el('rect', { x: -40, y: -26, width: 80, height: 52, fill: '#dfe8e2' }, paper);
    txt(paper, 0, 10, 'HELP', { 'text-anchor': 'middle', 'font-family': 'Kalam,"Bradley Hand","Segoe Print",cursive', 'font-weight': 700, 'font-size': 26, fill: '#1d2620' });
    for (let i = 0; i < 3; i++) { R.to({ torso: 28, neck: 22 }, .5, 'sine.inOut', tl, i); R.to({ torso: 20, neck: 14 }, .5, 'sine.inOut', tl, i + .5); }
  };

  /* ---------- montaje ---------- */
  function build(verb, host, o) {
    o = o || {};
    const m = META[verb]; if (!m) throw new Error('clip desconocido: ' + verb);
    const u = 'k' + (++n) + '_';
    const svg = el('svg', { viewBox: '0 0 1280 720', class: 'cctv-clip', preserveAspectRatio: 'xMidYMid slice', role: 'img', 'aria-label': 'Security camera: ' + m.word.toLowerCase() });
    host.appendChild(svg);
    const defs = el('defs', {}, svg);
    defs.innerHTML = `
      <linearGradient id="${u}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.wall2}"/><stop offset="1" stop-color="${C.wall}"/></linearGradient>
      <linearGradient id="${u}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.acc}" stop-opacity=".95"/><stop offset="1" stop-color="${C.acc}" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}beamH" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${C.acc}" stop-opacity=".8"/><stop offset="1" stop-color="${C.acc}" stop-opacity="0"/></linearGradient>
      <radialGradient id="${u}glow"><stop offset="0" stop-color="#fff3d6" stop-opacity=".9"/><stop offset="1" stop-color="${C.acc}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${u}vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
      <pattern id="${u}scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.4" fill="#000" opacity=".35"/></pattern>
      <filter id="${u}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="1"/><feColorMatrix values="0 0 0 0 .7  0 0 0 0 .8  0 0 0 0 .75  0 0 0 1.4 -.55"/></filter>`;
    const L = {};
    ['bg', 'props', 'actor', 'fg', 'fx', 'over', 'cap'].forEach(k => L[k] = el('g', { class: 'L-' + k }, svg));
    const R = Rig.build({ kind: 'ravi', palette: 'cctv', backpack: true, glasses: true, ground: 600 });
    L.actor.appendChild(R.el);
    const tl = G.gsap.timeline({ paused: true });
    S[verb]({ L, R, tl, u, svg });
    // overlay de cámara
    el('rect', { x: 0, y: 0, width: 1280, height: 720, fill: `url(#${u}vig)` }, L.over);
    const lite = G.LITE && !(o && o.full);
    const grain = lite ? null : el('rect', { x: 0, y: 0, width: 1280, height: 720, filter: `url(#${u}grain)`, opacity: .55 }, L.over);
    el('rect', { x: 0, y: 0, width: 1280, height: 720, fill: `url(#${u}scan)` }, L.over);
    const turb = defs.querySelector('feTurbulence');
    if (!lite) for (let i = 0; i < 12; i++) tl.set(turb, { attr: { seed: i + 2 } }, i * .25);
    const mono = 'ui-monospace,"JetBrains Mono",Menlo,Consolas,monospace';
    txt(L.over, 44, 66, m.cam, { 'font-family': mono, 'font-size': 30, fill: '#e6efe9', 'font-weight': 700 });
    txt(L.over, 44, 100, m.place, { 'font-family': mono, 'font-size': 20, fill: '#b9c7bf' });
    const recDot = el('circle', { cx: 1110, cy: 56, r: 9, fill: '#ff3b4a' }, L.over);
    txt(L.over, 1128, 66, 'REC', { 'font-family': mono, 'font-size': 28, fill: '#e6efe9', 'font-weight': 700 });
    tl.set(recDot, { opacity: 1 }, 0).set(recDot, { opacity: .1 }, .5).set(recDot, { opacity: 1 }, 1).set(recDot, { opacity: .1 }, 1.5).set(recDot, { opacity: 1 }, 2).set(recDot, { opacity: .1 }, 2.5);
    txt(L.over, 1236, 690, 'NOV 13', { 'font-family': mono, 'font-size': 22, fill: '#b9c7bf', 'text-anchor': 'end' });
    const secs = [];
    for (let i = 0; i < 3; i++) { secs.push(txt(L.over, 1236, 660, m.t + (i + 1), { 'font-family': mono, 'font-size': 30, fill: '#e6efe9', 'text-anchor': 'end', opacity: i ? 0 : 1 })); }
    secs.forEach((s, i) => { tl.set(s, { opacity: 1 }, i); tl.set(s, { opacity: 0 }, i + 1 - 0.001); });
    tl.set(secs[0], { opacity: 1 }, 0);
    // caption kinético
    if (o.caption !== false && m.word) {
      const cap = el('g', { transform: 'translate(64 640) scale(1.5)', opacity: 0 }, L.cap);
      const fam = '"Space Grotesk","Inter",Arial,sans-serif';
      txt(cap, 4, 6, m.word, { 'font-family': fam, 'font-weight': 800, 'font-size': 108, fill: '#000', opacity: .55 });
      txt(cap, 0, 0, m.word, { 'font-family': fam, 'font-weight': 800, 'font-size': 108, fill: C.acc, 'letter-spacing': '-2' });
      const ul = el('rect', { x: 0, y: 18, width: m.word.length * 64, height: 10, fill: '#fff', transform: 'scale(0 1)' }, cap);
      tl.to(cap, { opacity: 1, attr: { transform: 'translate(64 640) scale(1)' }, duration: .18, ease: 'back.out(2.2)' }, m.at);
      tl.to(ul, { attr: { transform: 'scale(1 1)' }, duration: .22, ease: 'power3.out' }, m.at + .08);
      tl.to(cap, { opacity: 0, duration: .15 }, 2.68);
      tl.set(ul, { attr: { transform: 'scale(0 1)' } }, 2.84);
      tl.set(cap, { attr: { transform: 'translate(64 640) scale(1.5)' } }, 2.84);
    }
    // glitch de corte (enmascara el reinicio del bucle)
    const gl = el('g', { opacity: 0 }, L.over);
    for (let i = 0; i < 7; i++) el('rect', { x: 0, y: i * 104 + (i * 37 % 40), width: 1280, height: 14 + (i * 13 % 30), fill: i % 2 ? '#dfe8e2' : '#0a0f0c', opacity: .8 }, gl);
    txt(gl, 640, 372, 'SIGNAL', { 'font-family': mono, 'font-size': 40, fill: '#fff', 'text-anchor': 'middle' });
    tl.set(gl, { opacity: 1, attr: { transform: 'translate(0 0)' } }, 2.84).set(gl, { attr: { transform: 'translate(-30 12)' } }, 2.9).set(gl, { attr: { transform: 'translate(20 -8)' } }, 2.95).set(gl, { opacity: 0 }, 2.999);
    tl.set({}, {}, 3);
    return { svg, tl, rig: R, meta: m };
  }

  G.Clips = { build, META, VERBS: Object.keys(META).filter(k => !META[k].live), C };
})(typeof window !== 'undefined' ? window : globalThis);
