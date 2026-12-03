/* ===== src/engine.js =====
   Motor de LOCKED IN: stream (HUD, chat, captions), voz, sonido, turnos con escalera de la frase
   y escalera de ayuda, juicio del profe (1-4), nivel adaptativo, registro e informe.
   No sabe nada de la historia: todo sale de LESSON.
*/
(function (G) {
  const gsap = G.gsap, W = G.W, A = G.ACTIONS, LESSON = G.LESSON;
  const $ = s => document.querySelector(s);
  const SPEED = Math.max(1, +(new URLSearchParams(location.search).get('fast') || 1)); // solo para pruebas automáticas
  G.SPEED = SPEED;
  const wait = s => new Promise(r => { const t = setTimeout(r, s * 1000 / SPEED); skipWaiters.push(() => { clearTimeout(t); r(); }); });
  let skipWaiters = [];
  const skipNow = () => { const w = skipWaiters; skipWaiters = []; w.forEach(f => f()); };
  const rand = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- estado ---------- */
  const S = G.S = {
    name: 'mod', level: 'A1', clues: 0, voice: true, sfx: true, subsES: false, mic: false, reduced: false,
    battery: 14, viewers: 214, clock: [2, 11], streamSec: 4324, signal: 0, drain: 40,
    mem: {}, log: [], streak: 0, miss: 0, turn: null, started: false, shot: 'wide', finished: false,
    t0: 0, lastLine: null, said: {}
  };
  const LV = ['A1', 'A2', 'B1'];

  /* ======================================================================
     SONIDO (Web Audio, todo sintetizado)
     ====================================================================== */
  const Sfx = G.Sfx = (() => {
    let ac = null, master, humNodes = null, motorN = null, alarmN = null, robotN = null, beatT = null;
    const mk = () => { if (!ac) { try { ac = new (G.AudioContext || G.webkitAudioContext)(); master = ac.createGain(); master.gain.value = .55; master.connect(ac.destination); } catch (e) { return false; } } if (ac.state === 'suspended') ac.resume(); return true; };
    const ok = () => S.sfx ? mk() : false;
    /* MODO SILENCIO DEL MÓVIL
       iPhone: con el interruptor de silencio, Safari calla el Web Audio («ambient»), pero NO un <audio> que reproduce
       medios («playback»). Por eso: 1) se pide la sesión «playback» donde existe (iOS 17+) y 2) se deja sonando en bucle
       un <audio> silencioso desde el primer toque; mientras suena, iOS trata toda la página como reproductor y deja oír el resto.
       Android: el modo silencio no afecta al volumen multimedia; si no se oye, hay que subir ese volumen. */
    let keep = null;
    function silentWav() {
      const sr = 8000, n = sr / 2, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
      const w = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, sr, true); v.setUint32(28, sr, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
      b.fill(128, 44); let s = ''; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return 'data:audio/wav;base64,' + btoa(s);
    }
    function unmute() {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
      if (!keep) { keep = document.createElement('audio'); keep.setAttribute('playsinline', ''); keep.setAttribute('x-webkit-airplay', 'deny'); keep.preload = 'auto'; keep.loop = true; keep.src = silentWav(); keep.style.display = 'none'; document.body.appendChild(keep); }
      if (keep.paused && !document.hidden) { const p = keep.play(); if (p && p.catch) p.catch(() => {}); }
    }
    document.addEventListener('visibilitychange', () => {
      if (!keep) return;
      if (document.hidden) { keep.pause(); } else { unmute(); if (ac && ac.state !== 'running') ac.resume(); }
    });
    // cualquier toque vuelve a asegurar el sonido (iOS a veces suspende el audio al bloquear/desbloquear)
    ['touchend', 'pointerup', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (keep) unmute(); if (ac && ac.state !== 'running') ac.resume(); }, { passive: true }));
    const env = (node, t, a, d, v) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); node.connect(g); g.connect(master); return g; };
    const osc = (type, f, t, a, d, v, f2) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d); env(o, t, a, d, v); o.start(t); o.stop(t + a + d + .05); return o; };
    let nb = null; const noiseBuf = () => { if (nb) return nb; nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };
    const noise = (t, a, d, v, fType, f, q, f2) => { const s = ac.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; const bq = ac.createBiquadFilter(); bq.type = fType || 'lowpass'; bq.frequency.setValueAtTime(f || 1200, t); if (f2) bq.frequency.exponentialRampToValueAtTime(f2, t + a + d); bq.Q.value = q || 1; s.connect(bq); env(bq, t, a, d, v); s.start(t); s.stop(t + a + d + .05); };
    const X = {};
    X.unlock = () => { unmute(); return mk(); };
    X.ctx = () => mk() ? ac : null;
    X.hum = on => { if (!ok()) return; if (on && !humNodes) { const o1 = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(); o1.frequency.value = 120; o2.frequency.value = 240; o1.type = 'sawtooth'; o2.type = 'sine'; const lp = ac.createBiquadFilter(); lp.frequency.value = 400; g.gain.value = .018; o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master); o1.start(); o2.start(); humNodes = [o1, o2, g]; } else if (!on && humNodes) { humNodes[2].gain.setTargetAtTime(0, ac.currentTime, .02); const h = humNodes; setTimeout(() => { h[0].stop(); h[1].stop(); }, 300); humNodes = null; } };
    X.thunk = (v) => { if (!ok()) return; const t = ac.currentTime; osc('sine', 90, t, .005, .5, (v || 1) * .7, 40); noise(t, .002, .25, (v || 1) * .3, 'lowpass', 300); };
    X.buzz = () => { if (!ok()) return; const t = ac.currentTime; osc('sawtooth', 120, t, .01, .25, .08); osc('square', 60, t + .1, .01, .15, .05); };
    X.click = () => { if (!ok()) return; const t = ac.currentTime; noise(t, .001, .03, .4, 'highpass', 3000); osc('square', 1800, t, .001, .02, .05); };
    X.thud = (v) => { if (!ok()) return; const t = ac.currentTime; osc('sine', 140, t, .002, .22, (v || 1) * .6, 50); noise(t, .001, .12, (v || 1) * .25, 'lowpass', 600); };
    X.whoosh = () => { if (!ok()) return; const t = ac.currentTime; noise(t, .08, .25, .25, 'bandpass', 400, 1.5, 2400); };
    X.rattle = () => { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < 4; i++) { noise(t + i * .05, .002, .05, .3, 'bandpass', 900 + i * 120, 4); osc('square', 220, t + i * .05, .001, .03, .04); } };
    X.door = () => { if (!ok()) return; const t = ac.currentTime; noise(t, .01, .5, .2, 'bandpass', 600, 2, 200); osc('sine', 70, t + .05, .01, .4, .3, 45); };
    X.slam = () => { if (!ok()) return; const t = ac.currentTime; osc('sine', 60, t, .002, .7, .9, 30); noise(t, .001, .4, .5, 'lowpass', 900); };
    X.keys = () => { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < 6; i++) osc('triangle', 2400 + Math.random() * 1800, t + i * .04 + Math.random() * .02, .001, .12, .08); };
    X.ring = () => { if (!ok()) return; const t = ac.currentTime; osc('sine', 440, t, .02, .9, .12); osc('sine', 480, t, .02, .9, .12); };
    X.dial = () => { if (!ok()) return; const t = ac.currentTime;[941, 697, 697, 941].forEach((f, i) => { osc('sine', f, t + i * .16, .005, .1, .1); osc('sine', 1336, t + i * .16, .005, .1, .08); }); };
    X.failTone = () => { if (!ok()) return; const t = ac.currentTime;[950, 1400, 1800].forEach((f, i) => osc('sine', f, t + i * .33, .01, .28, .1)); };
    X.blip = (v) => { if (!ok()) return; const t = ac.currentTime; osc('sine', 880, t, .002, .08, (v || 1) * .12, 1320); };
    X.beep = () => { if (!ok()) return; const t = ac.currentTime; osc('square', 1600, t, .002, .09, .08); osc('square', 2100, t + .11, .002, .12, .08); };
    X.charge = () => { if (!ok()) return; const t = ac.currentTime; osc('sine', 520, t, .01, .12, .12, 780); osc('sine', 780, t + .12, .01, .2, .12, 1170); };
    X.notif = () => { if (!ok()) return; const t = ac.currentTime; osc('sine', 1318, t, .003, .16, .09); osc('sine', 1760, t + .09, .003, .2, .08); };
    X.chat = () => { if (!ok()) return; const t = ac.currentTime; osc('sine', 2200, t, .001, .03, .015); };
    X.sting = () => { if (!ok()) return; const t = ac.currentTime; osc('sine', 55, t, .003, .5, .5, 40); noise(t, .001, .2, .18, 'lowpass', 2000); osc('triangle', 660, t, .005, .25, .05); };
    X.steps = (n, gap, heavy) => { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < n; i++) { noise(t + i * gap, .002, .08, heavy ? .35 : .18, 'lowpass', heavy ? 380 : 700); osc('sine', heavy ? 70 : 110, t + i * gap, .002, .07, heavy ? .25 : .1); } };
    X.knock = () => { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < 3; i++) { osc('sine', 120, t + i * .18, .002, .12, .6, 80); noise(t + i * .18, .001, .06, .3, 'bandpass', 500, 2); } };
    X.scream = (v) => { if (!ok()) return; const t = ac.currentTime; osc('sawtooth', 700, t, .02, .5, (v || 1) * .06, 1100); noise(t, .02, .5, (v || 1) * .08, 'bandpass', 1500, 3); };
    X.snore = () => { if (!ok()) return; const t = ac.currentTime; noise(t, .4, .5, .15, 'lowpass', 300); noise(t + 1, .4, .5, .15, 'lowpass', 300); };
    X.crunch = () => { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < 3; i++) noise(t + i * .07, .001, .05, .3, 'highpass', 2000); };
    X.zip = () => { if (!ok()) return; const t = ac.currentTime; noise(t, .01, .35, .2, 'bandpass', 3000, 6, 6000); };
    X.robotBeep = () => { if (!ok()) return; const t = ac.currentTime; osc('square', 980, t, .002, .08, .06); osc('square', 740, t + .1, .002, .1, .06); };
    const loop = (make) => { const nodes = make(); return () => nodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch (e) { } }); };
    X.motor = on => { if (!ok()) return; if (on && !motorN) motorN = loop(() => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 55; const lp = ac.createBiquadFilter(); lp.frequency.value = 260; const g = ac.createGain(); g.gain.value = .07; o.connect(lp); lp.connect(g); g.connect(master); o.start(); return [o, g]; }); else if (!on && motorN) { motorN(); motorN = null; } };
    X.alarm = on => { if (!ok()) return; if (on && !alarmN) { const o = ac.createOscillator(); o.type = 'square'; const lfo = ac.createOscillator(); lfo.frequency.value = 1.6; const lg = ac.createGain(); lg.gain.value = 220; lfo.connect(lg); lg.connect(o.frequency); o.frequency.value = 760; const g = ac.createGain(); g.gain.value = .022; const lp = ac.createBiquadFilter(); lp.frequency.value = 1800; o.connect(lp); lp.connect(g); g.connect(master); o.start(); lfo.start(); alarmN = () => { o.stop(); lfo.stop(); }; } else if (!on && alarmN) { alarmN(); alarmN = null; } };
    X.robot = on => { if (!ok()) return; if (on && !robotN) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = 180; const lfo = ac.createOscillator(); lfo.frequency.value = 7; const lg = ac.createGain(); lg.gain.value = 18; lfo.connect(lg); lg.connect(o.frequency); const g = ac.createGain(); g.gain.value = .03; o.connect(g); g.connect(master); o.start(); lfo.start(); robotN = () => { o.stop(); lfo.stop(); }; } else if (!on && robotN) { robotN(); robotN = null; } };
    X.heart = on => { clearInterval(beatT); if (!on || !ok()) return; beatT = setInterval(() => { if (!ok()) return; const t = ac.currentTime; osc('sine', 60, t, .005, .12, .35, 40); osc('sine', 55, t + .2, .005, .12, .25, 38); }, 1100); };
    X.allOff = () => { X.motor(false); X.alarm(false); X.robot(false); X.heart(false); };
    X.vol = v => { if (master) master.gain.value = v; };
    return X;
  })();

  /* ======================================================================
     VOZ (TTS por personaje + hueco para OpenAI / ElevenLabs, clave solo en memoria)
     ====================================================================== */
  const Vox = G.Vox = (() => {
    const ss = G.speechSynthesis;
    let voices = [];
    const cfg = { provider: 'pack', key: '', rate: .96 }; // la clave vive aquí y en ningún otro sitio
    const CAST = LESSON.cast;
    function load() { if (!ss) return; voices = ss.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang)); pick(); }
    function pick() {
      // primero las voces neuronales (Natural / Online / Google), luego las buenas de sistema; nunca las robóticas si hay otra
      const score = v => (/natural|neural/i.test(v.name) ? 60 : 0) + (/online/i.test(v.name) ? 25 : 0) + (/^Google/i.test(v.name) ? 40 : 0) + (/Samantha|Ava|Allison|Evan|Nathan|Zoe|Siri/i.test(v.name) ? 30 : 0) + (/en[-_]US/i.test(v.lang) ? 12 : /en[-_]GB/i.test(v.lang) ? 6 : 0) + (v.localService ? 0 : 5) - (/espeak|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy|Princess|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley/i.test(v.name) ? 80 : 0);
      const fem = /(Aria|Jenny|Ava|Emma|Michelle|Ana|Samantha|Sonia|Libby|Zira|Google US English|Google UK English Female|Karen|Moira|Tessa|Female|Allison|Susan|Zoe|Nicky|Joanna|Salli)/i;
      const mal = /(Guy|Andrew|Brian|Ryan|Davis|Tony|Daniel|Rishi|Alex|Google UK English Male|Thomas|Christopher|Eric|Roger|Steffan|Male|Aaron|Arthur|Oliver|Evan|Nathan|David|Mark|Tom)/i;
      const ranked = voices.slice().sort((x, y) => score(y) - score(x));
      const used = [];
      for (const [k, c] of Object.entries(CAST)) {
        const re = c.g === 'f' ? fem : mal, other = c.g === 'f' ? mal : fem;
        let v = ranked.find(x => re.test(x.name) && !used.includes(x)) || ranked.find(x => re.test(x.name)) || ranked.find(x => !other.test(x.name)) || ranked[0] || null;
        c._v = v; if (v && k !== 'robot') used.push(v);
      }
    }
    if (ss) { load(); ss.onvoiceschanged = load; }
    const est = text => .35 + text.split(/\s+/).length * .34;
    async function cloud(who, text, onWord) {
      const c = CAST[who] || CAST.jules;
      let url, opts;
      if (cfg.provider === 'openai') {
        url = 'https://api.openai.com/v1/audio/speech';
        opts = { method: 'POST', headers: { 'Authorization': 'Bearer ' + cfg.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: c.openai || 'alloy', input: text, instructions: c.style || '' }) };
      } else {
        url = 'https://api.elevenlabs.io/v1/text-to-speech/' + (c.eleven || '21m00Tcm4TlvDq8ikWAM');
        opts = { method: 'POST', headers: { 'xi-api-key': cfg.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ text, model_id: 'eleven_turbo_v2_5' }) };
      }
      const r = await fetch(url, opts); if (!r.ok) throw new Error('tts ' + r.status);
      const blob = await r.blob(); const a = new Audio(URL.createObjectURL(blob));
      return new Promise(res => { a.onloadedmetadata = () => { const n = text.split(/\s+/).length; const d = a.duration || est(text); let i = 0; const it = setInterval(() => { onWord && onWord(i++); if (i >= n) clearInterval(it); }, d * 1000 / n); }; a.onended = res; a.onerror = res; a.play().catch(res); Vox._audio = a; });
    }
    /* voz online gratuita (voces neuronales de Amazon Polly vía StreamElements, como en La Pluma).
       El nombre del alumno nunca se envía: se cambia por «mod». Si falla dos veces, se pasa al navegador. */
    let onlineFails = 0;
    function online(who, text, onWord) {
      const c = CAST[who] || CAST.jules;
      return new Promise((res, rej) => {
        const a = new Audio(); let started = false, it = null;
        const to = setTimeout(() => { if (!started) { try { a.pause(); a.removeAttribute('src'); } catch (e) {} rej(new Error('tiempo')); } }, 4500);
        a.onplaying = () => { if (started) return; started = true; clearTimeout(to); const n = text.split(/\s+/).length, d = isFinite(a.duration) && a.duration > 0 ? a.duration / (a.playbackRate || 1) : est(text); let i = 0; onWord && onWord(i++); it = setInterval(() => { if (i < n) onWord && onWord(i++); else clearInterval(it); }, Math.max(90, d * 1000 * .92 / n)); };
        a.onended = () => { clearTimeout(to); clearInterval(it); res(); };
        a.onerror = () => { clearTimeout(to); clearInterval(it); started ? res() : rej(new Error('audio')); };
        a.src = 'https://api.streamelements.com/kappa/v2/speech?voice=' + (c.se || 'Salli') + '&text=' + encodeURIComponent(text);
        a.playbackRate = c.seRate || 1; Vox._audio = a;
        const pr = a.play(); if (pr) pr.catch(e => { clearTimeout(to); if (!started) rej(e); });
        skipWaiters.push(() => { clearTimeout(to); clearInterval(it); try { a.pause(); } catch (e) {} res(); });
      });
    }
    /* voces grabadas (neuronales) incrustadas en el HTML: se decodifican con Web Audio, que en iPhone
       funciona tras el primer toque y da la duración exacta para sincronizar los subtítulos */
    const PACK = G.VOICEPACK || {}, bufs = new Map();
    const vhash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
    function packKey(who, text) {
      const c = [text, S.name && S.name.length > 1 ? text.split(S.name).join('{mod}') : text];
      for (const t of c) { const k = vhash(who + '|' + t.trim()); if (PACK[k]) return k; }
      return null;
    }
    function decode(k) {
      if (bufs.has(k)) { const p = bufs.get(k); bufs.delete(k); bufs.set(k, p); return p; } // LRU
      while (bufs.size > 10) bufs.delete(bufs.keys().next().value); // sin esto, la memoria del móvil se llena a mitad de clase
      const ac = Sfx.ctx(); if (!ac) return Promise.reject(new Error('sin audio'));
      const bin = atob(PACK[k]), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const p = new Promise((res, rej) => { const to = setTimeout(() => rej(new Error('decode lento')), 2500); try { const r = ac.decodeAudioData(u8.buffer, b => { clearTimeout(to); res(b); }, e => { clearTimeout(to); rej(e); }); if (r && r.catch) r.catch(rej); } catch (e) { clearTimeout(to); rej(e); } });
      bufs.set(k, p); p.catch(() => bufs.delete(k)); return p;
    }
    let packSrc = null;
    function packed(k, text, onWord) {
      return decode(k).then(buf => new Promise(res => {
        const ac = Sfx.ctx(); if (ac.state !== 'running') ac.resume();
        const src = ac.createBufferSource(); src.buffer = buf; const g = ac.createGain(); g.gain.value = 1.15; src.connect(g); g.connect(ac.destination);
        // cada palabra se ilumina según su longitud (más letras, más tiempo)
        const ws = text.split(/\s+/), wt = ws.map(w => 1.6 + w.replace(/[^A-Za-z0-9]/g, '').length + (/[.!?…,]$/.test(w) ? 2.5 : 0)), tot = wt.reduce((a, b) => a + b, 0), D = buf.duration * 1000 * .94;
        const timers = []; let acc = 0; ws.forEach((w, i) => { timers.push(setTimeout(() => onWord && onWord(i), acc / tot * D)); acc += wt[i]; });
        let done = false; const fin = () => { if (done) return; done = true; timers.forEach(clearTimeout); try { src.stop(); } catch (e) {} if (packSrc === src) packSrc = null; res(); };
        src.onended = fin; packSrc = { stop: fin }; skipWaiters.push(fin); src.start();
        setTimeout(fin, buf.duration * 1000 + 600);
      }));
    }
    const prefetch = (who, text) => { const k = packKey(who, text); if (k && Sfx.ctx()) decode(k).catch(() => {}); };
    function speak(who, text, onWord) {
      if (S.voice && SPEED <= 1 && (cfg.provider === 'pack' || !cfg.key)) { const k = cfg.provider === 'pack' ? packKey(who, text.replace(/\s+/g, ' ')) : null; if (k) return packed(k, text, onWord).catch(() => simulate(text, onWord)); } // si el audio falla, sigue sin voz (nunca se queda pegado)
      return speak2(who, text, onWord);
    }
    function speak2(who, text, onWord) {
      const spoken = text.replace(/[*_]/g, '').replace(/\p{Extended_Pictographic}/gu, '').split(S.name).join('mod').replace(/\s+/g, ' ').trim();
      if (!S.voice || SPEED > 1) return simulate(text, onWord);
      if (cfg.provider !== 'web' && cfg.provider !== 'online' && cfg.key) return cloud(who, spoken, onWord).catch(() => web(who, spoken, text, onWord));
      if (cfg.provider === 'online' && onlineFails < 2 && navigator.onLine !== false && spoken) {
        let fired = false; const ow = i => { fired = true; onWord && onWord(i); };
        return online(who, spoken, ow).then(() => { onlineFails = 0; }, () => { onlineFails++; return fired ? null : web(who, spoken, text, onWord); });
      }
      return web(who, spoken, text, onWord);
    }
    function web(who, spoken, text, onWord) {
      const c = CAST[who] || CAST.jules;
      if (!ss || !voices.length) return simulate(text, onWord);
      return new Promise(res => {
        ss.cancel();
        const u = new SpeechSynthesisUtterance(spoken);
        u.voice = c._v; u.lang = (c._v && c._v.lang) || 'en-US'; u.rate = (c.rate || 1) * cfg.rate; u.pitch = c.pitch || 1; u.volume = 1;
        let words = 0, boundary = false;
        u.onboundary = e => { if (e.name === 'word' || e.name === undefined) { boundary = true; onWord && onWord(words++); } };
        const done = () => { clearTimeout(guard); clearInterval(fake); res(); };
        u.onend = done; u.onerror = done;
        const n = spoken.split(/\s+/).length;
        // si el navegador no da límites de palabra, se simulan para los captions
        const fake = setInterval(() => { if (!boundary && words < n) onWord && onWord(words++); }, 320);
        const guard = setTimeout(done, (2 + n * .6) * 1000); // Chrome a veces no dispara onend
        ss.speak(u);
      });
    }
    function simulate(text, onWord) {
      const n = text.split(/\s+/).length; let i = 0;
      return new Promise(res => { const it = setInterval(() => { if (onWord) onWord(i); i++; if (i >= n) { clearInterval(it); setTimeout(res, 380 / SPEED); } }, 300 / SPEED); skipWaiters.push(() => { clearInterval(it); res(); }); });
    }
    function stop() { if (ss) ss.cancel(); if (Vox._audio) { Vox._audio.pause(); } if (packSrc) packSrc.stop(); }
    return { speak, stop, cfg, prefetch, voices: () => voices, repick: pick };
  })();

  /* ======================================================================
     RECONOCIMIENTO DE VOZ (propone, no juzga)
     ====================================================================== */
  const Rec = (() => {
    const SR = G.SpeechRecognition || G.webkitSpeechRecognition;
    let r = null, on = false;
    function start() {
      if (!SR || on) return;
      r = new SR(); r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 1; r.continuous = false;
      r.onresult = e => { let txt = '', fin = false; for (let i = e.resultIndex; i < e.results.length; i++) { txt += e.results[i][0].transcript; if (e.results[i].isFinal) fin = true; } $('#inp').value = txt; if (fin) { submit(txt, 'voice'); $('#inp').value = ''; } };
      r.onend = () => { on = false; $('#mic').classList.remove('on'); };
      r.onerror = () => { on = false; $('#mic').classList.remove('on'); };
      try { r.start(); on = true; $('#mic').classList.add('on'); } catch (e) { }
    }
    function stop() { if (r && on) r.stop(); }
    return { ok: !!SR, start, stop, toggle: () => on ? stop() : start() };
  })();

  /* ======================================================================
     STREAM UI
     ====================================================================== */
  const E = G.E = {};
  const pad = n => String(n).padStart(2, '0');
  function hud() {
    $('#viewers').textContent = S.viewers >= 1000 ? (S.viewers / 1000).toFixed(1) + 'K' : S.viewers;
    $('#chatViewers').textContent = $('#viewers').textContent;
    const b = Math.max(1, Math.round(S.battery));
    $('#batPct').textContent = b + '%';
    $('#batFill').style.width = Math.max(4, b) + '%';
    $('#bat').classList.toggle('low', b <= 10); $('#bat').classList.toggle('crit', b <= 5);
    $('#clock').textContent = pad(S.clock[0]) + ':' + pad(S.clock[1]);
    const s = S.streamSec; $('#upt').textContent = Math.floor(s / 3600) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
    $('#signal').dataset.bars = S.signal; $('#signal').title = S.signal ? S.signal + ' bars' : 'No service';
    $('#sigTxt').textContent = S.signal ? '' : 'No service';
  }
  E.viewers = d => { const from = S.viewers; S.viewers = Math.max(12, S.viewers + d); const o = { v: from }; gsap.to(o, { v: S.viewers, duration: .8, onUpdate: () => { const v = Math.round(o.v); $('#viewers').textContent = v >= 1000 ? (v / 1000).toFixed(1) + 'K' : v; $('#chatViewers').textContent = $('#viewers').textContent; } }); };
  E.battery = (d, o) => { S.battery = Math.max(2, Math.min(100, S.battery + d)); hud(); if (o && o.charging) { $('#bat').classList.add('charging'); setTimeout(() => $('#bat').classList.remove('charging'), 2500); } Sfx.heart(S.battery <= 5); };
  E.setBattery = v => { S.battery = v; hud(); };

  /* ---- chat ---- */
  const COLORS = ['#ff7eb6', '#7ee0ff', '#ffd166', '#b6ff7e', '#c39bff', '#ff9f6b', '#6bffd8', '#ff6b8a', '#9fb7ff', '#e7ff6b'];
  const ucol = u => { let h = 0; for (const c of u) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
  let chatMood = 'calm', ambientT = null, lastAmb = '';
  E.chatRaw = (user, text, o) => {
    o = o || {};
    const box = $('#msgs');
    const d = document.createElement('div');
    d.className = 'msg' + (o.mod ? ' mod' : '') + (o.model ? ' model' : '') + (o.sys ? ' sys' : '') + (o.clip ? ' clipmsg' : '') + (o.hint ? ' hint' : '');
    if (o.sys) d.innerHTML = `<span class="t">${esc(text)}</span>`;
    else d.innerHTML = (o.mod ? '<span class="badge" title="Moderator">MOD</span>' : '') + `<span class="u" style="color:${o.mod ? 'var(--mod)' : ucol(user)}">${esc(user)}</span><span class="t">${esc(text)}</span>`;
    box.appendChild(d);
    while (box.children.length > 60) box.removeChild(box.firstChild);
    box.scrollTop = box.scrollHeight;
    if (!o.mod) Sfx.chat();
    return d;
  };
  E.chat = (user, text, o) => E.chatRaw(user === '*' ? rand(LESSON.viewers) : user, text, o);
  E.chatMany = async (lines, gap) => { for (const l of lines) { E.chat(l[0], l[1], l[2] || { model: /[A-Z]{3,}/.test(l[1]) }); await wait(gap == null ? .45 : gap); } };
  E.mood = m => { chatMood = m; };
  function ambient() {
    clearTimeout(ambientT);
    const rate = { calm: 2.6, tense: 1.6, scared: 1.1, hype: .7, funny: 1.0, chase: .55, quiet: 4.5, safe: 1.6 }[chatMood] || 2;
    const slow = S.turn ? 1.8 : 1;
    ambientT = setTimeout(() => {
      if (S.started && !S.finished && !document.hidden) {
        const pool = LESSON.ambient[chatMood] || LESSON.ambient.calm;
        let t = rand(pool); if (t === lastAmb) t = rand(pool); lastAmb = t;
        E.chat('*', t.replace('{mod}', S.name));
      }
      ambient();
    }, (rate * slow + Math.random() * rate) * 1000);
  }
  E.pin = (text, how) => { const p = $('#pinned'); p.innerHTML = `<span class="pin">📌 Pinned by ${esc(S.name)}</span><span class="badge">MOD</span><b>${esc(text)}</b>${how ? `<i>${how}</i>` : ''}`; p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); };
  E.clipCard = (verb, user) => {
    const d = E.chatRaw(user || rand(LESSON.viewers), 'clipped it 🎬', { clip: true });
    const box = document.createElement('div'); box.className = 'clipbox'; d.appendChild(box);
    (E._clips || []).forEach(t => t.kill()); // el anterior se queda quieto
    const c = Clips.build(verb, box); c.tl.repeat(2).play(); E._clips = [c.tl];
    $('#msgs').scrollTop = 1e6;
  };

  /* ---- captions ---- */
  const KW = new RegExp('\\b(' + LESSON.keywords.join('|') + ')\\b', 'gi');
  async function caption(who, text, es) {
    const c = LESSON.cast[who] || LESSON.cast.jules;
    const box = $('#caption');
    const words = text.split(/\s+/); es = es ? fill(es) : es;
    box.innerHTML = (who !== 'jules' ? `<span class="who" style="color:${c.color}">${esc(c.name)}</span>` : '') + `<span class="line">${words.map(w => `<span class="w${KW.test(w) ? ' kw' : ''}">${esc(w)}</span>`).join(' ')}</span>` + (es ? `<span class="es">${esc(es)}</span>` : '');
    KW.lastIndex = 0;
    box.querySelectorAll('.w').forEach(w => { if (new RegExp(KW.source, 'i').test(w.textContent)) w.classList.add('kw'); });
    box.classList.toggle('subs', S.subsES); box.classList.add('show');
    const spans = box.querySelectorAll('.w');
    S.lastLine = { who, text, es };
    if (who === 'jules') talk(true);
    await Vox.speak(who, text, i => { if (spans[i]) spans[i].classList.add('on'); if (spans[i] && spans[i].classList.contains('kw')) spans[i].classList.add('pop'); });
    spans.forEach(s => s.classList.add('on'));
    if (who === 'jules') talk(false);
  }
  function talk(on) { if (S.shot === 'selfie') Selfie.talk(on); else W.talk(on); }
  E.say = async (who, text, es) => { await caption(who, text, es); await wait(.22); };
  E.hideCaption = () => $('#caption').classList.remove('show');

  /* ---- efectos de pantalla ---- */
  E.kinetic = word => {
    const vk = Object.keys(LESSON.verbs).find(v => LESSON.verbs[v].label.toUpperCase() === String(word).toUpperCase());
    const k = $('#kinetic'); k.innerHTML = `<span>${esc(word)}</span>` + (vk ? `<em>${esc(LESSON.verbs[vk].es)}</em>` : ''); k.classList.remove('go'); void k.offsetWidth; k.classList.add('go');
    Sfx.sting(); W.shake(10);
  };
  E.flashFx = (col, d) => { const f = $('#flash'); f.style.background = col; gsap.fromTo(f, { opacity: .7 }, { opacity: 0, duration: d || .3 }); };
  E.strobe = (on, col) => { const s = $('#strobe'); s.style.setProperty('--sc', col || '#ff3b4a'); s.classList.toggle('on', !!on && !S.reduced); s.classList.toggle('soft', !!on && S.reduced); };
  E.notify = (n) => {
    const box = $('#notifs'); const d = document.createElement('div'); d.className = 'notif';
    d.innerHTML = `<div class="ico" style="background:${n.color || '#3dff96'}">${esc(n.icon || n.app[0])}</div><div class="nb"><div class="nt"><b>${esc(n.from || n.app)}</b><span>now</span></div><div class="nx">${esc(n.text)}</div></div>`;
    box.appendChild(d); Sfx.notif();
    setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 500); }, (n.hold || 4.2) * 1000);
  };
  E.noteInsert = async text => {
    const n = $('#note');
    if (!text) { n.classList.remove('show'); return; }
    n.querySelector('.paper').innerHTML = text.split('\n').map(l => `<p>${esc(l)}</p>`).join('');
    n.classList.add('show'); Sfx.whoosh();
  };
  E.callScreen = async o => {
    const c = $('#call');
    if (!o) { c.classList.remove('show'); return; }
    c.querySelector('.cn').textContent = o.name;
    c.querySelector('.cs').textContent = { calling: 'calling…', failed: 'Call Failed · No Service', connected: '00:01' }[o.state];
    c.dataset.state = o.state; c.classList.add('show');
  };

  /* ---- plano selfie ---- */
  const Selfie = (() => {
    let el, mouth, lids, brows, irises, talkT, blinkT;
    const M = { neutral: 'M410,452 q40,10 80,0', smile: 'M402,446 q48,40 96,0', laugh: 'M398,440 q52,70 104,0 z', o: 'M432,448 a18,24 0 1,0 36,0 a18,24 0 1,0 -36,0', scream: 'M420,440 q30,-8 60,0 q10,60 -30,70 q-40,-10 -30,-70 z', worried: 'M410,462 q40,-22 80,0', flat: 'M412,456 l76,0', talk1: 'M414,446 q36,30 72,0 z', talk2: 'M420,448 q30,14 60,0 z' };
    const B = { neutral: ['M352,300 q38,-14 76,0', 'M472,300 q38,-14 76,0'], happy: ['M352,296 q38,-20 76,-2', 'M472,294 q38,-20 76,2'], worried: ['M352,300 q38,-30 76,-20', 'M472,280 q38,-10 76,20'], scared: ['M352,284 q38,-26 76,-14', 'M472,270 q38,-12 76,14'], deadpan: ['M352,306 l76,0', 'M472,306 l76,0'], determined: ['M352,292 q38,4 76,16', 'M472,308 q38,4 76,-16'], laugh: ['M352,292 q38,-20 76,-2', 'M472,290 q38,-20 76,2'] };
    const L = { neutral: 0, happy: 6, laugh: 18, worried: 2, scared: 0, scream: 0, deadpan: 14, determined: 8, sleep: 34 };
    function build(host) {
      host.innerHTML = `<svg viewBox="0 0 900 720" preserveAspectRatio="xMidYMid slice" id="selfieSvg">
        <defs><radialGradient id="sBg" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#2a2f3d"/><stop offset="1" stop-color="#07080b"/></radialGradient>
        <radialGradient id="sGlow" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#9ec5ff" stop-opacity=".55"/><stop offset="1" stop-color="#9ec5ff" stop-opacity="0"/></radialGradient>
        <radialGradient id="sFlash" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#eaffef" stop-opacity=".35"/><stop offset="1" stop-color="#b6ffcf" stop-opacity="0"/></radialGradient>
        <filter id="sBlur"><feGaussianBlur stdDeviation="14"/></filter></defs>
        <rect width="900" height="720" fill="url(#sBg)"/>
        <g filter="url(#sBlur)" opacity=".55"><rect x="20" y="80" width="180" height="520" fill="#2a211c"/><rect x="700" y="60" width="200" height="560" fill="#2a211c"/><rect x="40" y="140" width="140" height="40" fill="#5b3a4a"/><rect x="720" y="200" width="160" height="40" fill="#2f4a5c"/><rect x="40" y="300" width="140" height="40" fill="#4d5a3a"/></g>
        <g id="sHead">
          <path d="M150,720 Q170,560 330,540 L570,540 Q730,560 750,720 Z" fill="#9b8cff"/><path d="M330,540 Q450,610 570,540 L560,600 Q450,650 340,600 Z" fill="#7d6de6"/>
          <path d="M300,590 q150,90 300,0" stroke="#16161a" stroke-width="26" fill="none" stroke-linecap="round"/><rect x="270" y="560" width="50" height="70" rx="20" fill="#16161a"/><rect x="580" y="560" width="50" height="70" rx="20" fill="#16161a"/>
          <rect x="405" y="470" width="90" height="90" rx="30" fill="#74482e"/>
          <g id="hairB" fill="#1c1218">${[[300, 250, 90], [600, 250, 90], [320, 380, 80], [580, 380, 80], [450, 170, 110], [360, 180, 80], [540, 180, 80], [290, 470, 60], [610, 470, 60]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g>
          <rect x="420" y="80" width="70" height="34" rx="10" fill="#ffb224" transform="rotate(-8 455 97)"/>
          <ellipse cx="324" cy="360" rx="24" ry="38" fill="#74482e"/><ellipse cx="576" cy="360" rx="24" ry="38" fill="#74482e"/>
          <ellipse cx="450" cy="340" rx="130" ry="158" fill="#8a5a3c"/>
          <g fill="#1c1218"><path d="M320,290 Q330,170 450,176 Q570,170 580,290 Q560,230 500,236 Q470,212 450,240 Q420,214 390,240 Q340,236 320,290 Z"/><circle cx="350" cy="220" r="40"/><circle cx="550" cy="220" r="40"/><circle cx="450" cy="196" r="44"/></g>
          <g id="eyes"><ellipse cx="390" cy="336" rx="30" ry="21" fill="#f4efe9"/><ellipse cx="510" cy="336" rx="30" ry="21" fill="#f4efe9"/>
            <g class="iris"><circle cx="392" cy="338" r="14" fill="#2a1a12"/><circle cx="397" cy="332" r="4" fill="#fff"/></g><g class="iris"><circle cx="512" cy="338" r="14" fill="#2a1a12"/><circle cx="517" cy="332" r="4" fill="#fff"/></g>
            <rect class="lid" x="356" y="312" width="68" height="0" fill="#8a5a3c"/><rect class="lid" x="476" y="312" width="68" height="0" fill="#8a5a3c"/></g>
          <path class="brow" d="${B.neutral[0]}" stroke="#1c1218" stroke-width="11" fill="none" stroke-linecap="round"/><path class="brow" d="${B.neutral[1]}" stroke="#1c1218" stroke-width="11" fill="none" stroke-linecap="round"/>
          <path d="M450,350 q-6,40 -18,52 q18,10 36,0" fill="none" stroke="#6a3f27" stroke-width="5" stroke-linecap="round"/>
          <path id="sMouth" d="${M.neutral}" stroke="#3a1d14" stroke-width="7" fill="#3a1d14" fill-opacity="0" stroke-linecap="round"/>
        </g>
        <rect id="sGlowR" width="900" height="720" fill="url(#sGlow)" style="mix-blend-mode:screen"/>
        <rect id="sFlashR" width="900" height="720" fill="url(#sFlash)" opacity="0" style="mix-blend-mode:screen"/>
        <rect id="sDark" width="900" height="720" fill="#000" opacity=".1"/>
      </svg>`;
      el = host; mouth = host.querySelector('#sMouth'); lids = host.querySelectorAll('.lid'); brows = host.querySelectorAll('.brow'); irises = host.querySelectorAll('.iris');
      blink();
    }
    function blink() { clearTimeout(blinkT); blinkT = setTimeout(() => { const h0 = +lids[0].getAttribute('height'); gsap.to(lids, { attr: { height: 46 }, duration: .07, yoyo: true, repeat: 1, onComplete: () => lids.forEach(l => l.setAttribute('height', h0)) }); blink(); }, 2200 + Math.random() * 2600); }
    let cur = 'neutral';
    function expr(n) {
      if (!el) return; cur = n;
      const m = { happy: 'smile', laugh: 'laugh', worried: 'worried', scared: 'o', scream: 'scream', deadpan: 'flat', determined: 'flat', sleep: 'neutral' }[n] || 'neutral';
      mouth.setAttribute('d', M[m]); mouth.setAttribute('fill-opacity', ['laugh', 'o', 'scream'].includes(m) ? 1 : 0);
      const b = B[n] || B[n === 'scream' ? 'scared' : 'neutral'] || B.neutral; brows[0].setAttribute('d', b[0]); brows[1].setAttribute('d', b[1]);
      lids.forEach(l => l.setAttribute('height', L[n] || 0));
      const rx = n === 'scared' || n === 'scream' ? .82 : 1; irises.forEach(i => i.setAttribute('transform', `translate(${i === irises[0] ? 390 : 510} 338) scale(${rx}) translate(${i === irises[0] ? -390 : -510} -338)`));
    }
    function talk(on) { clearInterval(talkT); if (!on) { expr(cur); return; } const seq = ['talk1', 'talk2', 'o', 'talk2', 'neutral']; let i = 0; talkT = setInterval(() => { mouth.setAttribute('d', M[seq[i++ % seq.length]]); mouth.setAttribute('fill-opacity', 1); }, 105); }
    function light(mode) {
      const g = el.querySelector('#sGlowR'), f = el.querySelector('#sFlashR'), d = el.querySelector('#sDark');
      if (mode === 'screen') { gsap.to(g, { opacity: 1, duration: .2 }); gsap.to(f, { opacity: 0, duration: .2 }); gsap.to(d, { opacity: .45, duration: .2 }); }
      if (mode === 'flash') { gsap.to(f, { opacity: 1, duration: .08 }); gsap.to(d, { opacity: .05, duration: .1 }); gsap.to(g, { opacity: .3, duration: .2 }); }
      if (mode === 'day') { gsap.to(f, { opacity: .2, duration: .3 }); gsap.to(d, { opacity: 0, duration: .3 }); gsap.to(g, { opacity: 0, duration: .3 }); }
    }
    async function gag(name) {
      const h = el.querySelector('#sHead');
      if (name === 'sleep') { expr('sleep'); await gsap.to(h, { rotation: 18, transformOrigin: '450px 600px', y: 40, duration: .6 }); Sfx.snore(); await wait(1.2); await gsap.to(h, { rotation: 0, y: 0, duration: .4 }); }
      else if (name === 'dance') { expr('laugh'); await gsap.to(h, { x: 30, rotation: 6, transformOrigin: '450px 600px', duration: .18, yoyo: true, repeat: 7 }); gsap.set(h, { x: 0, rotation: 0 }); }
      else if (name === 'scream') { expr('scream'); W.shake(10); await gsap.to(h, { x: 8, duration: .04, yoyo: true, repeat: 15 }); gsap.set(h, { x: 0 }); }
      else { expr('deadpan'); await gsap.to(h, { rotation: -6, transformOrigin: '450px 600px', duration: .3, yoyo: true, repeat: 1 }); await wait(.4); }
      expr('worried');
    }
    return { build, expr, talk, light, gag };
  })();
  E.selfieExpr = n => Selfie.expr(n);
  E.selfieLight = m => Selfie.light(m);
  E.selfieGag = n => Selfie.gag(n);
  E.shotNow = () => S.shot;
  E.shot = (mode, o) => {
    o = o || {};
    const cam = $('#cam');
    if (o.whip && !S.reduced) { cam.classList.remove('whip'); void cam.offsetWidth; cam.classList.add('whip'); Sfx.whoosh(); }
    S.shot = mode;
    $('#selfie').classList.toggle('show', mode === 'selfie');
    if (o.expr) Selfie.expr(o.expr);
    if (o.light) Selfie.light(o.light);
  };

  /* ======================================================================
     EJECUTOR DEL GUION
     ====================================================================== */
  async function run(steps) {
    for (const st of steps) {
      if (S.abort) return;
      await step(st);
    }
  }
  async function step(st) {
    if (st.loc) return A.loc(st.loc);
    if (st.act) { const p = A[st.act](st); if (!st.bg) await p; return; }
    if (st.j != null) { if (st.f) { W.jules.face(st.f); Selfie.expr(st.f); } await E.say('jules', fill(st.j), st.es); if (st.w) await wait(st.w); return; }
    if (st.s) { await E.say(st.s, fill(st.t), st.es); if (st.w) await wait(st.w); return; }
    if (st.chat) { const p = E.chatMany(st.chat.map(l => [l[0], fill(l[1]), l[2]]), st.gap); if (!st.bg) await p; return; }
    if (st.mood) return E.mood(st.mood);
    if (st.clue) return E.clue(st.clue);
    if (st.solve) return E.solve(st.solve);
    if (st.notify) return E.notify(st.notify);
    if (st.battery != null) return E.battery(st.battery);
    if (st.batterySet != null) return E.setBattery(st.batterySet);
    if (st.drain) { S.drain = st.drain; return; }
    if (st.viewers != null) return E.viewers(st.viewers);
    if (st.clock) { S.clock = st.clock.split(':').map(Number); return hud(); }
    if (st.signal != null) { S.signal = st.signal; return hud(); }
    if (st.shot) return E.shot(st.shot, st);
    if (st.wait) return wait(st.wait);
    if (st.caption === false) return E.hideCaption();
    if (st.turn) return turn(st.turn);
    if (st.choice) return choice(st.choice);
    if (st.talk) return talkTurn(st.talk);
    if (st.branch) return run(st[S.mem[st.branch]] || []);
    if (st.end) return end();
  }
  const fill = s => String(s).replace(/\{mod\}/g, S.name);

  /* ======================================================================
     TURNOS
     ====================================================================== */
  const VERB_RE = {
    look: /\blook(s|ing|ed)?\b/, turnon: /\b(turn|switch)(s|ed|ing)?\b(\s+\S+){0,3}?\s+on\b|\b(turn|switch)\s+on\b/, push: /\bpush(es|ed|ing)?\b/,
    take: /\btak(e|es|ing)|\btook\b/, open: /\bopen(s|ed|ing)?\b/, hide: /\bhid(e|es|ing|den)\b/, run: /\brun(s|ning)?\b|\bran\b/, call: /\bcall(s|ed|ing)?\b|\bdial\b/, help: /\bhelp(s|ed|ing)?\b/
  };
  const GAG_RE = {
    dance: /\bdanc/, sleep: /\bsleep|\bnap\b/, sing: /\bsing|\bsang\b/, cry: /\bcry|\bcries/, jump: /\bjump/, sit: /\bsit\b|\bsit down/, eat: /\beat\b|\beat it/, swim: /\bswim/, scream: /\bscream|\bshout|\byell/,
    wait: /\bwait\b|\bstop\b|\bstay\b/, walk: /\bwalk/, pull: /\bpull/, close: /\bclose|\bshut\b/, kick: /\bkick/, laugh: /\blaugh/, fly: /\bfly\b/, go: /\bgo\b|\bleave\b|\bmove\b/,
    look: VERB_RE.look, push: VERB_RE.push, take: VERB_RE.take, open: VERB_RE.open, hide: VERB_RE.hide, run: VERB_RE.run, call: VERB_RE.call, turnon: VERB_RE.turnon, help: VERB_RE.help
  };
  const norm = t => ' ' + t.toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  function rungOf(T, n) {
    if (!VERB_RE[T.verb].test(n)) return 0;
    let r = 1;
    const objRe = new RegExp('\\b(' + (T.objects || []).concat(['it', 'him', 'her', 'them', 'that', 'this']).join('|') + ')\\b');
    if (objRe.test(n)) r = 2;
    const wc = n.trim().split(' ').length;
    if (r >= 2 && wc >= 4) r = 3;
    const m = n.match(/\b(because|cause|cos|so)\b(.*)$/);
    if (m && m[2].trim().split(' ').filter(Boolean).length >= 2) r = 4;
    return r;
  }
  const NEED = { A1: 1, A2: 2, B1: 4 };
  let answerQ = null;
  function nextInput() { return new Promise(res => { answerQ = res; }); }
  function deliver(x) { if (answerQ) { const f = answerQ; answerQ = null; f(x); return true; } return false; }

  function submit(text, by) {
    text = (text || '').trim(); if (!text) return;
    Sfx.unlock();
    const d = E.chatRaw(S.name, text, { mod: true });
    if (by === 'voice') d.classList.add('voice');
    if (!deliver({ type: 'text', text, by: by || 'chat' })) {
      // fuera de turno: el chat reacciona, Jules no ejecuta nada
      if (S.started && Math.random() < .6) setTimeout(() => E.chat('*', rand(LESSON.offTurn)), 700);
    }
  }
  E.submit = submit;

  /* ---- el misterio: pistas que se van encontrando ---- */
  function casePips() { const M = LESSON.mystery; $('#case .pips').innerHTML = Array.from({ length: M.total }, (_, i) => `<i class="${i < S.clues ? 'on' : ''}"></i>`).join(''); }
  E.clue = async c => {
    S.clues = Math.max(S.clues, c.n); casePips();
    const b = $('#clue'); b.querySelector('.ck').textContent = `CLUE ${c.n}/${LESSON.mystery.total} · PISTA`; b.querySelector('.ci').textContent = c.icon; b.querySelector('b').textContent = c.en; b.querySelector('small').textContent = c.es;
    b.classList.remove('solved'); b.classList.add('show'); Sfx.notif(); $('#case').classList.add('ping');
    E.chat('*', rand(['clue!! 🔎', 'who is R. 👀', 'detective mod 🕵️', 'the plot thickens']));
    await wait(2.6); b.classList.remove('show'); $('#case').classList.remove('ping');
  };
  E.solve = async c => {
    S.clues = LESSON.mystery.total; S.solved = true; casePips(); $('#case').classList.add('solved'); $('#case .cq b').textContent = 'R. = RAVI';
    const b = $('#clue'); b.querySelector('.ck').textContent = 'CASE SOLVED · CASO RESUELTO'; b.querySelector('.ci').textContent = '✅'; b.querySelector('b').textContent = c.en; b.querySelector('small').textContent = c.es;
    b.classList.add('show', 'solved'); Sfx.sting(); E.chatMany([['*', 'CASE SOLVED 🕵️'], ['*', 'R = RAVI 😭'], ['*', 'not a ghost!!']], .3);
    await wait(3.2); b.classList.remove('show');
  };
  /* ---- presentación del caso (antes del directo) ---- */
  async function brief() {
    const B = LESSON.brief || []; if (!B.length || SPEED > 3) return;
    const el = $('#brief'); el.classList.add('show'); let skip = false; $('#briefSkip').onclick = () => { skip = true; Vox.stop(); skipNow(); };
    $('#brief .bdots').innerHTML = B.map(() => '<i></i>').join('');
    for (let i = 0; i < B.length && !skip; i++) {
      const b = B[i]; el.querySelector('.bk').textContent = b.k; el.querySelector('h2').textContent = b.en; el.querySelector('p').textContent = b.es;
      $('#brief .bdots').querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k <= i));
      const bx = el.querySelector('.bbox'); bx.classList.remove('in'); void bx.offsetWidth; bx.classList.add('in'); Sfx.thunk(.5);
      await Promise.all([Vox.speak('narr', b.en, null), wait(2.6)]); if (!skip) await wait(.5);
    }
    el.classList.remove('show');
  }

  /* ---- tarjeta del turno: qué pasa, qué hay que decir y opciones para tocar ---- */
  const VD = { look: ['👀', 'Look', 'mirar'], turnon: ['🔦', 'Turn on', 'encender'], push: ['🤜', 'Push', 'empujar'], take: ['✋', 'Take', 'coger'], open: ['🚪', 'Open', 'abrir'], hide: ['🙈', 'Hide', 'esconderse'], run: ['🏃', 'Run', 'correr'], call: ['📞', 'Call', 'llamar'],
    dance: ['💃', 'Dance', 'bailar'], sleep: ['😴', 'Sleep', 'dormir'], sing: ['🎤', 'Sing', 'cantar'], cry: ['😭', 'Cry', 'llorar'], jump: ['🤸', 'Jump', 'saltar'], sit: ['🪑', 'Sit', 'sentarse'], eat: ['🍕', 'Eat', 'comer'], swim: ['🏊', 'Swim', 'nadar'], scream: ['😱', 'Scream', 'gritar'], wait: ['⏳', 'Wait', 'esperar'], walk: ['🚶', 'Walk', 'caminar'], pull: ['🧲', 'Pull', 'tirar'], close: ['🔒', 'Close', 'cerrar'], kick: ['🦶', 'Kick', 'dar una patada'], laugh: ['😂', 'Laugh', 'reír'], fly: ['🕊️', 'Fly', 'volar'], go: ['➡️', 'Go', 'ir'], help: ['🤝', 'Help', 'ayudar'] };
  function frameFor(T) {
    const lab = LESSON.verbs[T.verb].label, m = modelFor(T, 'A2'), re = new RegExp('^' + lab.replace(' ', '\\s+') + '\\b', 'i');
    return '<i class="gap"></i>' + (re.test(m) ? esc(m.replace(re, '')) : '!');
  }
  function optsFor(T) {
    const wr = (T.wrong || []).filter(w => w.verb && VD[w.verb]).slice(0, 2).map(w => w.verb);
    const list = [T.verb].concat(wr); let h = 0; for (const ch of T.id) h = (h * 31 + ch.charCodeAt(0)) % 997;
    for (let i = list.length - 1; i > 0; i--) { h = (h * 7 + 3) % 997; const j = h % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }
  function renderCard(T) {
    const c = $('#tcard');
    if (!T) { c.className = 'idle'; c.innerHTML = '<span class="dot"></span> Watch the stream — Jules will ask you <small>Mira el directo: Jules te preguntará</small>'; return; }
    let h = '', how = '👆 tap · ⌨️ type · 🎤 say it';
    if (T.options) { // decisión
      h = `<div class="tc-h"><b>⚡ YOUR CALL</b><span>You decide · Tú decides</span></div><div class="tc-why">${esc(T.why || '')}</div><div class="tc-opts two">` + T.options.map((o, i) => `<button type="button" class="tc-o" data-g="${i + 1}"><span class="e">${o.key === 'help' ? '🤝' : '🏃'}</span><b>${esc(o.say)}</b></button>`).join('') + '</div>';
    } else if (T.ask && !T.verb) { // charla
      h = `<div class="tc-h"><b>💬 YOUR TURN</b><span>Answer Jules</span></div><div class="tc-why">${esc(T.es || '')}</div><div class="tc-opts two">` + (T.opts || [T.models.A2]).map(o => `<button type="button" class="tc-o txt" data-t="${esc(o)}"><b>${esc(o)}</b></button>`).join('') + '</div>'; how = '👆 tap · or ⌨️ type your own answer';
    } else {
      h = `<div class="tc-h"><b>🎤 YOUR TURN</b><span>Tell Jules what to do</span></div><div class="tc-why">${esc(T.why || '')}</div><div class="tc-frame">${frameFor(T)}</div><div class="tc-opts">` + optsFor(T).map(v => `<button type="button" class="tc-o" data-v="${v}"><span class="e">${VD[v][0]}</span><b>${VD[v][1]}</b><small>${VD[v][2]}</small></button>`).join('') + '</div>';
    }
    c.innerHTML = h + `<div class="tc-how">${how}</div>`; c.className = 'on' + (S.level === 'A1' || S.subsES ? ' es' : '');
    c.querySelectorAll('.tc-o').forEach(b => b.addEventListener('click', () => {
      Sfx.unlock(); if (S.turn == null || S.turn.T !== T || !answerQ) return;
      if (b.dataset.g) { E.chatRaw(S.name, T.options[+b.dataset.g - 1].say, { mod: true }); deliver({ type: 'grade', g: +b.dataset.g }); }
      else if (b.dataset.t) submit(b.dataset.t, 'tap');
      else if (b.dataset.v === T.verb) { const txt = modelFor(T, S.level === 'A1' ? 'A1' : 'A2'); E.chatRaw(S.name, txt, { mod: true }); deliver({ type: 'tap', text: txt }); }
      else { const v = VD[b.dataset.v]; b.classList.add('no'); const fb = c.querySelector('.tc-how'); fb.innerHTML = `😅 <b>${v[1]}</b> = ${v[2]}. Try another one!`; fb.classList.add('fb'); submit(v[1] + '!', 'tap'); }
    }));
  }
  function setPrompt(T) {
    const c = $('#composer');
    c.classList.toggle('live', !!T);
    $('#inp').placeholder = T ? (T.placeholder || '…or type it here') : 'Message as mod…';
    $('#ladder').classList.remove('show');
    renderCard(T);
    if (G.TEACH) G.TEACH.update(T);
  }

  async function turn(T) {
    const t = S.turn = { T, start: performance.now(), helps: 0, auto: 0, extend: 0, gags: 0, unclear: 0, attempts: 0, said: [] };
    if (T.pre) await run(T.pre);
    if (T.ask) { if (T.ask.f) { W.jules.face(T.ask.f); Selfie.expr(T.ask.f); } await E.say(T.ask.who || 'jules', fill(T.ask.t), T.ask.es); }
    setPrompt(T);
    const fast = !!T.fast;
    const nudges = fast ? [5, 9, 13] : [8, 14, 20];
    let idleStart = performance.now(), nudged = 0;
    const nudgeT = setInterval(async () => {
      if (S.turn !== t || S.paused) return;
      const idle = (performance.now() - idleStart) / 1000;
      if (nudged === 0 && idle > nudges[0]) { nudged = 1; E.chat('*', rand(LESSON.nudge)); }
      else if (nudged === 1 && idle > nudges[1]) { nudged = 2; if (T.again) E.say(T.again.who || 'jules', fill(T.again.t), T.again.es); else E.chat('*', rand(LESSON.nudge)); }
      else if (nudged === 2 && idle > nudges[2]) { nudged = 3; t.auto++; help(t, true); idleStart = performance.now(); nudged = 1; }
    }, 500);
    let result = null;
    while (!result) {
      const inp = await nextInput();
      idleStart = performance.now(); nudged = 0;
      if (inp.type === 'skip') { result = { grade: 'skip' }; break; }
      if (inp.type === 'tap') { t.attempts++; t.said.push(inp.text); if (t.extend) { await pushMore(T, 1, t); continue; } result = { grade: t.gags || t.helps ? 2 : (S.level === 'B1' ? 2 : 1), by: 'tap', text: inp.text, rung: S.level === 'A1' ? 1 : 2 }; break; }
      if (inp.type === 'grade') {
        if (inp.g <= 2) { result = { grade: inp.g, by: 'teacher', text: modelFor(T, inp.g === 1 ? S.level : LV[Math.max(0, LV.indexOf(S.level) - 1)]) }; break; }
        if (inp.g === 3) { t.attempts++; await almost(T, t); continue; }
        if (inp.g === 4) { t.attempts++; await E.say('jules', rand(LESSON.again)); continue; }
      }
      if (inp.type === 'text') {
        t.attempts++; t.said.push(inp.text);
        const n = norm(inp.text);
        // 1) frases erróneas específicas (tienen prioridad: «turn on the lights»)
        const wr = (T.wrong || []).find(w => w.match && new RegExp(w.match, 'i').test(n));
        if (wr) { t.gags++; await doGag(wr, T); continue; }
        const r = rungOf(T, n);
        if (r > 0) {
          const need = Math.min(4, NEED[S.level]);
          const req = t.extend ? Math.min(4, Math.max(r, t.extendTo)) : 0;
          if (t.extend && r < t.extendTo) { await pushMore(T, r, t); continue; }
          result = { grade: r >= need ? 1 : 2, by: inp.by, text: inp.text, rung: r }; break;
        }
        // 2) otro verbo → gag literal
        const wv = (T.wrong || []).find(w => w.verb && GAG_RE[w.verb] && GAG_RE[w.verb].test(n));
        if (wv) { t.gags++; await doGag(wv, T); continue; }
        const g = Object.keys(GAG_RE).find(k => k !== T.verb && GAG_RE[k].test(n));
        if (g) { t.gags++; await doGag(Object.assign({ verb: g }, LESSON.gagLib[g] || {}), T); continue; }
        // 3) no se entiende
        t.unclear++;
        await E.say('jules', rand(LESSON.unclear));
        E.chat('*', rand(['??', 'mod what 😭', 'english pls', 'bro typed in hieroglyphics', 'huh']));
        if (t.unclear >= 2) help(t, true);
      }
    }
    clearInterval(nudgeT);
    S.turn = null; setPrompt(null);
    const secs = Math.round((performance.now() - t.start) / 1000);
    const entry = { id: T.id, verb: T.verb, ctx: T.ctx, level: S.level, grade: result.grade, helps: t.helps, auto: t.auto, extend: t.extend, gags: t.gags, unclear: t.unclear, secs, said: t.said.slice(-3), by: result.by || '-', rung: result.rung || null, t: Date.now() };
    S.log.push(entry);
    adapt(entry);
    if (result.grade === 'skip') { E.chat('*', 'mod went afk 💀'); }
    else {
      const shown = result.text || modelFor(T, S.level);
      if (!S.said[T.verb]) S.said[T.verb] = shown;
      E.pin(shown, result.by === 'teacher' ? '🎙 said out loud' : result.by === 'voice' ? '🎙 voice' : '');
      if (result.by === 'tap' || result.by === 'chat') { const m = [modelFor(T, 'A1'), modelFor(T, 'A2'), modelFor(T, 'B1')].concat(T.ladder || []).find(x => norm(x) === norm(shown)); if (m) await Promise.race([Vox.speak('mod', m, null), wait(3)]); } // el alumno oye su frase
      if (result.by === 'teacher') E.chatRaw(S.name, shown, { mod: true }).classList.add('voice');
      E.viewers(5 + Math.floor(Math.random() * 40));
    }
    if (T.success) await run(T.success);
  }
  function modelFor(T, lv) { return fill((T.models || {})[lv] || (T.ladder || [])[0] || T.verb); }
  async function doGag(w, T) {
    const name = w.gag || w.verb;
    E.chat('*', rand(['💀', 'LMAOOO', '😭😭', 'not that 💀']));
    const p = A.gag({ name: A.GAGS.includes(name) ? name : 'go' });
    if (w.j) { await E.say('jules', fill(w.j), w.es); }
    await p;
    if (w.chat) await E.chatMany(w.chat.map(l => Array.isArray(l) ? l : ['*', l]), .5);
    else if (LESSON.gagLib[w.verb] && LESSON.gagLib[w.verb].chat) await E.chatMany(LESSON.gagLib[w.verb].chat.map(l => ['*', l]), .5);
    E.viewers(10 + Math.floor(Math.random() * 30));
  }
  async function almost(T, t) {
    t.helps++;
    await E.say('jules', fill(T.almost || LESSON.lines.almost));
    help(t, true);
  }
  async function pushMore(T, r, t) {
    const lad = T.ladder || [];
    await E.say('jules', fill(rand(LESSON.lines.more)));
    E.chat('*', 'mod try: ' + (lad[t.extendTo - 1] || lad[lad.length - 1] || ''), { hint: true });
  }
  function help(t, auto) {
    const T = t.T; if (!T) return;
    if (!auto) t.helps++;
    const stepN = Math.min(3, (t.hstep || 0) + 1); t.hstep = stepN;
    const H = T.help || [];
    if (stepN === 1) E.chat('*', fill(H[0] || ('it starts with ' + (modelFor(T, 'A1')[0] || '?') + ' 👀')), { hint: true });
    if (stepN === 2) { if (T.clip) E.clipCard(T.clip); if (H[1]) E.chat('*', fill(H[1]), { hint: true }); }
    if (stepN === 3) E.chat('*', fill(H[2] || ('just type ' + modelFor(T, S.level).toUpperCase())), { hint: true });
    if (stepN >= 2) { const b = document.querySelector('#tcard .tc-o[data-v="' + T.verb + '"]'); if (b) b.classList.add('glow'); if (stepN === 3) $('#tcard').classList.add('es'); }
  }
  function adapt(e) {
    if (e.grade === 1 && e.helps === 0 && e.auto === 0) { S.streak++; S.miss = 0; }
    else if (e.grade === 'skip' || e.helps + e.auto >= 2 || e.gags + e.unclear >= 3) { S.miss++; S.streak = 0; }
    else { S.streak = 0; }
    const i = LV.indexOf(S.level);
    if (S.streak >= 3 && i < 2) { S.level = LV[i + 1]; S.streak = 0; G.TEACH && G.TEACH.flash('Nivel ↑ ' + S.level); }
    if (S.miss >= 2 && i > 0) { S.level = LV[i - 1]; S.miss = 0; G.TEACH && G.TEACH.flash('Nivel ↓ ' + S.level); }
    G.TEACH && G.TEACH.update(null);
  }

  /* ---- decisión ---- */
  async function choice(C) {
    const t = S.turn = { T: C, start: performance.now(), helps: 0, auto: 0, extend: 0, gags: 0, unclear: 0, said: [], choice: true };
    if (C.pre) await run(C.pre);
    await E.say(C.ask.who || 'jules', fill(C.ask.t), C.ask.es);
    setPrompt(C);
    let pick = null;
    const nT = setInterval(() => { if (S.turn === t) E.chat('*', rand(C.chatter)); }, 3500);
    while (!pick) {
      const inp = await nextInput();
      if (inp.type === 'grade' && inp.g <= C.options.length) pick = C.options[inp.g - 1];
      else if (inp.type === 'skip') pick = C.options[0];
      else if (inp.type === 'text') { const n = norm(inp.text); t.said.push(inp.text); pick = C.options.find(o => new RegExp(o.match, 'i').test(n)); if (!pick) await E.say('jules', fill(C.unclear || LESSON.lines.choice)); }
    }
    clearInterval(nT);
    $('#choiceHint').classList.remove('show');
    S.mem[C.id] = pick.key; S.turn = null; setPrompt(null);
    S.log.push({ id: C.id, verb: pick.verb, ctx: 'decision: ' + pick.key, level: S.level, grade: 1, helps: 0, auto: 0, extend: 0, gags: 0, unclear: 0, secs: Math.round((performance.now() - t.start) / 1000), said: t.said.slice(-2), by: 'choice', choice: pick.key, t: Date.now() });
    E.pin(t.said[t.said.length - 1] || pick.say);
  }

  /* ---- charla personal (respuesta libre) ---- */
  async function talkTurn(Q) {
    const t = S.turn = { T: Q, start: performance.now(), helps: 0, auto: 0, extend: 0, gags: 0, unclear: 0, said: [], talk: true };
    await E.say(Q.who || 'jules', fill(Q.ask), Q.es);
    setPrompt(Q);
    let got = null;
    const nT = setTimeout(() => { if (S.turn === t) E.chat('*', fill(Q.chatHint || 'mod answer her 👀')); }, 9000);
    while (!got) {
      const inp = await nextInput();
      if (inp.type === 'skip') { got = { text: '', grade: 'skip' }; break; }
      if (inp.type === 'grade') { got = { text: '(spoken)', grade: inp.g <= 2 ? inp.g : 3, by: 'teacher' }; if (inp.g >= 3) { await E.say('jules', LESSON.lines.lag); if (inp.g === 4) { got = null; continue; } } break; }
      if (inp.type === 'text') { got = { text: inp.text, grade: inp.text.trim().split(/\s+/).length >= (S.level === 'A1' ? 1 : 3) ? 1 : 2, by: inp.by }; t.said.push(inp.text); }
    }
    clearTimeout(nT);
    S.turn = null; setPrompt(null);
    S.log.push({ id: Q.id, verb: 'talk', ctx: Q.ask, level: S.level, grade: got.grade, helps: 0, auto: 0, extend: t.extend, gags: 0, unclear: 0, secs: Math.round((performance.now() - t.start) / 1000), said: [got.text], by: got.by || 'chat', talk: true, t: Date.now() });
    const n = norm(got.text || '');
    const rep = (Q.replies || []).find(r => new RegExp(r.match, 'i').test(n)) || { j: Q.fallback };
    if (rep.j) await E.say(rep.who || 'jules', fill(rep.j), rep.es);
    if (rep.chat) await E.chatMany(rep.chat.map(l => ['*', l]), .45);
  }

  /* ======================================================================
     FINAL: highlights del stream + informe
     ====================================================================== */
  async function end() {
    S.finished = true; Sfx.allOff(); clearTimeout(ambientT);
    E.hideCaption();
    const box = $('#end');
    const peak = S.viewers;
    const verbs = Object.keys(LESSON.verbs);
    box.querySelector('.stats').innerHTML = `<div><b>${peak >= 1000 ? (peak / 1000).toFixed(1) + 'K' : peak}</b><span>peak viewers</span></div><div><b>${S.solved ? '🕵️ solved' : S.clues + '/' + LESSON.mystery.total}</b><span>the R. mystery</span></div><div><b>${Math.floor((S.streamSec) / 3600)}h ${Math.floor(S.streamSec / 60) % 60}m</b><span>stream</span></div><div><b>${S.log.filter(l => l.grade === 1 || l.grade === 2).length}</b><span>mod commands</span></div><div><b>${S.mem.decision === 'help' ? 'saved Ravi' : 'ran'}</b><span>the call</span></div>`;
    const grid = box.querySelector('.grid'); grid.innerHTML = '';
    for (const v of verbs) {
      const c = document.createElement('div'); c.className = 'hl';
      c.innerHTML = `<div class="v"></div><div class="cap"><span class="badge">MOD</span>${esc(S.said[v] || LESSON.verbs[v].model)}</div>`;
      grid.appendChild(c);
      const ct = Clips.build(LESSON.verbs[v].clip, c.querySelector('.v')).tl;
      if (G.LITE) { ct.seek(LESSON.verbs[v].clip ? 1.6 : 0).pause(); c.addEventListener('click', () => ct.restart()); } // en móvil: fotograma fijo, se reproduce al tocarlo
      else ct.repeat(-1).play(Math.random() * 2);
    }
    box.classList.add('show');
    G.TEACH && G.TEACH.update(null);
  }

  /* ---- informe ---- */
  function summary() {
    const verbs = Object.keys(LESSON.verbs);
    const by = {};
    verbs.forEach(v => by[v] = S.log.filter(l => l.verb === v));
    const st = verbs.map(v => {
      const L = by[v]; const ok = L.filter(l => l.grade === 1 || l.grade === 2);
      const clean = ok.filter(l => l.helps + l.auto <= 1);
      return { verb: v, label: LESSON.verbs[v].label, es: LESSON.verbs[v].es, n: L.length, ok: ok.length, clean: clean.length, helps: L.reduce((a, l) => a + l.helps + l.auto, 0), gags: L.reduce((a, l) => a + l.gags, 0), status: clean.length >= 2 ? 'dominado' : ok.length >= 1 ? 'en proceso' : 'pendiente' };
    });
    return { name: S.name, level: S.level, date: new Date().toISOString().slice(0, 16).replace('T', ' '), decision: S.mem.decision || '-', verbs: st, log: S.log };
  }
  function reportHTML() {
    const s = summary();
    const row = l => `<tr><td>${esc(l.id)}</td><td>${esc(LESSON.verbs[l.verb] ? LESSON.verbs[l.verb].label : l.verb)}</td><td>${esc(l.ctx || '')}</td><td>${l.level}</td><td class="g g${l.grade}">${{ 1: '1 perfecto', 2: '2 bien', 3: '3 casi', 4: '4 otra vez', skip: 'saltado' }[l.grade] || l.grade}</td><td>${l.helps + l.auto}${l.auto ? ` (${l.auto} auto)` : ''}</td><td>${l.extend ? '✓' : ''}</td><td>${l.gags}</td><td>${l.secs}s</td><td>${esc((l.said || []).join(' · '))}</td><td>${esc(l.by)}</td></tr>`;
    return `<h2>Informe · LOCKED IN</h2><p class="meta">Alumno: <b>${esc(s.name)}</b> · Nivel final: <b>${s.level}</b> · Decisión: <b>${esc(s.decision)}</b> · ${s.date}</p>
      <div class="vcards">${s.verbs.map(v => `<div class="vc ${v.status.replace(' ', '-')}"><b>${esc(v.label)}</b><span>${esc(v.es)}</span><em>${v.status}</em><small>${v.ok}/${v.n} logrados · ${v.helps} ayudas · ${v.gags} gags</small></div>`).join('')}</div>
      <table><thead><tr><th>Turno</th><th>Verbo</th><th>Contexto</th><th>Nivel</th><th>Resultado</th><th>Ayudas</th><th>E</th><th>Gags</th><th>Tiempo</th><th>Dijo</th><th>Vía</th></tr></thead><tbody>${s.log.map(row).join('')}</tbody></table>
      <p class="meta">Dominado = logrado ≥ 2 veces con ≤ 1 ayuda. Las respuestas libres de la charla aparecen como «talk».</p>`;
  }
  function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  E.report = () => { $('#reportBody').innerHTML = reportHTML(); $('#report').classList.add('show'); };
  E.exportHTML = () => download(`informe-locked-in-${S.name}.html`, `<!doctype html><meta charset="utf-8"><title>Informe LOCKED IN · ${esc(S.name)}</title><style>${$('#reportCSS').textContent}</style><body class="rep">${reportHTML()}</body>`, 'text/html');
  E.exportJSON = () => download(`informe-locked-in-${S.name}.json`, JSON.stringify(summary(), null, 2), 'application/json');
  E.summary = summary;

  /* ======================================================================
     MODO PROFE: teclas, panel, menú
     ====================================================================== */
  const TEACH = G.TEACH = {
    update(T) {
      const lv = $('#tLevel'); if (lv) lv.textContent = S.level;
      const cur = S.turn ? S.turn.T : null;
      $('#tTurn').textContent = cur ? (cur.id + ' · ' + (cur.verb || 'decisión') + ' — ' + (cur.who || '') + ': ' + (cur.why || '')) : '—';
      $('#tModel').textContent = cur && cur.models ? modelFor(cur, S.level) : (cur && cur.options ? cur.options.map(o => o.say).join(' / ') : '—');
    },
    flash(msg) { const f = $('#tFlash'); f.textContent = msg; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
  };
  function regradeLast(g) {
    const l = S.log[S.log.length - 1];
    if (l && Date.now() - l.t < 8000) { l.grade = g; l.by += '+profe'; TEACH.flash('Último turno → ' + g); }
  }
  function key(e) {
    const inInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA');
    if (e.key === 'Escape') { if (inInput) e.target.blur(); $('#menu').classList.remove('show'); $('#keys').classList.remove('show'); $('#report').classList.remove('show'); return; }
    if (inInput || !S.started) return;
    const k = e.key.toLowerCase();
    if (['1', '2', '3', '4'].includes(k)) { const g = +k; if (!deliver({ type: 'grade', g })) regradeLast(g); else TEACH.flash('Profe: ' + ['', 'perfecto', 'bien', 'casi', 'otra vez'][g]); e.preventDefault(); }
    else if (k === 'h') { if (S.turn) { S.turn.helps++; help(S.turn); TEACH.flash('Ayuda ' + S.turn.hstep); } }
    else if (k === 'e') { if (S.turn && S.turn.T.ladder) { const t = S.turn; t.extend++; t.extendTo = Math.min(4, Math.max(NEED[S.level] + t.extend, 2)); const lad = t.T.ladder; $('#ladder').innerHTML = `<span>next level ↗</span>${esc(fill(lad[t.extendTo - 1] || lad[lad.length - 1]))}`; $('#ladder').classList.add('show'); E.chat('*', rand(['mod say the whole sentence 🙏', 'longer pls 👀', 'full sentence or ban 😤']), { hint: true }); TEACH.flash('¡Más larga! (peldaño ' + t.extendTo + ')'); } }
    else if (k === 'o') { if (S.lastLine) E.say(S.lastLine.who, S.lastLine.text, S.lastLine.es); }
    else if (k === 't') { S.subsES = !S.subsES; $('#caption').classList.toggle('subs', S.subsES); $('#tcard').classList.toggle('es', S.subsES || S.level === 'A1'); TEACH.flash(S.subsES ? 'Traducción ON' : 'Traducción OFF'); }
    else if (k === ' ') { e.preventDefault(); Vox.stop(); skipNow(); }
    else if (k === 'n') { deliver({ type: 'skip' }); TEACH.flash('Turno saltado'); }
    else if (k === 'm') { openMenu(); }
    else if (k === '?' || k === 'k') { $('#keys').classList.toggle('show'); }
    else if (k === 'r') { E.report(); }
  }
  function openMenu() {
    $('#mName').value = S.name; $('#mLevel').value = S.level; $('#mVoice').checked = S.voice; $('#mSubs').checked = S.subsES; $('#mReduced').checked = S.reduced; $('#mSfx').checked = S.sfx;
    $('#mProv').value = Vox.cfg.provider; $('#mKey').value = Vox.cfg.key;
    const vs = Vox.voices(); $('#mJv').innerHTML = vs.map((v, i) => `<option value="${i}" ${LESSON.cast.jules._v === v ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join('') || '<option>— sin voces del sistema —</option>';
    $('#menu').classList.add('show');
  }
  function applyMenu() {
    S.name = ($('#mName').value || 'mod').trim().replace(/\s+/g, '_').slice(0, 20); S.level = $('#mLevel').value; S.voice = $('#mVoice').checked; S.subsES = $('#mSubs').checked; S.reduced = $('#mReduced').checked; S.sfx = $('#mSfx').checked;
    Vox.cfg.provider = $('#mProv').value; Vox.cfg.key = $('#mKey').value; // solo en memoria
    const vs = Vox.voices(); const jv = vs[+$('#mJv').value]; if (jv) LESSON.cast.jules._v = jv;
    document.body.classList.toggle('reduced', S.reduced);
    $('#caption').classList.toggle('subs', S.subsES);
    TEACH.update(null);
  }

  /* ======================================================================
     ESCENARIO: escalado 1280×720 / 720×1280
     ====================================================================== */
  function layout() {
    const ae = document.activeElement, coarse = G.matchMedia && G.matchMedia('(pointer:coarse)').matches;
    if (coarse && ae && /INPUT|SELECT/.test(ae.tagName) && layout.done) return; // teclado del móvil abierto: no recolocar
    const vw = G.innerWidth, vh = G.innerHeight;
    const cs = getComputedStyle($('#safe')), sa = { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
    const aw = Math.max(200, vw - sa.l - sa.r), ah = Math.max(200, vh - sa.t - sa.b);
    const port = ah > aw * 1.05;
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));
    let w, h, compact = false, narrow = false;
    if (port) { narrow = aw < 520; w = narrow ? 600 : 720; h = Math.round(cl(w * ah / aw, w * 1.45, w * 2.25)); }
    else { compact = ah < 620; h = compact ? Math.round(cl(ah / .84, 430, 720)) : 720; w = Math.round(cl(h * aw / ah, h * 1.55, h * 2.3)); }
    const st = $('#stage');
    st.classList.toggle('port', port); st.classList.toggle('land', !port); st.classList.toggle('compact', compact); st.classList.toggle('narrow', narrow);
    st.style.setProperty('--W', w + 'px'); st.style.setProperty('--H', h + 'px');
    const s = Math.min(aw / w, ah / h);
    st.style.left = (sa.l + aw / 2) + 'px'; st.style.top = (sa.t + ah / 2) + 'px';
    st.style.transform = `translate(-50%,-50%) scale(${s})`;
    W.port = port;
    const cam = $('#cam'); W.aspect = cam.offsetWidth / cam.offsetHeight;
    // en vertical la escena se ve por encima del chat: se sube el encuadre para que Jules no quede tapada
    W.viewH = port ? 1 - .46 : 1;
    layout.done = true;
  }

  /* ======================================================================
     ARRANQUE
     ====================================================================== */
  function boot() {
    if (SPEED > 1) gsap.globalTimeline.timeScale(SPEED);
    W.init($('#world'));
    Selfie.build($('#selfie'));
    const th = $('#start .thumb'); const cl = $('#selfieSvg').cloneNode(true); cl.removeAttribute('id'); cl.classList.add('thsvg'); th.insertBefore(cl, th.firstChild);
    layout(); G.addEventListener('resize', layout); G.addEventListener('orientationchange', () => setTimeout(layout, 250));
    if (G.visualViewport) G.visualViewport.addEventListener('resize', layout);
    document.addEventListener('focusout', () => setTimeout(layout, 120));
    document.querySelectorAll('.kgrid span[data-k]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.k; if (k !== 'h' && k !== 'e' && k !== 't' && k !== 'o') $('#keys').classList.remove('show'); key({ key: k, target: document.body, preventDefault() {} }); }));
    hud();
    document.addEventListener('keydown', key);
    $('#composer').addEventListener('submit', e => { e.preventDefault(); const v = $('#inp').value; $('#inp').value = ''; submit(v, 'chat'); });
    $('#mic').addEventListener('click', () => { Sfx.unlock(); Rec.toggle(); });
    if (!Rec.ok) $('#mic').style.display = 'none';
    $('#mSave').addEventListener('click', () => { applyMenu(); $('#menu').classList.remove('show'); });
    $('#mReport').addEventListener('click', () => { applyMenu(); $('#menu').classList.remove('show'); E.report(); });
    $('#mRestart').addEventListener('click', () => location.reload());
    $('#rClose').addEventListener('click', () => $('#report').classList.remove('show'));
    $('#rHTML').addEventListener('click', E.exportHTML);
    $('#rJSON').addEventListener('click', E.exportJSON);
    $('#endReport').addEventListener('click', E.report);
    $('#endAgain').addEventListener('click', () => location.reload());
    $('#keysBtn').addEventListener('click', () => $('#keys').classList.toggle('show'));
    $('#sName').value = 'mod_' + rand(['nova', 'ash', 'kai', 'luz', 'remi', 'sol', 'nico', 'vee']);
    $('#start form').addEventListener('submit', e => { e.preventDefault(); Sfx.unlock(); $('#start').classList.add('gone'); $('#howto').classList.add('show'); });
    $('#howGo').addEventListener('click', () => { $('#howto').classList.remove('show'); start(); });
    casePips();
    renderCard(null);
    if (G.LITE) document.body.classList.add('lite');
    if (G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches) { S.reduced = true; document.body.classList.add('reduced'); }
    // fondo vivo de la pantalla de inicio
    A.loc({ name: 'study', x: 728, cam: { x: 900, z: 1 }, dark: .62 }); A.introSit();
    TEACH.update(null);
    G.__ready = true;
  }
  async function start() {
    S.name = ($('#sName').value || 'mod').trim().replace(/\s+/g, '_').slice(0, 20);
    S.level = $('#sLevel').value; S.voice = $('#sVoice').checked;
    Sfx.unlock(); Sfx.hum(true);
    if (G.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; G.speechSynthesis.speak(u); }
    $('#start').classList.add('gone');
    S.started = true; S.t0 = performance.now();
    setInterval(() => { if (S.finished) return; S.streamSec++; if (S.streamSec % S.drain === 0) E.battery(-1); if (S.streamSec % 45 === 0) { S.clock[1]++; if (S.clock[1] > 59) { S.clock[1] = 0; S.clock[0]++; } } hud(); }, 1000);
    if (S.level === 'A1') { S.subsES = true; }
    await brief();
    ambient();
    await run(LESSON.script);
  }
  G.addEventListener('DOMContentLoaded', boot);
  E.run = run; E.step = step; E.deliver = deliver; E.skipNow = skipNow; E.waiting = () => !!answerQ; E.modelFor = modelFor;
})(window);
