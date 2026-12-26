"use strict";
/* ════════════════════════════════════════════════════════════════
   NÚCLEO DE LA SERIE «LA EXPEDICIÓN DE COCO»
   Es el mismo motor que la clase 1 (Coco, estrellas, Modo profe,
   certificado) generalizado a N actividades. Cada clase aporta:
   N, ACTS, PALABRAS (qué se pinta y de qué color), DISPARA (palabras
   que encienden «que» / «como»), planHTML() y certHTML().
   ════════════════════════════════════════════════════════════════ */
const E = {nombre:'', g:'a', hechas:{}, apoyo:false, profe:false, forzado:false, extra:{}};
const g = (a,o) => E.g === 'a' ? a : o;
const $ = s => document.querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mezcla = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const azar = a => a[Math.floor(Math.random()*a.length)];
const espera = ms => new Promise(r => setTimeout(r, ms));
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* pinta: colorea las palabras de la clase en cualquier frase.
   PALABRAS = { palabra: 'clase-css' o {cls, c} } ; DISPARA = palabras tras las que «que»/«como» se encienden */
function pinta(txt){
  const partes = String(txt).split(/([A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)/);
  let encendido = false;
  return partes.map(w => {
    const l = w.toLowerCase(), p = PALABRAS[l];
    if (p){ if (DISPARA.includes(l)) encendido = true;
      return typeof p === 'string' ? `<span class="${p}">${w}</span>` : `<span class="${p.cls}" style="--c:${p.c}">${w}</span>`; }
    if ((l === 'que' || l === 'como') && encendido){ encendido = false; return `<span class="${l === 'que' ? 'que' : 'como'}">${w}</span>`; }
    if (l === 'del' && encendido) return `<span class="del">${w}</span>`;
    return esc(w);
  }).join('');
}

/* voz */
let VOZ = null;
function elegirVoz(){ const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; VOZ = vs.find(v => /es[-_](MX|US|419|CO|VE|AR)/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)) || null; }
if ('speechSynthesis' in window){ elegirVoz(); speechSynthesis.onvoiceschanged = elegirVoz; }
let SONIDO = true;
function habla(t){
  if (!('speechSynthesis' in window) || !SONIDO) return;
  try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g,' ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}«»]/gu,'').replace(/\s+/g,' '));
    u.lang = VOZ ? VOZ.lang : 'es-MX'; if (VOZ) u.voice = VOZ; u.rate = .9; u.pitch = 1.08; speechSynthesis.speak(u); }catch(e){}
}
/* sonidos */
let AC = null;
function tono(f1, f2, d, tipo, vol, t0){
  if (!SONIDO) return; try{ if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); }catch(e){ return; }
  const o = AC.createOscillator(), gn = AC.createGain(), t = AC.currentTime + (t0||0);
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2 || f1, t + d);
  gn.gain.setValueAtTime(vol || .15, t); gn.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(gn); gn.connect(AC.destination); o.start(t); o.stop(t + d + .02);
}
const sOk = () => { tono(523,523,.1,'triangle'); tono(659,659,.1,'triangle',.15,.09); tono(784,1046,.22,'triangle',.15,.18); };
const sMal = () => tono(220,120,.3,'sawtooth',.08);
const sPop = () => tono(900,300,.1,'square',.07);
const sFanfarria = () => [392,523,659,784,1046].forEach((f,i) => tono(f,f,.2,'triangle',.15,i*.11));

