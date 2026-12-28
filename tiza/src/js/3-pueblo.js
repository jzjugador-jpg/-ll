/* ---------- «En este pueblo…»: historias cortas, verticales y absurdas ----------
   Cada escena es un objeto {l lugar, q vecinos, c cosas, a acción, s sonido, t texto, u traducción}. Se dibuja en un lienzo, así que también se puede guardar como video. */
function historiaDe(c,l,nom){const u=c.unidad&&uni(l,c.unidad),xs=c.hist&&c.hist.length?c.hist:u?u.h:[],n=nom||'Leo';return xs.map(e=>({...e,t:e.t.replace(/\{N\}/g,n),u:e.u.replace(/\{N\}/g,n)}))}
const visorDe=(esc,l,ay)=>({esc,l,ay,i:0,t:0,play:true,voz:true,dicho:-1});
/* Herramientas de dibujo que comparten las historias y los PDF. */
const LETRA='system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
function pincel(x){const k={fu:(p,s)=>{x.font=`${p} ${s}px ${LETRA}`},
  rr(X,Y,w,h,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+w,Y,X+w,Y+h,R);x.arcTo(X+w,Y+h,X,Y+h,R);x.arcTo(X,Y+h,X,Y,R);x.arcTo(X,Y,X+w,Y,R);x.closePath()},
  parte(txt,w,max=9){let ls=[],ln='';for(const p of String(txt).split(/\s+/)){const q=ln?ln+' '+p:p;if(x.measureText(q).width>w&&ln){ls.push(ln);ln=p}else ln=q}if(ln)ls.push(ln);if(ls.length>max){ls=ls.slice(0,max);ls[max-1]=ls[max-1].replace(/.{0,2}$/,'…')}return ls},
  texto(txt,X,Y,w,alto,max){const ls=k.parte(txt,w,max);ls.forEach((s,i)=>x.fillText(s,X,Y+i*alto));return Y+ls.length*alto},
  img(n,X,Y,w,h=w){const i=IMG[n];if(i&&i.complete&&i.naturalWidth)x.drawImage(i,X,Y,w,h)}};return k}
