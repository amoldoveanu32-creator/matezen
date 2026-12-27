import { TYPES } from './intrebari.js';
import { answer, choose, dayKey, streak, DONE } from './plan.js';
import { face } from './fata.js';

const $ = s => document.querySelector(s), view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const by = Object.fromEntries(TYPES.map(t => [t.id, t]));
const groups = [...new Set(TYPES.map(t => t.cat))].map(c => TYPES.filter(t => t.cat === c).map(t => t.id));
// Ordinea tipurilor noi: prima sesiune e fixă și variată, apoi câte unul din fiecare capitol.
const FIRST = ['radacini', 'progresie', 'det2', 'expo', 'comb'], ORDER = [...FIRST];
for (let i = 0; i < TYPES.length; i++) for (const g of groups) if (g[i] && !ORDER.includes(g[i])) ORDER.push(g[i]);

const KEY = 'matezen';
let D; try { D = JSON.parse(localStorage.getItem(KEY)); } catch { /* se ia de la zero */ }
const isNew = !D; D = { t: {}, days: {}, ...(D || {}) };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch { $('#warn').hidden = false; } };
let run = null, calmTimer; // run: { list, i, q, picked, right, wrong, again }

const plural = (n, one, more) => n === 1 ? one : `${n} ${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : ''}${more}`;
function home() {
  const today = dayKey(), n = streak(D.days, today), did = D.days[today] || 0, due = ORDER.filter(i => D.t[i]?.due && D.t[i].due <= today).length;
  view.innerHTML = `<div class="stack home">${face('calm')}<h1>${did ? 'Ai lucrat azi.' : '5 întrebări, fără foaie.'}</h1>
    ${n > 1 ? `<p><b>${plural(n, 'O zi', 'zile')} la rând</b></p>` : ''}${due ? `<p class="dim">Azi ${due === 1 ? 'revine' : 'revin'} ${plural(due, 'un tip de întrebare', 'tipuri de întrebări')}.</p>` : ''}
    <button class="btn" data-act="start">${did ? 'Încă 5' : 'Începe'}</button></div>
    ${groups.map(g => { const ok = g.filter(i => D.t[i]?.s >= DONE).length, steps = g.reduce((a, i) => a + Math.min(D.t[i]?.s || 0, DONE), 0);
      return `<section><h2>${esc(by[g[0]].cat)}</h2><div class="bar"><i style="width:${Math.round(100 * steps / (g.length * DONE))}%"></i></div><p class="dim small">${ok} din ${g.length} ${g.length === 1 ? 'învățat' : 'învățate'}</p>
      <details><summary>Vezi întrebările</summary><ul>${g.map(i => `<li><span>${esc(by[i].name)}</span>${status(i)}</li>`).join('')}</ul></details></section>`; }).join('')}
    <p class="dim small">Progresul rămâne doar pe telefonul tău.</p>`;
  scrollTo(0, 0);
}
function status(id) {
  const s = D.t[id]; if (!s) return '<span class="dim small">nou</span>';
  return s.s >= DONE ? '<span class="small"><b>învățat</b></span>' : s.s === 0 ? '<span class="small bad">revine</span>' : `<span class="dim small">${s.s} din ${DONE}</span>`;
}
function start() { run = { list: choose(ORDER, D.t, dayKey()), i: 0, right: 0, wrong: [], again: new Set() }; ask(); }
function ask() {
  const q = by[run.list[run.i]].make(), order = q.opts.map((_, i) => i).sort(() => Math.random() - .5);
  run.q = { ...q, order }; run.picked = null; draw(); scrollTo(0, 0);
}
function draw() {
  const { q, picked, list, i } = run, done = picked !== null, cell = c => `<span>${esc(c)}</span>`;
  view.innerHTML = `<div class="top"><button class="link" data-act="home">Ieși</button><div class="dots" role="img" aria-label="Întrebarea ${i + 1} din ${list.length}">${list.map((_, k) => `<i class="${k < i ? 'past' : k === i ? 'now' : ''}"></i>`).join('')}</div></div>
    <div class="stack"><div id="face">${face(done && picked !== 0 ? 'speriat' : 'calm')}</div>
    <h1 class="ask">${run.again.has(i) ? 'Încă o dată. ' : ''}${esc(q.ask)}</h1>
    ${q.math ? `<p class="math">${esc(q.math)}</p>` : ''}${q.sys ? `<div class="sys math">${q.sys.map(l => `<div>${esc(l)}</div>`).join('')}</div>` : ''}
    ${q.mat ? `<div class="mat math" style="grid-template-columns:repeat(${q.mat[0].length},auto)">${q.mat.flat().map(cell).join('')}</div>` : ''}
    <div class="opts">${q.order.map(k => `<button data-act="pick" data-k="${k}" ${done ? 'disabled' : ''} class="${!done ? '' : k === 0 ? 'right' : k === picked ? 'wrong' : 'off'}">${done && (k === 0 || k === picked) ? `<b aria-hidden="true">${k === 0 ? '✓' : '✗'}</b>` : ''}<span>${esc(q.opts[k])}</span></button>`).join('')}</div>
    <div id="fb" aria-live="polite">${done ? `<p><b>${picked === 0 ? 'Corect.' : 'Nu-i nimic, revine.'}</b> ${esc(q.why)}</p><button class="btn" data-act="next">Mai departe</button>` : ''}</div></div>`;
  clearTimeout(calmTimer); // se sperie, apoi se liniștește cât citești explicația
  if (done && picked !== 0) calmTimer = setTimeout(() => { if ($('#face')) $('#face').innerHTML = face('calm'); }, 2500);
}
function choosePick(k) {
  if (run.picked !== null) return;
  const id = run.list[run.i], ok = k === 0, today = dayKey(); run.picked = k;
  if (!run.again.has(run.i)) { // a doua încercare din aceeași zi e doar antrenament
    D.t[id] = answer(D.t[id], ok, today);
    if (ok) run.right++; else { run.wrong.push([id, run.q.why]); run.list.push(id); run.again.add(run.list.length - 1); }
  }
  D.days[today] = (D.days[today] || 0) + 1; save(); draw(); $('[data-act=next]').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' });
}
function finish() {
  const total = run.list.length - run.again.size;
  view.innerHTML = `<div class="stack home">${face('calm')}<h1>${run.right} din ${total} din prima</h1>
    ${run.wrong.length ? `<p>Mâine revin:</p><ul>${run.wrong.map(([id, why]) => `<li class="col"><b>${esc(by[id].name)}</b><span>${esc(why)}</span></li>`).join('')}</ul>` : '<p>Fără nicio greșeală.</p>'}
    <button class="btn" data-act="home">Gata pe azi</button><button class="btn alt" data-act="start">Încă 5</button></div>`;
  run = null; scrollTo(0, 0);
}
const acts = { start, home: () => { run = null; clearTimeout(calmTimer); home(); }, pick: b => choosePick(Number(b.dataset.k)), next: () => { run.i++; run.i < run.list.length ? ask() : finish(); } };
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) acts[b.dataset.act](b); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && !run && $('[data-act=start]')) home(); });
isNew ? start() : home(); // prima deschidere începe direct cu o întrebare
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Fără mod offline:', e.message));
