// Test du calcul des portions : node outils/test_qte.js (depuis la racine du dépôt)
global.window = globalThis;
const path = require('path'); require(path.join(__dirname, '..', 'qte.js')); require(path.join(__dirname, '..', 'recettes.js'));
const R = window.RECETTES, Q = window.QTE; let bad = 0;
const all = r => [r.portions.note, r.avant, ...r.temps.map(t=>t[0]), ...r.ingr.flatMap(g=>g[1]), ...r.etapes.flatMap(g=>g[1].map(s=>s[1])), ...r.astuces, ...r.etapes.flatMap(g=>g[1].flatMap(s=>Q.liens(r, s.slice(2).find(Array.isArray)).items))].filter(Boolean);
const ids = new Set();
for (const r of R) {
  if (ids.has(r.id)) { console.log('ID EN DOUBLE', r.id); bad++; } ids.add(r.id);
  for (let n = 1; n <= r.portions.n * 6; n++) {
    const f = n / r.portions.n;
    for (const t of all(r)) {
      const o = Q.render(t, f);
      if (/[{}]|NaN|undefined|Infinity/.test(o) || /(^|\s)0(\s|$)/.test(o)) { console.log('PROBLEME', r.id, n, '|', t, '=>', o); bad++; }
    }
  }
  // ingrédients des étapes : chaque repère doit désigner une seule ligne
  for (const s of r.etapes.flatMap(g=>g[1])) { const o = Q.liens(r, s.slice(2).find(Array.isArray)); o.err.forEach(e => { console.log('REPERE', r.id, '|', s[0], '|', e); bad++; }); }
  // à 1x, le texte rendu doit être exactement le texte sans accolades (hors accords)
  for (const t of all(r)) {
    const o = Q.render(t, 1);
    const exp = t.replace(/\{#?([^{}|]*)(\|[^{}]*)?\}/g, (m, h, p) => h.trim());
    const norm = s => s.replace(/(\d)\.(\d)/g, '$1,$2').replace(/\b0,5\b/g,'1/2').replace(/\b0,25\b/g,'1/4').replace(/\b1,5\b/g,'1 1/2').replace(/(\d)-(\d)/g,'$1 à $2');
    if (o.replace(/\s+/g,' ') !== norm(exp).replace(/\s+/g,' ') && !/\{\|/.test(t) && !/\|/.test(t)) { console.log('DIFF 1x', r.id, '|', o, '|', norm(exp)); }
  }
  // chiffres hors accolades dans les ingrédients : à relire
  for (const t of r.ingr.flatMap(g=>g[1])) { const out = t.replace(/\{[^{}]*\}/g, ''); if (/\d/.test(out)) console.log('A RELIRE', r.id, '|', t); }
}
console.log(bad ? bad + ' problèmes' : 'OK : aucun problème');
const show = (id, n) => { const r = R.find(x=>x.id===id); console.log(`\n== ${r.titre} pour ${n}`); r.ingr.forEach(g=>g[1].forEach(s=>console.log(' -', Q.render(s, n/r.portions.n)))); };
show('poulet-general-tao', 1); show('poulet-general-tao', 6); show('linguine', 3); show('guacamole', 7);
const r = R.find(x=>x.id==='linguine'); console.log('\nétape à 6 parts :', Q.render(r.etapes[1][1][1][1], 1.5));
// écart entre valeur affichée et valeur exacte, sur tous les jetons, toutes les portions
const parseShown = s => { s = s.trim(); let m = s.match(/^(\d+) (\d)\/(\d)/); if (m) return +m[1] + m[2]/m[3]; m = s.match(/^(\d)\/(\d)/); if (m) return m[1]/m[2]; return parseFloat(s.replace(',', '.')); };
let worst = [];
for (const r of R) for (let n = 1; n <= r.portions.n * 4; n++) { const f = n / r.portions.n;
  for (const t of all(r)) for (const m of t.matchAll(/\{(#?)(\d+(?:[.,]\d+)?)[^{}]*\}/g)) {
    const exact = parseFloat(m[2].replace(',', '.')) * f; if (exact < 1 || m[1]) continue;
    const shown = parseShown(Q.render(m[0], f)); const e = Math.abs(shown - exact) / exact;
    worst.push([e, r.id, n, m[0], exact.toFixed(2), shown]); } }
worst.sort((a, b) => b[0] - a[0]); console.log('\nPires écarts (hors entiers forcés) :'); worst.slice(0, 6).forEach(w => console.log((w[0]*100).toFixed(1) + '%', w.slice(1).join(' | ')));
