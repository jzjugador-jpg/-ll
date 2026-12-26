/* Saca de las clases todo lo que se dice en voz alta. Uso: node voces_lineas.js lineas.json  (necesita playwright) */
const {chromium}=require('playwright'),fs=require('fs'),D=__dirname+'/clases/';(async()=>{const b=await chromium.launch();try{const p=await b.newPage(),o={};p.on('pageerror',e=>console.log('ERROR',e.message));
for(const f of fs.readdirSync(D)){if(!f.endsWith('.html')||!/ voz:'/.test(fs.readFileSync(D+f,'utf8')))continue;await p.goto('file://'+D+f);
for(const m of ['peque','teen']){const r=await p.evaluate(m=>[C.voz,vocesDe(C,m).map(([t,q])=>[pl(t).trim(),q])],m);o[r[0]+'-'+m]=[...new Map(r[1].map(x=>[x[1]+'|'+x[0],x])).values()]}}
o.comun=[['¡Enhorabuena!','leo'],['¡Eres genial!','ana'],['¡Lo has conseguido!','nico'],['¡Bravo, bravo!','sara'],['Señoras y señores… ¡un aplauso enorme!','curi'],['¡Y el certificado es para ti!','curi'],...await p.evaluate(()=>vocesComun())];
fs.writeFileSync(process.argv[2],JSON.stringify(o));for(const k in o)console.log(k,o[k].length)}finally{await b.close()}})()
