/* ===== src/actions.js =====
   Biblioteca de acciones: la LESSON las nombra y el motor las ejecuta.
   Cada acción es async (args) y usa W (mundo), E (motor) y Sfx (sonido).
*/
(function (G) {
  const gsap = G.gsap;
  const W = G.W, P = Rig.POSES, F = W.FLOOR;
  const J = () => W.jules;
  const tl = () => gsap.timeline({ paused: true });
  const play = W.play, wait = W.wait;
  const S = () => G.Sfx, E = () => G.E;
  const q = s => W.q(s);
  const A = {};

  /* ---------- montaje de escenas ---------- */
  A.loc = async ({ name, x, face, pose, cam, dark, flash }) => {
    W.setLoc(name);
    J().set(Object.assign({}, P.idle, { x: x == null ? 200 : x, face: face || 1 }, P[pose] || {}));
    if (dark != null) { W.dark(dark, 0); }
    if (flash) W.flash(true, flash === true ? 440 : flash);
    W.camSet(Object.assign({ x: (x || 200) + 120, y: W.port ? 470 : 450, z: 1 }, cam || {}));
    if (name === 'office') A._monitors();
    if (name === 'study') {
      W.light('laptop', { x: 1000, y: F - 200, r: 260, i: .9, tint: 'F' }, 0);
    }
  };
  A.cam = async a => { await new Promise(r => W.camTo(a, a.dur).eventCallback('onComplete', r)); };
  A.camNow = async a => { W.camTo(a, a.dur == null ? .6 : a.dur); };
  A.wait = async ({ s }) => wait(s);
  A.face = async ({ f }) => { J().face(f); E().selfieExpr(f); };
  A.pose = async ({ p, d, x, face }) => W.pose(p, d, Object.assign({}, x != null ? { x } : {}, face ? { face } : {}));
  A.walk = async ({ to, run, slow }) => { const t = tl(); J().walk(to, { run, slow }, t, 0); if (run) { const d = t.duration(); for (let k = 0; k * .3 < d; k++) gsap.delayedCall(k * .3, () => W.puff(J().px || J().st.x, F - 3, { n: 3, flat: true, dist: 34, r: 3.5, op: .4, dir: J().st.face > 0 ? -160 : -20, spread: 60 })); } if (run) S().steps(8, .16); else S().steps(Math.max(2, Math.round(Math.abs(to - J().st.x) / 60)), slow ? .42 : .28); await play(t); };

  /* ---------- 0 · intro ---------- */
  A.introSit = async () => {
    J().set(Object.assign({}, P.idle, P.sitChair, { x: 728, face: 1, shR: -66, elR: -36, shL: -58, elL: -44, neck: 10 }));
    J().face('happy');
    A._typing(true);
  };
  let typingTl = null;
  A._typing = on => {
    if (typingTl) { typingTl.kill(); typingTl = null; }
    if (!on) return;
    typingTl = gsap.timeline({ repeat: -1 });
    J().to({ elR: -30, elL: -50 }, .12, 'sine.inOut', typingTl, 0);
    J().to({ elR: -40, elL: -40 }, .12, 'sine.inOut', typingTl, .14);
    J().to({ elR: -34, elL: -46, neck: 12 }, .14, 'sine.inOut', typingTl, .3);
  };
  A.typing = async ({ on }) => A._typing(on);
  /* lámpara del turno de práctica */
  A.lampHint = async () => { const sh = q('#lampShade'); if (sh) gsap.fromTo(sh, { attr: { fill: '#6a7286' } }, { attr: { fill: '#3d4352' }, duration: .5, repeat: 3, yoyo: true }); W.camTo({ x: 960, z: 1.25 }, 1.1); await wait(.6); };
  A.lampOn = async () => {
    A._typing(false);
    await play(J().to({ shR: -92, elR: -8, torso: 10, neck: 0 }, .45).pause());   // estira el brazo hasta el interruptor
    S().click(); E().kinetic('TURN ON');
    gsap.to(q('#lampCone'), { attr: { opacity: .16 }, duration: .12 }); q('#lampBulb').setAttribute('fill', '#fff3d1');
    W.light('lamp', { x: 1100, y: F - 210, r: 430, i: 1, tint: 'A' }, .18); W.dark(.7, .3);
    await wait(.35);
    await play(J().to({ shR: -66, elR: -36, shL: -58, elL: -44, torso: 2, neck: 10 }, .5).pause());
    J().face('happy'); W.camTo({ x: 900, z: 1 }, 1);
  };
  A.lightsOut = async () => {
    A._typing(false);
    if (q('#lampCone')) { gsap.set(q('#lampCone'), { attr: { opacity: 0 } }); q('#lampBulb').setAttribute('fill', '#59606e'); W.light('lamp', { i: 0 }, .05); }
    S().hum(false); S().thunk();
    W.dark(.96, .05);
    W.light('laptop', { i: .9 }, 0);
    J().face('scared');
    E().selfieExpr('scared');
    await wait(.12); W.dark(.2, .05); S().buzz(); await wait(.1); W.dark(.96, .05);
    await wait(.25); W.dark(.4, .04); await wait(.08); W.dark(.97, .04);
    W.shake(10);
    E().viewers(+38);
    await wait(.6);
    J().to({ neck: -6, shR: -20, elR: -40, shL: -10, elL: -40 }, .3);
  };
  A.laptopDies = async () => {
    const sc = q('#screen');
    gsap.to(sc, { attr: { opacity: .2 }, duration: .1, yoyo: true, repeat: 3 });
    await wait(.5); gsap.set(sc, { attr: { opacity: 0 } });
    W.light('laptop', { i: 0 }, .2); S().thunk(.5);
  };
  A.grabPhone = async () => {
    J().to(Object.assign({}, P.idle, { x: 760 }), .4); // se levanta
    await wait(.4);
    E().shot('selfie', { whip: true, expr: 'scared', light: 'screen' });
  };

  /* ---------- 1 · TURN ON (linterna) ---------- */
  A.flashlightOn = async () => {
    S().click(); E().selfieLight('flash'); E().kinetic('TURN ON');
    E().flashFx('#eaffef', .25);
    await wait(.7);
  };
  A.propPhone = async () => {
    // deja el móvil en la estantería: plano abierto con la linterna apuntando a ella
    E().shot('wide', { whip: true });
    J().set(Object.assign({}, P.idle, { x: 760, face: -1 }));
    W.flash(true, 460);
    W.camSet({ x: 700, z: 1.05 });
    await wait(.3);
  };

  /* ---------- 2 · LOOK (detrás) ---------- */
  A.bookFall = async () => {
    const b = q('#book');
    const t = tl();
    t.to(b, { attr: { transform: 'translate(10 330) rotate(80 256 400)' }, duration: .45, ease: 'power2.in' });
    play(t); await wait(.45); S().thud(); W.shake(6);
  };
  A.shadowPass = async () => {
    const sf = q('#shadowFig');
    sf.setAttribute('opacity', 1);
    const sh = W.shadow; sh.ground = F - 40; sh.set({ x: 420, face: 1, s: .86 });
    const t = tl(); sh.walk(1260, { run: false }, t, 0);
    t.timeScale(1.4);
    await play(t); sf.setAttribute('opacity', 0);
  };
  A.lookBack = async () => {
    // éxito: se gira hacia atrás, la linterna barre y aparece la nota
    J().face('scared');
    await W.pose('lookBack', .22, { face: J().st.face * -1 });
    E().kinetic('LOOK'); S().whoosh();
    W.camTo({ x: 420, z: 1.15 }, .7);
    W.light('note', { x: 300, y: 440, r: 160, i: .8, tint: 'A' }, .5);
    gsap.to(q('#noteShelf'), { attr: { opacity: 1 }, duration: .4 });
    await wait(.8);
    J().face('worried');
  };
  A.walkToNote = async () => {
    await A.walk({ to: 380 });
    await W.pose('reach', .3, { shR: -120, elR: -20, torso: 4 });
    gsap.set(q('#noteShelf'), { attr: { opacity: 0 } });
    W.light('note', { i: 0 }, .2);
    await W.pose('hold', .3);
  };
  A.note = async ({ text }) => E().noteInsert(text);
  A.noteAway = async () => E().noteInsert(null);

  /* ---------- puertas ---------- */
  A.doorPullFail = async ({ door, times }) => {
    const d = q('#' + (door || 'doorA')), pan = d.querySelector('.panel');
    const tr = pan.getAttribute('transform');
    const handleX = +tr.match(/translate\(([-\d.]+)/)[1] - (door === 'doorB' ? 158 : 158);
    J().to(Object.assign({}, P.idle, { x: W.standFor(handleX, 'pull', 1), face: 1 }), .01);
    for (let i = 0; i < (times || 2); i++) {
      await W.pose('pull', .16); S().rattle(); W.shake(4);
      gsap.fromTo(d, { x: 0 }, { x: -4, duration: .05, yoyo: true, repeat: 3 });
      await W.pose('reach', .14, { shR: -84, elR: -16, torso: 6 });
    }
    J().face('worried');
  };
  A.doorPush = async ({ door, to }) => {
    const d = q('#' + (door || 'doorA')), pan = d.querySelector('.panel');
    const hx = +pan.getAttribute('transform').match(/translate\(([-\d.]+)/)[1];
    const wDoor = door === 'doorO' || door === 'doorST' ? 160 : 170;
    const plateX = hx - wDoor + 40;
    J().face('determined');
    await play(J().to(Object.assign({}, P.pushPrep, { x: W.standFor(plateX, 'pushPrep', 1), face: 1 }), .25).pause());
    await play(J().to(Object.assign({}, P.pushHit, { x: J().st.x + 22 }), .14, 'power3.in').pause());
    S().door(); W.shake(16); E().kinetic('PUSH');
    gsap.to(pan, { attr: { transform: `translate(${hx} 0) scale(0.16 1)` }, duration: .45, ease: 'power3.out' });
    await play(J().to({ torso: 34, x: J().st.x + 60, hipL: 40, knL: 20, hipR: -36, knR: 40, shL: -120, shR: -40 }, .25).pause()); // tropiezo
    await A.walk({ to: to || hx + 60 });
    J().face('neutral');
  };
  A.doorOpenFor = async ({ door }) => {
    const pan = q('#' + door + ' .panel'); const hx = +pan.getAttribute('transform').match(/translate\(([-\d.]+)/)[1];
    S().door(); gsap.to(pan, { attr: { transform: `translate(${hx} 0) scale(0.16 1)` }, duration: .45, ease: 'power3.out' });
  };

  /* ---------- teléfono de Jules ---------- */
  A.phoneUp = async () => { W.phone.setAttribute('opacity', 1); await W.pose('phoneUp', .3); };
  A.phoneDown = async () => { W.phone.setAttribute('opacity', 0); await W.pose('idle', .3); };
  A.callMia = async ({ result }) => {
    W.phone.setAttribute('opacity', 1); await W.pose('phoneEar', .3);
    E().kinetic('CALL');
    await E().callScreen({ name: 'Mia 🏠', state: 'calling' });
    S().ring(); await wait(1.4); S().ring(); await wait(1.2);
    if (result === 'fail') { await E().callScreen({ name: 'Mia 🏠', state: 'failed' }); S().failTone(); await wait(1.2); }
    else { await E().callScreen({ name: 'Mia 🏠', state: 'connected' }); }
  };
  A.callAway = async () => { E().callScreen(null); W.phone.setAttribute('opacity', 0); await W.pose('idle', .3); };

  /* ---------- 5 · TAKE (llave) ---------- */
  A.keyHesitate = async () => {
    const k = q('#key'); const kx = +k.getAttribute('transform').match(/translate\(([-\d.]+)/)[1];
    await A.walk({ to: W.standFor(kx, 'reach', 1) - 20 });
    await W.pose('reach', .4, { shR: -70 }); await wait(.2);
    await W.pose('idle', .3, { shR: 20, elR: -60 });
    J().face('worried');
  };
  A.takeKey = async () => {
    const k = q('#key'); const kx = +k.getAttribute('transform').match(/translate\(([-\d.]+)/)[1];
    J().to({ x: W.standFor(kx, 'reach', 1) }, .2);
    await W.pose('reach', .3);
    k.setAttribute('opacity', 0);
    W.handProp.innerHTML = '<g transform="translate(0 6)"><circle cx="0" cy="-2" r="8" fill="none" stroke="#ffb224" stroke-width="4"/><rect x="6" y="-4" width="22" height="4" fill="#ffb224"/></g>';
    S().keys(); E().kinetic('TAKE'); E().flashFx('#ffb224', .12);
    await W.pose('hold', .3, { shR: -30, elR: -110 });
    await wait(.4);
    W.handProp.innerHTML = '';
    J().face('determined');
    await W.pose('idle', .3);
  };

  /* ---------- conserjería ---------- */
  A._monitors = () => {
    const host = q('#Lprops') || document.getElementById('Lprops');
    W.mons = [];
    const set = ['open', 'hide', 'run', 'take', 'live', 'push'];
    for (let i = 0; i < 6; i++) {
      const r = q('#mon' + i); const x = +r.getAttribute('x'), y = +r.getAttribute('y');
      const g = W.el('g', {}, document.getElementById('Lprops'));
      const c = Clips.build(set[i], g, { caption: false });
      c.svg.setAttribute('x', x + 2); c.svg.setAttribute('y', y + 2); c.svg.setAttribute('width', 196); c.svg.setAttribute('height', 131);
      c.svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      W.loop(c.tl.repeat(-1).play(i * .4));
      const sb = W.el('g', { opacity: 0 }, g);
      W.el('rect', { x, y, width: 200, height: 135, fill: '#05070a' }, sb);
      const t = W.el('text', { x: x + 100, y: y + 74, 'text-anchor': 'middle', 'font-family': 'ui-monospace,Menlo,monospace', 'font-size': 14, fill: '#4d5466' }, sb); t.textContent = 'PRESS POWER ⏻';
      W.mons.push({ g, c, sb, x, y, verb: set[i] });
    }
    W.light('mons', { x: 790, y: 320, r: 520, i: .75, tint: 'F' }, 0);
  };
  A.zoomMonitor = async ({ i, z }) => {
    const m = W.mons[i]; S().whoosh();
    W.mons.forEach((o, k) => { if (k !== i) o.c.tl.pause(); else if (o.c.tl.paused()) o.c.tl.play(); }); // solo se anima el monitor que se mira
    await new Promise(r => W.camTo({ x: m.x + 100, y: m.y + 67, z: z || 4.6 }, .9).eventCallback('onComplete', r));
  };
  A.zoomOut = async ({ x }) => { (W.mons || []).forEach(o => { if (o.c.tl.paused() && !o.off) o.c.tl.play(); }); await new Promise(r => W.camTo({ x: x || 800, y: W.port ? 470 : 450, z: 1 }, .7).eventCallback('onComplete', r)); };
  A.monitorsOff = async () => { W.mons.forEach(m => { m.off = true; gsap.to(m.sb, { attr: { opacity: 1 }, duration: .2, onComplete: () => m.c.tl.pause() }); }); W.light('mons', { i: .1 }, .3); S().thunk(.3); };
  A.monitorsOn = async () => { W.mons.forEach(m => { m.off = false; m.c.tl.play(); });
    E().kinetic('TURN ON'); S().click();
    for (const m of W.mons) { gsap.to(m.sb, { attr: { opacity: 0 }, duration: .1 }); S().blip(); await wait(.08); }
    W.light('mons', { i: .75 }, .3);
  };
  A.lockerShake = async () => {
    await A.walk({ to: 1150 });
    for (let i = 0; i < 2; i++) { await W.pose('pull', .14, { shR: -70 }); S().rattle(); await W.pose('reach', .12, { shR: -72, elR: -8 }); }
    J().face('worried');
  };
  A.lockerOpen = async () => {
    J().to({ x: 1150, face: 1 }, .1);
    W.handProp.innerHTML = '<g transform="translate(0 6)"><circle cx="0" cy="-2" r="8" fill="none" stroke="#ffb224" stroke-width="4"/><rect x="6" y="-4" width="22" height="4" fill="#ffb224"/></g>';
    await W.pose('reach', .3, { shR: -76, elR: -8, torso: 10 }); S().keys();
    await W.pose('reach', .1, { elR: 0 });
    const d = q('#locker7 .door'), num = q('#locker7 .num');
    gsap.to(d, { attr: { transform: 'translate(1255 0) scale(-0.7 1)' }, duration: .32, ease: 'back.out(1.6)' });
    gsap.set(num, { attr: { opacity: 0 }, delay: .1 });
    W.handProp.innerHTML = '';
    S().door(); E().kinetic('OPEN'); W.shake(8);
    W.light('locker', { x: 1305, y: F - 220, r: 240, i: .9, tint: 'A' }, .3);
    await W.pose('idle', .3, { torso: -8 });
    J().face('happy');
  };
  A.takePowerbank = async () => {
    await W.pose('reach', .3, { shR: -76, elR: -6, torso: 14 });
    q('#pbank').setAttribute('opacity', 0);
    W.handProp.innerHTML = '<rect x="-12" y="-4" width="34" height="20" rx="4" fill="#1f2430"/><rect x="-6" y="2" width="14" height="4" fill="#3dff96"/>';
    E().kinetic('TAKE'); S().blip();
    await W.pose('hold', .3, { shR: -40, elR: -100 });
    await wait(.3); S().charge(); E().battery(+15, { charging: true });
    W.handProp.innerHTML = '';
    await W.pose('idle', .3);
  };
  A.footsteps = async ({ n }) => { S().steps(n || 6, .45, true); };
  A.beamOutside = async ({ dur }) => {
    // linterna que se acerca por el pasillo (al otro lado del cristal de la puerta)
    W.light('beam', { x: -200, y: F - 220, r: 220, i: .8, tint: 'A' }, 0);
    await new Promise(r => W.light('beam', { x: 160, i: .9 }, dur || 2.2).eventCallback('onComplete', r));
  };
  A.freezeWave = async () => { J().face('scared'); await W.pose('idle', .2, { shR: -150, elR: -20, neck: -4 }); for (let i = 0; i < 2; i++) { await W.pose('idle', .14, { shR: -160, elR: -40 }); await W.pose('idle', .14, { shR: -150, elR: 0 }); } };
  A.hideUnderDesk = async () => {
    J().face('scared');
    await play(J().to(Object.assign({}, P.crouch, { x: 760, face: -1, torso: 46, neck: -26 }), .3, 'power3.inOut').pause());
    E().kinetic('HIDE'); S().whoosh();
    W.flash(false); W.light('hide', { x: 760, y: F - 120, r: 170, i: .55, tint: 'F' }, .2);
  };
  A.shadowGlass = async () => {
    const g = W.el('g', { 'clip-path': 'url(#clipGlassO)' });
    const defs = document.querySelector('#world defs');
    if (!document.getElementById('clipGlassO')) { const c = W.el('clipPath', { id: 'clipGlassO' }, defs); W.el('rect', { x: 60, y: F - 390, width: 160, height: 390 }, c); }
    document.getElementById('Lbg').appendChild(g);
    const sh = W.shadow; sh.ground = F; sh.set({ x: -60, face: 1, s: 1 }); g.appendChild(sh.el); g.setAttribute('opacity', .8);
    const t = tl(); sh.walk(340, { slow: true }, t, 0);
    S().steps(5, .5, true);
    gsap.to(W.lights.beam.h, { attr: { cx: 420 }, duration: 3 }); if (W.lights.beam.t) gsap.to(W.lights.beam.t, { attr: { cx: 420 }, duration: 3 });
    await play(t); g.remove();
    W.light('beam', { i: 0 }, .6);
  };
  A.standUp = async ({ x }) => { await play(J().to(Object.assign({}, P.idle, { x: x || J().st.x, face: 1 }), .35).pause()); W.light('hide', { i: 0 }, .2); W.flash(true, 440); J().face('worried'); };
  A.cam4 = async () => {
    E().kinetic('LOOK');
    await A.zoomMonitor({ i: 4, z: 5 });
  };

  /* ---------- pasillo: persianas, robot ---------- */
  let shutT = {};
  A.shutterStart = async ({ id, dur }) => {
    const sh = q('#shut' + id), lamp = q('#lamp' + id);
    S().motor(true); S().alarm(true);
    W.loop(gsap.to(lamp, { attr: { opacity: 1 }, duration: .2, repeat: -1, yoyo: true }));
    W.light('lamp' + id, { x: +lamp.getAttribute('cx'), y: +lamp.getAttribute('cy') + 60, r: 260, i: .7, tint: 'A' }, .2);
    E().strobe(true, '#ffb224');
    shutT[id] = gsap.to(sh, { attr: { transform: 'translate(0 -130)' }, duration: dur || 6, ease: 'none' });
  };
  A.shutterPause = async ({ id }) => { if (shutT[id]) shutT[id].pause(); };
  A.walkSlow = async ({ to }) => {
    J().face('worried');
    await A.walk({ to, slow: true });
  };
  A.runUnder = async ({ id, to }) => {
    const sh = q('#shut' + id);
    if (shutT[id]) shutT[id].kill();
    gsap.to(sh, { attr: { transform: 'translate(0 -150)' }, duration: .2 });
    J().face('determined'); E().kinetic('RUN');
    const t = tl();
    const x0 = +q('#clip' + id + ' rect').getAttribute('x');
    J().walk(x0 - 80, { run: true, keep: true }, t, 0);
    J().to(Object.assign({}, P.slide, { x: x0 + 300, lift: -40 }), .32, 'power2.out', t, '>');
    t.to(sh, { attr: { transform: 'translate(0 0)' }, duration: .5, ease: 'power2.in' }, '>-0.1');
    S().steps(5, .16);
    await play(t);
    S().motor(false); S().slam(); W.shake(20); E().strobe(false);
    await play(J().to(Object.assign({}, P.idle, { x: to || x0 + 340 }), .35).pause());
    S().alarm(false);
    q('#lamp' + id) && gsap.killTweensOf(q('#lamp' + id));
  };
  A.robotIn = async ({ from, to, dur }) => {
    W.addRobot();
    const r = W.robot; document.getElementById('Lprops').appendChild(r);
    r.setAttribute('opacity', 1); r.setAttribute('transform', `translate(${from} ${F})`);
    W.loop(gsap.to(r.querySelector('.siren'), { attr: { opacity: .2 }, duration: .25, repeat: -1, yoyo: true }));
    gsap.to(r.querySelector('.rbeam'), { attr: { opacity: .9 }, duration: .4 });
    W.light('robot', { x: from - 200, y: F - 140, r: 300, i: .8, tint: 'R' }, .2);
    S().robot(true);
    const p = { x: from };
    await new Promise(res => gsap.to(p, { x: to, duration: dur || 3, ease: 'sine.inOut', onUpdate: () => { r.setAttribute('transform', `translate(${p.x} ${F})`); W.lights.robot.h.setAttribute('cx', p.x - 200); W.lights.robot.t.setAttribute('cx', p.x - 200); }, onComplete: res }));
  };
  A.robotSay = async ({ text }) => { S().robotBeep(); E().say('robot', text); };
  A.robotOut = async ({ to, dur }) => {
    const r = W.robot; const p = { x: +r.getAttribute('transform').match(/translate\(([-\d.]+)/)[1] };
    await new Promise(res => gsap.to(p, { x: to, duration: dur || 2.5, ease: 'sine.in', onUpdate: () => { r.setAttribute('transform', `translate(${p.x} ${F})`); W.lights.robot.h.setAttribute('cx', p.x - 200); W.lights.robot.t.setAttribute('cx', p.x - 200); }, onComplete: res }));
    W.light('robot', { i: 0 }, .3); r.setAttribute('opacity', 0); S().robot(false);
  };
  A.hideBehind = async ({ x }) => {
    J().face('scared'); E().kinetic('HIDE');
    const t = tl(); J().walk(x, { run: true, keep: true }, t, 0); J().to(Object.assign({}, P.crouch, { x }), .22, 'power3.out', t, '>');
    await play(t); S().whoosh();
  };
  A.lowPower = async () => { W.flash(false); S().thunk(.4); };
  A.flashOnWide = async () => { S().click(); W.flash(true, 440); E().kinetic('TURN ON'); E().flashFx('#eaffef', .2); };

  /* ---------- sótano ---------- */
  A.takeCard = async () => {
    const c = q('#card'); const cx = +c.getAttribute('transform').match(/translate\(([-\d.]+)/)[1];
    await A.walk({ to: cx - 60 });
    await W.pose('crouch', .3, { shR: -60, elR: -10 });
    c.setAttribute('opacity', 0);
    W.handProp.innerHTML = '<rect x="-14" y="-2" width="30" height="20" rx="3" fill="#e9edf5"/><rect x="-10" y="2" width="9" height="12" fill="#3d7bff"/>';
    E().kinetic('TAKE'); S().blip();
    await W.pose('idle', .3, { shR: -40, elR: -100 });
  };
  A.cardRead = async () => {
    await A.walk({ to: W.standFor(1634, 'reach', 1) });
    await W.pose('reach', .3, { shR: -84, elR: -6 });
    S().beep(); q('#readerLed').setAttribute('fill', '#3dff96');
    E().kinetic('OPEN');
    const pan = q('#archDoor .panel');
    gsap.to(pan, { attr: { transform: 'translate(1590 0) scale(0.16 1)' }, duration: .5, ease: 'power3.out' }); S().door();
    W.handProp.innerHTML = '';
    await W.pose('idle', .3);
  };
  A.cardFail = async () => { await A.walk({ to: W.standFor(1634, 'reach', 1) }); await W.pose('reach', .3, { shR: -84, elR: -6 }); S().failTone(); await W.pose('idle', .3); J().face('worried'); };

  /* ---------- archivo ---------- */
  A.robotUnderDoor = async () => {
    W.light('rdoor', { x: 200, y: F - 20, r: 200, i: .9, tint: 'R' }, .3);
    S().robot(true);
    gsap.to(W.lights.rdoor.h, { attr: { cx: 300 }, duration: 1, yoyo: true, repeat: 3 });
    await wait(1.2);
  };
  A.hideMeetRavi = async () => {
    const R = W.ravi; W.addActor(R.el);
    // Ravi ya estaba detrás de la estantería (fg cubre de 860 a 1160)
    R.set(Object.assign({}, P.crouch, { x: 1080, face: -1 })); R.face('scared');
    E().kinetic('HIDE');
    const t = tl(); J().walk(960, { run: true, keep: true }, t, 0); J().to(Object.assign({}, P.crouch, { x: 960, face: 1 }), .22, 'power3.out', t, '>');
    await play(t); S().whoosh();
    W.light('rdoor', { i: 0 }, 1); S().robot(false);
    await wait(1.2);
    // se ven
    J().face('scared'); await wait(.4);
    S().scream(); W.shake(22); E().viewers(+420);
    J().to(Object.assign({}, P.panic, { x: 900, face: 1 }), .25); R.to(Object.assign({}, P.panic, { x: 1160, face: -1 }), .25);
    J().face('scream'); R.face('scream');
    await wait(1.1);
    J().to(Object.assign({}, P.idle, { x: 900 }), .4); R.to(Object.assign({}, P.idle, { x: 1120, shR: -60, elR: -60, shL: -60, elL: -60 }), .4);
    J().face('scared'); R.face('scared');
    W.camTo({ x: 1000, z: 1.3 }, .6);
  };
  A.ravi = async ({ p, d, x, face, expr }) => { const R = W.ravi; if (expr) R.face(expr); await play(R.to(Object.assign({}, P[p] || {}, x != null ? { x } : {}, face ? { face } : {}), d == null ? .35 : d).pause()); };
  A.lookWall = async () => {
    E().kinetic('LOOK'); S().whoosh();
    await W.pose('lookBack', .25, { face: -1, shR: -90, elR: -10 });
    W.flash(false); W.light('wallP', { x: 200, y: F - 330, r: 200, i: .95, tint: 'A' }, .3);
    await new Promise(r => W.camTo({ x: 300, y: F - 300, z: 2.2 }, .8).eventCallback('onComplete', r));
    await wait(1);
    W.flash(true, 440);
    J().to(Object.assign({}, P.idle, { face: 1 }), .3);
    W.light('raviL', { x: 1250, y: F - 120, r: 260, i: .7, tint: 'F' }, .4);
    await new Promise(r => W.camTo({ x: 1080, y: W.port ? 470 : 450, z: 1 }, .7).eventCallback('onComplete', r));
  };

  /* ---------- final ---------- */
  A.helpUp = async () => {
    const R = W.ravi; J().face('determined');
    await A.walk({ to: 1130 });
    await W.pose('reach', .3, { face: 1, shR: -80, elR: -10 });
    R.to(Object.assign({}, P.crouch, { face: -1, shR: -90, elR: -10 }), .3);
    await wait(.4); S().whoosh();
    R.to(Object.assign({}, P.idle, { x: 1250 }), .4); R.face('worried');
    E().kinetic('HELP');
    await wait(.5);
  };
  A.goAlone = async () => { J().face('worried'); await W.pose('idle', .2, { face: 1 }); W.ravi.face('worried'); };
  A.toBasementEnd = async ({ together }) => {
    W.setLoc('basement');
    W.dark(.95, 0); J().set(Object.assign({}, P.idle, { x: 1500, face: 1 }));
    W.flash(true, 440);
    if (together) { W.addActor(W.ravi.el); W.ravi.set(Object.assign({}, P.idle, { x: 1400, face: 1 })); }
    q('#archDoor .panel').setAttribute('transform', 'translate(1590 0) scale(0.16 1)');
    q('#readerLed').setAttribute('fill', '#3dff96'); q('#card').setAttribute('opacity', 0);
    q('#shutB').setAttribute('transform', 'translate(0 0)');
    W.camSet({ x: 1750, z: 1 });
  };
  A.runFinal = async ({ together }) => {
    const sh = q('#shutC'); if (shutT.C) shutT.C.kill();
    E().kinetic('RUN');
    const t = tl();
    J().walk(1840, { run: true, keep: true }, t, 0);
    J().to(Object.assign({}, P.slide, { x: 2180, lift: -40 }), .3, 'power2.out', t, '>');
    if (together) {
      W.ravi.walk(1820, { run: true, keep: true }, t, .15);
      W.ravi.to(Object.assign({}, P.slide, { x: 2120, lift: -40 }), .3, 'power2.out', t, '>-0.1');
    }
    t.to(sh, { attr: { transform: 'translate(0 0)' }, duration: .5, ease: 'power2.in' }, '>-0.05');
    S().steps(6, .16);
    W.camTo({ x: 2200 }, 1.4);
    await play(t);
    S().motor(false); S().slam(); W.shake(22); E().strobe(false); S().alarm(false);
    J().to(Object.assign({}, P.idle, { x: 2230 }), .35);
    if (together) W.ravi.to(Object.assign({}, P.idle, { x: 2120, face: 1 }), .35);
    await wait(.4);
  };
  A.raviBehind = async () => {
    // Ravi se queda detrás de la persiana: solo se le ve por la rendija de la persiana
    E().chatRaw('ravi_r', '(ravi is still behind the shutter)', { sys: true });
  };
  A.phonePick = async () => {
    await A.walk({ to: W.standFor(2290, 'reach', 1) });
    await W.pose('reach', .25, { shR: -110, elR: -20 });
    q('#receiver').setAttribute('opacity', 0);
    W.handProp.innerHTML = '<rect x="-9" y="-40" width="18" height="64" rx="7" fill="#d23440"/>';
    await W.pose('phoneEar', .35);
    E().kinetic('CALL'); S().dial();
    await wait(1.2);
  };
  A.phoneHang = async () => { await W.pose('reach', .25, { shR: -110, elR: -20 }); W.handProp.innerHTML = ''; q('#receiver').setAttribute('opacity', 1); await W.pose('idle', .25); };
  A.lightsBack = async () => {
    S().hum(true); S().buzz();
    W.dark(.2, .05); await wait(.1); W.dark(.9, .05); await wait(.2); W.dark(.1, .05); await wait(.1); W.dark(.6, .05); await wait(.15);
    W.dark(0, .3); W.flash(false);
    document.querySelectorAll('#Lbg .fluo').forEach(f => f.setAttribute('fill', '#f4f7ff'));
    E().strobe(false); E().viewers(+300);
  };
  A.knock = async () => { S().knock(); W.shake(6); await wait(.3); S().knock(); W.shake(6); };
  A.openForGuard = async () => {
    await A.walk({ to: W.standFor(2550, 'reach', 1) });
    W.handProp.innerHTML = '<g transform="translate(0 6)"><circle cx="0" cy="-2" r="8" fill="none" stroke="#ffb224" stroke-width="4"/><rect x="6" y="-4" width="22" height="4" fill="#ffb224"/></g>';
    await W.pose('reach', .3, { shR: -86, elR: -6 }); S().keys();
    E().kinetic('OPEN');
    W.handProp.innerHTML = '';
    await A.doorOpenFor({ door: 'doorE' });
    W.light('guard', { x: 2620, y: F - 220, r: 300, i: 1, tint: 'F' }, .3);
    await W.pose('idle', .3, { x: J().st.x - 40, face: 1 });
    J().face('happy');
  };
  A.relief = async () => { J().face('laugh'); await W.pose('idle', .3, { torso: -6, shL: -20, shR: -20 }); };

  /* ---------- GAGS (literales) ---------- */
  const G2 = {};
  /* Cada gag tiene anticipación → acción → consecuencia → recuperación, con tiempos de persona real (no de marioneta). */
  const pz = (o, d, e) => play(J().to(Object.assign({}, P.idle, o), d == null ? .35 : d, e).pause());
  const jx = () => J().st.x, jf = () => J().st.face;
  const shrug = async () => { await pz({ shL: -24, elL: -112, shR: -24, elR: -112, neck: -8, torso: -3 }, .32); await wait(.45); };
  G2.dance = async () => {
    J().face('happy');
    for (let i = 0; i < 6; i++) { // rebote con cambio de peso, brazos alternos, cabeza marcando el ritmo
      const a = i % 2 ? 1 : -1;
      await pz({ torso: a * 7, neck: -a * 9, hipL: 6 + a * 8, knL: 16 + a * 10, hipR: -6 + a * 8, knR: 16 - a * 10, shL: -70 + a * 24, elL: -96, shR: -54 - a * 24, elR: -104 }, .27, 'sine.inOut');
      S().blip(.25);
    }
    J().face('deadpan'); await pz({ shL: -30, elL: -60, shR: -20, elR: -70 }, .25); await wait(.5); // se da cuenta y se queda congelada
  };
  G2.sleep = async () => {
    J().face('sleep'); J().mouth('o');
    await pz({ shL: -168, elL: -24, shR: -160, elR: -30, torso: -8, neck: -12 }, .55, 'sine.inOut'); await wait(.3); // bostezo y estirón
    await pz(Object.assign({}, P.crouch, { neck: 10 }), .5, 'power2.in');
    await play(J().to(Object.assign({}, P.lieDown, { y: F - 26 }), .55, 'power2.out').pause()); S().thud(.25); W.puff(jx(), F - 4, { n: 6, flat: true, dist: 60 });
    S().snore(); for (let i = 0; i < 3; i++) { W.floatText(jx() - jf() * 90 + i * 14, F - 70 - i * 10, 'z', { size: 26 + i * 10, color: '#cfd6ff', dur: 1.1 }); await wait(.42); }
    J().face('scared'); await wait(.2);
  };
  G2.sing = async () => { J().face('happy'); for (let i = 0; i < 3; i++) { await pz({ torso: -8, neck: -14, shL: -120, elL: -40, shR: -60, elR: -112 }, .38, 'sine.inOut'); J().mouth('o'); W.floatText(jx() + jf() * 50, F - 300, '♪', { color: '#ffb224', size: 36 }); S().blip(.5); await pz({ torso: 4, neck: 6, shR: -50, elR: -116 }, .38, 'sine.inOut'); } J().face('deadpan'); };
  G2.cry = async () => { J().face('worried'); await pz({ shL: -150, elL: -120, shR: -150, elR: -120, torso: 14, neck: 18 }, .4); for (let i = 0; i < 5; i++) await play(J().to({ torso: 14 + (i % 2) * 5, neck: 18 + (i % 2) * 4 }, .2, 'sine.inOut').pause()); };
  G2.jump = async () => {
    for (let i = 0; i < 2; i++) {
      await pz({ hipL: -34, knL: 68, hipR: -38, knR: 70, torso: 16, shL: 40, shR: 36 }, .26, 'power2.out');          // anticipación
      await pz(Object.assign({}, P.cheer, { lift: 105, hipL: 6, knL: 10, hipR: -8, knR: 14 }), .3, 'power2.out'); S().whoosh(); // sube frenando
      await pz({ lift: 0, hipL: -8, knL: 16, hipR: -12, knR: 18 }, .26, 'power2.in');                                   // cae acelerando
      S().thud(.45); W.puff(jx(), F - 4, { n: 8, flat: true, dist: 70 }); W.shake(5);
      await pz({ hipL: -30, knL: 58, hipR: -34, knR: 60, torso: 12 }, .12, 'power2.out');                             // amortigua
    }
  };
  G2.sit = async () => { await pz({ hipL: -50, knL: 100, hipR: -46, knR: 96, torso: 14 }, .35, 'power2.in'); await play(J().to({ hipL: -88, knL: 4, hipR: -84, knR: 6, torso: -6, shL: 30, shR: 30, elL: 0, elR: 0, lift: 0 }, .35, 'power2.out').pause()); S().thud(.3); W.puff(jx(), F - 4, { n: 5, flat: true }); J().face('deadpan'); await wait(.9); };
  G2.eat = async () => {
    W.handProp.innerHTML = '<rect x="-9" y="-6" width="18" height="12" rx="3" fill="#c98b4a"/>';
    await pz({ shR: -52, elR: -108, neck: 6 }, .35); await pz({ shR: -16, elR: -152, neck: -4 }, .3); J().mouth('o'); S().crunch();
    for (let i = 0; i < 3; i++) { J().mouth(i % 2 ? 'o' : 'flat'); await wait(.2); }
    W.handProp.innerHTML = ''; J().face('deadpan'); await pz({ shR: -30, elR: -100, torso: 8, neck: 14 }, .3); await wait(.4); // cara de asco
  };
  G2.swim = async () => { for (let i = 0; i < 3; i++) { await pz({ torso: 34, neck: -20, shL: -175, elL: -8, shR: -20, elR: -40, hipL: 14, hipR: -10 }, .34, 'sine.inOut'); await pz({ torso: 34, neck: -20, shL: -20, elL: -40, shR: -175, elR: -8, hipL: -10, hipR: 14 }, .34, 'sine.inOut'); } J().face('deadpan'); };
  G2.scream = async () => { await pz({ torso: 8, shL: 20, shR: 16, neck: 8 }, .25); J().face('scream'); S().scream(.6); await W.pose('panic', .18); W.shake(12); await wait(.9); };
  G2.wait = async () => { J().face('deadpan'); await pz({ shL: -52, elL: -108, shR: -46, elR: -112 }, .4); for (let i = 0; i < 3; i++) { await play(J().to({ ankR: -24 }, .16).pause()); await play(J().to({ ankR: 0 }, .16).pause()); S().click(); } await pz({ shL: -40, elL: -120, neck: 16 }, .3); await wait(.4); }; // brazos cruzados, pie impaciente, mira el reloj
  G2.walk = async () => { const x = jx(); await A.walk({ to: x + 90, slow: true }); await wait(.2); await A.walk({ to: x, slow: true }); };
  G2.pull = async () => {
    J().face('determined');
    await pz({ torso: 14, shR: -84, elR: -8, shL: -78, elL: -14 }, .32);                                   // agarra
    await W.pose('pull', .26, {}); S().rattle(); W.shake(4);                                                // primer tirón
    await pz({ torso: 6, shR: -84, elR: -20, shL: -80, elL: -24 }, .2);
    await play(J().to(Object.assign({}, P.pull, { torso: -26, hipL: 34, knL: 30 }), .22, 'power3.in').pause()); S().rattle(); W.shake(7); // tirón fuerte
    J().face('scream'); const x = jx(), f = jf();                                                           // se le escapa y trastabilla
    await play(J().to({ x: x - f * 46, torso: -22, shL: -130, elL: -30, shR: -150, elR: -20, hipL: 30, knL: 10, hipR: -34, knR: 40, lift: 4 }, .22, 'power2.out').pause());
    await play(J().to(Object.assign({}, P.idle, { x: x - f * 78, torso: 10, shL: 40, shR: 36 }), .3, 'power2.out').pause()); S().thud(.35); W.puff(x - f * 78, F - 4, { n: 5, flat: true });
    J().face('deadpan'); await wait(.3); await A.walk({ to: x, slow: true });
  };
  G2.close = async () => { await pz({ torso: 12, shR: -78, elR: -30 }, .35); await pz({ torso: 4, shR: -60, elR: -70 }, .22, 'power2.in'); S().thud(.3); await wait(.2); J().face('deadpan'); await shrug(); };
  G2.kick = async () => {
    J().face('determined'); const x = jx(), f = jf();
    await pz({ hipR: 34, knR: 72, torso: 8, shL: -40, shR: 30 }, .28, 'power2.out');                        // arma la pierna
    await pz({ hipR: -84, knR: 4, torso: -14, shL: 30, shR: -40 }, .11, 'power3.in');                       // patada
    S().thud(); W.shake(9); W.puff(x + f * 150, F - 110, { n: 7, top: false }); W.floatText(x + f * 120, F - 150, '✦', { color: '#ffe08a', size: 40, dur: .6, rise: 30 });
    J().face('scream');
    for (let i = 0; i < 3; i++) { // salta a la pata coja agarrándose el pie
      await play(J().to({ hipR: -62, knR: 118, torso: 20, shR: -60, elR: -40, shL: -100, elL: -30, lift: 26, x: x - f * (i + 1) * 12 }, .17, 'power2.out').pause());
      await play(J().to({ lift: 0 }, .15, 'power2.in').pause()); S().thud(.25);
    }
    J().face('worried'); await pz({ x: x - f * 36 }, .3); await A.walk({ to: x, slow: true });
  };
  G2.laugh = async () => { J().face('laugh'); for (let i = 0; i < 5; i++) await play(J().to({ torso: i % 2 ? -10 : 0, neck: i % 2 ? -10 : 2, shL: 18, shR: 16 }, .15, 'sine.inOut').pause()); J().face('worried'); await wait(.3); };
  G2.fly = async () => { for (let i = 0; i < 3; i++) { await pz({ shL: -104, elL: -6, shR: -100, elR: -6, lift: 0, hipL: -14, knL: 30, hipR: -18, knR: 34 }, .2, 'power2.in'); await pz({ shL: -20, elL: -6, shR: -16, elR: -6, lift: 22 }, .2, 'power2.out'); await pz({ lift: 0, shL: -60, shR: -56 }, .16, 'power2.in'); S().thud(.2); } J().face('deadpan'); await shrug(); };
  G2.go = async () => { J().face('worried'); const f = jf(); await pz({ face: -f, neck: -6, shR: -30, elR: -60 }, .35); await wait(.3); await pz({ face: f, neck: -6, shR: -30, elR: -60 }, .35); await shrug(); };
  // verbos de la clase usados fuera de su momento
  G2.look = async () => { J().face('worried'); const f = jf(); await pz({ shR: -150, elR: -104, neck: -6, torso: 6 }, .35); await wait(.35); await pz({ face: -f, shR: -150, elR: -104, neck: -6, torso: 6 }, .3); await wait(.45); await pz({ face: f }, .3); await shrug(); }; // mano de visera, a un lado y a otro
  G2.push = async () => {
    J().face('determined'); await W.pose('pushPrep', .3); await W.pose('pushHit', .2); S().whoosh();
    for (let i = 0; i < 4; i++) await play(J().to({ torso: 26 + (i % 2) * 3, shR: -88 + (i % 2) * 3 }, .09, 'none').pause()); // aprieta y tiembla
    const x = jx(), f = jf(); await play(J().to({ x: x + f * 26, torso: 44, hipL: 40, knL: 30 }, .2, 'power2.in').pause()); await pz({ x, torso: 8 }, .35, 'power2.out'); // resbala
    J().face('deadpan'); await pz({ shR: -150, elR: -112, neck: 8 }, .3); await wait(.4); // se seca la frente
  };
  G2.take = async () => { await pz(Object.assign({}, P.crouch, { shR: -50, elR: -10 }), .4); W.handProp.innerHTML = '<rect x="-10" y="-14" width="20" height="28" fill="#3c3a5e"/>'; await W.pose('hold', .4); J().face('deadpan'); await pz({ shR: -70, elR: -60, neck: 14 }, .3); await wait(.5); W.handProp.innerHTML = ''; S().thud(.2); await shrug(); };
  G2.open = async () => { await pz({ shR: -70, elR: -60, shL: -60, elL: -70, neck: 16, torso: 6 }, .35); S().zip(); await wait(.5); await pz({ shR: -60, elR: -90, shL: -50, elL: -40, neck: 20, torso: 8 }, .3); await wait(.5); J().face('deadpan'); await shrug(); };
  G2.hide = async () => { J().face('scared'); await pz({ hipL: -50, knL: 96, hipR: -46, knR: 92, torso: 22, shL: -150, elL: -130, shR: -150, elR: -130, neck: 14 }, .4); await wait(.7); await play(J().to({ shR: -130, elR: -120, neck: 0 }, .25).pause()); await wait(.5); J().face('deadpan'); }; // se agacha tapándose la cara y espía entre los dedos
  G2.run = async () => {
    J().face('scared'); const x = jx(), f = jf();
    await pz({ torso: 16, hipL: 14, knL: 30, hipR: -20, knR: 20, shL: -40, elL: -80, shR: 30, elR: -70 }, .22, 'power2.out'); // arranca
    const t = tl(); J().walk(x + f * 190, { run: true, keep: true }, t, 0); await play(t);
    S().thud(); W.shake(11); W.puff(x + f * 215, F - 150, { n: 8 }); W.floatText(x + f * 200, F - 260, '✦', { color: '#ffe08a', size: 46, dur: .7, rise: 40 }); J().face('scream'); // choca
    await play(J().to(Object.assign({}, P.idle, { x: x + f * 150, torso: -24, neck: -16, shL: -120, elL: -40, shR: -140, elR: -30, hipL: 26, hipR: -30, knR: 30 }), .22, 'power2.out').pause());
    await pz({ x: x + f * 120, torso: 6, shR: -158, elR: -118, neck: 12 }, .4); J().face('worried'); await wait(.5);                 // rebota y se frota la cabeza
    await A.walk({ to: x, slow: true });
  };
  G2.call = async () => { W.phone.setAttribute('opacity', 1); await W.pose('phoneUp', .35); S().dial(); await wait(.35); await W.pose('phoneEar', .35); for (let i = 0; i < 2; i++) { S().beep(); await play(J().to({ ankL: -22 }, .18).pause()); await play(J().to({ ankL: 0 }, .18).pause()); await wait(.2); } await W.pose('phoneUp', .3); J().face('deadpan'); await wait(.5); W.phone.setAttribute('opacity', 0); await shrug(); };
  G2.turnon = async () => { await pz({ shR: -128, elR: -14, torso: 8, neck: -8 }, .4); S().click(); await wait(.25); S().click(); await wait(.35); J().face('deadpan'); await shrug(); };
  G2.help = async () => { J().face('worried'); await pz({ shR: -100, elR: -10, torso: 6 }, .35); await wait(.4); await shrug(); };
  G2.bigLights = async () => {
    S().buzz(); W.dark(0, .05); document.querySelectorAll('#Lbg .fluo').forEach(f => f.setAttribute('fill', '#f4f7ff'));
    S().alarm(true); E().strobe(true, '#ff3b4a'); W.shake(16); J().face('scream');
    await wait(1.4);
    W.dark(.96, .05); document.querySelectorAll('#Lbg .fluo').forEach(f => f.setAttribute('fill', '#2a2e38'));
    S().alarm(false); E().strobe(false);
  };
  A.gag = async ({ name }) => {
    const before = W.snapshot(); const faceB = J().curFace;
    const fn = G2[name] || G2.go;
    const wasSelfie = E().shotNow() === 'selfie';
    if (wasSelfie) { await E().selfieGag(name); return; }
    await fn();
    await wait(.25);
    await play(J().to(before, .35).pause());
    J().face(faceB || 'neutral');
  };
  A.GAGS = Object.keys(G2);

  G.ACTIONS = A;
})(window);
