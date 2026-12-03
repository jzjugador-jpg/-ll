/* ===== src/rig.js =====
   Rig 2D de perfil (mira a la derecha). Cada articulación es un <g transform="rotate(N)">
   que GSAP interpola como texto (attr), así el render no depende de callbacks
   y HyperFrames puede hacer seek del timeline sin perder la pose.
   Ángulos en grados. 0 = miembro recto hacia abajo. Negativo = hacia delante.
*/
(function (G) {
  const NS = 'http://www.w3.org/2000/svg';
  const L = { thigh: 80, shin: 78, foot: 10, torso: 118, upper: 62, fore: 58 };
  const DEF = { x: 0, y: null, lift: 0, rot: 0, s: 1, face: 1,
    torso: 0, neck: 0, shL: 8, elL: -10, shR: -6, elR: -12,
    hipL: 4, knL: 2, hipR: -4, knR: 2, ankL: null, ankR: null };
  let uid = 0;

  const PAL = {
    jules: { skin: '#8a5a3c', skinD: '#74482e', hair: '#1c1218', top: '#9b8cff', topD: '#7d6de6',
      pants: '#2b3350', pantsD: '#222840', shoe: '#f1efe8', shoeD: '#cfcac0', accent: '#ffb224', line: '#120d10' },
    ravi: { skin: '#c99a74', skinD: '#b0835f', hair: '#121212', top: '#6f7d3c', topD: '#5a6630',
      pants: '#3a3d45', pantsD: '#2d3036', shoe: '#e9e6df', shoeD: '#c7c2b8', accent: '#d9534f', line: '#0d0d0d', pack: '#2f4058' },
    cctv: { skin: '#9fb2a6', skinD: '#8a9d91', hair: '#3c4a42', top: '#6e8276', topD: '#5d7065',
      pants: '#4b5a51', pantsD: '#404e46', shoe: '#c9d6cd', shoeD: '#b0bdb4', accent: '#ffb224', line: '#1d2620', pack: '#55665b' }
  };

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  const MOUTH = {
    neutral: 'M17,-133 q5,1 8,0',
    smile: 'M15,-135 q6,6 11,0',
    grin: 'M14,-136 q7,9 13,-1 z',
    o: 'M18,-137 a4,5 0 1,0 0.1,0 z',
    scream: 'M15,-140 q6,-2 11,1 q1,10 -6,12 q-6,-3 -5,-13 z',
    frown: 'M16,-131 q5,-5 10,0',
    flat: 'M16,-133 l10,0'
  };

  function build(opt) {
    opt = opt || {};
    const kind = opt.kind || 'jules';
    const P = Object.assign({}, PAL[opt.palette || kind] || PAL.jules, opt.colors || {});
    const id = 'rg' + (++uid);
    const root = el('g', { class: 'rig rig-' + kind, 'data-rig': id });
    const shadow = el('ellipse', { cx: 0, cy: 0, rx: 46, ry: 7, fill: '#000', opacity: 0 }, root);
    const pos = el('g', { transform: 'translate(0 0)' }, root);
    const sc = el('g', { transform: 'scale(1 1)' }, pos);
    const rot = el('g', { transform: 'rotate(0)' }, sc);
    const J = {};
    const joint = (parent, name, tx, ty) => {
      const t = el('g', { transform: `translate(${tx} ${ty})` }, parent);
      const r = el('g', { transform: 'rotate(0)', 'data-j': name }, t);
      J[name] = r; return r;
    };
    const limb = (g, len, w, col) => el('line', { x1: 0, y1: 0, x2: 0, y2: len, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }, g);

    // capas: brazo trasero, pierna trasera, torso, pierna delantera, brazo delantero
    const back = el('g', {}, rot);
    const mid = el('g', {}, rot);
    const front = el('g', {}, rot);

    function leg(parent, side, dark) {
      const hip = joint(parent, 'hip' + side, side === 'L' ? -3 : 3, 0);
      limb(hip, L.thigh, 27, dark ? P.pantsD : P.pants);
      const kn = joint(hip, 'kn' + side, 0, L.thigh);
      limb(kn, L.shin, 23, dark ? P.pantsD : P.pants);
      const ft = joint(kn, 'ank' + side, 0, L.shin);
      el('path', { d: 'M-12,-4 q0,-8 10,-8 l10,0 q14,2 16,12 l0,6 l-36,0 z', fill: dark ? P.shoeD : P.shoe }, ft);
      el('rect', { x: -12, y: 4, width: 38, height: 4, rx: 2, fill: dark ? '#9a958c' : '#d8d3ca', opacity: kind === 'cctv' ? 0.5 : 1 }, ft);
      return hip;
    }
    function arm(parent, side, dark) {
      const sh = joint(parent, 'sh' + side, side === 'L' ? -2 : 2, -104);
      limb(sh, L.upper, 21, dark ? P.topD : P.top);
      const elb = joint(sh, 'el' + side, 0, L.upper);
      limb(elb, L.fore - 6, 17, dark ? P.topD : P.top);
      el('circle', { cx: 0, cy: L.fore - 4, r: 6.5, fill: dark ? P.topD : P.top }, elb); // puño de la manga
      const hand = el('g', { transform: `translate(0 ${L.fore + 4})`, class: 'hand' + side }, elb);
      el('circle', { cx: 0, cy: 0, r: 8.5, fill: dark ? P.skinD : P.skin }, hand);
      return hand;
    }

    // torso (hijo de 'torso')
    const torsoT = el('g', { class: 'br' }, mid);
    const torso = el('g', { transform: 'rotate(0)', 'data-j': 'torso' }, torsoT); J.torso = torso;
    // el brazo trasero vive dentro del torso pero detrás
    const torsoBack = el('g', {}, torso);
    const handL = arm(torsoBack, 'L', true);
    let packG = null;
    if (opt.backpack) {
      packG = el('g', {}, torso);
      el('rect', { x: -44, y: -104, width: 28, height: 66, rx: 10, fill: P.pack || '#334' }, packG);
      el('rect', { x: -40, y: -70, width: 20, height: 16, rx: 5, fill: '#000', opacity: .18 }, packG);
    }
    // sudadera
    el('path', { d: 'M-22,6 L-25,-92 Q-24,-122 2,-124 Q24,-122 24,-96 L23,6 Q0,12 -22,6 Z', fill: P.top }, torso);
    el('path', { d: 'M-25,-92 Q-30,-122 -6,-128 Q-24,-112 -22,-90 Z', fill: P.topD }, torso); // capucha
    el('path', { d: 'M4,-36 q12,0 18,6 l0,18 l-22,0 z', fill: P.topD, opacity: .55 }, torso); // bolsillo
    el('rect', { x: -22, y: 0, width: 45, height: 8, rx: 3, fill: P.topD }, torso);
    if (opt.backpack) el('path', { d: 'M-18,-112 q4,40 -2,80', stroke: P.pack || '#334', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, torso);
    // cabeza
    const neck = joint(torso, 'neck', 2, -118);
    el('rect', { x: -5, y: -14, width: 13, height: 18, rx: 5, fill: P.skinD }, neck);
    const head = el('g', { transform: 'translate(-2 118)' }, neck); // la cara se dibuja con su centro en (4,-150) del torso
    const face = el('g', { class: 'face' }, head);
    const hb = el('g', { class: 'hairback' }, face);
    if (kind === 'jules' || opt.hair === 'curly') {
      [[-22, -168, 17], [-28, -150, 16], [-24, -132, 13], [-8, -180, 17], [10, -182, 14], [-30, -170, 11], [-14, -126, 10]]
        .forEach(c => el('circle', { cx: c[0], cy: c[1], r: c[2], fill: P.hair }, hb));
      el('rect', { x: -40, y: -186, width: 16, height: 10, rx: 4, fill: P.accent, transform: 'rotate(-25 -32 -181)' }, hb); // pinza
    }
    el('ellipse', { cx: 4, cy: -150, rx: 26, ry: 29, fill: P.skin }, face);
    el('path', { d: 'M28,-152 q6,5 1,9 l-3,0', fill: P.skin, stroke: P.skinD, 'stroke-width': 1.5 }, face); // nariz
    el('ellipse', { cx: -10, cy: -148, rx: 6, ry: 8, fill: P.skinD }, face); // oreja
    const hf = el('g', { class: 'hairfront' }, face);
    if (kind === 'jules' || opt.hair === 'curly') {
      el('path', { d: 'M-22,-160 Q-18,-186 8,-182 Q30,-178 30,-160 Q18,-172 4,-166 Q-6,-158 -14,-150 Z', fill: P.hair }, hf);
      el('circle', { cx: 24, cy: -170, r: 8, fill: P.hair }, hf);
    } else {
      el('path', { d: 'M-24,-150 Q-26,-184 6,-182 Q32,-180 30,-160 Q24,-170 12,-170 L14,-162 Q2,-168 -8,-162 Q-14,-156 -16,-146 Z', fill: P.hair }, hf);
    }
    // ojo, ceja y boca
    const eye = el('g', { class: 'eye' }, face);
    const eyeW = el('ellipse', { cx: 17, cy: -153, rx: 3.6, ry: 4.6, fill: P.line }, eye);
    el('circle', { cx: 18.2, cy: -154.6, r: 1.2, fill: '#fff', opacity: .9 }, eye);
    const lid = el('rect', { x: 12, y: -159, width: 11, height: 0, fill: P.skin }, face);
    const brow = el('path', { d: 'M11,-163 q6,-3 12,0', stroke: P.hair, 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, face);
    const mouth = el('path', { d: MOUTH.neutral, stroke: P.line, 'stroke-width': 2.4, fill: P.line, 'fill-opacity': 0, 'stroke-linecap': 'round' }, face);
    if (opt.glasses) {
      el('rect', { x: 9, y: -160, width: 16, height: 12, rx: 3, fill: 'none', stroke: '#111', 'stroke-width': 2.4 }, face);
      el('line', { x1: 9, y1: -155, x2: -8, y2: -152, stroke: '#111', 'stroke-width': 2 }, face);
    }
    if (opt.headphones) {
      el('path', { d: 'M-16,-112 q20,16 40,0', stroke: '#16161a', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, torso);
      el('rect', { x: -22, y: -122, width: 10, height: 15, rx: 4, fill: '#16161a' }, torso);
    }
    // piernas: la trasera detrás del torso y la delantera delante
    const legL = leg(back, 'L', true);
    const legR = leg(front, 'R', false);
    // brazo delantero (dentro de un torso espejo que copia el ángulo del torso)
    const torsoFT = el('g', { class: 'br' }, front);
    const torsoF = el('g', { transform: 'rotate(0)', 'data-j': 'torsoF' }, torsoFT); J.torsoF = torsoF;
    const handR = arm(torsoF, 'R', false);
    // orden final: pierna trasera, torso + brazo trasero, pierna delantera, cabeza, brazo delantero
    front.removeChild(torsoFT);
    const headLayer = el('g', {}, rot);
    const torsoH = el('g', { transform: 'rotate(0)', 'data-j': 'torsoH' }, el('g', { class: 'br' }, headLayer)); J.torsoH = torsoH;
    torsoH.appendChild(neck.parentNode);
    el('g', {}, rot).appendChild(torsoFT);

    const st = Object.assign({}, DEF);
    const rig = { id, el: root, J, st, P, kind, ground: opt.ground || 0, hand: { L: handL, R: handR },
      parts: { eyeW, lid, brow, mouth, face } };

    function hipH(s) {
      const f = (a, b) => L.thigh * Math.cos(a * Math.PI / 180) + L.shin * Math.cos((a + b) * Math.PI / 180);
      return Math.max(f(s.hipL, s.knL), f(s.hipR, s.knR)) + L.foot;
    }
    rig.hipH = hipH;
    function rootY(s) { return s.y != null ? s.y : rig.ground - hipH(s) * s.s - s.lift; }

    function attrs(s) {
      const A = [];
      A.push([pos, `translate(${s.x} ${rootY(s)})`]);
      A.push([sc, `scale(${s.face * s.s} ${s.s})`]);
      A.push([rot, `rotate(${s.rot})`]);
      ['neck', 'shL', 'elL', 'shR', 'elR', 'hipL', 'knL', 'hipR', 'knR'].forEach(k => A.push([J[k], `rotate(${s[k]})`]));
      ['L', 'R'].forEach(k => { const a = s['ank' + k] != null ? s['ank' + k] : Math.max(-48, Math.min(48, -(s['hip' + k] + s['kn' + k]))); A.push([J['ank' + k], `rotate(${+a.toFixed(2)})`]); });
      A.push([J.torso, `rotate(${s.torso})`]); A.push([J.torsoF, `rotate(${s.torso})`]); A.push([J.torsoH, `rotate(${s.torso})`]);
      return A;
    }
    rig.set = function (p) {
      Object.assign(st, p || {});
      if (!p || p.y === undefined) st.y = (p && 'y' in p) ? p.y : null;
      if (!p || !('ankL' in p)) st.ankL = null; if (!p || !('ankR' in p)) st.ankR = null;
      attrs(st).forEach(([e, v]) => e.setAttribute('transform', v));
      return rig;
    };
    /* Pose animada. Devuelve un timeline. tl/at opcionales para insertar. */
    rig.to = function (p, dur, ease, tl, at, posEase) {
      dur = dur == null ? .35 : dur;
      const next = Object.assign({}, st, p);
      if (!('y' in p)) next.y = null;
      if (!('ankL' in p)) next.ankL = null; if (!('ankR' in p)) next.ankR = null;
      const faceFlip = p.face != null && p.face !== st.face;
      const T = tl || G.gsap.timeline();
      const pos0 = at == null ? (tl ? '>' : 0) : at;
      const label = 'p' + Math.random().toString(36).slice(2, 7);
      T.addLabel(label, pos0);
      // acción solapada: antebrazos y cabeza llegan un poco después y se pasan un pelín (solo en poses «normales»)
      const soft = !ease && dur >= .22, lag = soft ? Math.min(.07, dur * .18) : 0;
      attrs(next).forEach(([e, v]) => {
        if (e === sc && faceFlip) { T.set(e, { attr: { transform: v } }, label); return; }
        const distal = soft && (e === J.elL || e === J.elR || e === J.neck);
        T.to(e, { attr: { transform: v }, duration: dur - (distal ? lag : 0), ease: e === pos && posEase ? posEase : distal ? 'back.out(1.7)' : (ease || 'power2.inOut') }, label + (distal ? '+=' + lag : ''));
      });
      Object.assign(st, next);
      return T;
    };
    rig.face = function (name) {
      const F = {
        neutral: [4.6, 0, 'M11,-163 q6,-3 12,0', 'neutral'],
        happy: [3.6, 0, 'M11,-164 q6,-5 12,-1', 'smile'],
        laugh: [1.2, 0, 'M11,-165 q6,-5 12,-1', 'grin'],
        worried: [4.6, 0, 'M11,-161 q6,-6 12,-4', 'frown'],
        scared: [5.6, 0, 'M11,-166 q6,-6 12,-6', 'o'],
        scream: [5.8, 0, 'M11,-168 q6,-6 12,-6', 'scream'],
        deadpan: [2.4, 2.6, 'M11,-161 l12,0', 'flat'],
        sleep: [0.4, 5, 'M11,-161 q6,-2 12,0', 'neutral'],
        determined: [3.8, 1, 'M11,-160 q6,1 12,3', 'flat']
      }[name] || null;
      if (!F) return;
      eyeW.setAttribute('ry', F[0]); lid.setAttribute('height', F[1]);
      brow.setAttribute('d', F[2]); mouth.setAttribute('d', MOUTH[F[3]]);
      mouth.setAttribute('fill-opacity', F[3] === 'o' || F[3] === 'scream' || F[3] === 'grin' ? 1 : 0);
      rig.curFace = name;
    };
    rig.mouth = function (shape) { mouth.setAttribute('d', MOUTH[shape] || MOUTH.neutral); mouth.setAttribute('fill-opacity', shape === 'o' || shape === 'scream' ? 1 : 0); };

    /* Ciclo de caminar/correr hasta x. Devuelve el timeline.
       Cada paso tiene dos claves: «paso» (pierna de apoyo vertical, la otra recogida) y «contacto»
       (talón delante, puntera detrás). La zancada sale de la geometría de la pierna, así el pie de apoyo no patina,
       y el cuerpo sube y baja solo porque el rig se apoya siempre en el pie más bajo. */
    rig.walk = function (toX, o, tl, at) {
      o = o || {};
      const run = !!o.run;
      const dist = toX - st.x, ad = Math.abs(dist);
      const dir = Math.sign(dist) || 1;
      const total = Math.max(2, Math.round(ad / (run ? 92 : (o.slow ? 34 : 54)))) * (run ? 0.16 : (o.slow ? 0.42 : 0.28)); // misma duración que siempre
      const A = run ? { hip: 40, back: 30, kn: 96, knB: 52, sh: 58, elF: -100, elB: -78, torso: 15, fly: 12 }
        : o.slow ? { hip: 13, back: 12, kn: 40, knB: 14, sh: 12, elF: -22, elB: -10, torso: 5, fly: 0 }
        : { hip: 23, back: 21, kn: 60, knB: 20, sh: 24, elF: -34, elB: -12, torso: 4, fly: 0 };
      const legLen = (L.thigh + L.shin) * st.s;
      const stride = legLen * (Math.sin(A.hip * Math.PI / 180) + Math.sin(A.back * Math.PI / 180)) * (run ? 1.25 : 1);
      const n = Math.max(2, Math.round(ad / stride)), step = total / n, h = step / 2;
      const T = tl || G.gsap.timeline();
      const start = at == null ? (tl ? '>' : 0) : at;
      const label = 'w' + Math.random().toString(36).slice(2, 7);
      T.addLabel(label, start);
      if (dir !== st.face) rig.to({ face: dir }, 0.01, 'none', T, label);
      const x0 = st.x;
      for (let i = 0; i < n; i++) {
        const F = i % 2 ? 'L' : 'R', B = i % 2 ? 'R' : 'L'; // F = pierna que adelanta en este paso
        const t0 = label + '+=' + (i * step).toFixed(4), t1 = label + '+=' + (i * step + h).toFixed(4);
        // paso: apoyo vertical, la que adelanta pasa recogida
        const pass = { x: x0 + dist * (i + .5) / n, torso: A.torso, neck: -A.torso * .5, lift: 0 };
        pass['hip' + B] = run ? 6 : 2; pass['kn' + B] = run ? 22 : 5;
        pass['hip' + F] = run ? -34 : -14; pass['kn' + F] = A.kn;
        pass['sh' + F] = 0; pass['el' + F] = (A.elF + A.elB) / 2; pass['sh' + B] = 0; pass['el' + B] = (A.elF + A.elB) / 2;
        rig.to(pass, h, 'sine.in', T, t0, 'none');
        // contacto: talón delante (puntera arriba), detrás despega de puntera
        const con = { x: x0 + dist * (i + 1) / n, torso: A.torso, neck: -A.torso * .5, lift: A.fly };
        con['hip' + F] = -A.hip; con['kn' + F] = run ? 26 : 5; con['ank' + F] = A.hip - (run ? 26 : 5) - (run ? 4 : 13);
        con['hip' + B] = A.back; con['kn' + B] = A.knB; con['ank' + B] = -(A.back + A.knB) + (run ? 34 : 26);
        con['sh' + F] = A.sh; con['el' + F] = A.elB; con['sh' + B] = -A.sh; con['el' + B] = A.elF;
        rig.to(con, h, 'sine.out', T, t1, 'none');
      }
      if (!o.keep) rig.to({ hipL: 4, knL: 2, hipR: -4, knR: 2, shL: 8, elL: -10, shR: -6, elR: -12, torso: 0, neck: 0, lift: 0 }, 0.25, 'power2.out', T, '>');
      return T;
    };
    /* vida fuera de los clips: respira, parpadea, el pelo y la mochila llevan inercia y hay sombra de contacto */
    const hairSp = { a: 0, v: 0 }; let lastX = null, blinkT = null, cast = null, skew = 0;
    rig.alive = function (on) {
      root.classList.toggle('alive', !!on); clearTimeout(blinkT);
      shadow.setAttribute('opacity', on ? .3 : 0);
      if (!on) return rig;
      if (!cast && !G.LITE) { pos.setAttribute('id', id + 'p'); cast = el('use', { href: '#' + id + 'p', filter: 'url(#castF)' }); root.insertBefore(cast, pos); }
      const blink = () => { blinkT = setTimeout(() => { const ry = eyeW.getAttribute('ry'); if (+ry > 1.5) { eyeW.setAttribute('ry', .5); setTimeout(() => { if (+eyeW.getAttribute('ry') === .5) eyeW.setAttribute('ry', ry); }, 110); } blink(); }, 2200 + Math.random() * 3200); };
      blink(); return rig;
    };
    rig.tick = function (dt) {
      const m = /translate\(([-\d.e]+)[ ,]+([-\d.e]+)\)/.exec(pos.getAttribute('transform')); if (!m) return;
      const x = +m[1], y = +m[2]; rig.px = x;
      const vx = lastX == null ? 0 : (x - lastX) / Math.max(dt, .001); lastX = x;
      const target = Math.max(-16, Math.min(16, -vx * st.face * .022));
      hairSp.v += ((target - hairSp.a) * 90 - hairSp.v * 9) * dt; hairSp.a += hairSp.v * dt;
      const ha = hairSp.a.toFixed(1);
      if (ha !== rig._ha) { rig._ha = ha; hb.setAttribute('transform', `rotate(${ha} 0 -150)`); if (packG) packG.setAttribute('transform', `rotate(${(hairSp.a * .35).toFixed(1)} -30 -104)`); }
      const air = Math.max(0, rig.ground - y - hipH(st) * st.s), lie = Math.abs(Math.sin(st.rot * Math.PI / 180));
      const k = Math.max(.35, 1 - air / 90);
      if (cast) { // sombra proyectada: la silueta tumbada sobre el suelo, alejándose de la luz más cercana
        const k = rig.lightX == null ? 0 : Math.max(-1.3, Math.min(1.3, (x - rig.lightX) / 240));
        skew += (Math.atan(k * 1.8) * 180 / Math.PI - skew) * Math.min(1, dt * 6);
        cast.setAttribute('transform', `translate(0 ${rig.ground + 2}) skewX(${skew.toFixed(1)}) scale(1 -0.23) translate(0 ${-rig.ground})`);
      }
      const sk = x.toFixed(0) + '|' + k.toFixed(2) + '|' + lie.toFixed(2);
      if (sk !== rig._sk) { rig._sk = sk; shadow.setAttribute('cx', x.toFixed(1)); shadow.setAttribute('cy', rig.ground + 3); shadow.setAttribute('rx', ((44 + lie * 80) * st.s * k).toFixed(1)); shadow.setAttribute('ry', (7 * st.s * k).toFixed(1)); }
    };
    /* posición del mundo de la mano para un estado (por defecto el actual) */
    rig.handAt = function (side, s) {
      s = Object.assign({}, st, s || {});
      const r = d => d * Math.PI / 180;
      const rotv = (x, y, a) => [x * Math.cos(r(a)) - y * Math.sin(r(a)), x * Math.sin(r(a)) + y * Math.cos(r(a))];
      const sh = s['sh' + side], elb = s['el' + side];
      let p = rotv(side === 'L' ? -2 : 2, -104, s.torso);
      let a = rotv(0, L.upper, s.torso + sh); p = [p[0] + a[0], p[1] + a[1]];
      a = rotv(0, L.fore + 4, s.torso + sh + elb); p = [p[0] + a[0], p[1] + a[1]];
      p = rotv(p[0], p[1], s.rot);
      return { x: s.x + p[0] * s.face * s.s, y: rootY(s) + p[1] * s.s };
    };
    rig.set({});
    rig.face('neutral');
    return rig;
  }

  /* Poses con nombre (compartidas por clips y juego) */
  const POSES = {
    idle: { torso: 0, neck: 0, shL: 8, elL: -10, shR: -6, elR: -12, hipL: 4, knL: 2, hipR: -4, knR: 2, lift: 0, rot: 0 },
    panic: { torso: -4, neck: -6, shL: -150, elL: -30, shR: -160, elR: -25, hipL: 8, knL: 4, hipR: -8, knR: 4 },
    hold: { shR: -70, elR: -60, shL: 10, elL: -14 },          // sujeta algo delante
    phoneUp: { shR: -40, elR: -110, neck: 8 },                 // mira el móvil
    reach: { torso: 18, shR: -85, elR: -6, shL: 20, elL: -10 },
    pushPrep: { torso: 6, shR: -70, elR: -70, shL: -66, elL: -74, hipL: 18, knL: 10, hipR: -18, knR: 8 },
    pushHit: { torso: 26, shR: -88, elR: -4, shL: -84, elL: -8, hipL: 34, knL: 6, hipR: -26, knR: 24 },
    pull: { torso: -18, shR: -80, elR: -10, shL: -76, elL: -14, hipL: 26, knL: 20, hipR: -16, knR: 6 },
    crouch: { torso: 32, neck: -20, shR: -40, elR: -90, shL: -30, elL: -100, hipL: -105, knL: 140, hipR: -95, knR: 135 },
    lookBack: { torso: -8, neck: 0, shR: 14, elR: -20 },
    sitChair: { torso: 2, hipL: -88, knL: 88, hipR: -84, knR: 90, shR: -50, elR: -70, shL: -44, elL: -76 },
    lieDown: { rot: -90, torso: 0, neck: 10, shL: -170, elL: -20, shR: 10, elR: -10, hipL: 4, knL: 6, hipR: -2, knR: 10 },
    phoneEar: { shR: -20, elR: -150, neck: 4 },
    slide: { rot: -55, torso: -10, hipL: -70, knL: 10, hipR: -40, knR: 50, shL: -150, elL: -10, shR: -120, elR: -20 },
    cheer: { shL: -165, elL: -10, shR: -170, elR: -8, torso: -6, neck: -10 }
  };

  G.Rig = { build, POSES, L, PAL };
})(typeof window !== 'undefined' ? window : globalThis);
