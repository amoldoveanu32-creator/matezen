// Recalculează fiecare răspuns pe altă cale. Deschide teste.html în browser.
import { TYPES as BAC } from './intrebari.js';
import { TYPES8 } from './clasa8.js';
import { split } from './desen.js';
const TYPES = [...BAC, ...TYPES8];
const RUNS = 600;
// Un mic evaluator, ca testul să citească exact textul văzut de elev.
export function ev(src, V = {}) {
  const s = src.replace(/ ?(de lei|lei|cm[²³]?|°)$/, '').replace(/(\d),(?=\d)/g, '$1.').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\*\*/g, '^').replace(/sin²a/g, 'S').replace(/²/g, '^2').replace(/³/g, '^3').replace(/Math\.sqrt|√/g, 'Q').replace(/\s/g, ''); let i = 0;
  const E = () => { let v = T(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], w = T(); v = o === '+' ? v + w : v - w; } return v; };
  const T = () => { let v = U(); while (i < s.length && !')+-'.includes(s[i])) { if (s[i] === '*') { i++; v *= U(); } else if (s[i] === '/') { i++; v /= U(); } else v *= W(); } return v; };
  const U = () => s[i] === '-' ? (i++, -U()) : s[i] === '+' ? (i++, U()) : W();
  const W = () => { let b = A(); if (s[i] === '^') { i++; b **= U(); } return b; };
  const A = () => { const c = s[i];
    if (c === '(') { i++; const v = E(); if (s[i++] !== ')') throw Error('paranteză: ' + src); return v; }
    if (c === 'Q') { i++; return Math.sqrt(A()); }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; return +m[0]; }
    if (c in V) { i++; return V[c]; } throw Error(`nu înțeleg „${src}”`); };
  const v = E(); if (i < s.length) throw Error('rest: ' + src); return v;
}
// „x ∈ (−∞, 2) ∪ {5}” → funcție care spune dacă un număr e soluție; null dacă scrierea nu are sens (ex. x > ±3)
export function parseSet(o) {
  const t = o.trim(); if (/^nici|^nu are/.test(t)) return () => false;
  const eq = (a, b) => Math.abs(a - b) < 1e-9, num = z => z.includes('∞') ? (z.includes('−') ? -Infinity : Infinity) : ev(z);
  const m = /^[xm] ([=≠<>≤≥∈]) (.+)$/.exec(t); if (!m) throw Error('mulțime: ' + o); const [, op, r] = m;
  if (op !== '∈') { if (r.startsWith('±')) { const v = ev(r.slice(1)); return op === '=' ? x => eq(Math.abs(x), v) : op === '≠' ? x => !eq(Math.abs(x), v) : null; }
    const v = ev(r); return { '=': x => eq(x, v), '≠': x => !eq(x, v), '<': x => x < v && !eq(x, v), '>': x => x > v && !eq(x, v), '≤': x => x <= v || eq(x, v), '≥': x => x >= v || eq(x, v) }[op]; }
  const part = p => { p = p.trim(); if (p === 'ℝ') return () => true; if (p[0] === '{') { const a = p.slice(1, -1).split(',').map(z => ev(z)); return x => a.some(y => eq(x, y)); }
    const [a, b] = p.slice(1, -1).split(',').map(num); return x => (x > a && !eq(x, a) || p[0] === '[' && eq(x, a)) && (x < b && !eq(x, b) || p.at(-1) === ']' && eq(x, b)); };
  const [inc, exc] = r.split('\\'), I = inc.split('∪').map(part), X = exc ? part(exc) : () => false; return x => I.some(f => f(x)) && !X(x);
}
const near = (a, b) => Math.abs(a - b) < 1e-7 * (1 + Math.abs(a));
const det = m => m.length === 1 ? m[0][0] : m[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(m.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
function rank(M) { const m = M.map(r => [...r]); let r = 0; for (let c = 0; c < m[0].length && r < m.length; c++) { const p = m.findIndex((q, i) => i >= r && Math.abs(q[c]) > 1e-9); if (p < 0) continue; [m[r], m[p]] = [m[p], m[r]];
  for (let i = r + 1; i < m.length; i++) { const f = m[i][c] / m[r][c]; for (let j = c; j < m[0].length; j++) m[i][j] -= f * m[r][j]; } r++; } return r; }
const PTS = [.37, 1.7, -2.3].map((x, k) => ({ x, m: x, a: x * 1.3 + .2 + k, b: x - 3.1, c: x * 2 + .7, z: x + 5.5, α: x, y: x + 1, S: Math.abs(x) / 3 }));
const GRID = [...Array.from({ length: 241 }, (_, i) => i / 4 - 30), ...[2, 3, 5, 6, 7].flatMap(p => [Math.sqrt(p), -Math.sqrt(p)])];
const inGrid = (o, truth) => { const f = parseSet(o); return !!f && GRID.every(x => f(x) === truth(x)); };
// Geometrie: măsurăm chiar pe coordonatele figurii, fără formula din enunț.
const minus = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), deg = (u, v) => Math.acos(dot(u, v) / Math.sqrt(dot(u, u) * dot(v, v))) * 180 / Math.PI;
const CUB = Object.fromEntries([['A', 0, 0], ['B', 1, 0], ['C', 1, 1], ['D', 0, 1]].flatMap(([n, x, y]) => [[n, [x, y, 0]], [n + '′', [x, y, 1]]]));
const frac = s => { const [, i, a, p] = /^(\d+),(\d*)(?:\((\d+)\))?$/.exec(s); const k = 10 ** a.length; return +i + (a ? +a / k : 0) + (p ? +p / (k * (10 ** p.length - 1)) : 0); };
function good(q) {
   const { t, opts: o } = q, all = f => o.map(f);
  if ('num' in t) return all(x => near(ev(x.replace(/^x = /, '')), ev(t.num)));
  if (t.det) return all(x => near(ev(x), det(t.det)));
  if (t.same) return all(x => PTS.every(p => near(ev(x, p), ev(t.same, p))));
  if (t.root) return all(x => near(ev(t.root, { x: ev(x) }), 0));
  if (t.roots) return all(x => inGrid(x, m => t.roots.every(r => m !== r)));
  if (t.eq) return all(x => inGrid(x, v => Math.abs(ev(t.eq, { x: v })) < 1e-9));
  if (t.ineq) return all(x => inGrid(x, t.ineq[0]));
  if (t.set) return all(x => inGrid(x, t.set));
  if (t.sys) return all(x => { const [a, b, c] = x.slice(1, -1).split(',').map(z => ev(z)); return q.sys.every(l => { const [p, r] = l.split('='); return near(ev(p, { x: a, y: b, z: c }), ev(r)); }); });
  if (t.rang) return all(x => ev(x) === rank(t.rang));
  if (t.aug) { const A = t.aug.map(r => r.slice(0, -1)), r = rank(A), s = A[0].length - r, T = rank(t.aug) > r ? 'incompatibil' : ['compatibil determinat', 'compatibil simplu nedeterminat', 'compatibil dublu nedeterminat'][s]; return all(x => x === T); }
  if (t.sub) return all(x => [.4, 1.7, 3.2].every(v => near(ev(x, { t: t.sub[0](v) }), t.sub[1](v))));
  if (t.rel) { const [a, b] = t.rel; return all(x => x.includes('<') ? a < b - 1e-9 : x.includes('>') ? a > b + 1e-9 : near(a, b)); }
  if (t.count) { let n = 0; for (let x = -200; x <= 200; x++) if (t.count(x)) n++; return all(x => ev(x) === n); }
  if (t.comb) { const [n, k] = t.comb; let c = 0; for (let b = 0; b < 1 << n; b++) { let s = 0; for (let j = b; j; j &= j - 1) s++; if (s === k) c++; } return all(x => ev(x) === c); }
  if (q.fig) { const p = q.fig.p, at = s => split(s).map(n => p[n]); 
    if (t.ang) { const [a, v, b] = at(t.ang), d = deg(minus(a, v), minus(b, v)); return all(x => Math.abs(ev(x) - d) < 1e-6); }
    if (t.dist) { const [a, b] = at(t.dist), d = Math.hypot(...minus(a, b)); return all(x => near(ev(x), d)); }
    if (t.area) { const l = at(t.area), s = Math.abs(l.reduce((s, [x, y], i) => { const [u, w] = l[(i + 1) % l.length]; return s + x * w - u * y; }, 0)) / 2; return all(x => near(ev(x), s)); }
    if (t.sim) { const [a, m] = t.sim.map(n => p[n]); return all(x => near(p[x][0] + a[0], 2 * m[0])); }
    if (t.trig) { const u = deg(minus(p.A, p.B), minus(p.C, p.B)) * Math.PI / 180, v = { sin: Math.sin(u), cos: Math.cos(u), tg: Math.tan(u) }[t.trig]; return all(x => near(ev(x), v)); }
    if (t.cub) { const [u, v] = t.cub.map(s => { const [a, b] = split(s).map(n => CUB[n]); return minus(a, b); }), d = deg(u, v), e = Math.min(d, 180 - d); return all(x => Math.abs(ev(x) - e) < 1e-6); } }
  if ('val' in t) return all(x => near(ev(x), t.val));
  if (t.div) return all(x => +x % t.div === 0);
  if (t.cmmdc || t.cmmmc) { const [a, b] = t.cmmdc || t.cmmmc; let r; if (t.cmmdc) { for (let i = 1; i <= a; i++) if (a % i === 0 && b % i === 0) r = i; } else { r = 1; while (r % a || r % b) r++; } return all(x => +x === r); }
  if (t.min) { let n = 0; while (!t.min(n)) n++; return all(x => +x === n); }
  if (t.max) { const v = o.map(frac), m = Math.max(...v); return v.map(x => Math.abs(x - m) < 1e-9); }
  if (t.pt) return all(x => { const [a, b] = x.slice(1, -1).split(', ').map(z => ev(z)); return t.pt(a, b); });
  if (t.sarrus)
 { const val = p => { const i = p.split('·').map(l => 'abcdefghi'.indexOf(l)), M = Array.from({ length: 3 }, () => [0, 0, 0]); i.forEach(k => { M[k / 3 | 0][k % 3] = 1; }); return det(M); }; return all(x => val(x) === -1); }
  throw Error('verificare necunoscută: ' + Object.keys(t));
}
const rows = [], manual = new Map(); let bad = 0;
for (const T of TYPES) {
  let ver = 0; const err = new Set();
  for (let k = 0; k < RUNS; k++) { let q; try { q = T.make(); const show = `${q.ask} ${q.math || ''} [${q.opts.join(' ; ')}]`;
    if (new Set(q.opts).size !== q.opts.length) err.add('variante identice: ' + show);
    if (q.opts.length < 3 || q.opts.length > 4) err.add('număr de variante: ' + show);
    if (/undefined|NaN|null/.test(show + q.why)) err.add('text stricat: ' + show);
    if (!q.t) { manual.set(T.id + q.ask, `${T.id}: ${show} → ${q.opts[0]}. ${q.why}`); continue; }
    const g = good(q); ver++; if (!g[0]) err.add('RĂSPUNS GREȘIT: ' + show); if (g.slice(1).some(Boolean)) err.add('două variante corecte: ' + show);
  } catch (e) { err.add(e.message); } }
  bad += err.size ? 1 : 0; rows.push([T.id, ver, [...err].slice(0, 3)]);
}
const add = (p, tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; p.append(e); return e; };
document.querySelector('#rez').textContent = bad ? `${bad} tipuri cu probleme` : `Toate cele ${TYPES.length} de tipuri au trecut`;
for (const [id, v, e] of rows) { const r = add(document.querySelector('#tab'), 'tr', ''); add(r, 'td', id); add(r, 'td', `${v} din ${RUNS} recalculate`); add(r, 'td', e.join(' | ') || 'ok', e.length ? 'rau' : ''); }
for (const m of manual.values()) add(document.querySelector('#man'), 'li', m);
window.rezultat = { bad, rows, manual: [...manual.values()] };