/* Texto con la parte practicada en amarillo: palabras hechas de trozos [texto, ¿resaltado?]. */
function trozos(t){const ws=[[]];t.split('*').forEach((s,i)=>s.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))ws.push([]);else ws[ws.length-1].push([p,i%2])}));return ws.filter(w=>w.length)}
const duraEsc=e=>Math.max(4,trozos(e.t+' '+(e.s||'')).length*.42+1.6);
const suave=p=>{p=Math.max(0,Math.min(1,p));return 1-(1-p)**3}, rebote=p=>{p=Math.max(0,Math.min(1,p));return p===1?1:1-Math.cos(p*Math.PI*3.2)*(1-p)**1.6};
function pintaEscena(x,W,H,e,t,o={}){const K=pincel(x),q=e.q.length?e.q:['pe'],n=q.length,cosas=[...(typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter().segment(e.c||''):Array.from(e.c||'').map(segment=>({segment})))].map(s=>s.segment).filter(s=>s.trim()),E=(s,X,Y,tam)=>{x.font=`${tam}px ${LETRA}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(s,X,Y)};
  x.save();const z=1.06+Math.min(t,10)*.007,im=IMG['l_'+e.l];x.fillStyle='#a9dcf5';x.fillRect(0,0,W,H);if(im&&im.naturalWidth)x.drawImage(im,-(W*z-W)/2,-(H*z-H)*.4,W*z,H*z);
  const suelo=H*.7,alto=H*[0,.4,.35,.31,.28,.27][n],an=alto*.75,sep=n===1?0:Math.min(an*.92,(W-an*.95)/(n-1));
  const orden=q.map((_,i)=>i).sort((a,b)=>(a%2)-(b%2)).reverse();
  for(const i of orden){const k=q[i],emo=k.endsWith('+')||['tiembla','cae','crece'].includes(e.a),im=IMG[`v_${VEC[k.replace('+','')][0]}_${emo||(e.a==='quieto'&&Math.floor(t*1.6)%n===i&&Math.sin(t*16)>0)?'w':'n'}`];let X=W/2+(i-(n-1)/2)*sep,Y=suelo-(n>3&&i%2?H*.035:0),g=0,sx=1,sy=1,s=1,aire=0;const f=t*5+i*.8;
    if(e.a==='salta'){aire=Math.abs(Math.sin(f))*H*.075;sy=1+Math.cos(f*2)*-.04}
    else if(e.a==='quieto'){sy=1+Math.sin(t*3+i)*.012;g=Math.sin(t*2+i*2)*.03}
    else if(e.a==='corre'){X=((t*.42+i*.24)%1.5-.25)*W;g=.16;aire=Math.abs(Math.sin(t*13+i))*H*.018}
    else if(e.a==='entra'){const p=suave((t-i*.25)/1.3);X=-an+(X+an)*p;aire=p<1?Math.abs(Math.sin(t*11))*H*.02:0;g=p<1?.1:Math.sin(t*2+i)*.03}
    else if(e.a==='tiembla'){X+=Math.sin(t*46+i*2)*W*.007;g=Math.sin(t*39+i)*.025}
    else if(e.a==='baila'){g=Math.sin(t*6+i*1.4)*.17;aire=Math.abs(Math.sin(t*6+i*1.4))*H*.02}
    else if(e.a==='crece')s=.55+.62*rebote(t/2.4);
    else if(e.a==='gira'){sx=Math.cos(t*5+i);sx=Math.sign(sx||1)*Math.max(.08,Math.abs(sx));aire=Math.abs(Math.sin(t*5))*H*.015}
    else if(e.a==='cae'){const p=Math.min(1,Math.max(0,(t-i*.28)/.9));aire=(1-rebote(p))*H*.75;if(p<1)aire=Math.max(0,(1-p*p)*H*.8);else sy=1+Math.sin(t*3+i)*.012}
    else if(e.a==='llueve'){aire=Math.abs(Math.sin(t*7+i))*H*.01}
    x.fillStyle=`rgba(0,0,0,${.2*Math.max(.25,1-aire/(H*.3))})`;x.beginPath();x.ellipse(X,Y+alto*.005,an*.33*s,an*.075*s,0,0,7);x.fill();
    x.save();x.translate(X,Y-aire);x.rotate(g);x.scale(sx*s,sy*s);if(im&&im.naturalWidth)x.drawImage(im,-an/2,-alto*.89,an,alto);x.restore();
    if(cosas.length&&e.a!=='llueve'){const c=cosas[i%cosas.length];if(i<Math.max(cosas.length,1)||cosas.length===1)E(c,X+an*.3*s,Y-aire-alto*(.93*s)+Math.sin(t*3+i)*H*.008,H*(n>3?.052:.066))}}
  if(e.a==='llueve'){const cs=cosas.length?cosas:['💧'];for(let i=0;i<16;i++){const p=(t*(.34+(i*37%10)/40)+(i*61%100)/100)%1;x.save();x.translate((i*47%100)/100*W*.94+W*.03,p*H*.74-20);x.rotate(t*2+i);E(cs[i%cs.length],0,0,H*.05);x.restore()}}
  if(e.s){const p=rebote((t-.45)/.6);if(t>.45){x.save();x.translate(W/2,H*.215);x.rotate(-.07+Math.sin(t*5)*.02);x.scale(p,p);let tam=H*.075;x.font=`900 ${tam}px ${LETRA}`;const w0=x.measureText(e.s).width;if(w0>W*.72){tam*=W*.72/w0;x.font=`900 ${tam}px ${LETRA}`}const R=Math.max(x.measureText(e.s).width*.66,tam*1.3);
    x.beginPath();for(let i=0;i<28;i++){const a=i/28*Math.PI*2,r=i%2?1:1.24;x.lineTo(Math.cos(a)*R*r,Math.sin(a)*tam*1.02*r)}x.closePath();x.fillStyle='#ffe14d';x.strokeStyle='#e5383b';x.lineWidth=H*.007;x.fill();x.stroke();x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e5383b';x.fillText(e.s,0,tam*.05);x.restore()}}
  /* letras abajo, como en los videos cortos: grandes, con borde, y lo que se practica en amarillo */
  const g=x.createLinearGradient(0,H*.66,0,H*.82);g.addColorStop(0,'#0000');g.addColorStop(1,'#000000b3');x.fillStyle=g;x.fillRect(0,H*.66,W,H*.34);
  const ws=trozos(e.t),m=W*.055;let tam=H*.04,ls;const tr=o.ay&&e.u?limpia(e.u):'';for(;;){x.font=`800 ${tam}px ${LETRA}`;const es=x.measureText(' ').width;ls=[[]];let w=0;for(const p of ws){const a=p.reduce((s,[u])=>s+x.measureText(u).width,0);if(w+a>W-2*m&&w){ls.push([]);w=0}ls[ls.length-1].push([p,a]);w+=a+es}if(ls.length<=(tr?3:4)||tam<H*.026)break;tam*=.93}
  const es=(x.font=`800 ${tam}px ${LETRA}`,x.measureText(' ').width),lh=tam*1.22;let Y=H*.785+(4-ls.length)*lh*.12,cont=0;const vis=o.todo?1e3:1+t*4.2;x.textAlign='left';x.textBaseline='alphabetic';x.lineJoin='round';
  for(const ln of ls){let X=(W-ln.reduce((s,[,a])=>s+a+es,-es))/2;for(const[p,a]of ln){if(cont++<vis)for(const[u,hi]of p){x.strokeStyle='#000000d9';x.lineWidth=tam*.2;x.strokeText(u,X,Y);x.fillStyle=hi?'#ffe14d':'#fff';x.fillText(u,X,Y);X+=x.measureText(u).width}else X+=a;X+=es}Y+=lh}
  if(tr){const tt=H*.0235;K.fu(500,tt);const l2=K.parte(tr,W-2*m,3);x.textAlign='center';x.fillStyle='#ffffffd9';l2.forEach((s,i)=>x.fillText(s,W/2,Y+tt*.35+i*tt*1.28));}
  if(o.n>1){const aw=(W-2*m-(o.n-1)*6)/o.n;for(let i=0;i<o.n;i++){const X=m+i*(aw+6),p=i<o.i?1:i>o.i?0:Math.min(1,t/duraEsc(e));x.fillStyle='#ffffff66';K.rr(X,H*.018,aw,5,2.5);x.fill();if(p>0){x.fillStyle='#fff';K.rr(X,H*.018,Math.max(5,aw*p),5,2.5);x.fill()}}}
  x.restore();x.textAlign='left'}
/* Efectos de sonido hechos en el momento: nada que descargar. */
const SON={ax:null,ctx(){if(!SON.ax){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;SON.ax=new C()}if(SON.ax.state==='suspended')SON.ax.resume().catch(()=>{});return SON.ax},
  toca(ax,sal,a,s){const t=ax.currentTime+.02,n=(tipo,f0,f1,i,d,v)=>{const o=ax.createOscillator(),g=ax.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,t+i);o.frequency.exponentialRampToValueAtTime(f1,t+i+d);g.gain.setValueAtTime(v,t+i);g.gain.exponentialRampToValueAtTime(.001,t+i+d);o.connect(g);g.connect(sal);o.start(t+i);o.stop(t+i+d+.02)};
    ({salta(){for(let i=0;i<4;i++)n('sine',240,620,i*.62,.22,.16)},corre(){for(let i=0;i<8;i++)n('square',150,90,i*.16,.06,.05)},entra(){n('sine',300,900,0,.5,.12)},baila(){[523,659,784,659,523,784].forEach((f,i)=>n('triangle',f,f*1.01,i*.26,.2,.12))},tiembla(){for(let i=0;i<10;i++)n('triangle',420+i%2*70,400,i*.09,.09,.09)},crece(){n('sawtooth',110,660,0,1.3,.06)},gira(){n('sine',300,1200,0,.6,.1);n('sine',1200,300,.6,.6,.1)},cae(){n('sine',1100,160,0,.8,.13);n('square',90,45,.85,.2,.15)},llueve(){for(let i=0;i<12;i++)n('sine',900+i*53%500,500,i*.17,.08,.07)}}[a]||(()=>{}))();if(s){n('square',130,55,.45,.35,.12);n('triangle',700,300,.45,.2,.1)}},
  musica(ax,sal,dur){const t=ax.currentTime+.02,es=[392,494,587,659,587,494];for(let i=0;i*.3<dur;i++){const o=ax.createOscillator(),g=ax.createGain(),f=es[i%6]*(Math.floor(i/6)%2?.75:1);o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.05,t+i*.3);g.gain.exponentialRampToValueAtTime(.001,t+i*.3+.28);o.connect(g);g.connect(sal);o.start(t+i*.3);o.stop(t+i*.3+.3)}}};
const PUEBLO={d:null,raf:0,
  para(){cancelAnimationFrame(PUEBLO.raf);PUEBLO.raf=0},
  monta(){PUEBLO.para();const cv=$('#pueblo'),d=PUEBLO.d;if(!cv||!d||!d.esc.length)return;const x=cv.getContext('2d'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let u=performance.now();
    const paso=n=>{if($('#pueblo')!==cv)return;let e=d.esc[d.i];if(!e)return;if(d.crea)e={...e,t:e.t.replace(/\{N\}/g,'Leo'),u:e.u.replace(/\{N\}/g,'Leo')};if(d.play)d.t+=Math.min(.1,Math.max(0,n-u)/1000);u=n;
      if(d.play&&d.dicho!==d.i){d.dicho=d.i;if(d.voz){VOZ.di(e.t,d.l);const ax=SON.ctx();ax&&SON.toca(ax,ax.destination,e.a,e.s)}PUEBLO.lado()}
      pintaEscena(x,cv.width,cv.height,e,quieto?2:d.t,{ay:d.ay,n:d.esc.length,i:d.i,todo:quieto||d.crea});
      if(d.play&&d.t>duraEsc(e)&&!(d.voz&&VOZ.habla()&&d.t<14)){if(d.crea)d.t=0;else if(d.i<d.esc.length-1){d.i++;d.t=0}else{d.play=false;d.fin=true;PUEBLO.botones()}}
      PUEBLO.raf=requestAnimationFrame(paso)};PUEBLO.raf=requestAnimationFrame(paso)},
  lado(){const e=$('#hTxt'),d=PUEBLO.d;if(e&&d)e.innerHTML=ladoHTML(d)},
  botones(){const b=$('[data-a=hPlay]'),d=PUEBLO.d;if(b&&d){b.textContent=d.play?'❚❚':d.fin?'↻':'▶';b.setAttribute('aria-label',d.play?ui('Pausa'):ui('Reproducir'))}},
  ve(n){const d=PUEBLO.d;if(n<0||n>=d.esc.length)return;d.i=n;d.t=0;d.dicho=-1;d.fin=false;d.play=true;PUEBLO.lado();PUEBLO.botones()}};
const ladoHTML=d=>{const e=d.esc[d.i];return`<small>${d.i+1} / ${d.esc.length}</small><p class="preg med">${rico(e.t)}</p>${d.ay&&e.u?`<p class="ay">${esc(limpia(e.u))}</p>`:''}`};
function visorHTML(d,X){PUEBLO.d=d;return`<div class="visor"><canvas id="pueblo" width="540" height="960" role="img" aria-label="${esc(limpia(d.esc.map(e=>e.t).join(' ')))}"></canvas><div class="v vis-l"><div id="hTxt" class="v" style="gap:8px">${ladoHTML(d)}</div><p class="orden">${esc(X.ay?X.L2.i_historia:X.L.i_historia)}</p><div class="f"><button class="gris" data-a="hVe" data-n="-1" aria-label="${ui('Escena anterior')}">⏮</button><button class="gris" data-a="hPlay" aria-label="${d.play?ui('Pausa'):ui('Reproducir')}">${d.play?'❚❚':d.fin?'↻':'▶'}</button><button class="gris" data-a="hVe" data-n="1" aria-label="${ui('Escena siguiente')}">⏭</button><button class="gris" data-a="hVoz" aria-pressed="${d.voz}" aria-label="${ui('Voz y sonidos')}">${d.voz?'🔊':'🔇'}</button></div></div></div>`}
/* Creador: se arma la escena tocando dibujos. sola = una escena para la clase; si no, la historia completa del editor. */
const COSAS=['','🎈','🍕','🎩','👑','🧦','🐟','⚽','🎸','🌶️','🚀','🥕','📚','💌','🍦','🦆'];
function creaHTML(h,X,sola){const e=h.esc[h.i];PUEBLO.d=h.v=Object.assign(h.v||{},{esc:h.esc,l:X.l,ay:X.ay,i:h.i,t:h.v&&h.v.i===h.i?h.v.t:0,play:true,voz:false,dicho:-1,crea:true});const L=sola?X.L:{donde:ui('¿Dónde?'),quien:ui('¿Quiénes? (hasta 5)'),pasa:ui('¿Qué pasa?'),cosa:ui('¿Con qué cosa?')},on=b=>` aria-pressed="${!!b}"`;
  return`<div class="crea"><canvas id="pueblo" width="540" height="960" role="img" aria-label="${ui('Así se ve la escena')}"></canvas><div class="v" style="gap:14px">
<div><small>${L.donde}</small><div class="pics lug">${Object.keys(LUG).map(k=>`<button type="button" data-a="hPon" data-k="l" data-v="${k}"${on(e.l===k)} aria-label="${LUG[k]}" title="${LUG[k]}"><img src="${ARTE['l_'+k]}" alt=""></button>`).join('')}</div></div>
<div><small>${L.quien}</small><div class="pics">${Object.keys(VEC).map(k=>`<button type="button" data-a="hPon" data-k="q" data-v="${k}"${on(e.q.some(q=>q.replace('+','')===k))} aria-label="${VEC[k][1]}" title="${VEC[k][1]}"><img src="${ARTE[`v_${VEC[k][0]}_n`]}" alt=""></button>`).join('')}</div></div>
<div><small>${L.pasa}</small><div class="tgs">${Object.keys(ACCI).map(k=>`<button type="button" class="tg${e.a===k?' on':''}" data-a="hPon" data-k="a" data-v="${k}"${on(e.a===k)}>${ACCI[k][0]}${sola?'':' '+ACCI[k][1]}</button>`).join('')}</div></div>
<div><small>${L.cosa}</small><div class="tgs">${COSAS.map(k=>`<button type="button" class="tg cosa${e.c===k?' on':''}" data-a="hPon" data-k="c" data-v="${k}"${on(e.c===k)} aria-label="${k||ui('Nada')}">${k||'∅'}</button>`).join('')}</div></div></div></div>`}
/* Guarda la historia como video vertical, dibujándola en vivo. El sonido son los efectos: la voz del navegador no se puede grabar. */
function grabaPueblo(esc_,l,ay,avance){return new Promise((ok,no)=>{const cv=document.createElement('canvas');cv.width=720;cv.height=1280;if(!cv.captureStream||!window.MediaRecorder)return no(new Error('sin video'));
  const x=cv.getContext('2d'),tipo=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));if(!tipo)return no(new Error('sin video'));
  const st=cv.captureStream(30),ax=SON.ctx();let sal=null;if(ax){sal=ax.createMediaStreamDestination();st.addTrack(sal.stream.getAudioTracks()[0])}
  const r=new MediaRecorder(st,{mimeType:tipo,videoBitsPerSecond:3500000}),ps=[],tot=esc_.reduce((s,e)=>s+duraEsc(e),0);let i=0,t=0,u=performance.now(),ya=0,ini=-1,vivo=true;r.ondataavailable=e=>e.data.size&&ps.push(e.data);r.onerror=()=>{vivo=false;no(new Error('video'))};r.onstop=()=>{const b=new Blob(ps,{type:tipo.split(';')[0]});ps.length&&b.size>1000?ok(b):no(new Error('vacío'))};
  pintaEscena(x,720,1280,esc_[0],0,{ay,n:esc_.length,i:0});r.start(500);
  const paso=()=>{if(!vivo)return;const n=performance.now(),dt=Math.min(.25,(n-u)/1000);u=n;t+=dt;ya+=dt;const e=esc_[i];if(ini!==i){ini=i;if(ax){SON.toca(ax,sal,e.a,e.s);SON.musica(ax,sal,duraEsc(e))}}
    pintaEscena(x,720,1280,e,t,{ay,n:esc_.length,i});avance(Math.min(99,Math.round(ya/tot*100)));if(t>=duraEsc(e)){t=0;i++;if(i>=esc_.length){vivo=false;setTimeout(()=>r.stop(),150);return}}setTimeout(paso,33)};paso()})}
const HIST={
  hVe(ds){const d=PUEBLO.d;PUEBLO.ve(d.i+ +ds.n)},
  hPlay(){const d=PUEBLO.d;if(d.fin)return PUEBLO.ve(0);d.play=!d.play;if(!d.play)VOZ.calla();PUEBLO.botones()},
  hVoz(ds,el){const d=PUEBLO.d;d.voz=!d.voz;if(!d.voz)VOZ.calla();else d.dicho=-1;el.textContent=d.voz?'🔊':'🔇';el.setAttribute('aria-pressed',d.voz)},
  hPon(ds){const h=M?M.d.h:E.h,e=h.esc[h.i];if(ds.k==='q'){const i=e.q.findIndex(q=>q.replace('+','')===ds.v);if(i>=0){if(e.q.length>1)e.q.splice(i,1)}else if(e.q.length>=5)return aviso(ui('Caben cinco como máximo.'));else e.q.push(ds.v)}else{e[ds.k]=ds.v;if(ds.k==='a'&&h.v)h.v.t=0}if(E)E.c.hist=h.esc;pintar();if(M){const ax=ds.k==='a'&&SON.ctx();ax&&SON.toca(ax,ax.destination,ds.v)}},
  hVideo(ds,el){const c=C(ds.id),a=A(c.alumnoId),esc_=historiaDe(E&&E.id===c.id?E.c:c,a.idioma,primer(a));if(HIST.graba)return;HIST.graba=true;const txt=el.textContent;el.disabled=true;
    grabaPueblo(esc_,a.idioma,conAyuda(a),p=>{const b=$(`[data-a=hVideo]`);if(b)b.textContent=`${ui('Creando tu video… {0}%',p)}`}).then(b=>{bajarArchivo(new File([b],`en-este-pueblo-${llano(c.titulo).replace(/\s+/g,'-')||'historia'}.${b.type.includes('mp4')?'mp4':'webm'}`,{type:b.type}));aviso(ui('Video listo. Búscalo en tus descargas.'))},()=>aviso(ui('Este navegador no puede crear videos. Prueba con Chrome.'))).finally(()=>{HIST.graba=false;const b=$(`[data-a=hVideo]`);if(b){b.textContent=txt;b.disabled=false}})}};
