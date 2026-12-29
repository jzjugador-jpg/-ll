import {createRequire} from 'module';const {chromium}=createRequire('/home/user/-ll/vendulanguages/herramientas/x.mjs')('playwright');import fs from 'fs';
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),p=await b.newPage();
await p.addInitScript(()=>{const c=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d instanceof AudioDestinationNode){this.context.rec||=this.context.createMediaStreamDestination();c.call(this,this.context.rec)}return c.call(this,d,...a)}});
await p.goto('file:///home/user/-ll/vendulanguages/index.html');await p.waitForTimeout(400);
const a=await p.evaluate(()=>new Promise(r=>{ac();Musica.pon('calor');Musica.empieza();setTimeout(()=>{const m=new MediaRecorder(AC.rec.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:192000}),c=[];m.ondataavailable=e=>c.push(e.data);m.onstop=async()=>{const u=new Uint8Array(await new Blob(c).arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));r(btoa(s))};m.start();setTimeout(()=>m.stop(),38000)},60)}));
fs.writeFileSync('musica.webm',Buffer.from(a,'base64'));await b.close();
