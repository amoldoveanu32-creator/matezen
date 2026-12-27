import { TYPES } from './intrebari.js';
import { answer, choose, dayKey, streak, DONE } from './plan.js';
import { face } from './fata.js';

const $ = s => document.querySelector(s), view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const by = Object.fromEntries(TYPES.map(t => [t.id, t]));
const groups = [...new Set(TYPES.map(t => t.cat))].map(c => TYPES.filter(t => t.cat === c).map(t => t.id));
// Ordinea tipurilor noi: primele cinci sunt fixe și variate, apoi câte unul din fiecare capitol.
const FIRST = ['radacini', 'progresie', 'det2', 'expo', 'comb'], ORDER = [...FIRST];
for (let i = 0; i < TYPES.length; i++) for (const g of groups) if (g[i] && !ORDER.includes(g[i])) ORDER.push(g[i]);
const GOAL = 10, BACK = 3; // obiectivul zilei; după câte întrebări revine o greșeală

const KEY = 'matezen';
let D; try { D = JSON.parse(localStorage.getItem(KEY)); } catch { /* se ia de la zero */ }
D = { t: {}, days: {}, ...(D || {}) };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch { $('#warn').hidden = false; } };
let run = null, calmTimer; // run: { ids, loop, queue: [{ id, again }], now, q, picked, right, total, wrong }

const plural = (n, one, more) => n === 1 ? one : `${n} ${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : ''}${more}`;
const mistakes = () => ORDER.filter(i => D.t[i]?.n && D.t[i].s === 0);
const today = () => D.days[dayKey()] || 0;
const show = html => { clearTimeout(calmTimer); view.innerHTML = html; scrollTo(0, 0); };
const head = title => `<div class="top"><button class="link" data-act="home">Înapoi</button></div><h1 class="title">${title}</h1>`;

function home() {
  run = null;
  if (!Object.keys(D.t).length) return show(`<div class="stack home welcome">${face('calm')}<h1>Bun venit la Matezen</h1>
    <p>Exerciții scurte pentru bac, fără foaie. Ce greșești revine până nu mai greșești.</p>
    <button class="btn" data-act="start">Începe</button><p class="dim small">Gratis și fără cont. Progresul rămâne pe telefonul tău.</p></div>`);
  const day = dayKey(), n = streak(D.days, day), did = today(), due = ORDER.filter(i => D.t[i]?.due && D.t[i].due <= day).length, bad = mistakes().length;
  show(`<div class="stack home">${face('calm')}<h1>${did >= GOAL ? 'Obiectivul de azi e gata.' : did ? 'Continuăm?' : 'Bine ai revenit.'}</h1>
    <p>${did ? `${plural(did, 'O întrebare', 'întrebări')} azi` : due ? `Azi ${due === 1 ? 'revine' : 'revin'} ${plural(due, 'un tip de întrebare', 'tipuri de întrebări')}` : 'O întrebare durează sub 30 de secunde'}${n > 1 ? `, ${n} zile la rând` : ''}.</p>
    <button class="btn" data-act="start">${did ? 'Continuă' : 'Începe'}</button>
    <nav class="menu"><button data-act="chapters"><b>Alege un capitol</b><span class="dim small">Exersezi doar ce vrei tu</span></button>
    <button data-act="mistakes" ${bad ? '' : 'disabled'}><b>Greșelile mele</b><span class="dim small">${bad ? plural(bad, 'Un tip de reluat', 'tipuri de reluat') : 'Nimic de reluat acum'}</span></button>
    <button data-act="progress"><b>Progresul meu</b><span class="dim small">${plural(ORDER.filter(i => D.t[i]?.s >= DONE).length, 'Un tip învățat', 'tipuri învățate')} din ${ORDER.length}</span></button></nav></div>`);
}
const bar = g => `<div class="bar"><i style="width:${Math.round(100 * g.reduce((a, i) => a + Math.min(D.t[i]?.s || 0, DONE), 0) / (g.length * DONE))}%"></i></div>`;
const learned = g => `<span class="dim small">${g.filter(i => D.t[i]?.s >= DONE).length} din ${g.length} ${g.length === 1 ? 'învățat' : 'învățate'}</span>`;
function chapters() {
  show(`${head('Alege un capitol')}<nav class="menu">${groups.map((g, k) => `<button data-act="chapter" data-k="${k}"><b>${esc(by[g[0]].cat)}</b>${bar(g)}${learned(g)}</button>`).join('')}</nav>`);
}
function progress() {
  const n = streak(D.days, dayKey()), all = Object.values(D.days).reduce((a, b) => a + b, 0);
  show(`${head('Progresul meu')}<p>${plural(all, 'O întrebare', 'întrebări')} în total${n > 1 ? `, ${n} zile la rând` : ''}.</p>
    ${groups.map(g => `<section><h2>${esc(by[g[0]].cat)}</h2>${bar(g)}${learned(g)}<ul>${g.map(i => `<li><span>${esc(by[i].name)}</span>${status(i)}</li>`).join('')}</ul></section>`).join('')}
    <p class="dim small">Un tip e învățat după ${DONE} răspunsuri corecte, în zile diferite. Progresul rămâne doar pe telefonul tău.</p>`);
}
function status(id) {
  const s = D.t[id]; if (!s) return '<span class="dim small">nou</span>';
  return s.s >= DONE ? '<span class="small"><b>învățat</b></span>' : s.s === 0 ? '<span class="small bad">revine</span>' : `<span class="dim small">${s.s} din ${DONE}</span>`;
}

