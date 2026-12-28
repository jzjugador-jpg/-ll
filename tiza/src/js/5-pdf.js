/* ---------- Resumen para la familia en PDF: se dibuja en un lienzo y se guarda como PDF de una página ---------- */
const IMG={};for(const k in ARTE){IMG[k]=new Image();IMG[k].src=ARTE[k]}
const PDFT={es:{tit:'RESUMEN DE LA CLASE',hoy:'Hoy trabajamos',puede:'Ya puede',logro:{si:'Lo logró',casi:'Está muy cerca',no:'Seguimos practicando'},pal:'Palabras nuevas',regla:'La regla de hoy',fue:'Cómo le fue',prim:(a,b)=>`Acertó a la primera ${a} de ${b}`,rep:'Para repasar:',est:[['estrella','estrellas'],['paso completo','pasos completos']],hab:['vez habló en voz alta','veces habló en voz alta'],min:['minuto de clase','minutos de clase'],tarea:'Tarea',para:'Para el',casa:'En casa, 5 minutos',casax:'Pídele que te enseñe tres palabras nuevas y que haga una frase con cada una.',casay:'Pregúntale por la regla de hoy y pídele dos ejemplos de su vida.',idi:{es:'Español',en:'Inglés'},hecho:'Hecho con Tiza'},
  en:{tit:'CLASS SUMMARY',hoy:'Today we worked on',puede:'Can now',logro:{si:'Achieved',casi:'Very close',no:'Still practicing'},pal:'New words',regla:"Today's rule",fue:'How it went',prim:(a,b)=>`Right first time: ${a} of ${b}`,rep:'To review:',est:[['star','stars'],['step completed','steps completed']],hab:['time speaking out loud','times speaking out loud'],min:['minute of class','minutes of class'],tarea:'Homework',para:'Due',casa:'At home, 5 minutes',casax:'Ask them to teach you three new words and to make a sentence with each one.',casay:"Ask about today's rule and for two examples from their own life.",idi:{es:'Spanish',en:'English'},hecho:'Made with Tiza'}};