/* Coco (el mismo SVG de la clase 1) */
function cocoSVG(id, sombrero){
  return `<svg class="coco" ${id?`id="${id}"`:''} viewBox="0 0 230 175" aria-label="Coco, el chigüire">
  <ellipse cx="110" cy="166" rx="74" ry="8" fill="rgba(0,0,0,.25)"/>
  <g class="cuerpo">
    <g class="patas" fill="#7A4A26">
      <rect class="pata p1" x="58" y="120" width="17" height="38" rx="8"/><rect class="pata p2" x="82" y="122" width="17" height="36" rx="8"/>
      <rect class="pata p3" x="124" y="122" width="17" height="36" rx="8"/><rect class="pata p4" x="148" y="120" width="17" height="38" rx="8"/>
    </g>
    <ellipse cx="104" cy="106" rx="68" ry="44" fill="var(--piel,#A86B3C)"/>
    <ellipse cx="110" cy="124" rx="52" ry="20" fill="#C08350" opacity=".6"/>
    <rect x="50" y="62" width="46" height="42" rx="13" fill="var(--mochila,#F43F5E)" stroke="#9F1239" stroke-width="3"/>
    <rect x="57" y="78" width="32" height="13" rx="6" fill="#FDA4AF"/>
    <path d="M96 70 Q120 88 112 116" stroke="#9F1239" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="138" y="54" width="72" height="60" rx="27" fill="var(--cabeza,#B5753F)"/>
    <ellipse cx="146" cy="68" rx="9" ry="8" fill="#7A4A26"/>
    <rect x="176" y="70" width="42" height="44" rx="19" fill="#8E5A30"/>
    <ellipse cx="205" cy="81" rx="3.6" ry="2.6" fill="#3B2412"/><ellipse cx="195" cy="81" rx="3.6" ry="2.6" fill="#3B2412"/>
    <path d="M190 102 Q199 109 208 102" stroke="#3B2412" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <g class="ojo"><circle cx="168" cy="76" r="7" fill="#1B1206"/><circle cx="170.5" cy="73.5" r="2.4" fill="#fff"/></g>
    <circle cx="172" cy="95" r="6" fill="#F9A8D4" opacity=".75"/>
    ${sombrero === 'copa' ? `<g class="sombrero"><rect x="146" y="12" width="40" height="38" rx="4" fill="#1F2937"/><rect x="146" y="38" width="40" height="7" fill="#F43F5E"/><ellipse cx="166" cy="51" rx="34" ry="7" fill="#111827"/></g>`
      : `<g class="sombrero"><ellipse cx="166" cy="56" rx="42" ry="8.5" fill="#C9A94F"/><path d="M132 56 Q136 16 166 16 Q196 16 200 56 Z" fill="#E6CC72"/><rect x="133" y="45" width="66" height="9" fill="#7C5E1C"/></g>`}
  </g></svg>`;
}
function cocoAccion(el, cls){
  const s = (typeof el === 'string' ? document.getElementById(el) : el);
  const svg = s && (s.tagName === 'svg' ? s : s.querySelector('svg.coco'));
  if (!svg) return; svg.classList.remove(cls); void svg.getBoundingClientRect(); svg.classList.add(cls); setTimeout(() => svg.classList.remove(cls), 800);
}

/* confeti */
const cv = $('#confeti'), cx = cv.getContext('2d'); let piezas = [];
function confeti(n=120){
  if (REDUCE) return; cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#F43F5E','#FB923C','#FACC15','#4ADE80','#2DD4BF','#38BDF8','#C084FC','#fff'];
  const vacio = !piezas.length;
  for (let i=0;i<n;i++) piezas.push({x:innerWidth/2+(Math.random()-.5)*240, y:innerHeight*.35, vx:(Math.random()-.5)*16, vy:-Math.random()*16-4, r:Math.random()*8+5, c:cols[i%cols.length], a:Math.random()*6, va:(Math.random()-.5)*.4, t:0});
  if (vacio) requestAnimationFrame(paso);
}
function paso(){
  cx.clearRect(0,0,cv.width,cv.height);
  piezas.forEach(p => { p.vy += .45; p.x += p.vx; p.y += p.vy; p.a += p.va; p.t++; cx.save(); cx.translate(p.x,p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); cx.restore(); });
  piezas = piezas.filter(p => p.y < innerHeight + 40 && p.t < 260);
  if (piezas.length) requestAnimationFrame(paso); else cx.clearRect(0,0,cv.width,cv.height);
}
(function(){ const s = $('#selva'), hs = ['🍃','🌿','🍂','🌺','🦋']; for (let i=0;i<14;i++){ const h = document.createElement('span'); h.className = 'hoja'; h.textContent = hs[i%hs.length];
  h.style.left = (Math.random()*100)+'vw'; h.style.animationDuration = (16+Math.random()*18)+'s'; h.style.animationDelay = (-Math.random()*30)+'s'; s.appendChild(h); } })();

