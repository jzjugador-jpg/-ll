/* La tarjeta del final, cuadro a cuadro. node final.mjs CARPETA */
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'); import fs from 'fs';
const D = process.argv[2] + '/final'; fs.mkdirSync(D, { recursive: true }); const b = await chromium.launch(), N = 138;
await Promise.all([0, 1, 2].map(async w => { const p = await b.newPage({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5 }); await p.goto('http://127.0.0.1:8131/vendulanguages/redes/v7/fuente/final.html'); await p.evaluate(() => document.fonts.ready); for (let i = w; i < N; i += 3) { await p.evaluate(t => pon(t), i / 30); await p.screenshot({ path: `${D}/${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 93 }); } })); await b.close();
