/* ===== src/world.js =====
   El mundo del stream: escenarios SVG, luz (máscara de oscuridad), cámara, Jules y Ravi,
   y la biblioteca de ACCIONES animadas (éxitos, fallos y gags). Todo devuelve promesas.
*/
(function (G) {
  const NS = 'http://www.w3.org/2000/svg';
  const gsap = G.gsap;
  const RM = () => G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches || (G.S && G.S.reduced);
  const FLOOR = 760;
  const W = { FLOOR, w: 1600, p: {}, loc: null, aspect: 1.25, port: false };
  let svg, Lbg, Lprops, Lact, Lfg, Lfx, holes, tints, darkRect, defs;
  const camS = { x: 800, y: 450, z: 1 }, drift = { t: 0 }, shakeS = { a: 0 };

  function el(tag, a, p) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  const play = tl => new Promise(res => { if (RM()) tl.timeScale(1.35); tl.eventCallback('onComplete', res); tl.play(); });
  const wait = s => new Promise(r => setTimeout(r, s * 1000 / (G.SPEED || 1)));
  W.el = el; W.play = play; W.wait = wait;

  /* ---------- semilla para libros ---------- */
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const BOOK = ['#5b3a4a', '#2f4a5c', '#4d5a3a', '#6b4b2a', '#3c3a5e', '#7a2f3a', '#2c5450', '#5e4f2c', '#433a52'];

  /* ---------- piezas de escenario (strings SVG) ---------- */
  function base(w, o) {
    o = o || {};
    let s = `<rect x="-600" y="-700" width="${w + 1200}" height="${FLOOR + 700}" fill="url(#wallG)"/>`;
    s += `<rect x="-600" y="${FLOOR}" width="${w + 1200}" height="900" fill="${o.floor || '#14161d'}"/>`;
    for (let i = -8; i < w / 80 + 10; i++) s += `<line x1="${i * 120}" y1="${FLOOR}" x2="${i * 190 - 500}" y2="${FLOOR + 600}" stroke="#1d2029" stroke-width="2"/>`;
    s += `<rect x="-600" y="${FLOOR - 22}" width="${w + 1200}" height="22" fill="#20232d"/>`;
    s += `<rect x="-600" y="${FLOOR - 2}" width="${w + 1200}" height="3" fill="#2c303c"/>`;
    for (let x = 140; x < w; x += 360) s += `<rect class="fluo" x="${x}" y="40" width="200" height="14" rx="4" fill="#2a2e38"/>`;
    return s;
  }
  function shelf(x, w, h, y0) {
    y0 = y0 == null ? FLOOR : y0;
    let s = `<g><rect x="${x}" y="${y0 - h}" width="${w}" height="${h}" fill="#2a211c"/><rect x="${x - 6}" y="${y0 - h - 10}" width="${w + 12}" height="14" fill="#3a2d25"/>`;
    const rows = Math.floor((h - 20) / 78);
    for (let r = 0; r < rows; r++) {
      const y = y0 - h + 14 + r * 78; let bx = x + 10;
      s += `<rect x="${x}" y="${y}" width="${w}" height="70" fill="#1a1411"/>`;
      while (bx < x + w - 16) {
        const bw = 10 + Math.floor(rnd() * 12), bh = 44 + Math.floor(rnd() * 22), lean = rnd() < .06;
        s += `<rect x="${bx}" y="${y + 66 - bh}" width="${bw}" height="${bh}" fill="${BOOK[Math.floor(rnd() * BOOK.length)]}" ${lean ? `transform="rotate(8 ${bx} ${y + 66})"` : ''}/>`;
        if (rnd() < .5) s += `<rect x="${bx + 2}" y="${y + 70 - bh}" width="${bw - 4}" height="3" fill="#000" opacity=".25"/>`;
        bx += bw + 2 + (lean ? 6 : 0);
      }
      s += `<rect x="${x}" y="${y + 66}" width="${w}" height="10" fill="#3a2d25"/>`;
    }
    return s + `<rect x="${x}" y="${y0 - 6}" width="${w}" height="6" fill="#120e0c"/></g>`;
  }
  function win(x, y, w, h) {
    return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#moonG)"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#2b3142" stroke-width="10"/>
      <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#2b3142" stroke-width="7"/>
      <line x1="${x}" y1="${y + h * .45}" x2="${x + w}" y2="${y + h * .45}" stroke="#2b3142" stroke-width="7"/>
      <circle cx="${x + w * .72}" cy="${y + h * .22}" r="${w * .09}" fill="#dfe6f5" opacity=".8"/></g>`;
  }
  function exitSign(x, y) {
    return `<g><rect x="${x}" y="${y}" width="90" height="34" rx="4" fill="#0f2a1a" stroke="#2bdc7b" stroke-width="2"/>
      <text x="${x + 45}" y="${y + 24}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="20" fill="#3dff96">EXIT</text></g>`;
  }
  function sign(x, y, w, h, lines, o) {
    o = o || {};
    let s = `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${o.bg || '#ffb224'}"/>`;
    lines.forEach((l, i) => { s += `<text x="${x + w / 2}" y="${y + (o.top || 30) + i * (o.lh || 28)}" text-anchor="middle" font-family="Inter,Arial" font-weight="${l[1] || 700}" font-size="${l[2] || 20}" fill="${o.fg || '#1a1205'}">${l[0]}</text>`; });
    return s + '</g>';
  }
  /* puerta de cristal con bisagra a la derecha: el panel escala en X desde la bisagra */
  function glassDoor(id, x, w, label) {
    w = w || 170;
    return `<g id="${id}">
      <rect x="${x - 10}" y="${FLOOR - 400}" width="${w + 20}" height="400" fill="#0c0e13"/>
      <rect class="beyond" x="${x}" y="${FLOOR - 390}" width="${w}" height="390" fill="#141824"/>
      <g class="panel" transform="translate(${x + w} 0) scale(1 1)">
        <rect x="${-w}" y="${FLOOR - 390}" width="${w}" height="390" fill="#2a3446" opacity=".55" stroke="#7d8aa3" stroke-width="5"/>
        <path d="M${-w + 20},${FLOOR - 370} l50,0 l-50,90 z" fill="#fff" opacity=".08"/>
        ${label ? `<rect x="${-w + 16}" y="${FLOOR - 200}" width="76" height="30" rx="3" fill="#e9edf5"/><text x="${-w + 54}" y="${FLOOR - 178}" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="19" fill="#151821">${label}</text>` : ''}
        <rect x="${-w + 12}" y="${FLOOR - 230}" width="8" height="70" rx="3" fill="#aab3c4"/>
      </g>
      <rect x="${x - 12}" y="${FLOOR - 410}" width="${w + 24}" height="14" fill="#2d3240"/></g>`;
  }

  /* ---------- escenarios ---------- */
  const LOC = {};
  LOC.study = () => {
    seed = 11;
    let s = base(1600);
    s += win(560, 120, 200, 380) + win(840, 120, 200, 380);
    s += shelf(40, 300, 520) + shelf(1360, 220, 520);
    s += `<rect id="noteShelf" x="282" y="420" width="34" height="34" fill="#ffb224" transform="rotate(-6 299 437)" opacity="0"/>`;
    s += `<g id="book"><rect x="246" y="368" width="20" height="62" fill="#7a2f3a"/><rect x="249" y="372" width="14" height="3" fill="#000" opacity=".3"/></g>`;
    s += exitSign(1180, 140);
    // silueta que cruza (al fondo, entre ventanas)
    s += `<g id="shadowFig" opacity="0" transform="translate(-200 0)"></g>`;
    W.p.svg = s;
    const T = FLOOR - 160;
    s += `<g id="chair"><rect x="676" y="${FLOOR - 250}" width="12" height="180" rx="4" fill="#2b2f3b"/><rect x="672" y="${FLOOR - 96}" width="96" height="14" rx="4" fill="#3d4352"/><rect x="684" y="${FLOOR - 82}" width="8" height="82" fill="#2b2f3b"/><rect x="748" y="${FLOOR - 82}" width="8" height="82" fill="#2b2f3b"/></g>`;
    W.p.svg = s;
    W.p.fg = `<g id="table"><rect x="800" y="${T}" width="520" height="20" rx="4" fill="#4a3529"/>
      <rect x="826" y="${T + 20}" width="18" height="140" fill="#33251d"/><rect x="1280" y="${T + 20}" width="18" height="140" fill="#33251d"/>
      <g id="laptop"><path d="M850,${T} l130,0 l12,-6 l-150,0 z" fill="#555c6b"/><path d="M990,${T - 6} l14,-96 l10,0 l-14,96 z" fill="#3b404c"/>
      <path id="screen" d="M992,${T - 10} l12,-84 l6,0 l-12,84 z" fill="#9ec5ff" opacity=".9"/></g>
      <rect x="1120" y="${T - 34}" width="70" height="34" fill="#3c3a5e"/><rect x="1126" y="${T - 50}" width="58" height="16" fill="#6b4b2a"/>
      <g id="lamp"><path id="lampCone" d="M1068,${T - 96} L1010,${T} L1210,${T} L1108,${T - 96} Z" fill="#ffd9a0" opacity="0"/><rect x="1146" y="${T - 8}" width="46" height="8" rx="3" fill="#2b2f3b"/><path d="M1168,${T - 8} L1150,${T - 70} L1092,${T - 104}" fill="none" stroke="#3d4352" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path id="lampShade" d="M1062,${T - 112} l52,0 l10,26 l-72,0 z" fill="#3d4352"/><ellipse id="lampBulb" cx="1088" cy="${T - 86}" rx="22" ry="5" fill="#59606e"/></g>
      <g id="mug"><rect x="1220" y="${T - 38}" width="30" height="38" rx="5" fill="#d9d4cc"/><path d="M1250,${T - 28} q14,0 14,12 q0,10 -14,10" fill="none" stroke="#d9d4cc" stroke-width="5"/></g></g>`;
    return { w: 1600 };
  };
  LOC.lobby = () => {
    seed = 23;
    let s = base(2000);
    s += glassDoor('doorA', 330, 170, 'PUSH');
    s += win(620, 140, 180, 300);
    s += `<rect x="1520" y="200" width="300" height="70" fill="#141824" stroke="#2d3240" stroke-width="4"/>`;
    s += `<text x="1670" y="246" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="30" fill="#7d8aa3" letter-spacing="4">SECURITY</text>`;
    s += glassDoor('doorB', 1590, 170, 'PUSH');
    s += sign(1300, 330, 210, 110, [['IN AN EMERGENCY', 800, 18], ['CALL 4400', 900, 34], ['from any red phone', 600, 15]], { top: 32, lh: 34 });
    s += exitSign(120, 150);
    W.p.svg = s;
    W.p.fg = `<g id="desk"><rect x="880" y="${FLOOR - 230}" width="420" height="230" fill="#2b2f3b"/><rect x="866" y="${FLOOR - 244}" width="448" height="20" fill="#3d4352"/>
      <rect x="900" y="${FLOOR - 200}" width="380" height="6" fill="#20232d"/><text x="1090" y="${FLOOR - 120}" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="22" fill="#4d5466" letter-spacing="6">FRONT DESK</text>
      <g id="key" transform="translate(1000 ${FLOOR - 250})"><circle cx="0" cy="0" r="40" fill="#ffb224" opacity=".18" class="glow"/><circle cx="0" cy="-2" r="9" fill="none" stroke="#ffb224" stroke-width="5"/><rect x="7" y="-4" width="26" height="5" fill="#ffb224"/><rect x="24" y="0" width="4" height="8" fill="#ffb224"/></g></g>`;
    return { w: 2000 };
  };
  LOC.office = () => {
    seed = 31;
    let s = base(1600, { floor: '#15171c' });
    s += glassDoor('doorO', 60, 160, '');
    // monitores 3x2
    s += `<rect x="470" y="170" width="640" height="300" rx="6" fill="#0b0d12"/>`;
    for (let i = 0; i < 6; i++) { const mx = 480 + (i % 3) * 212, my = 180 + Math.floor(i / 3) * 145; s += `<rect id="mon${i}" x="${mx}" y="${my}" width="200" height="135" fill="#05070a" stroke="#2d3240" stroke-width="4"/>`; }
    for (let i = 0; i < 4; i++) { const lx = 1150 + i * 105; s += `<g><rect x="${lx}" y="${FLOOR - 400}" width="100" height="400" fill="#2a3040" stroke="#1c202b" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<rect x="${lx + 28}" y="${FLOOR - 380 + k * 9}" width="44" height="4" fill="#1c202b"/>`).join('')}<text x="${lx + 50}" y="${FLOOR - 300}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="26" fill="${i === 1 ? '#ffb224' : '#4d5466'}">${5 + i + (i > 0 ? 1 : 0)}</text></g>`; }
    s += `<g id="locker7"><rect x="1257" y="${FLOOR - 398}" width="96" height="396" fill="#ffb224" opacity=".85"/><rect x="1257" y="${FLOOR - 398}" width="96" height="396" fill="url(#glowR)"/>
      <g id="pbank"><rect x="1275" y="${FLOOR - 220}" width="60" height="34" rx="6" fill="#1f2430"/><rect x="1283" y="${FLOOR - 210}" width="22" height="6" rx="2" fill="#3dff96"/></g>
      <g class="door" transform="translate(1255 0) scale(1 1)"><rect x="0" y="${FLOOR - 400}" width="100" height="400" fill="#2a3040" stroke="#1c202b" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<rect x="28" y="${FLOOR - 380 + k * 9}" width="44" height="4" fill="#1c202b"/>`).join('')}<text class="num" x="50" y="${FLOOR - 300}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="26" fill="#ffb224">7</text><circle cx="16" cy="${FLOOR - 200}" r="7" fill="#8a93a6"/></g></g>`;
    W.p.svg = s;
    W.p.fg = `<g id="odesk"><rect x="440" y="${FLOOR - 250}" width="700" height="22" fill="#3d4352"/><rect x="460" y="${FLOOR - 228}" width="18" height="228" fill="#2b2f3b"/><rect x="1100" y="${FLOOR - 228}" width="18" height="228" fill="#2b2f3b"/>
      <rect x="960" y="${FLOOR - 228}" width="140" height="150" fill="#2b2f3b"/><rect x="560" y="${FLOOR - 270}" width="120" height="20" rx="4" fill="#1f2430"/>
      <rect x="760" y="${FLOOR - 292}" width="70" height="42" rx="4" fill="#20232d"/><text x="795" y="${FLOOR - 264}" text-anchor="middle" font-size="18" fill="#3d4352" font-family="Inter">⏻</text></g>`;
    return { w: 1600 };
  };
  LOC.hall = () => {
    seed = 41;
    let s = base(2200);
    s += shelf(80, 260, 420);
    s += `<rect x="760" y="${FLOOR - 400}" width="300" height="400" fill="#0c0e13"/><rect x="750" y="${FLOOR - 412}" width="320" height="16" fill="#2d3240"/>`;
    s += `<circle id="lampA" cx="910" cy="${FLOOR - 432}" r="12" fill="#ffb224" opacity=".2"/>`;
    s += `<g clip-path="url(#clipA)"><g id="shutA" transform="translate(0 -400)"><rect x="760" y="${FLOOR - 400}" width="300" height="400" fill="#3a3f4c"/>${Array.from({ length: 13 }, (_, i) => `<rect x="760" y="${FLOOR - 400 + i * 30}" width="300" height="4" fill="#262a34"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<path d="M${760 + i * 32},${FLOOR - 14} l18,0 l-12,14 l-18,0 z" fill="#ffb224"/>`).join('')}</g></g>`;
    s += sign(1180, 300, 150, 60, [['DOORS LOCK', 800, 16], ['AT 02:30', 900, 20]], { top: 26, lh: 24, bg: '#ff3b4a', fg: '#fff' });
    s += `<g id="cart"></g>`;
    s += glassDoor('doorS', 1960, 170, 'PUSH');
    s += `<text x="2045" y="${FLOOR - 420}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="20" fill="#7d8aa3">STAIRS ▾</text>`;
    s += exitSign(1990, 200);
    W.p.svg = s;
    W.p.fg = `<g id="cartFg" transform="translate(1440 0)"><rect x="0" y="${FLOOR - 190}" width="200" height="150" rx="6" fill="#3a4152"/><rect x="10" y="${FLOOR - 230}" width="180" height="44" fill="#2a211c"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${16 + i * 24}" y="${FLOOR - 286 + (i % 3) * 6}" width="18" height="${56 - (i % 3) * 6}" fill="${BOOK[i]}"/>`).join('')}
      <circle cx="30" cy="${FLOOR - 22}" r="18" fill="#1a1c22"/><circle cx="170" cy="${FLOOR - 22}" r="18" fill="#1a1c22"/></g>`;
    return { w: 2200 };
  };
  LOC.stairs = () => {
    let s = `<rect x="-600" y="-700" width="2800" height="2200" fill="#0d0f14"/>`;
    for (let i = 0; i < 12; i++) s += `<rect x="${200 + i * 100}" y="${300 + i * 46}" width="1600" height="46" fill="${i % 2 ? '#191c24' : '#1d2029'}"/><rect x="${200 + i * 100}" y="${300 + i * 46}" width="100" height="4" fill="#ffb224" opacity=".5"/>`;
    s += `<path d="M150,250 L1400,${300 + 12 * 46 - 60}" stroke="#4d5466" stroke-width="8"/>`;
    s += `<text x="300" y="200" font-family="Inter,Arial" font-weight="900" font-size="80" fill="#1d2029">B</text>`;
    W.p.svg = s; W.p.fg = '';
    return { w: 1600, floor: 'stairs' };
  };
  LOC.basement = () => {
    seed = 53;
    const shutter = (id, x, w) => `<rect x="${x}" y="${FLOOR - 400}" width="${w}" height="400" fill="#0c0e13"/><rect x="${x - 10}" y="${FLOOR - 412}" width="${w + 20}" height="16" fill="#2d3240"/>
      <circle id="lamp${id}" cx="${x + w / 2}" cy="${FLOOR - 432}" r="12" fill="#ffb224" opacity=".2"/>
      <g clip-path="url(#clip${id})"><g id="shut${id}" transform="translate(0 -400)"><rect x="${x}" y="${FLOOR - 400}" width="${w}" height="400" fill="#3a3f4c"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${x}" y="${FLOOR - 400 + i * 30}" width="${w}" height="4" fill="#262a34"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M${x + i * 30},${FLOOR - 14} l18,0 l-12,14 l-18,0 z" fill="#ffb224"/>`).join('')}</g></g>`;
    let s = base(2750, { floor: '#121419' });
    s += glassDoor('doorST', 40, 160, '');
    s += `<text x="120" y="${FLOOR - 420}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="20" fill="#7d8aa3">STAIRS ▴</text>`;
    s += shutter('B', 600, 260);
    s += `<g id="card" transform="translate(1100 ${FLOOR - 6})"><circle r="34" cy="-4" fill="#ffb224" opacity=".14" class="glow"/><rect x="-26" y="-6" width="52" height="10" rx="2" fill="#e9edf5" transform="skewX(-30)"/><rect x="-18" y="-5" width="14" height="7" fill="#3d7bff" transform="skewX(-30)"/></g>`;
    s += `<g id="archDoor"><rect x="1400" y="${FLOOR - 410}" width="190" height="410" fill="#0c0e13"/><g class="panel" transform="translate(1590 0) scale(1 1)"><rect x="-190" y="${FLOOR - 400}" width="190" height="400" fill="#3a3326" stroke="#5a4e3a" stroke-width="5"/><rect x="-150" y="${FLOOR - 360}" width="110" height="120" fill="#141824" stroke="#5a4e3a" stroke-width="4"/></g>
      <text x="1495" y="${FLOOR - 430}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="22" fill="#7d8aa3" letter-spacing="3">ARCHIVE</text>
      <g id="reader"><rect x="1612" y="${FLOOR - 250}" width="44" height="66" rx="6" fill="#1f2430" stroke="#4d5466" stroke-width="2"/><circle id="readerLed" cx="1634" cy="${FLOOR - 236}" r="5" fill="#ff3b4a"/><text x="1634" y="${FLOOR - 200}" text-anchor="middle" font-family="Inter" font-size="9" fill="#9aa3b5">TAP CARD</text></g></g>`;
    s += shutter('C', 1900, 260);
    s += `<g id="redPhone"><rect x="2300" y="420" width="70" height="110" rx="8" fill="#a3222c"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${2316 + (i % 3) * 14}" y="${470 + Math.floor(i / 3) * 14}" width="9" height="9" rx="2" fill="#5a0f15"/>`).join('')}
      <rect id="receiver" x="2282" y="428" width="18" height="74" rx="7" fill="#d23440"/><path d="M2291,502 q-10,30 6,50 q14,20 2,40" fill="none" stroke="#5a0f15" stroke-width="4"/></g>`;
    s += sign(2240, 300, 190, 96, [['IN AN EMERGENCY', 800, 16], ['CALL 4400', 900, 30]], { top: 34, lh: 36 });
    s += glassDoor('doorE', 2520, 170, '');
    s += `<text x="2605" y="${FLOOR - 420}" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="20" fill="#7d8aa3">STAIRS ▴</text>`;
    s += exitSign(2560, 180);
    W.p.svg = s; W.p.fg = '';
    return { w: 2750 };
  };
  LOC.archive = () => {
    seed = 67;
    let s = base(1700, { floor: '#131418' });
    // cristal de la puerta con el pasillo y el teléfono al fondo
    s += `<rect x="90" y="${FLOOR - 410}" width="220" height="410" fill="#0c0e13"/><rect x="120" y="${FLOOR - 370}" width="160" height="170" fill="#1a1f2b" stroke="#5a4e3a" stroke-width="6"/>
      <g id="farPhone" opacity=".9"><rect x="176" y="${FLOOR - 330}" width="20" height="30" rx="3" fill="#a3222c"/><rect x="156" y="${FLOOR - 362}" width="64" height="26" rx="2" fill="#ffb224"/><text x="188" y="${FLOOR - 344}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="11" fill="#1a1205">CALL 4400</text></g>`;
    s += shelf(420, 260, 560) + shelf(1300, 300, 560);
    s += `<g id="raviSpot"></g>`;
    W.p.svg = s;
    W.p.fg = shelf(840, 340, 250);
    return { w: 1700 };
  };

  /* ---------- montaje ---------- */
  W.init = function (svgEl) {
    svg = svgEl;
    defs = el('defs', {}, svg);
    defs.innerHTML = `
      <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151821"/><stop offset=".7" stop-color="#1b1f2a"/><stop offset="1" stop-color="#20242f"/></linearGradient>
      <linearGradient id="moonG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a5e"/><stop offset="1" stop-color="#121a2c"/></linearGradient>
      <radialGradient id="glowR"><stop offset="0" stop-color="#fff6dd" stop-opacity=".95"/><stop offset="1" stop-color="#ffb224" stop-opacity="0"/></radialGradient>
      <radialGradient id="holeG"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <filter id="castF" x="-60%" y="-60%" width="220%" height="220%"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .38 0"/><feGaussianBlur stdDeviation="2.4"/></filter>
      <radialGradient id="tintF"><stop offset="0" stop-color="#d9ffe8" stop-opacity=".22"/><stop offset="1" stop-color="#b6ffcf" stop-opacity="0"/></radialGradient>
      <radialGradient id="tintR"><stop offset="0" stop-color="#ff3b4a" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b4a" stop-opacity="0"/></radialGradient>
      <radialGradient id="tintA"><stop offset="0" stop-color="#ffb224" stop-opacity=".45"/><stop offset="1" stop-color="#ffb224" stop-opacity="0"/></radialGradient>
      <linearGradient id="beamG" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff2c9" stop-opacity=".7"/><stop offset="1" stop-color="#fff2c9" stop-opacity="0"/></linearGradient>
      <clipPath id="clipA"><rect x="760" y="${FLOOR - 400}" width="300" height="400"/></clipPath>
      <clipPath id="clipB"><rect x="600" y="${FLOOR - 400}" width="260" height="400"/></clipPath>
      <clipPath id="clipC"><rect x="1900" y="${FLOOR - 400}" width="260" height="400"/></clipPath>
      <mask id="lightM" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="7000" height="5000"><rect x="-2000" y="-2000" width="7000" height="5000" fill="#fff"/><g id="holes"></g></mask>`;
    Lbg = el('g', { id: 'Lbg' }, svg);
    Lprops = el('g', { id: 'Lprops' }, svg);
    Lact = el('g', { id: 'Lact' }, svg);
    Lfg = el('g', { id: 'Lfg' }, svg);
    darkRect = el('rect', { x: -2000, y: -2000, width: 7000, height: 5000, fill: '#020306', opacity: 0, mask: 'url(#lightM)' }, svg);
    tints = el('g', { id: 'tints', style: G.LITE ? 'opacity:.55' : 'mix-blend-mode:screen' }, svg);
    Lfx = el('g', { id: 'Lfx' }, svg);
    holes = defs.querySelector('#holes');
    W.jules = Rig.build({ kind: 'jules', headphones: true, ground: FLOOR });
    W.ravi = Rig.build({ kind: 'ravi', backpack: true, glasses: true, ground: FLOOR });
    W.jules.alive(true); W.ravi.alive(true);
    W.shadow = Rig.build({ kind: 'ravi', backpack: true, ground: FLOOR, colors: { skin: '#07080b', skinD: '#07080b', hair: '#07080b', top: '#0a0b10', topD: '#07080b', pants: '#0a0b10', pantsD: '#07080b', shoe: '#0a0b10', shoeD: '#07080b', line: '#07080b', pack: '#07080b' } });
    // móvil en la mano de Jules
    W.phone = el('g', { opacity: 0 }, W.jules.hand.R);
    el('rect', { x: -8, y: -6, width: 16, height: 28, rx: 3, fill: '#16181f', stroke: '#9b8cff', 'stroke-width': 1.5 }, W.phone);
    W.phoneLed = el('circle', { cx: 0, cy: 18, r: 3, fill: '#eaffef', opacity: 0 }, W.phone);
    W.handProp = el('g', {}, W.jules.hand.R);
    // robot
    W.robot = el('g', { id: 'robot', opacity: 0 });
    W.robot.innerHTML = `<g class="body"><rect x="-70" y="-120" width="140" height="96" rx="26" fill="#d9dde6"/><rect x="-70" y="-60" width="140" height="18" fill="#b9bfcc"/>
      <rect x="-44" y="-104" width="88" height="34" rx="10" fill="#14161d"/><text class="face" x="0" y="-81" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="16" fill="#ff3b4a">◉ ◉</text>
      <circle cx="-44" cy="-20" r="16" fill="#1a1c22"/><circle cx="44" cy="-20" r="16" fill="#1a1c22"/>
      <rect x="-10" y="-150" width="20" height="30" fill="#9aa1b0"/><circle class="siren" cx="0" cy="-156" r="14" fill="#ff3b4a"/></g>
      <path class="rbeam" d="M-60,-90 L-520,-260 L-520,40 Z" fill="url(#beamG)" opacity=".0"/>`;
    W.camLoop();
  };

  /* bucles infinitos de la escena: se paran al cambiar de sitio (antes seguían calculándose sin verse) */
  W.loops = [];
  W.loop = t => { W.loops.push(t); return t; };
  W.killLoops = () => { W.loops.forEach(t => { try { t.kill(); } catch (e) {} }); W.loops = []; };
  W.setLoc = function (name) {
    W.killLoops();
    [Lbg, Lprops, Lfg, Lfx, holes, tints].forEach(L => gsap.killTweensOf(L.querySelectorAll('*')));
    W.p = {};
    Lbg.innerHTML = ''; Lprops.innerHTML = ''; Lfg.innerHTML = ''; holes.innerHTML = ''; tints.innerHTML = ''; Lfx.innerHTML = '';
    while (Lact.firstChild) Lact.removeChild(Lact.firstChild);
    const info = LOC[name]();
    Lbg.innerHTML = W.p.svg; Lfg.innerHTML = W.p.fg || '';
    W.w = info.w; W.loc = name;
    Lact.appendChild(W.jules.el);
    W.lights = {};
    // motas de polvo: viven bajo la oscuridad, así solo se ven donde da la luz
    if (!G.LITE) { let d = '<g class="motes">'; for (let i = 0; i < 34; i++) d += `<circle class="mote" cx="${(Math.random() * info.w).toFixed(0)}" cy="${(140 + Math.random() * (FLOOR - 190)).toFixed(0)}" r="${(.8 + Math.random() * 1.5).toFixed(1)}" fill="#fff" opacity="${(.18 + Math.random() * .3).toFixed(2)}" style="--d:${(7 + Math.random() * 9).toFixed(1)}s;--mx:${(Math.random() * 60 - 30).toFixed(0)}px;--my:${(-20 - Math.random() * 50).toFixed(0)}px;animation-delay:-${(Math.random() * 9).toFixed(1)}s"/>`; Lfg.insertAdjacentHTML('beforeend', d + '</g>'); }
    if (name === 'study') { const sf = svg.querySelector('#shadowFig'); sf.appendChild(W.shadow.el); W.shadow.set({ x: 0, face: 1 }); }
    return info;
  };
  W.q = sel => svg.querySelector(sel);
  /* partículas: polvo (bajo la oscuridad), chispas/estrellas y texto flotante (encima) */
  W.puff = function (x, y, o) {
    o = o || {}; const n = o.n || 7, host = o.top ? Lfx : Lfg;
    for (let i = 0; i < n; i++) {
      const c = el('circle', { cx: x, cy: y, r: (o.r || 5) * (.5 + Math.random()), fill: o.color || '#b9bcc6', opacity: o.op || .55 }, host);
      const a = (o.dir != null ? o.dir : -90) + (Math.random() - .5) * (o.spread || 150), d = (o.dist || 46) * (.4 + Math.random() * .8);
      gsap.to(c, { attr: { cx: x + Math.cos(a * Math.PI / 180) * d, cy: y + Math.sin(a * Math.PI / 180) * d * (o.flat ? .35 : 1), r: (o.r || 5) * (o.grow || 2.2), opacity: 0 }, duration: (o.dur || .7) * (.7 + Math.random() * .6), ease: 'power2.out', onComplete: () => c.remove() });
    }
  };
  W.floatText = function (x, y, txt, o) {
    o = o || {}; const t = el('text', { x, y, 'font-size': o.size || 34, 'font-family': 'system-ui,sans-serif', 'font-weight': 800, fill: o.color || '#fff', 'text-anchor': 'middle', opacity: 0 }, Lfx); t.textContent = txt;
    gsap.timeline({ onComplete: () => t.remove() }).to(t, { attr: { opacity: 1 }, duration: .2 }).to(t, { attr: { y: y - (o.rise || 70), x: x + (o.dx || 20) }, duration: o.dur || 1.3, ease: 'sine.out' }, 0).to(t, { attr: { opacity: 0 }, duration: .35 }, (o.dur || 1.3) - .35);
  };
  W.addActor = function (r) { Lact.appendChild(r.el || r); };
  W.addFx = function (node) { Lfx.appendChild(node); };
  W.addRobot = function () { Lfg.appendChild(W.robot); };

  /* ---------- luz ---------- */
  W.dark = function (v, dur) { return gsap.to(darkRect, { attr: { opacity: v }, duration: dur == null ? .4 : dur }); };
  W.darkNow = () => +darkRect.getAttribute('opacity');
  /* agujero de luz: id, x, y, r, intensidad 0-1 y tinte opcional (f: linterna, r: rojo, a: ámbar) */
  W.light = function (id, o, dur) {
    let L = W.lights[id];
    if (!L && o.x == null) return gsap.timeline();
    if (!L) {
      const h = el('circle', { cx: o.x, cy: o.y, r: 0, fill: 'url(#holeG)', opacity: 0 }, holes);
      const t = o.tint ? el('circle', { cx: o.x, cy: o.y, r: 0, fill: `url(#tint${o.tint})`, opacity: 0 }, tints) : null;
      L = W.lights[id] = { h, t };
    }
    const a = {}; if (o.x != null) a.cx = o.x; if (o.y != null) a.cy = o.y; if (o.r != null) a.r = o.r;
    const op = o.i == null ? 1 : o.i;
    const tl = gsap.timeline();
    tl.to(L.h, { attr: Object.assign({ opacity: op }, a), duration: dur == null ? .3 : dur, ease: 'power2.out' }, 0);
    if (L.t) tl.to(L.t, { attr: Object.assign({ opacity: op }, a, o.r ? { r: o.r * 1.1 } : {}), duration: dur == null ? .3 : dur }, 0);
    return tl;
  };
  /* linterna que sigue a Jules */
  let follow = null;
  W.flash = function (on, r) {
    if (on) { W.light('flash', { x: W.jules.st.x, y: FLOOR - 200, r: r || 420, i: 1, tint: 'F' }, .12); follow = 'flash'; }
    else { W.light('flash', { i: 0 }, .12); follow = null; }
  };

  /* ---------- cámara ---------- */
  const camT = { x: 800, y: 450, z: 1 };
  W.camTo = function (o, dur) {
    o = o || {};
    return gsap.to(camT, { x: o.x != null ? o.x : camT.x, y: o.y != null ? o.y : camT.y, z: o.z != null ? o.z : camT.z, duration: dur == null ? .8 : dur, ease: o.ease || 'power2.inOut' });
  };
  W.camSet = function (o) { Object.assign(camT, o); };
  W.cam = camT;
  W.shake = function (a) { if (!RM()) shakeS.a = Math.max(shakeS.a, a || 14); };
  W.camLoop = function () {
    let last = performance.now();
    const tick = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; drift.t += dt;
      const H0 = W.port ? 1200 : 900;
      const h = H0 / camT.z, w = h * W.aspect;
      let cx = camT.x, cy = camT.y + (W.port ? h * (W.portShift == null ? .2 : W.portShift) : 0); // en vertical el chat tapa la mitad de abajo: se sube la escena
      if (W.w > w) cx = Math.max(w / 2 - 60, Math.min(W.w - w / 2 + 60, cx));
      // seguimiento suave de Jules en plano abierto (si nadie está moviendo la cámara)
      if (W.follow !== false && camT.z <= 1.06 && !gsap.isTweening(camT) && W.jules) {
        const target = W.jules.st.x + W.jules.st.face * 90;
        const half = w / 2 - 170;
        if (Math.abs(target - camT.x) > half * .55) camT.x += (target - camT.x) * Math.min(1, dt * 2.2);
      }
      const rm = RM() || G.LITE;
      const dx = rm ? 0 : Math.sin(drift.t * .7) * 6 + Math.sin(drift.t * 1.9) * 2;
      const dy = rm ? 0 : Math.cos(drift.t * .9) * 4;
      const sx = (Math.random() - .5) * shakeS.a, sy = (Math.random() - .5) * shakeS.a;
      shakeS.a *= Math.pow(.02, dt);
      const vb = `${(cx - w / 2 + dx + sx).toFixed(1)} ${(cy - h / 2 + dy + sy).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
      if (svg && vb !== W._vb) { W._vb = vb; svg.setAttribute('viewBox', vb); } // si la cámara está quieta, no se redibuja nada
      if (follow && W.lights[follow]) { const j = W.jules.st; const L = W.lights[follow]; L.h.setAttribute('cx', j.x + j.face * 40); if (L.t) L.t.setAttribute('cx', j.x + j.face * 40); }
      { // luz encendida más cercana a cada personaje (para orientar su sombra)
        const ls = Object.keys(W.lights).map(k => W.lights[k].h).filter(h => +h.getAttribute('opacity') > .3 && +h.getAttribute('r') > 60).map(h => +h.getAttribute('cx'));
        [W.jules, W.ravi].forEach(r => { if (!r || !r.el.parentNode) return; let b = null; ls.forEach(lx => { if (b == null || Math.abs(lx - r.st.x) < Math.abs(b - r.st.x)) b = lx; }); r.lightX = b; r.tick(dt); });
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* ---------- utilidades de rig ---------- */
  const J = () => W.jules;
  const P = Rig.POSES;
  W.pose = (name, dur, extra) => play(J().to(Object.assign({}, P[name] || {}, extra || {}), dur == null ? .35 : dur));
  W.snapshot = () => Object.assign({}, J().st);
  /* x donde debe estar Jules para que su mano (en la pose dada) llegue a tx */
  W.standFor = function (tx, pose, face) {
    const st = Object.assign({}, J().st, P[pose] || pose, { face: face || J().st.face, x: 0 });
    return tx - J().handAt('R', st).x;
  };

  /* ---------- talking ---------- */
  let talkT = null;
  W.talk = function (on, rig) {
    rig = rig || J();
    clearInterval(talkT);
    if (!on) { rig.face(rig.curFace || 'neutral'); return; }
    const shapes = ['o', 'neutral', 'smile', 'o', 'flat'];
    let i = 0;
    talkT = setInterval(() => rig.mouth(shapes[i++ % shapes.length]), 110);
  };

  G.W = W; G.LOC = LOC;
})(window);
