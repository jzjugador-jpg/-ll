/* ─────────── EL RODAJE DE CLIC ───────────
   Lo que solo usa la miniserie «Clic, la cámara testigo»: tres metáforas (fantasma, visor, plató) y dos juegos (rodaje, carta). */
const plas = () => { ruido(.05, 2600, 900, .5); nota(900, 300, .05, 0, 'square', .12); };
Object.assign(MET, {
  /* una idea sola es un fantasma: nadie la ve. El recuerdo es la sábana (se ve). El porqué es la voz (¡buu!).
     id: la idea · v: dibujo del recuerdo · p: 'm' poner la sábana, 'e' darle voz · me: el recuerdo, si ya lo tiene puesto */
  fantasma: {
    monta: i => `<div class="susto-f ${i.p === 'e' ? 'visto' : ''}"><div class="ide"><small>La idea</small><b>${md(i.id)}</b></div><div class="fan">${im('fantasma')}</div><div class="rec">${im(i.v)}<small>${i.p === 'e' ? md(i.me) : 'El recuerdo'}</small></div><div class="voz-f">${i.p === 'e' ? '…' : ''}</div></div>`,
    listo: z => mueve(z.querySelector('.fan'), [{ transform: 'translateX(-60vw)' }, { transform: 'none' }], { duration: 1100, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || (i.p === 'e' ? 'Eso cuenta más cosas. ¿Y por qué es importante?' : 'Eso es otra idea. ¡Otro fantasma! Busca algo que se ve.'),
    bien: async (z, i) => {
      const s = z.querySelector('.susto-f'), f = z.querySelector('.fan');
      if (i.p === 'e') { const v = z.querySelector('.voz-f'); v.textContent = '¡BUUU!'; v.classList.add('ya'); FX.redoble(.4); await mueve(f, [{ transform: 'none' }, { transform: 'scale(.8,.7)' }, { transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 800 }).finished; FX.bum(); mueve(v, [{ transform: 'scale(.2) rotate(-20deg)' }, { transform: 'rotate(-6deg)' }], { duration: 600, easing: MUELLE }); FX.risa(); return; }
      const q = new Image(); q.src = src('sabana'); q.className = 'sab'; f.append(q); FX.baja(); await mueve(q, [{ transform: 'translateY(-90vh) rotate(-30deg)' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.5,0,1,.7)' }).finished; q.remove(); FX.plof(); s.classList.add('visto'); FX.tachan(); chispas(f, 16); mueve(z.querySelector('.rec'), [{ transform: 'scale(.3) rotate(20deg)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }); await mueve(f, [{ transform: 'scale(1.3,.6)' }, { transform: 'none' }], { duration: 700, easing: MUELLE }).finished;
    }
  },
  /* la cámara no entiende opiniones: solo graba lo que se ve. si: ¿sale en la película? */
  visor: {
    monta: i => `<div class="visor"><div class="pan-v"><div class="nieve"></div><div class="esc-v">${[].concat(i.v).map(x => im(x)).join('')}</div><b class="recb">REC</b><i></i><i></i><i></i><i></i></div><div class="leyenda">${i.f}</div></div>`,
    listo: z => mueve(z.querySelector('.visor'), [{ transform: 'translateY(-70vh)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }), ops: i => i.op || (i.si ? ['¡Grabado!', 'No sale nada'] : ['No sale nada', '¡Grabado!']), ay: i => i.ay || (i.si ? 'Cierra los ojos. ¿Lo puedes ver? Pues la cámara también.' : '¿Qué se ve en la pantalla? Es una opinión: no se ve.'),
    bien: async (z, i) => {
      const v = z.querySelector('.visor'); if (!i.si) { ruido(.7, 5000, 7000, .16); v.classList.add('nada'); await mueve(z.querySelector('.leyenda'), [0, -8, 8, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 500 }).finished; FX.prrt(); return; }
      for (let k = 0; k < 3; k++) { plas(); mueve(z.querySelector('.pan-v'), [{ filter: 'brightness(4)' }, { filter: 'none' }], { duration: 200 }); if (!k) v.classList.add('ya'); mueve(z.querySelector('.esc-v'), [{ transform: `rotate(${k % 2 ? 9 : -9}deg) scale(1.15)` }, { transform: 'none' }], { duration: 300, easing: MUELLE }); await espera(300); } FX.tachan();
    }
  },
  /* el plató: el imperfecto pinta el decorado (no se mueve); el pretérito hace entrar al actor (¡clac!). h: 'd' falta el decorado, 'a' falta la acción */
  plato: {
    monta: i => `<div class="plato falta-${i.h}"><div class="telar"><span>${im(i.f)}</span><b>${md(i.d1)}</b></div><div class="actor-p">${im(i.v)}</div>${i.a1 ? `<b class="acto">${md(i.a1)}</b>` : ''}<img class="claq" src="${src('claqueta')}" alt=""><div class="tablas"><em>Decorado: siempre, normalmente</em><em>Acción: un día, de repente</em></div></div>`,
    listo: z => mueve(z.querySelector('.claq'), [{ transform: 'translateX(40vw) rotate(40deg)' }, { transform: 'none' }], { duration: 800, easing: MUELLE }), ops: i => i.op, ay: i => i.ay || (i.h === 'd' ? 'Eso ya estaba así, como un decorado. No empieza ni termina.' : 'Pasa una vez y… ¡clac! Eso es acción.'),
    bien: async (z, i) => {
      const p = z.querySelector('.plato'), c = z.querySelector('.claq'); p.classList.add('ya');
      if (i.h === 'd') { FX.baja(); await mueve(z.querySelector('.telar'), [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 900, easing: 'ease-out' }).finished; FX.plof(); }
      else { await mueve(c, [{ transform: 'none' }, { transform: 'rotate(-22deg) scale(1.2)' }, { transform: 'none' }], { duration: 320 }).finished; plas(); mueve(z.querySelector('.acto'), [{ transform: 'scale(.2)' }, { transform: 'none' }], { duration: 500, easing: MUELLE }); FX.sube(); await mueve(z.querySelector('.actor-p'), [{ transform: 'translateX(60vw) rotate(50deg)' }, { transform: 'translateX(-20px) rotate(-8deg)', offset: .7 }, { transform: 'none' }], { duration: 750 }).finished; FX.boing(); }
    }
  }
});
Object.assign(JUEGOS, {
  /* hablar por partes con reloj. items: [{f: dibujo, pasos: [[título, segundos, 'Así empieza…', dibujo]]}]. Si se acaba el tiempo no pasa nada */
  rodaje(z, d) {
    const L = d.items.flatMap(t => t.pasos.map((p, k) => ({ t, p, k }))); TOT = L.length; prog(0); let n = 0, tot = 0;
    const sig = () => {
      const { t, p, k } = L[n]; let s = 0, on = false;
      z.innerHTML = `<div class="rodaje ${t.f.startsWith('foto_') && t.f.length > 8 ? 'gran' : ''}"><div class="cuad-r">${im(t.f)}</div><div class="pan"><div class="tira-r">${t.pasos.map((q, j) => `<div class="${j < k ? 'ya' : j === k ? 'es' : ''}">${im(q[3])}<small>${q[0]}</small></div>`).join('')}</div><div class="fr" id="fr">${md(p[2])}</div><div class="rel"><i id="ba"></i><b id="cr">${p[1]}</b></div><div class="msg" id="msg">${n ? '' : 'Primero mira y piensa. Después, ¡acción!'}</div><div class="ops"><button class="gr barro" id="ac">¡Acción!</button><button class="gr bl barro" id="oi">Oír el principio</button></div></div></div>`;
      entra($$('.rodaje>*', z), 90); $('#oi').onclick = () => habla(p[2]); const b = $('#ac');
      const tic = () => { s++; tot++; const r = p[1] - s; $('#cr').textContent = r >= 0 ? r : '+' + -r; $('#ba').style.transform = `scaleX(${Math.max(0, r / p[1])})`; if (r === 0) { FX.tachan(); msg('¡Tiempo cumplido! Puedes seguir.'); } else if (r > 0 && r < 4) FX.tic(); T(tic, 1000); };
      b.onclick = () => { if (!on) { on = true; plas(); calla(); b.textContent = '¡Corten!'; b.classList.add('rojo'); msg('Grabando… El profe solo escucha.'); T(tic, 1000); return; } if (b.disabled) return; b.disabled = true; limpiaT(); plas(); sOk(); prog(++n); if (n < TOT) sigue(sig, 700); else cerrar(tot > 9 ? `¡${tot} segundos de película!` : d.fin); };
    }; sig();
  },
  /* escribir una carta seria: cada línea en traje o en pijama. items: [[buena, malas…], ayuda] */
  carta(z, d) {
    let n = 0; TOT = d.items.length;
    z.innerHTML = `<div class="correo"><div class="papel"><small>${d.para}</small><div id="li"></div></div><div class="pan"><div class="traje">${im('percha')}</div><div class="fr" id="fr"></div><div class="ops" id="o"></div><div class="msg" id="msg"></div></div></div>`;
    const sig = () => { const [o, ay, que] = d.items[n]; $('#fr').textContent = que; msg(''); elige($('#o'), o, 0, () => { FX.prrt(); mueve($('.traje'), [0, 16, -16, 8, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 700 }); return ay; }, () => {
      const p = document.createElement('p'); p.innerHTML = md(o[0]); $('#li').append(p); mueve(p, [{ transform: 'translateX(40vw)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: MUELLE }); $('.papel').scrollTop = 1e4; habla(o[0]); prog(++n); sigue(() => n < TOT ? sig() : lee(), 900); }); };
    const lee = () => { $('#fr').textContent = d.lee || 'Ahora léela tú en voz alta, como un abogado.'; msg(''); $('#o').innerHTML = '<button class="gr barro" id="en">¡Leída! Enviar</button>'; let y = 0; $('#en').onclick = async () => { if (y++) return; FX.aire(); await mueve($('.papel'), [{ transform: 'none' }, { transform: 'scale(.4) rotate(-10deg)', offset: .4 }, { transform: 'translate(60vw,-80vh) scale(.15) rotate(40deg)' }], { duration: 1000, fill: 'forwards' }).finished; cerrar(d.fin); }; }; sig();
  }
});
VOCES.rodaje = d => d.items.flatMap(t => t.pasos.map(p => [p[2], 'voz']));
VOCES.carta = d => d.items.map(i => [i[0][0], 'voz']);