function lienzoInforme(c,a,l){const W=1240,H=1754,m=70,AN=W-2*m+60,L=PDFT[l==='en'?'en':'es'],r=c.res||{},t=S.tareas.find(t=>t.claseId===c.id),nv=NIVC[Math.max(0,NIV.indexOf(c.nivel))],peq=c.formato==='peque';
  const F='system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',nuevo=h=>{const cv=document.createElement('canvas');cv.width=W;cv.height=h;const x=cv.getContext('2d');x.textBaseline='top';return[cv,x]};
  let x;const fu=(p,s)=>{x.font=`${p} ${s}px ${F}`};
  const rr=(X,Y,w,h,R)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+w,Y,X+w,Y+h,R);x.arcTo(X+w,Y+h,X,Y+h,R);x.arcTo(X,Y+h,X,Y,R);x.arcTo(X,Y,X+w,Y,R);x.closePath()};
  const parte=(txt,w,max=9)=>{let ls=[],ln='';for(const p of String(txt).split(/\s+/)){const q=ln?ln+' '+p:p;if(x.measureText(q).width>w&&ln){ls.push(ln);ln=p}else ln=q}if(ln)ls.push(ln);if(ls.length>max){ls=ls.slice(0,max);ls[max-1]=ls[max-1].replace(/.{0,2}$/,'…')}return ls};
  const texto=(txt,X,Y,w,alto,max)=>{const ls=parte(txt,w,max);ls.forEach((s,i)=>x.fillText(s,X,Y+i*alto));return Y+ls.length*alto};
  const img=(k,X,Y,s)=>{const i=IMG[k];if(i&&i.complete&&i.naturalWidth)x.drawImage(i,X,Y,s,s)};
  /* el cuerpo se dibuja aparte: si no cabe en la hoja, se encoge entero */
  const[cb,xb]=nuevo(2600);x=xb;let y=0,yy;const caja=(h,col='#f5f4fa')=>{x.fillStyle=col;rr(m-30,y,AN,h,32);x.fill()},tit=(s,Y,X=m)=>{x.fillStyle='#6a48e8';fu(700,24);x.fillText(s.toUpperCase(),X,Y)};
  fu(800,48);const tl=parte(c.titulo,W-2*m,2);fu(500,32);const ol=c.objetivo?parte(c.objetivo,W-2*m,2):[],hh=70+tl.length*58+(ol.length?ol.length*42+52:0)+24;
  caja(hh);tit(L.hoy,y+30);const lg=r.logro||'si',lc={si:['#e0f5e7','#14713a','✓'],casi:['#fff3bf','#5c4a00','●'],no:['#ffe9d6','#8a3c00','↻']}[lg];fu(700,28);const lw=x.measureText(L.logro[lg]).width+88;x.fillStyle=lc[0];rr(W-m-lw,y+18,lw,50,25);x.fill();x.fillStyle=lc[1];x.fillText(lc[2],W-m-lw+22,y+30);x.fillText(L.logro[lg],W-m-lw+58,y+30);
  x.fillStyle='#1d1d1f';fu(800,48);yy=y+72;tl.forEach(s=>{x.fillText(s,m,yy);yy+=58});if(ol.length){tit(L.puede,yy+12);x.fillStyle='#1d1d1f';fu(500,32);yy+=46;ol.forEach(s=>{x.fillText(s,m,yy);yy+=42})}
  y+=hh+20;
  const dw=(AN-40)/3,n1=r.estrellas||0,n2=r.dijo||0,n3=r.min||c.dur,datos=[[n1,L.est[peq?0:1][n1===1?0:1],'i_estrella'],[n2,L.hab[n2===1?0:1],'i_charla'],[n3,L.min[n3===1?0:1],'i_repaso']];
  datos.forEach(([n,s,k],i)=>{const X=m-30+i*(dw+20);x.fillStyle='#f5f4fa';rr(X,y,dw,134,32);x.fill();img(k,X+14,y+18,98);x.fillStyle='#1d1d1f';fu(800,56);x.fillText(String(n),X+122,y+16);fu(500,23);x.fillStyle='#62626a';texto(s,X+122,y+78,dw-134,26,2)});
  y+=154;
  const ws=c.palabras.slice(0,10);if(ws.length){fu(600,32);let cx=m,filas=1;const an=ws.map(w=>x.measureText((w.e?w.e+'  ':'')+w.p).width+52);an.forEach(w=>{if(cx+w>W-m){filas++;cx=m}cx+=w+14});
    caja(74+filas*72);tit(L.pal,y+30);cx=m;let cy=y+70;ws.forEach((w,i)=>{if(cx+an[i]>W-m){cx=m;cy+=72}x.fillStyle='#fff';rr(cx,cy,an[i],60,30);x.fill();x.fillStyle='#1d1d1f';fu(600,32);x.fillText((w.e?w.e+'  ':'')+w.p,cx+26,cy+13);cx+=an[i]+14});y+=74+filas*72+20}
  const k=compDe(c);if(c.regla||c.idea){fu(700,34);const rl=c.regla?parte(c.regla,W-2*m-150,2):[];fu(500,30);const il=c.idea?parte(c.idea,W-2*m-150,4):[],h2=68+rl.length*46+il.length*40+(k?82:0)+22;
    caja(h2,'#fff8e1');img('idea',W-m-130,y+10,150);tit(L.regla,y+30);x.fillStyle='#1d1d1f';yy=y+68;fu(700,34);rl.forEach(s=>{x.fillText(s,m,yy);yy+=46});fu(500,30);il.forEach(s=>{x.fillText(s,m,yy);yy+=40});
    if(k){fu(500,28);const a1=Math.min(x.measureText(k[0]).width,470)+44;fu(700,28);const a2=Math.min(x.measureText(k[1]).width,470)+44;x.fillStyle='#fff';rr(m,yy+12,a1,56,18);x.fill();x.fillStyle='#e0f5e7';rr(m+a1+56,yy+12,a2,56,18);x.fill();x.fillStyle='#1d1d1f';fu(500,28);x.fillText(k[0],m+22,yy+25,a1-44);x.fillText('→',m+a1+14,yy+25);fu(700,28);x.fillText(k[1],m+a1+78,yy+25,a2-44)}
    y+=h2+20}
  /* cómo le fue: sale solo de los juegos */
  const ok=(r.palOk||[]).length+((r.fr||[])[0]||0),tot=(r.palOk||[]).length+(r.palMal||[]).length+((r.fr||[])[1]||0),malas=(r.palMal||[]).slice(0,5);
  if(tot>=3){caja(112);tit(L.fue,y+26);x.fillStyle='#1d1d1f';fu(600,32);x.fillText(L.prim(ok,tot),m,y+60);const bx=m+620,bw=W-m-bx;x.fillStyle='#e2dcff';rr(bx,y+48,bw,20,10);x.fill();x.fillStyle='#1fa450';rr(bx,y+48,Math.max(20,bw*ok/tot),20,10);x.fill();y+=132}
  const cw=(AN-24)/2,X=t?m-30+cw+24:m-30,w2=t?cw:AN,casa=(peq?L.casax:L.casay)+(malas.length?` ${L.rep} ${malas.join(', ')}.`:'');fu(500,27);const cl=parte(casa,w2-150,6),hb=Math.max(190,72+cl.length*35+24);
  if(t){x.fillStyle='#e4f0ff';rr(m-30,y,cw,hb,32);x.fill();img('i_tarea',m-30+cw-112,y+12,96);tit(L.tarea,y+30);x.fillStyle='#1d1d1f';fu(700,30);yy=texto(t.titulo,m,y+70,cw-150,38,2);fu(500,27);x.fillStyle='#3a3a3d';texto(`${L.para} ${fechaTxt(t.para,l,1)}`,m,yy+6,cw-60,34,2)}
  x.fillStyle='#e0f5e7';rr(X,y,w2,hb,32);x.fill();img('i_memoria',X+w2-112,y+12,96);tit(L.casa,y+30,X+30);x.fillStyle='#1d1d1f';fu(500,27);cl.forEach((s,i)=>x.fillText(s,X+30,y+72+i*35));y+=hb;
  /* la hoja: cabecera, cuerpo y pie */
  const[cv,xp]=nuevo(H),alto=y,arriba=300,cabe=H-100-arriba,e=Math.min(1,cabe/alto);x=xp;x.fillStyle='#fff';x.fillRect(0,0,W,H);
  const g=x.createLinearGradient(0,0,W,300);g.addColorStop(0,nv);g.addColorStop(1,'#8f7bff');x.fillStyle=g;rr(m-30,40,AN,236,44);x.fill();
  x.save();rr(m-30,40,AN,236,44);x.clip();x.fillStyle='#ffffff30';x.beginPath();x.arc(W-190,70,220,0,7);x.fill();x.restore();img(r.logro==='no'?'hola':'fiesta',W-m-270,16,270);
  x.fillStyle='#1d1d1f';fu(700,24);x.fillText(L.tit,m+14,68);fu(800,76);texto(a.nombre.replace(/\(.*?\)/g,'').trim(),m+14,100,W-2*m-300,84,1);fu(500,30);x.fillText(`${L.idi[a.idioma]} · ${c.nivel}`,m+14,192);x.fillText(may(fechaTxt(c.fecha,l,1)),m+14,230);
  x.drawImage(cb,0,0,W,alto,W*(1-e)/2,arriba,W*e,alto*e);
  x.fillStyle='#62626a';fu(500,24);x.fillText(S.profe||'',m,H-66);const hx=L.hecho;x.fillText(hx,W-m-x.measureText(hx).width,H-66);return cv}
