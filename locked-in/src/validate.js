/* ===== src/validate.js =====
   Validador de fichas (como validate() de runner.js, adaptado a LOCKED IN).
   Se ejecuta en cada build (node) y también desde la consola de la demo: validateLesson(LESSON).
*/
(function (G) {
  const GAGS = ['dance', 'sleep', 'sing', 'cry', 'jump', 'sit', 'eat', 'swim', 'scream', 'wait', 'walk', 'pull', 'close', 'kick', 'laugh', 'fly', 'go',
    'look', 'push', 'take', 'open', 'hide', 'run', 'call', 'turnon', 'help', 'bigLights'];
  const words = s => String(s || '').replace(/[—–-]+/g, ' ').trim().split(/\s+/).filter(Boolean).length;

  function validateLesson(L, opts) {
    opts = opts || {};
    const clips = opts.clips || Object.values(L.verbs).map(v => v.clip);
    const out = [], errs = [], lines = [];
    const turns = [];      // {turn, path}
    const branchKeys = new Set();

    // recorre el guion; path = 'all' o la opción de la decisión
    function walk(steps, path, where) {
      (steps || []).forEach((st, i) => {
        const at = where + '[' + i + ']';
        if (st.j != null) lines.push({ who: 'jules', t: st.j, at });
        if (st.s) lines.push({ who: st.s, t: st.t, at });
        if (st.turn) {
          const T = st.turn; turns.push({ T, path, kind: 'turn' });
          if (T.ask) lines.push({ who: T.ask.who || 'jules', t: T.ask.t, at: T.id + '.ask' });
          if (T.again) lines.push({ who: 'jules', t: T.again.t, at: T.id + '.again' });
          (T.wrong || []).forEach((w, k) => w.j && lines.push({ who: 'jules', t: w.j, at: T.id + '.wrong' + k }));
          walk(T.pre, path, T.id + '.pre'); walk(T.success, path, T.id + '.success');
        }
        if (st.choice) { turns.push({ T: st.choice, path, kind: 'choice' }); lines.push({ who: 'jules', t: st.choice.ask.t, at: st.choice.id }); }
        if (st.talk) { turns.push({ T: st.talk, path, kind: 'talk' }); lines.push({ who: 'jules', t: st.talk.ask, at: st.talk.id }); (st.talk.replies || []).forEach(r => lines.push({ who: 'jules', t: r.j, at: st.talk.id + '.reply' })); if (st.talk.fallback) lines.push({ who: 'jules', t: st.talk.fallback, at: st.talk.id + '.fallback' }); }
        if (st.branch) { Object.keys(st).filter(k => k !== 'branch').forEach(k => { branchKeys.add(k); walk(st[k], path === 'all' ? k : path, at + '.' + k); }); }
      });
    }
    walk(L.script, 'all', 'script');
    const paths = branchKeys.size ? [...branchKeys] : ['all'];
    const verbs = Object.keys(L.verbs);

    // 1) cada verbo producido ≥ 3 veces en contextos distintos (en TODAS las ramas)
    out.push('1. Producción por verbo (≥ 3 en contextos distintos, en cada rama)');
    for (const p of paths) {
      const inPath = turns.filter(t => t.kind === 'turn' && (t.path === 'all' || t.path === p));
      for (const v of verbs) {
        const ts = inPath.filter(t => t.T.verb === v);
        const ctx = new Set(ts.map(t => t.T.ctx));
        const ok = ts.length >= 3 && ctx.size >= 3;
        out.push(`   ${ok ? '✅' : '❌'} [${p}] ${L.verbs[v].label.padEnd(8)} ${ts.length}× · ${ctx.size} contextos: ${ts.map(t => t.T.id).join(', ')}`);
        if (!ok) errs.push(`verbo ${v} solo ${ts.length}× en rama ${p}`);
      }
    }
    // 2) fuente en el mundo + clip + ≥ 2 errores con gag
    out.push('2. Cada turno: fuente en el mundo + clip + ≥ 2 errores con gag');
    turns.filter(t => t.kind === 'turn').forEach(({ T }) => {
      const wr = (T.wrong || []);
      const badW = wr.filter(w => !(GAGS.includes(w.gag || w.verb)) || !w.j);
      const ok = !!T.source && clips.includes(T.clip) && wr.length >= 2 && badW.length === 0;
      out.push(`   ${ok ? '✅' : '❌'} ${T.id.padEnd(4)} ${T.verb.padEnd(7)} fuente: ${T.source ? 'sí' : 'NO'} · clip: ${clips.includes(T.clip) ? T.clip : 'NO'} · errores: ${wr.map(w => (w.verb || w.match) + '→' + (w.gag || w.verb)).join(', ')}`);
      if (!ok) errs.push(`turno ${T.id} incompleto`);
    });
    verbs.forEach(v => { if (!clips.includes(L.verbs[v].clip)) errs.push('verbo ' + v + ' sin clip'); });
    // 3) imperativo ≥ 12 veces en turnos del alumno
    const imp = turns.filter(t => t.kind === 'turn' && t.path !== 'run' && /^(Turn|Look|Push|Take|Open|Hide|Run|Call|Help)\b.*!$/.test((t.T.models || {}).A1 || ''));
    out.push(`3. Imperativo en turnos del alumno: ${imp.length} ${imp.length >= 12 ? '✅' : '❌'} (mínimo 12)`);
    if (imp.length < 12) errs.push('pocos imperativos');
    // 4) líneas de diálogo ≤ 12 palabras
    const long = lines.filter(l => words(l.t) > 12);
    out.push(`4. Líneas de diálogo > 12 palabras: ${long.length} ${long.length ? '❌' : '✅'} (de ${lines.length} líneas)`);
    long.forEach(l => { out.push(`   ❌ ${l.at}: «${l.t}» (${words(l.t)})`); errs.push('línea larga ' + l.at); });
    // 5) who/why en cada turno
    const noWho = turns.filter(t => !t.T.who || !t.T.why);
    out.push(`5. Turnos sin who/why: ${noWho.length} ${noWho.length ? '❌' : '✅'} (de ${turns.length} turnos: ${turns.filter(t => t.kind === 'turn').length} de verbo, ${turns.filter(t => t.kind === 'choice').length} decisión, ${turns.filter(t => t.kind === 'talk').length} charla)`);
    noWho.forEach(t => errs.push('sin who/why ' + (t.T.id || '?')));
    // extra: escalera completa y modelos por nivel
    const noLad = turns.filter(t => t.kind === 'turn' && (!t.T.ladder || t.T.ladder.length < 4 || !t.T.models || !t.T.models.A1 || !t.T.models.A2 || !t.T.models.B1 || !(t.T.help && t.T.help.length >= 3)));
    out.push(`6. Escalera de la frase (4 peldaños), modelos A1/A2/B1 y 3 ayudas: ${noLad.length ? '❌ ' + noLad.map(t => t.T.id).join(',') : '✅'}`);
    noLad.forEach(t => errs.push('escalera incompleta ' + t.T.id));
    const B1because = turns.filter(t => t.kind === 'turn' && !/\b(because|so)\b/.test(t.T.models.B1));
    out.push(`7. Modelos B1 con because/so: ${B1because.length ? '❌ ' + B1because.map(t => t.T.id).join(',') : '✅'}`);

    const ok = errs.length === 0;
    const text = `VALIDADOR · ${L.title} · ${new Date().toISOString().slice(0, 16).replace('T', ' ')}\n` + out.join('\n') + `\n\nRESULTADO: ${ok ? '✅ TODO CORRECTO' : '❌ ' + errs.length + ' problema(s): ' + errs.join('; ')}\n`;
    return { ok, errs, text };
  }
  G.validateLesson = validateLesson;
})(typeof window !== 'undefined' ? window : globalThis);