/* navegación */
let TIMERS = [], SALIR = null;
function limpiaTimers(){ TIMERS.forEach(t => { clearTimeout(t); clearInterval(t); cancelAnimationFrame(t); }); TIMERS = []; if (SALIR){ SALIR(); SALIR = null; } }
function ver(id){
  $$('.pantalla').forEach(p => p.classList.remove('activa')); $('#'+id).classList.add('activa');
  scrollTo({top:0, behavior: REDUCE ? 'auto' : 'smooth'});
  if ('speechSynthesis' in window) speechSynthesis.cancel(); limpiaTimers();
}
function setGenero(x){ E.g = x; $('#gA').classList.toggle('on', x==='a'); $('#gO').classList.toggle('on', x==='o'); }
function empezar(){ E.nombre = $('#nombre').value.trim() || g('Exploradora','Explorador'); irMenu(); confeti(60); habla(SALUDO()); }
function toggleApoyo(){ E.apoyo = !E.apoyo; document.body.classList.toggle('apoyo', E.apoyo); $('#bApoyo').classList.toggle('on', E.apoyo); }
function toggleProfe(){ E.profe = !E.profe; document.body.classList.toggle('profe', E.profe); $('#bProfe').classList.toggle('on', E.profe); }
function toggleSonido(){ SONIDO = !SONIDO; $('#bSon').textContent = SONIDO ? '🔊' : '🔇'; }
function nEstrellas(){ return Object.keys(E.hechas).length; }
function pintaContador(){ const c = $('#contador'); c.textContent = `⭐ ${nEstrellas()} / ${N}`; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
function estrella(id, msg){
  const nueva = !E.hechas[id]; E.hechas[id] = true; pintaContador(); confeti(); sFanfarria();
  const caja = document.createElement('div'); caja.className = 'fb bien'; caja.style.fontSize = 'clamp(30px,5vw,48px)';
  caja.innerHTML = (nueva ? '⭐ ¡Una estrella más! ' : '⭐ ¡Muy bien! ') + (msg||'');
  $('#p-act').appendChild(caja); caja.scrollIntoView({behavior: REDUCE ? 'auto' : 'smooth', block:'center'});
  habla(nueva ? '¡Una estrella más!' : '¡Muy bien!');
  TIMERS.push(setTimeout(() => { irMenu(); if (nEstrellas() === N && nueva) setTimeout(() => abrirCert(), 900); }, 2600));
}
function prog(i, n){ const t = $('#progTxt'), b = $('#progBar'); if (t) t.textContent = `${i} / ${n}`; if (b) b.style.width = (100*i/n)+'%'; }
function marco(a, cuerpo){
  return `<div class="act-cab" style="--c:${a.c}"><button class="btn sec peq" onclick="irMenu()">⬅ Menú</button>
      <div class="act-tit">${a.emo} ${a.tit}</div><div class="prog"><span id="progTxt">0 / ${a.n}</span><div class="barra"><i id="progBar"></i></div></div></div>
    <div class="nota"><span class="t">Modo profe · ${a.tit} · ${a.min} min</span>${a.nota}</div>${cuerpo}`;
}
function bocadillo(id, es, en, sombrero){ return `<div class="coco-fila"><div class="slot" id="${id}">${cocoSVG(null, sombrero)}</div><div class="burbuja" id="${id}-b">${es}<div class="en">${en||''}</div></div></div>`; }
function dice(id, es, en, hablar=true){ const b = document.getElementById(id+'-b'); if (!b) return; b.innerHTML = es + `<div class="en">${en||''}</div>`; if (hablar) habla(es); }

/* el marcador contra el profe (sistema extra de la serie a partir de la clase 2) */
function marcador(el){
  const m = {a:0, p:0, pinta(){ $(el).innerHTML = `<span class="mc-al">⭐ ${esc(E.nombre || g('Alumna','Alumno'))} <b>${m.a}</b></span><span class="mc-vs">vs</span><span class="mc-pr">🍎 Profe <b>${m.p}</b></span>`; },
    punto(q){ m[q]++; m.pinta(); const s = $(el + (q === 'a' ? ' .mc-al' : ' .mc-pr')); if (s) s.animate([{transform:'scale(1.4)'},{transform:'scale(1)'}], {duration:400}); }};
  m.pinta(); return m;
}

/* menú, plan y certificado */
function irMenu(){
  ver('p-menu');
  const n = nEstrellas();
  $('#bMenu').innerHTML = (n === 0 ? MENU_HOLA() : n < N ? `¡Llevas ${n} estrella${n>1?'s':''}! ¿Qué hacemos ahora?` : '¡Lo tienes todo! Abre tu certificado. 🏅') +
    `<div class="en">${n === 0 ? 'Pick a game.' : n < N ? `You have ${n} star${n>1?'s':''}!` : 'Open your certificate!'}</div>`;
  $('#rejilla').innerHTML = ACTS.map((a,i) => `<button class="tarjeta ${E.hechas[a.id]?'hecha':''}" style="--c:${a.c};animation-delay:${i*.04}s" onclick="abrir('${a.id}')">
      <span class="min">${a.min} min</span><span class="tem">${a.emo}</span><h3>${i+1}. ${a.tit}</h3><p>${a.desc}</p><p class="en">${a.en}</p></button>`).join('') +
    `<button class="tarjeta cert ${n<N && !E.forzado?'cerrada':''}" onclick="abrirCert()"><span class="tem">🏅</span><h3>Certificado</h3><p>${n<N && !E.forzado ? `Consigue las ${N} estrellas (${n}/${N})` : '¡Ábrelo!'}</p></button>
     <button class="tarjeta extra" onclick="abrirPlan()"><span class="tem">📋</span><h3>Plan de clase</h3><p>Para el profe: minutos y objetivo</p></button>`;
}
function abrir(id){ const a = ACTS.find(x => x.id === id); if (!a) return; ver('p-act'); a.init($('#p-act'), a); }
function abrirPlan(){ ver('p-plan'); $('#planCaja').innerHTML = planHTML(); }
function abrirCert(forzar){
  if (forzar) E.forzado = true;
  const n = nEstrellas();
  if (n < N && !E.forzado){ irMenu(); $('#bMenu').innerHTML = `¡Todavía no! Te faltan ${N-n} estrella${N-n>1?'s':''}. 🔒<div class="en">Not yet!</div>`; habla('¡Todavía no!'); return; }
  ver('p-cert'); confeti(160); sFanfarria(); $('#certCaja').innerHTML = certHTML();
}
