/* ── MÚSICA: un trío de jazz de madrugada que se inventa mientras juegas. Ni un archivo: todo son osciladores ──
   Cada ambiente es [pulsos por minuto, acordes, qué toca]. Un acorde es [bajo, notas] en semitonos desde La (A2 = 110 Hz). */
const AMB = {
  noche:    { bpm: 76, ac: [[0, [15, 19, 22, 26]], [5, [15, 18, 21, 24]], [8, [15, 19, 22, 24]], [7, [14, 17, 20, 23]]], mel: .5, bat: 1 },
  calor:    { bpm: 92, ac: [[5, [15, 20, 24, 27]], [10, [14, 18, 20, 24]], [3, [15, 19, 22, 26]], [7, [14, 17, 20, 23]]], mel: .55, bat: 2 },
  cocina:   { bpm: 108, ac: [[0, [15, 19, 22]], [0, [16, 19, 22]], [5, [15, 18, 21]], [7, [14, 17, 23]]], mel: .6, bat: 1 },
  misterio: { bpm: 66, ac: [[0, [15, 19, 23]], [1, [13, 17, 20, 24]], [0, [15, 18, 23]], [8, [14, 18, 20, 24]]], mel: .35, bat: 0 },
  motel:    { bpm: 82, ac: [[0, [15, 19, 22, 27]], [8, [15, 19, 20, 24]], [3, [15, 19, 22, 26]], [10, [14, 17, 20, 24]]], mel: .6, bat: 2 },
  playa:    { bpm: 100, ac: [[3, [15, 19, 22, 27]], [8, [15, 20, 24, 27]], [10, [14, 17, 20, 26]], [3, [15, 19, 22, 27]]], mel: .7, bat: 3 },
  valle:    { bpm: 96, ac: [[5, [17, 20, 24, 29]], [10, [17, 20, 22, 26]], [0, [16, 19, 22, 24]], [5, [17, 20, 24, 27]]], mel: .65, bat: 3 },
  novela:   { bpm: 70, ac: [[0, [15, 19, 24]], [5, [17, 20, 24]], [7, [16, 19, 23]], [0, [15, 19, 24, 27]]], mel: .9, bat: 0, cu: 1 },
  dia:      { bpm: 84, ac: [[3, [14, 19, 22, 26]], [8, [15, 19, 22, 24]], [10, [17, 20, 24, 26]], [5, [15, 20, 24, 27]]], mel: .7, bat: 2 }
};
const Musica = (() => {
  const L = CURSO.llave + '-musica', VOL = .3; let si = true, amb = 'noche', bus, eco, reloj, prox = 0, paso = 0, motivo = [], bajo = 0;
  try { si = localStorage.getItem(L) !== 'no'; } catch { }
  let hondo = 1;                                                                 // en los valles suena a la mitad
  const hz = n => 110 * 2 ** (n / 12);
  function monta(a) { bus = a.createGain(); bus.gain.value = 0; const F = a.createBiquadFilter(), c = a.createDynamicsCompressor(), d = a.createDelay(1), r = a.createGain(); F.type = 'lowpass'; F.frequency.value = 3400; d.delayTime.value = .33; r.gain.value = .26; eco = a.createGain(); eco.gain.value = .35; eco.connect(d); d.connect(r).connect(d); d.connect(F); bus.pre = a.createGain(); bus.pre.connect(F); F.connect(c).connect(bus).connect(a.destination); }
  const toca = (a, f, t, d, v, tipo = 'sine', ec = 0, at = .008) => { const o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(bus.pre); if (ec) g.connect(eco); o.start(t); o.stop(t + d + .05); };
  let RU; const soplo = (a, t, d, f, v) => { RU ||= (() => { const b = a.createBuffer(1, a.sampleRate, a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; return b; })(); const s = a.createBufferSource(), F = a.createBiquadFilter(), g = a.createGain(); s.buffer = RU; F.type = 'highpass'; F.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(F).connect(g).connect(bus.pre); s.start(t, Math.random() * .7, d + .05); };
  /* piano eléctrico: una nota y su campanita */
  const piano = (a, n, t, d, v) => { toca(a, hz(n), t, d, v, 'sine', 1); toca(a, hz(n) * 2, t, d * .5, v * .22); toca(a, hz(n) * 7, t, .09, v * .1); };
  function corchea(a, t) {
    const M = AMB[amb], neg = 60 / M.bpm, comp = Math.floor(paso / 8), k = paso % 8, [b, ac] = M.ac[Math.floor(comp / (amb === 'misterio' ? 2 : 1)) % M.ac.length], sig = M.ac[(comp + 1) % M.ac.length][0], sw = k % 2 ? neg * .14 : 0; t += sw;
    if (paso % 32 === 0) motivo = Array.from({ length: 8 }, () => Math.random() < M.mel * .7 ? [Math.floor(Math.random() * 4), Math.random() < .25 ? 12 : 0] : null);
    /* bajo caminante: fundamental, quinta, octava y una nota de paso hacia el acorde siguiente */
    if (amb === 'misterio' ? k === 0 : k % 2 === 0) { const n = [b, b + 7, b + (Math.random() < .5 ? 12 : 3), sig + (Math.random() < .5 ? 1 : -1)][k / 2] - 12; bajo = n; toca(a, hz(n), t, neg * 1.05, .42, 'triangle'); toca(a, hz(n), t, neg * .8, .2); }
    if (k === 0 || (k === 5 && Math.random() < .55) || (k === 3 && Math.random() < .3)) ac.forEach((n, i) => piano(a, n, t + i * .014, k === 0 ? neg * 2.6 : neg * .8, k === 0 ? .085 : .06));
    if (motivo[k] && comp % 4 !== 3) piano(a, ac[motivo[k][0] % ac.length] + 12 + motivo[k][1], t, neg * 1.6, .1); else if (comp % 4 === 3 && Math.random() < M.mel * .35) piano(a, ac[Math.floor(Math.random() * ac.length)] + 12, t, neg * 2, .08);
    if (M.cu && k % 4 === 0) ac.forEach(n => { toca(a, hz(n), t, neg * 2.4, .035, 'sawtooth', 1, .18); toca(a, hz(n) * 1.004, t, neg * 2.4, .03, 'sawtooth', 0, .18); });
    if (M.bat) { if (k === 2 || k === 6) soplo(a, t, .16, 2600, .075); if (k % 2 === 0 || k === 3 || k === 7) soplo(a, t, .05, 7000, k % 4 === 3 ? .04 : .026); if (M.bat === 2 && (k === 3 || k === 6)) toca(a, 1750, t, .03, .03, 'triangle'); if (M.bat === 3) { if ([0, 3, 6].includes(k)) toca(a, 1900, t, .04, .045, 'triangle'); if (k === 3 || k === 7) { toca(a, 210, t, .16, .16); } if (k % 2) soplo(a, t, .07, 5200, .05); } }
    paso++;
  }
  const late = () => { const a = AC; if (!a || a.state !== 'running' || !si) return; if (prox < a.currentTime) prox = a.currentTime + .08; while (prox < a.currentTime + .6) { corchea(a, prox); prox += 30 / AMB[amb].bpm; } };
  const vol = (v, s = .3) => { if (bus) { const g = bus.gain, n = AC.currentTime; g.cancelScheduledValues(n); g.setTargetAtTime(v, n, s); } };
  return {
    get si() { return si; }, get nivel() { return bus ? bus.gain.value : 0; }, get amb() { return amb; },
    empieza() { const a = ac(); if (!a || !si) return; if (!bus) monta(a); if (!reloj) reloj = setInterval(late, 150); vol(VOL, .8); late(); },
    pon(m) { if (AMB[m] && m !== amb) { amb = m; paso = 0; } },
    valle(v) { hondo = v ? .5 : 1; this.sube(); }, baja() { vol(si ? VOL * .32 * hondo : 0, .08); }, sube() { vol(si ? VOL * hondo : 0, .5); }, calla() { vol(0, .05); },
    cambia() { si = !si; try { localStorage.setItem(L, si ? 'si' : 'no'); } catch { } si ? this.empieza() : vol(0, .1); $$('[data-mus]').forEach(botonMus); return si; }
  };
})();
const botonMus = b => { b.setAttribute('aria-pressed', Musica.si); b.setAttribute('aria-label', Musica.si ? _('Quitar la música') : _('Poner la música')); b.classList.toggle('no', !Musica.si); };
document.addEventListener('click', e => { if (e.target.closest?.('[data-mus]')) Musica.cambia(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { AC?.suspend(); A.pause(); } else AC?.resume(); });