// Întrebările curg până apeși „Termină”. Doar „Greșelile mele” are capăt.
const fill = () => { const last = run.now?.id, ids = choose(run.ids, D.t, dayKey(), run.ids.length); if (ids.length > 1 && ids[0] === last) ids.push(ids.shift()); run.queue.push(...ids.map(id => ({ id }))); };
function start(ids = ORDER, loop = true) { run = { ids, loop, queue: [], right: 0, total: 0, wrong: new Map() }; fill(); next(); }
function next() {
  if (!run.queue.length) { if (!run.loop) return finish(); fill(); }
  run.now = run.queue.shift(); const q = by[run.now.id].make();
  run.q = { ...q, order: q.opts.map((_, i) => i).sort(() => Math.random() - .5) }; run.picked = null; draw(); scrollTo(0, 0);
}
function draw() {
  const { q, picked, now } = run, done = picked !== null, ok = picked === 0, n = today(), cell = c => `<span>${esc(c)}</span>`;
  view.innerHTML = `<div class="top"><button class="link" data-act="stop">Termină</button><div class="goal" role="img" aria-label="${n} din ${GOAL} întrebări azi"><i style="width:${Math.min(100, 100 * n / GOAL)}%"></i></div><b class="count" aria-hidden="true">${n < GOAL ? `${n}/${GOAL}` : n}</b></div>
    <div class="stack"><div id="face">${face(done && !ok ? 'speriat' : 'calm')}</div>
    <h1 class="ask">${now.again ? 'Încă o dată. ' : ''}${esc(q.ask)}</h1>
    ${q.math ? `<p class="math">${esc(q.math)}</p>` : ''}${q.sys ? `<div class="sys math">${q.sys.map(l => `<div>${esc(l)}</div>`).join('')}</div>` : ''}
    ${q.mat ? `<div class="mat math" style="grid-template-columns:repeat(${q.mat[0].length},auto)">${q.mat.flat().map(cell).join('')}</div>` : ''}
    <div class="opts">${q.order.map(k => `<button data-act="pick" data-k="${k}" ${done ? 'disabled' : ''} class="${!done ? '' : k === 0 ? 'right' : k === picked ? 'wrong' : 'off'}">${done && (k === 0 || k === picked) ? `<b aria-hidden="true">${k === 0 ? '✓' : '✗'}</b>` : ''}<span>${esc(q.opts[k])}</span></button>`).join('')}</div>
    <div id="fb" aria-live="polite">${done ? `<p><b>${ok ? 'Corect.' : 'Nu-i nimic, revine.'}</b> ${esc(q.why)}</p>${n === GOAL ? `<p class="reached"><b>${GOAL} întrebări azi, obiectiv atins.</b> Poți continua cât vrei.</p>` : ''}<button class="btn" data-act="next">Mai departe</button>` : ''}</div></div>`;
  clearTimeout(calmTimer); // se sperie, apoi se liniștește cât citești explicația
  if (done && !ok) calmTimer = setTimeout(() => { if ($('#face')) $('#face').innerHTML = face('calm'); }, 2500);
}
function choosePick(k) {
  if (run.picked !== null) return;
  const { id, again } = run.now, ok = k === 0, day = dayKey(); run.picked = k;
  if (!again) { D.t[id] = answer(D.t[id], ok, day); run.total++; if (ok) run.right++; } // reluarea din aceeași sesiune e doar antrenament
  if (!ok) { // revine peste câteva întrebări, până iese
    run.wrong.set(id, run.q.why); run.queue = run.queue.filter(x => x.id !== id);
    if (run.loop && run.queue.length < BACK && run.ids.length > 1) fill(), run.queue = run.queue.filter(x => x.id !== id);
    run.queue.splice(BACK, 0, { id, again: true });
  }
  D.days[day] = (D.days[day] || 0) + 1; save(); draw(); $('[data-act=next]').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' });
}
function finish() {
  if (!run.total) return leave();
  show(`<div class="stack home">${face('calm')}<h1>${run.right} din ${run.total} din prima</h1>
    ${run.wrong.size ? `<p>Mâine revin:</p><ul>${[...run.wrong].map(([id, why]) => `<li class="col"><b>${esc(by[id].name)}</b><span>${esc(why)}</span></li>`).join('')}</ul>` : '<p>Fără nicio greșeală.</p>'}
    <button class="btn" data-act="home">Înapoi la meniu</button></div>`);
  run = null;
}

// Butonul „înapoi” al telefonului duce la meniu, nu închide aplicația.
const enter = f => { if (!history.state?.in) history.pushState({ in: true }, ''); f(); };
const leave = () => history.state?.in ? history.back() : home();
addEventListener('popstate', home);
const acts = {
  home: leave, next, stop: finish, pick: b => choosePick(Number(b.dataset.k)),
  start: () => enter(() => start()), chapters: () => enter(chapters), progress: () => enter(progress),
  chapter: b => start(groups[Number(b.dataset.k)]), mistakes: () => enter(() => start(mistakes(), false)),
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) acts[b.dataset.act](b); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && $('.menu [data-act=progress]')) home(); }); // altă zi, alt salut
if (history.state?.in) history.replaceState(null, '');
home();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Fără mod offline:', e.message));
