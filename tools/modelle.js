// Liest die Modelldaten aus index.html und schreibt modelle.json, damit andere Programme sie nutzen können
// (zum Beispiel die KI-Zentrale, https://github.com/Hiaselabs/ki-launcher).
// Aufruf: node tools/modelle.js [index.html] [modelle.json]
const fs = require('fs'), vm = require('vm');
const [src = 'index.html', out = 'modelle.json'] = process.argv.slice(2);
const html = fs.readFileSync(src, 'utf8');

// Schneidet „const NAME=[…]“ oder „const NAME={…}“ heraus und wertet nur dieses Literal aus, ohne Zugriff auf irgendetwas.
function literal(name) {
  const i = html.indexOf('const ' + name + '=');
  if (i < 0) throw new Error(name + ' nicht gefunden');
  const s = html.slice(i + name.length + 7);
  let depth = 0, quote = '';
  for (let k = 0; k < s.length; k++) {
    const c = s[k];
    if (quote) { if (c === '\\') k++; else if (c === quote) quote = ''; continue; }
    if (c === "'" || c === '"' || c === '`') quote = c;
    else if ('[{('.includes(c)) depth++;
    else if (')}]'.includes(c) && --depth === 0) return vm.runInNewContext('(' + s.slice(0, k + 1) + ')', Object.create(null), { timeout: 2000 });
  }
  throw new Error(name + ' ist nicht abgeschlossen');
}

const stand = (html.match(/STAND='(\d{4}-\d\d-\d\d)'/) || [])[1];
if (!stand) throw new Error('STAND nicht gefunden');
const upd = literal('CATUPD');
const round = x => Math.round(x * 10) / 10;
const num = x => (typeof x === 'number' && isFinite(x) ? x : undefined);
const modelle = [...literal('CATRAW'), ...literal('CATNEW')]
  .map(m => ({ ...m, ...(upd[m.n] || {}) }))
  .filter(m => m.n && /^\d{4}-\d\d-\d\d$/.test(m.d || '') && m.d >= '2025-01-01')
  .sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0))
  .map(m => ({
    name: String(m.n), firma: String(m.f || ''), datum: m.d,
    offen: m.o === 1 ? 'ja' : m.o === 'a' ? 'angekündigt' : 'nein',
    score: num(m.pi) && round(27 + (m.pi - 142) * 30 / 126),
    pi: num(m.pi), index_v5: num(m.v5), gb_4bit: num(m.g), geraet: m.hw || undefined,
    parameter: m.par ? String(m.par) : undefined, preis: Array.isArray(m.p) ? m.p : undefined,
  }));
if (modelle.length < 20) throw new Error('Nur ' + modelle.length + ' Modelle gefunden, das sieht falsch aus');
const text = JSON.stringify({
  stand, quelle: 'https://github.com/Hiaselabs/frontierwatch',
  hinweis: 'score 0–100 wie auf der Seite. geraet: lap ≤ 14 GB, pc ≤ 28, ws ≤ 120, mac ≤ 500, srv darüber. Automatisch aus index.html erzeugt.',
  modelle,
}, null, 1) + '\n';
if (fs.existsSync(out) && fs.readFileSync(out, 'utf8') === text) console.log('unverändert,', modelle.length, 'Modelle, Stand', stand);
else { fs.writeFileSync(out, text); console.log('geschrieben,', modelle.length, 'Modelle, Stand', stand); }
