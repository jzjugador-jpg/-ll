// Lista todas las frases habladas de la clase → tools/lines.json  [{k, who, text}]
// k = clave corta (hash de «quién|texto con {mod}»), la misma que calcula el motor al hablar.
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = { console }; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root + '/src/lesson.js', 'utf8'), ctx);
const L = ctx.LESSON;
export const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const out = new Map();
const add = (who, text) => { if (!text) return; text = String(text).trim(); const k = hash(who + '|' + text); if (!out.has(k)) out.set(k, { k, who, text }); };
function walk(steps) {
  (steps || []).forEach(st => {
    if (st.j != null) add('jules', st.j);
    if (st.s) add(st.s, st.t);
    if (st.act === 'robotSay') add('robot', st.text);
    const T = st.turn;
    if (T) { if (T.ask) add(T.ask.who || 'jules', T.ask.t); if (T.again) add(T.again.who || 'jules', T.again.t); if (T.almost) add('jules', T.almost);
      (T.wrong || []).forEach(w => add('jules', w.j)); walk(T.pre); walk(T.success);
      Object.values(T.models || {}).forEach(m => add('mod', m)); (T.ladder || []).forEach(m => add('mod', m)); }
    if (st.choice) { const C = st.choice; add(C.ask.who || 'jules', C.ask.t); if (C.unclear) add('jules', C.unclear); walk(C.pre); C.options.forEach(o => add('mod', o.say)); }
    if (st.talk) { const Q = st.talk; add(Q.who || 'jules', Q.ask); (Q.replies || []).forEach(r => add(r.who || 'jules', r.j)); add('jules', Q.fallback); (Q.opts || []).forEach(o => add('mod', o)); }
    if (st.branch) Object.keys(st).filter(k => k !== 'branch').forEach(k => walk(st[k]));
  });
}
walk(L.script);
Object.values(L.gagLib).forEach(g => add('jules', g.j));
L.again.forEach(t => add('jules', t)); L.unclear.forEach(t => add('jules', t));
L.lines.more.forEach(t => add('jules', t)); add('jules', L.lines.almost); add('jules', L.lines.lag); add('jules', L.lines.choice);
(L.brief || []).forEach(b => add('narr', b.en));
const list = [...out.values()];
fs.writeFileSync(root + '/tools/lines.json', JSON.stringify(list, null, 1));
const by = {}; list.forEach(l => by[l.who] = (by[l.who] || 0) + 1);
console.log(list.length, 'frases', JSON.stringify(by));