/* Un PDF mínimo de una página A4 con la imagen del lienzo dentro. */
function pdfDe(cv){const jpg=atob(cv.toDataURL('image/jpeg',.9).split(',')[1]),n=jpg.length,cod=new TextEncoder(),ps=[],off=[];let pos=0;
  const pon=v=>{const b=typeof v==='string'?cod.encode(v):v;ps.push(b);pos+=b.length},obj=(i,v)=>{off[i]=pos;pon(`${i} 0 obj\n${v}\nendobj\n`)};
  pon('%PDF-1.4\n%âãÏÓ\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  off[4]=pos;pon(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${cv.width} /Height ${cv.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${n} >>\nstream\n`);const u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=jpg.charCodeAt(i);pon(u);pon('\nendstream\nendobj\n');
  const dib='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(5,`<< /Length ${dib.length} >>\nstream\n${dib}\nendstream`);const xref=pos;
  pon(`xref\n0 6\n0000000000 65535 f \n${[1,2,3,4,5].map(i=>String(off[i]).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);return new Blob(ps,{type:'application/pdf'})}
function archivoInforme(c,a){const nombre=`resumen-${llano(a.nombre.replace(/\(.*?\)/g,'')).replace(/\s+/g,'-')||'clase'}-${c.fecha}.pdf`;return new File([pdfDe(lienzoInforme(c,a,idiomaInf))],nombre,{type:'application/pdf'})}
function bajarArchivo(f){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
const puedeEnviarPdf=()=>{try{return!!(navigator.canShare&&navigator.canShare({files:[new File([''],'a.pdf',{type:'application/pdf'})]}))}catch(e){return false}};
/* Vista previa en la página de la clase. */
function previaInforme(){const e=$('#pdfprev');if(!e)return;const c=C0(e.dataset.id),a=c&&A(c.alumnoId);if(!a)return;const pinta=()=>{if($('#pdfprev')===e)e.replaceChildren(lienzoInforme(c,a,idiomaInf))};
  Promise.all(Object.values(IMG).map(i=>i.decode?i.decode().catch(()=>{}):0)).then(pinta,pinta)}
