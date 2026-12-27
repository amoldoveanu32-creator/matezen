// Evaluarea Națională, clasa a VIII-a: Subiectul I (calcul) și Subiectul II (geometrie cu figură).
// Aceleași reguli ca în intrebari.js: opts[0] e corect, „t” spune testelor cum verifică pe altă cale.
import { R, pick, nz, N, P, sum, TYPES as BAC } from './intrebari.js';
import { sup } from './formule.js';
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => a * b / gcd(a, b);
const fr = (a, b) => { const g = gcd(a, b); return b / g === 1 ? N(a / g) : `${N(a / g)}/${b / g}`; };
const lei = n => `${N(n)} ${Number.isInteger(n) && n % 100 < 20 && n % 100 > 0 || n === 0 || !Number.isInteger(n) ? '' : 'de '}lei`;
const uniq = a => [...new Set(a)].slice(0, 4);
function va(c, wrong, f = N, pos = true) { // variante numerice diferite, completate cu valori apropiate
  const s = [c]; for (const w of [...wrong, c + 1, c + 2, c - 1, c + 3]) if (s.length < 4 && !s.some(x => Math.abs(x - w) < 1e-9) && (!pos || w > 0)) s.push(w);
  return s.map(f);
}
const cm = n => `${N(n)} cm`, cm2 = n => `${N(n)} cm²`, cm3 = n => `${N(n)} cm³`, gr = n => `${N(n)}°`;
const rad = d => d * Math.PI / 180, pol = (r, d, [x, y] = [0, 0]) => [x + r * Math.cos(rad(d)), y + r * Math.sin(rad(d))];
// Ajutoare pentru verificare: π din poligoane cu multe laturi, volum de rotație prin regula lui Simpson.
const PI2 = 2e6 * Math.tan(Math.PI / 2e6), rot = (r, h) => h * PI2 / 6 * (r(0) ** 2 + 4 * r(h / 2) ** 2 + r(h) ** 2);
const cubFig = red => { const p = {}; for (const [n, x, y] of [['A', 0, 0], ['B', 1, 0], ['C', 1, 1], ['D', 0, 1]]) { p[n] = [10 * x + 4.5 * y, 3.5 * y]; p[n + '′'] = [10 * x + 4.5 * y, 3.5 * y + 10]; }
  return { p, s: ['AB', 'BC', 'A′B′', 'B′C′', 'C′D′', 'D′A′', 'AA′', 'BB′', 'CC′'], dash: ['CD', 'DA', 'DD′'], red, at: { D: [-.9, -.4], 'B′': [1.1, .6] } }; };
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
const again = (id, name) => ({ ...BAC.find(t => t.id === id), id: 'en-' + id, cat: 'Calcul algebric', ...(name ? { name } : {}) });

export const TYPES8 = [
  /* ---------- Numere ---------- */
  { id: 'e-ordine', cat: 'Numere', name: 'Ordinea operațiilor', make() {
    const a = R(3, 30), b = R(2, 9), c = R(2, 6);
    if (R(0, 1)) return { ask: 'Rezultatul calculului este:', math: `${a} + ${b} · ${c}`, opts: va(a + b * c, [(a + b) * c, a + b + c]), why: `Întâi înmulțirea: ${b} · ${c} = ${b * c}, apoi adunarea.`, t: { num: `${a}+${b}*${c}` } };
    const q = b * c, d = a + q; return { ask: 'Rezultatul calculului este:', math: `${d} − ${q} : ${c}`, opts: va(d - b, [(d - q) / c, d - q - c, d + b].filter(Number.isInteger)), why: `Întâi împărțirea: ${q} : ${c} = ${b}, apoi scăderea.`, t: { num: `${d}-${q}/${c}` } };
  } },
  { id: 'e-intregi', cat: 'Numere', name: 'Numere întregi: semnele', make() {
    const a = nz(-9, 9), b = R(2, 7), c = R(2, 6), v = a + b * c;
    return { ask: 'Rezultatul calculului este:', math: `${N(a)} − ${b} · (−${c})`, opts: va(v, [a - b * c, -v, (a - b) * -c], N, false), why: `−${b} · (−${c}) = +${b * c}: minus ori minus dă plus. Apoi ${N(a)} + ${b * c}.`, t: { num: `${a}-${b}*(-${c})` } };
  } },
  { id: 'e-fractii', cat: 'Numere', name: 'Adunarea fracțiilor', make() {
    const [b, d] = pick([[2, 3], [2, 5], [3, 4], [2, 4], [3, 6], [4, 6], [3, 5], [2, 6]]), a = pick([1, b + 1]), c = pick([1, d - 1, d + 1].filter(x => gcd(x, d) === 1)), m = lcm(b, d), n = a * m / b + c * m / d;
    const w = [[a + c, b + d], [a + c, m], [n + 1, m], [n + 2, m], [n + 3, m]].filter(([x, y]) => x * m !== n * y).map(([x, y]) => fr(x, y));
    return { ask: 'Rezultatul calculului este:', math: `${a}/${b} + ${c}/${d}`, opts: uniq([fr(n, m), ...w]), why: `Aduci la numitorul comun ${m}: ${a * m / b}/${m} + ${c * m / d}/${m} = ${n}/${m}${gcd(n, m) > 1 ? ' = ' + fr(n, m) : ''}. Numitorii nu se adună.`, t: { num: `${a}/${b}+${c}/${d}` } };
  } },
  { id: 'e-divizibil', cat: 'Numere', name: 'Criterii de divizibilitate', make() {
    const [d, w, rule] = pick([[9, n => n % 3 === 0 && n % 9, 'suma cifrelor se împarte la 9'], [3, n => n % 3, 'suma cifrelor se împarte la 3'], [4, n => n % 2 === 0 && n % 4, 'numărul format din ultimele două cifre se împarte la 4'], [15, n => n % 5 === 0 && n % 3, 'ultima cifră e 0 sau 5 și suma cifrelor se împarte la 3']]);
    const good = d * R(Math.ceil(110 / d), Math.floor(990 / d)), bad = new Set(); while (bad.size < 3) { const n = R(110, 990); if (w(n)) bad.add(n); }
    return { ask: `Care număr este divizibil cu ${d}?`, opts: [good, ...bad].map(N), why: `Un număr e divizibil cu ${d} dacă ${rule}.`, t: { div: d } };
  } },
  { id: 'e-cmmdc', cat: 'Numere', name: 'C.m.m.d.c. și c.m.m.m.c.', make() {
    const [x, y] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), g = R(2, 6), a = g * x, b = g * y, big = R(0, 1), m = g * x * y;
    return big ? { ask: `Cel mai mic multiplu comun al numerelor ${a} și ${b} este:`, opts: va(m, [a * b, g, a + b]), why: `Primul multiplu al lui ${b} care se împarte și la ${a} este ${m}.`, t: { cmmmc: [a, b] } }
      : { ask: `Cel mai mare divizor comun al numerelor ${a} și ${b} este:`, opts: va(g, [m, b - a, a * b, 1]), why: `${a} = ${g} · ${x} și ${b} = ${g} · ${y}, iar ${x} și ${y} nu mai au divizori comuni în afară de 1.`, t: { cmmdc: [a, b] } };
  } },
  { id: 'e-rest', cat: 'Numere', name: 'Împărțiri cu rest', make() {
    const [a, b] = pick([[4, 5], [5, 6], [4, 6], [3, 5], [6, 8], [3, 4], [6, 9]]), m = lcm(a, b);
    return { ask: `Cel mai mic număr natural care dă restul ${a - 1} la împărțirea cu ${a} și restul ${b - 1} la împărțirea cu ${b} este:`, opts: va(m - 1, [m, m + 1, a * b - 1, a + b]), why: `Dacă mai aduni 1, se împarte exact la ambele. Deci e ${m} − 1 = ${m - 1}.`, t: { min: n => n % a === a - 1 && n % b === b - 1 } };
  } },
  { id: 'e-zecimale', cat: 'Numere', name: 'Fracții zecimale periodice', make() {
    const i = R(1, 9), a = R(1, 8); let b; do b = R(1, 8); while (b === a);
    const all = [[`${i},${a}${b}`, ''], [`${i},${a}`, `${b}`], [`${i},`, `${a}${b}`], [`${i},${a}${b}${b}`, '']].map(([s, p]) => [p ? `${s}(${p})` : s, (s + p.repeat(12)).padEnd(14, '0').slice(0, 14)]).sort((x, y) => y[1] < x[1] ? -1 : 1);
    return { ask: 'Cel mai mare număr este:', opts: all.map(x => x[0]), why: `Scrii perioada de mai multe ori: ${all[0][0]} = ${all[0][1].slice(0, 7)}… și compari cifră cu cifră.`, t: { max: true } };
  } },
  /* ---------- Rapoarte și procente ---------- */
  { id: 'e-procent', cat: 'Procente și proporții', name: 'Procent dintr-un număr', make() {
    const p = pick([10, 20, 25, 30, 50, 75, 5, 40]), n = 20 * R(2, 20), v = n * p / 100;
    return { ask: `Cât înseamnă ${p}% din ${n}?`, opts: va(v, [n - v, n / p, n - p, v * 10].filter(Number.isInteger)), why: `${p}% = ${fr(p, 100)}, deci ${n} · ${fr(p, 100)} = ${v}.`, t: { num: `${p}*${n}/100` } };
  } },
  { id: 'e-pret', cat: 'Procente și proporții', name: 'Scumpiri și ieftiniri', make() {
    const p = pick([10, 20, 25, 50]), n = 20 * R(2, 15), d = n * p / 100, up = R(0, 1);
    return { ask: `Un produs costă ${lei(n)} și se ${up ? 'scumpește' : 'ieftinește'} cu ${p}%. Noul preț este:`, opts: va(up ? n + d : n - d, [up ? n - d : n + d, up ? n + p : n - p, d], lei), why: `${p}% din ${n} este ${d}. ${up ? 'Aduni' : 'Scazi'}: ${n} ${up ? '+' : '−'} ${d}.`, t: { num: `${n}*(100${up ? '+' : '-'}${p})/100` } };
  } },
  { id: 'e-direct', cat: 'Procente și proporții', name: 'Direct proporționale', make() {
    const u = R(2, 9), a = R(2, 6); let b; do b = R(2, 9); while (b === a);
    return { ask: `Dacă ${a} kg de mere costă ${lei(a * u)}, atunci ${b} kg de mere de același fel costă:`, opts: va(b * u, [a * u + b - a, a * u, b * u + u], lei), why: `Un kilogram costă ${a * u} : ${a} = ${u} lei, deci ${b} kg costă ${b} · ${u}.`, t: { num: `${a * u}*${b}/${a}` } };
  } },
  { id: 'e-invers', cat: 'Procente și proporții', name: 'Invers proporționale', make() {
    const [a, x, b] = pick([[4, 6, 8], [3, 8, 6], [6, 4, 3], [2, 9, 6], [5, 6, 10], [4, 9, 6], [6, 10, 12], [3, 10, 5], [8, 3, 4], [2, 12, 8]]), v = a * x / b;
    return { ask: `${a} muncitori termină o lucrare în ${x} zile. În câte zile o termină ${b} muncitori, în același ritm?`, opts: va(v, [b * x / a, x + b - a, x].filter(Number.isInteger)), why: `Mai mulți muncitori, mai puține zile. Produsul rămâne același: ${a} · ${x} = ${b} · ${v}.`, t: { num: `${a}*${x}/${b}` } };
  } },
  { id: 'e-prob', cat: 'Procente și proporții', name: 'Probabilități', make() {
    const a = R(2, 6); let b; do b = R(2, 9); while (b === a); const n = a + b;
    return { ask: `Într-o urnă sunt ${a} bile albe și ${b} bile negre. Probabilitatea de a extrage o bilă albă este:`, opts: uniq([[a, n], [a, b], [b, n], [1, n], [1, a]].filter(([x, y], i) => !i || x * n !== a * y).map(([x, y]) => fr(x, y))), why: `Cazuri favorabile supra cazuri posibile: ${a} din ${n} bile în total.`, t: { num: `${a}/(${a}+${b})` } };
  } },
  /* ---------- Numere reale ---------- */
  { id: 'e-radical', cat: 'Numere reale', name: 'Scoaterea factorilor de sub radical', make() {
    const k = R(2, 6), m = pick([2, 3, 5, 6, 7].filter(x => x !== k));
    return { ask: 'Scoate factorul de sub radical:', math: `√${k * k * m}`, opts: [`${k}√${m}`, `${m}√${k}`, `${k * k}√${m}`, `${k + 1}√${m}`], why: `${k * k * m} = ${k * k} · ${m}, iar √${k * k} = ${k}.`, t: { num: `√${k * k * m}` } };
  } },
  { id: 'e-medie-g', cat: 'Numere reale', name: 'Media geometrică', make() {
    const [a, b] = pick([[2, 8], [4, 9], [3, 12], [2, 18], [5, 20], [4, 25], [9, 16], [3, 27], [2, 32], [4, 16]]), v = Math.sqrt(a * b);
    return { ask: `Media geometrică a numerelor ${a} și ${b} este:`, opts: va(v, [(a + b) / 2, a * b, a + b]), why: `√(${a} · ${b}) = √${a * b} = ${v}. Semisuma este media aritmetică.`, t: { num: `√(${a}*${b})` } };
  } },
  { id: 'e-medie-a', cat: 'Numere reale', name: 'Media aritmetică', make() {
    const m = R(5, 9), d = R(1, 2), e = R(0, 1), g = [m - d, m, m + d - e, m + e].sort(() => Math.random() - .5);
    return { ask: `Media aritmetică a numerelor ${g.slice(0, 3).join(', ')} și ${g[3]} este:`, opts: va(m, [4 * m, m + .5, m - .5]), why: `Suma este ${4 * m}, iar ${4 * m} : 4 = ${m}.`, t: { num: `(${g.join('+')})/4` } };
  } },
  { id: 'e-interval', cat: 'Numere reale', name: 'Numere întregi dintr-un interval', make() {
    const a = R(-5, 1), b = a + R(3, 6), l = R(0, 1), r = R(0, 1), c = b - a - 1 + l + r;
    return { ask: 'Câte numere întregi conține intervalul?', math: `${l ? '[' : '('}${N(a)}, ${N(b)}${r ? ']' : ')'}`, opts: va(c, [b - a, b - a + 1, b - a - 1, b - a + 2]), why: `Paranteza pătrată ia capătul, cea rotundă nu. ${l ? 'Primul' : 'Primul nu'} intră, ${r ? 'ultimul da' : 'ultimul nu'}: ${c} numere.`, t: { count: x => (l ? x >= a : x > a) && (r ? x <= b : x < b) } };
  } },
  { id: 'e-modul', cat: 'Numere reale', name: 'Modulul unei diferențe', make() {
    const a = R(1, 3), m = pick([[2, 3, 5, 7], [5, 6, 7, 10], [10, 11, 13]][a - 1]);
    return { ask: 'Expresia este egală cu:', math: `|${a} − √${m}|`, opts: [`√${m} − ${a}`, `${a} − √${m}`, `√${m} + ${a}`, `−√${m} − ${a}`], why: `√${m} > ${a}, deci ${a} − √${m} e negativ și modulul îi schimbă semnul.`, t: { val: Math.abs(a - Math.sqrt(m)) } };
  } },
  /* ---------- Calcul algebric, ecuații, funcții ---------- */
  again('minus-par'), again('patrat'), again('dif-patrate'),
  { id: 'e-ecuatie', cat: 'Ecuații și funcții', name: 'Ecuații simple', make() {
    const a = R(1, 9); let b; do b = nz(-8, 12); while (b === a);
    return { ask: 'Soluția ecuației este numărul întreg:', math: `${a} − x = ${N(b)}`, opts: va(a - b, [b - a, a + b, -a - b], N, false), why: `−x = ${N(b)} − ${a} = ${N(b - a)}, deci x = ${N(a - b)}. Nu uita să schimbi semnul lui −x.`, t: { root: `${a}-x-(${b})` } };
  } },
  { id: 'e-ecuatie2', cat: 'Ecuații și funcții', name: 'Ecuații cu x în ambii membri', make() {
    const x = nz(-5, 6), c = R(1, 4), a = c + R(1, 4), b = nz(-9, 9), d = (a - c) * x + b;
    return { ask: 'Soluția ecuației este:', math: `${sum([[a, 'x'], [b, '']])} = ${sum([[c, 'x'], [d, '']])}`, opts: va(x, [-x, d - b, x + 2], N, false), why: `Treci x într-o parte și numerele în cealaltă: ${sum([[a - c, 'x']])} = ${N(d - b)}, deci x = ${N(x)}.`, t: { root: `${a}*x+(${b})-${c}*x-(${d})` } };
  } },
  { id: 'e-functie', cat: 'Ecuații și funcții', name: 'Valoarea unei funcții', make() {
    const a = nz(-4, 5), b = nz(-7, 7), k = pick([-3, -2, 2, 3, 4]), v = a * k + b;
    return { ask: `Se consideră funcția f. Cât este f(${N(k)})?`, math: `f(x) = ${sum([[a, 'x'], [b, '']])}`, opts: va(v, [-a * k + b, a + k + b, a * k - b], N, false), why: `Înlocuiești x cu ${N(k)}: ${P(a)} · ${P(k)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(v)}.`, t: { num: `(${a})*(${k})+(${b})` } };
  } },
  { id: 'e-grafic', cat: 'Ecuații și funcții', name: 'Intersecția graficului cu axele', make() {
    const r = nz(-5, 5), a = pick([1, 2, 3, -1, -2]), b = -a * r, ox = R(0, 1), p = (x, y) => `(${N(x)}, ${N(y)})`;
    const o = ox ? [p(r, 0), p(0, r), p(0, b), p(-r, 0), p(r + 1, 0)] : [p(0, b), p(b, 0), p(r, 0), p(0, -b), p(0, b + 1)];
    return { ask: `În ce punct intersectează graficul funcției axa ${ox ? 'Ox' : 'Oy'}?`, math: `f(x) = ${sum([[a, 'x'], [b, '']])}`, opts: uniq(o), why: ox ? `Pe Ox avem y = 0: ${sum([[a, 'x'], [b, '']])} = 0, deci x = ${N(r)}.` : `Pe Oy avem x = 0, iar f(0) = ${N(b)}.`, t: { pt: (x, y) => (ox ? y : x) === 0 && y === a * x + b } };
  } },
  /* ---------- Unghiuri și triunghiuri ---------- */
  { id: 'g-simetric', cat: 'Unghiuri și triunghiuri', name: 'Puncte coliniare', make() {
    const L = ['M', 'N', 'P', 'Q', 'R'], [x, y] = pick([[0, 1], [0, 2], [1, 2], [1, 3], [4, 3], [4, 2], [3, 2], [2, 1], [2, 3], [3, 1]].filter(([a, b]) => L[2 * b - a])), z = 2 * y - x;
    return { ask: `Punctele sunt coliniare și MN = NP = PQ = QR. Simetricul punctului ${L[x]} față de punctul ${L[y]} este:`, fig: { p: Object.fromEntries(L.map((n, i) => [n, [i, 0]])), s: ['MR'] }, opts: [L[z], ...L.filter((_, i) => i !== z).sort(() => Math.random() - .5).slice(0, 3)], why: `${L[y]} trebuie să fie mijlocul segmentului ${[L[x], L[z]].sort().join('')}.`, t: { sim: [L[x], L[y]] } };
  } },
  { id: 'g-paralele', cat: 'Unghiuri și triunghiuri', name: 'Drepte paralele și secantă', make() {
    const u = 5 * R(9, 16), n = [0, 0], m = pol(5 / Math.sin(rad(u)), 180 - u), alt = R(0, 1);
    const p = { A: [m[0] - 5, 5], M: m, B: [m[0] + 5 + (0 - m[0]), 5], C: [m[0] - 5, 0], N: n, D: [5, 0] };
    return { ask: `AB ∥ CD, iar ∢BMN = ${u}°. Măsura unghiului ${alt ? 'CNM' : 'MND'} este:`, fig: { p, s: ['AB', 'CD', 'MN'], arc: [['BMN', gr(u)], [alt ? 'CNM' : 'MND', '?']] }, opts: va(alt ? u : 180 - u, [alt ? 180 - u : u, 90 - u, 90, 90 + u], gr), why: alt ? 'Unghiurile BMN și CNM sunt alterne interne, deci au aceeași măsură.' : `Unghiurile BMN și MND sunt interne de aceeași parte a secantei, deci au suma 180°.`, t: { ang: alt ? 'CNM' : 'MND' } };
  } },
  { id: 'g-triunghi', cat: 'Unghiuri și triunghiuri', name: 'Suma unghiurilor în triunghi', make() {
    const a = 5 * R(7, 15), b = 5 * R(7, 15), c = 180 - a - b;
    return { ask: `În triunghiul ABC, ∢A = ${a}° și ∢B = ${b}°. Măsura unghiului C este:`, fig: { p: { A: [0, 0], B: [10, 0], C: pol(10 * Math.sin(rad(b)) / Math.sin(rad(c)), a) }, s: ['AB', 'BC', 'CA'], arc: [['BAC', gr(a)], ['ABC', gr(b)]] }, opts: va(c, [a + b, 180 - a, 180 - b, 90], gr), why: `Suma unghiurilor e 180°: 180° − ${a}° − ${b}° = ${c}°.`, t: { ang: 'ACB' } };
  } },
  { id: 'g-isoscel', cat: 'Unghiuri și triunghiuri', name: 'Triunghiul isoscel', make() {
    const S = ['AB', 'BC', 'CA'];
    if (R(0, 1)) { const a = 10 * R(4, 11), b = (180 - a) / 2;
      return { ask: `Triunghiul ABC este isoscel, cu AB = AC și ∢A = ${a}°. Măsura unghiului B este:`, fig: { p: { A: [0, 0], B: pol(8, 270 - a / 2), C: pol(8, 270 + a / 2) }, s: S, arc: [['BAC', gr(a)], ['ABC', '?']] }, opts: va(b, [180 - a, a, 90 - b, a / 2], gr), why: `Unghiurile de la bază sunt egale: (180° − ${a}°) : 2 = ${b}°.`, t: { ang: 'ABC' } }; }
    const b = 2 * R(3, 7), l = b / 2 + R(3, 7), per = b + 2 * l;
    return { ask: `Triunghiul ABC este isoscel, cu AB = AC și BC = ${b} cm. Perimetrul este ${per} cm. Lungimea laturii AB este:`, fig: { p: { A: [0, Math.sqrt(l * l - b * b / 4)], B: [-b / 2, 0], C: [b / 2, 0] }, s: S, len: [['BC', cm(b)]] }, opts: va(l, [per - b, per / 2, b], cm), why: `AB + AC = ${per} − ${b} = ${2 * l}, iar cele două laturi sunt egale: ${2 * l} : 2 = ${l}.`, t: { dist: 'AB' } };
  } },
  { id: 'g-pitagora', cat: 'Unghiuri și triunghiuri', name: 'Teorema lui Pitagora', make() {
    let [a, b, c] = pick(TRI); if (R(0, 1)) [a, b] = [b, a]; const hyp = R(0, 1), p = { A: [0, 0], B: [a, 0], C: [0, b] };
    return hyp ? { ask: `Triunghiul ABC are ∢A = 90°, AB = ${a} cm și AC = ${b} cm. Lungimea ipotenuzei BC este:`, fig: { p, s: ['AB', 'BC', 'CA'], right: ['BAC'], len: [['AB', cm(a)], ['CA', cm(b)]] }, opts: va(c, [a + b, a * b / 2, c + 2], cm), why: `BC² = ${a}² + ${b}² = ${a * a + b * b} = ${c}². Catetele nu se adună direct.`, t: { dist: 'BC' } }
      : { ask: `Triunghiul ABC are ∢A = 90°, AB = ${a} cm și BC = ${c} cm. Lungimea catetei AC este:`, fig: { p, s: ['AB', 'BC', 'CA'], right: ['BAC'], len: [['AB', cm(a)], ['BC', cm(c)]] }, opts: va(b, [c - a, c + a, b + 1], cm), why: `AC² = ${c}² − ${a}² = ${c * c - a * a} = ${b}². Pentru catetă scazi pătratele.`, t: { dist: 'AC' } };
  } },
  { id: 'g-trig', cat: 'Unghiuri și triunghiuri', name: 'Sinus, cosinus, tangentă', make() {
    if (R(0, 1)) { const [f, d, v] = pick([['sin', 30, '1/2'], ['cos', 60, '1/2'], ['sin', 60, '√3/2'], ['cos', 30, '√3/2'], ['sin', 45, '√2/2'], ['cos', 45, '√2/2'], ['tg', 45, '1'], ['tg', 60, '√3'], ['tg', 30, '√3/3']]);
      return { ask: `Valoarea lui ${f} ${d}° este:`, opts: uniq([v, ...['1/2', '√3/2', '√2/2', '√3', '1', '√3/3'].sort(() => Math.random() - .5)]), why: f === 'tg' ? `tg ${d}° = sin ${d}° : cos ${d}° = ${v}.` : `În tabel: sin 30° = cos 60° = 1/2, sin 45° = cos 45° = √2/2, sin 60° = cos 30° = √3/2.`, t: { val: { sin: Math.sin, cos: Math.cos, tg: Math.tan }[f](rad(d)) } }; }
    let [a, b, c] = pick(TRI.slice(0, 4)); if (R(0, 1)) [a, b] = [b, a]; const f = pick(['sin', 'cos', 'tg']), r = { sin: [b, c], cos: [a, c], tg: [b, a] };
    return { ask: `Triunghiul ABC are ∢A = 90°. Cât este ${f} B?`, fig: { p: { A: [0, 0], B: [a, 0], C: [0, b] }, s: ['AB', 'BC', 'CA'], right: ['BAC'], len: [['AB', N(a)], ['CA', N(b)], ['BC', N(c)]] }, opts: uniq([r[f], ...Object.values(r), [a, b], [c, b]].map(([x, y]) => fr(x, y))), why: { sin: 'sin = cateta opusă supra ipotenuză. Opusă lui B este AC.', cos: 'cos = cateta alăturată supra ipotenuză. Alăturată lui B este AB.', tg: 'tg = cateta opusă supra cateta alăturată, adică AC supra AB.' }[f], t: { trig: f } };
  } },
  { id: 'g-thales', cat: 'Unghiuri și triunghiuri', name: 'Teorema lui Thales', make() {
    const [p, q] = pick([[1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]]), s = R(2, 3); let u; do u = R(2, 4); while (u === s);
    const [am, mb, an, nc] = [p * s, q * s, p * u, q * u], A = [0, 0];
    return { ask: `În triunghiul ABC, MN ∥ BC, AM = ${am} cm, MB = ${mb} cm și AN = ${an} cm. Lungimea segmentului NC este:`, fig: { p: { A, M: pol(am, 240), B: pol(am + mb, 240), N: pol(an, 305), C: pol(an + nc, 305) }, s: ['AB', 'BC', 'CA', 'MN'] }, opts: va(nc, [an + mb - am, an, mb, an + nc], cm), why: `AM/MB = AN/NC, adică ${am}/${mb} = ${an}/NC, deci NC = ${nc}. Segmentele sunt proporționale, nu cresc cu aceeași diferență.`, t: { dist: 'NC' } };
  } },
  { id: 'g-linie', cat: 'Unghiuri și triunghiuri', name: 'Linia mijlocie', make() {
    if (R(0, 1)) { const b = 2 * R(3, 12), k = R(0, 1), A = [b * .35, b * .7];
      return { ask: `M și N sunt mijloacele laturilor AB și AC. ${k ? `BC = ${b} cm. Lungimea segmentului MN` : `MN = ${b / 2} cm. Lungimea segmentului BC`} este:`, fig: { p: { A, B: [0, 0], C: [b, 0], M: [A[0] / 2, A[1] / 2], N: [(A[0] + b) / 2, A[1] / 2] }, s: ['AB', 'BC', 'CA', 'MN'] }, opts: va(k ? b / 2 : b, k ? [b, 2 * b, b / 2 + 2] : [b / 2, b / 4, b + 2, 1.5 * b], cm), why: 'Linia mijlocie în triunghi este jumătate din latura cu care e paralelă.', t: { dist: k ? 'MN' : 'BC' } }; }
    const b = R(3, 8), a = b + 2 * R(2, 5), h = 5, D = [1.5, h];
    return { ask: `ABCD este trapez, AB ∥ CD, AB = ${a} cm, CD = ${b} cm. M și N sunt mijloacele laturilor AD și BC. Lungimea segmentului MN este:`, fig: { p: { A: [0, 0], B: [a, 0], C: [1.5 + b, h], D, M: [.75, h / 2], N: [(a + 1.5 + b) / 2, h / 2] }, s: ['AB', 'BC', 'CD', 'DA', 'MN'], len: [['AB', cm(a)], ['CD', cm(b)]] }, opts: va((a + b) / 2, [a + b, (a - b) / 2, a - b], cm), why: `Linia mijlocie în trapez este media bazelor: (${a} + ${b}) : 2 = ${(a + b) / 2}.`, t: { dist: 'MN' } };
  } },
  /* ---------- Patrulatere și cerc ---------- */
  { id: 'g-paralelogram', cat: 'Patrulatere și cerc', name: 'Unghiurile paralelogramului', make() {
    const a = 5 * R(9, 16), D = pol(6, a), op = R(0, 1);
    return { ask: `ABCD este paralelogram și ∢A = ${a}°. Măsura unghiului ${op ? 'C' : 'B'} este:`, fig: { p: { A: [0, 0], B: [10, 0], C: [10 + D[0], D[1]], D }, s: ['AB', 'BC', 'CD', 'DA'], arc: [['BAD', gr(a)], [op ? 'BCD' : 'ABC', '?']] }, opts: va(op ? a : 180 - a, [op ? 180 - a : a, 90 - a, 360 - a, 90], gr), why: op ? 'Unghiurile opuse ale paralelogramului sunt egale.' : `Unghiurile alăturate au suma 180°: 180° − ${a}° = ${180 - a}°.`, t: { ang: op ? 'BCD' : 'ABC' } };
  } },
  { id: 'g-arii', cat: 'Patrulatere și cerc', name: 'Arii', make() {
    const k = R(0, 3);
    if (k === 0) { const b = R(7, 14), h = R(3, 6), x = R(2, 3); return { ask: `ABCD este paralelogram, AB = ${b} cm, iar înălțimea DE = ${h} cm. Aria este:`, fig: { p: { A: [0, 0], B: [b, 0], C: [b + x, h], D: [x, h], E: [x, 0] }, s: ['AB', 'BC', 'CD', 'DA', 'DE'], right: ['DEB'], len: [['AB', cm(b)]] }, opts: va(b * h, [b * h / 2, 2 * (b + h), b + h], cm2), why: `Baza ori înălțimea: ${b} · ${h} = ${b * h}.`, t: { area: 'ABCD' } }; }
    if (k === 1) { const b = 2 * R(4, 8), h = R(4, 8), x = R(3, 5); return { ask: `În triunghiul ABC, BC = ${b} cm, iar înălțimea AD = ${h} cm. Aria este:`, fig: { p: { A: [x, h], B: [0, 0], C: [b, 0], D: [x, 0] }, s: ['AB', 'BC', 'CA', 'AD'], right: ['ADC'], len: [['BC', cm(b)]] }, opts: va(b * h / 2, [b * h, b + h, b * h / 4], cm2), why: `Baza ori înălțimea, supra 2: ${b} · ${h} : 2 = ${b * h / 2}.`, t: { area: 'ABC' } }; }
    if (k === 2) { const a = 2 * R(4, 7), b = 2 * R(2, 3); return { ask: `ABCD este romb, cu diagonalele AC = ${a} cm și BD = ${b} cm. Aria este:`, fig: { p: { A: [-a / 2, 0], B: [0, -b / 2], C: [a / 2, 0], D: [0, b / 2] }, s: ['AB', 'BC', 'CD', 'DA', 'AC', 'BD'] }, opts: va(a * b / 2, [a * b, a + b, a * b / 4], cm2), why: `Produsul diagonalelor supra 2: ${a} · ${b} : 2 = ${a * b / 2}.`, t: { area: 'ABCD' } }; }
    const b = R(3, 6), a = b + 2 * R(2, 4), h = R(3, 6), x = 2; return { ask: `ABCD este trapez, AB ∥ CD, AB = ${a} cm, CD = ${b} cm, iar înălțimea DE = ${h} cm. Aria este:`, fig: { p: { A: [0, 0], B: [a, 0], C: [x + b, h], D: [x, h], E: [x, 0] }, s: ['AB', 'BC', 'CD', 'DA', 'DE'], right: ['DEB'], len: [['AB', cm(a)], ['CD', cm(b)]] }, opts: va((a + b) * h / 2, [(a + b) * h, a * h, a * b], cm2), why: `Suma bazelor ori înălțimea, supra 2: (${a} + ${b}) · ${h} : 2.`, t: { area: 'ABCD' } };
  } },
  { id: 'g-cerc', cat: 'Patrulatere și cerc', name: 'Unghi înscris, unghi la centru', make() {
    const c = 10 * R(8, 14), k = R(0, 1), p = { O: [0, 0], A: pol(5, 90 + R(-25, 25)), B: pol(5, 270 - c / 2), C: pol(5, 270 + c / 2) };
    return k ? { ask: `A, B și C sunt pe cercul cu centrul O. Unghiul la centru BOC are ${c}°. Măsura unghiului BAC este:`, fig: { p, s: ['AB', 'AC', 'OB', 'OC'], circle: ['O', 5], at: { O: [0, 1.1] } }, opts: va(c / 2, [c, 180 - c, 2 * c, 90 - c / 2], gr), why: `Unghiul înscris este jumătate din unghiul la centru care cuprinde același arc: ${c}° : 2.`, t: { ang: 'BAC' } }
      : { ask: `A, B și C sunt pe cercul cu centrul O, iar ∢BAC = ${c / 2}°. Măsura arcului mic BC este:`, fig: { p, s: ['AB', 'AC'], dash: ['OB', 'OC'], circle: ['O', 5], at: { O: [0, 1.1] }, arc: [['BAC', gr(c / 2)]] }, opts: va(c, [c / 2, 180 - c / 2, 360 - c], gr), why: `Arcul are măsura dublă față de unghiul înscris: 2 · ${c / 2}°.`, t: { ang: 'BOC' } };
  } },
  /* ---------- Geometrie în spațiu ---------- */
  { id: 'g-cub', cat: 'Geometrie în spațiu', name: 'Unghiul a două drepte în cub', make() {
    const [d, e, v] = pick([['AC', 'DD′', 90], ['AB', 'CC′', 90], ['AC', 'B′D′', 90], ['AB′', 'CD', 45], ['AD′', 'BC', 45], ['AC', 'A′B′', 45], ['BC′', 'A′D′', 45], ['AB′', 'BC′', 60], ['A′B', 'AC', 60], ['AD′', 'AC', 60], ['AB′', 'CD′', 90]]);
    return { ask: `ABCDA′B′C′D′ este cub. Măsura unghiului dreptelor ${d} și ${e} este:`, fig: cubFig([d, e]), opts: [v, ...[30, 45, 60, 90].filter(x => x !== v)].map(gr),
      why: v === 90 ? 'Muți una dintre drepte paralel, până se întâlnesc: formează un unghi drept.' : v === 45 ? 'Muți latura paralel, lângă diagonala feței. Diagonala unui pătrat face 45° cu latura.' : 'Muți o diagonală paralel. Apare un triunghi cu toate laturile diagonale de față, deci echilateral.', t: { cub: [d, e] } };
  } },
  { id: 'g-volume', cat: 'Geometrie în spațiu', name: 'Arii și volume', make() {
    const a = R(2, 6), b = R(2, 5), c = R(3, 8);
    return pick([
      { ask: `Volumul unui cub cu muchia de ${a} cm este:`, opts: va(a ** 3, [6 * a * a, 3 * a, a * a], cm3), why: `Muchia la puterea a treia: ${a}³ = ${a ** 3}.`, t: { num: `${a}*${a}*${a}` } },
      { ask: `Aria totală a unui cub cu muchia de ${a} cm este:`, opts: va(6 * a * a, [4 * a * a, a ** 3, 12 * a, a * a], cm2), why: `Cubul are 6 fețe, fiecare cu aria ${a * a} cm².`, t: { num: `2*(${a}*${a}+${a}*${a}+${a}*${a})` } },
      { ask: `Un paralelipiped dreptunghic are dimensiunile ${a} cm, ${b} cm și ${c} cm. Volumul este:`, opts: va(a * b * c, [a + b + c, 2 * (a * b + b * c + a * c), a * b + c], cm3), why: `Înmulțești cele trei dimensiuni: ${a} · ${b} · ${c}.`, t: { num: `${a}*${b}*${c}` } },
      { ask: `O piramidă are aria bazei de ${3 * a} cm² și înălțimea de ${c} cm. Volumul este:`, opts: va(a * c, [3 * a * c, 1.5 * a * c, 3 * a + c], cm3), why: `Aria bazei ori înălțimea, supra 3: ${3 * a} · ${c} : 3 = ${a * c}.`, t: { num: `${3 * a}*${c}/3` } }]);
  } },
  /* ---------- Completări după programa oficială EN 2027 (ordinul 5.757/2026) ---------- */
  { id: 'e-multimi', cat: 'Numere', name: 'Operații cu mulțimi', make() {
    const a = R(1, 4), k = R(2, 3), A = [0, 1, 2, 3].map(i => a + i), B = [0, 1, 2].map(i => a + k + i), op = pick(['∪', '∩', '\\']);
    const f = l => `{${l.join(', ')}}`, U = [...new Set([...A, ...B])], I = A.filter(x => B.includes(x)), dif = A.filter(x => !B.includes(x)), dif2 = B.filter(x => !A.includes(x)), v = { '∪': U, '∩': I, '\\': dif };
    return { ask: `Dacă A = ${f(A)} și B = ${f(B)}, atunci A ${op} B este:`, opts: uniq([f(v[op]), f(U), f(I), f(dif), f(dif2), f(B)]), why: { '∪': 'Reuniunea are toate elementele, fiecare scris o singură dată.', '∩': 'Intersecția are doar elementele care apar în ambele mulțimi.', '\\': 'Diferența A \\ B are elementele din A care nu sunt în B.' }[op],
      t: { ok: s => { const S = s.match(/\d+/g).map(Number); for (let x = 0; x < 30; x++) { const i = A.includes(x), j = B.includes(x); if (S.includes(x) !== (op === '∪' ? i || j : op === '∩' ? i && j : i && !j)) return false; } return true; } } };
  } },
  { id: 'e-puteri', cat: 'Numere', name: 'Reguli de calcul cu puteri', make() {
    const a = pick([2, 3, 5, 7]), m = R(3, 6), n = R(2, m - 1), p = k => k === 1 ? `${a}` : `${a}${sup(k)}`, o = R(0, 2);
    const [math, v, w, y] = [[`${p(m)} · ${p(n)}`, m + n, [m * n, m - n, m + n + 1], 'La înmulțire aduni exponenții'], [`${p(m)} : ${p(n)}`, m - n, [m + n, m * n, m - n + 1], 'La împărțire scazi exponenții'], [`(${p(m)})${sup(n)}`, m * n, [m + n, m - n, m * n + 1], 'La puterea unei puteri înmulțești exponenții']][o];
    return { ask: 'Rezultatul calculului este:', math, opts: uniq([v, ...w, v + 2, v + 3].map(p)), why: `${y}: ${m} ${'+−·'[o]} ${n} = ${v}. Baza rămâne ${a}.`, t: { num: [`(${a}^${m})*(${a}^${n})`, `(${a}^${m})/(${a}^${n})`, `(${a}^${m})^${n}`][o] } };
  } },
  { id: 'e-prime', cat: 'Numere', name: 'Numere prime', make() {
    const c = [51, 57, 87, 91, 39, 69, 77, 49, 93, 63].sort(() => Math.random() - .5).slice(0, 3), d = n => { let i = 2; while (n % i) i++; return i; };
    return { ask: 'Care dintre numere este prim?', opts: [pick([29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]), ...c].map(N), why: `Celelalte au divizori: ${c.map(n => `${n} = ${d(n)} · ${n / d(n)}`).join(', ')}.`, t: { ok: s => { let k = 0; for (let i = 1; i <= +s; i++) if (+s % i === 0) k++; return k === 2; } } };
  } },
  { id: 'e-unitati', cat: 'Numere', name: 'Unități de măsură', make() {
    const [u, w, f, x, y] = pick([['m', 'cm', 100, 10, '1 m = 100 cm'], ['km', 'm', 1000, 100, '1 km = 1000 m'], ['m²', 'cm²', 10000, 100, '1 m² = 100 · 100 = 10 000 cm²'], ['m²', 'dm²', 100, 10, '1 m² = 10 · 10 = 100 dm²'], ['m³', 'dm³', 1000, 10, '1 m³ = 10 · 10 · 10 = 1000 dm³'], ['dm³', 'cm³', 1000, 100, '1 dm³ = 10 · 10 · 10 = 1000 cm³'], ['m³', 'litri', 1000, 100, '1 m³ = 1000 dm³, iar 1 dm³ = 1 litru'], ['ore', 'minute', 60, 100, '1 oră = 60 de minute']]), n = R(3, 9) / 2;
    return { ask: `Transformă: ${N(n)} ${u} = ... ${w}`, opts: va(n * f, [n * x, n * f * 10, n * f / 10, n * f / 100]), why: `${y}. Înmulțești ${N(n)} cu ${f}.`, t: { num: `${n}*${f}` } };
  } },
  { id: 'e-ponderata', cat: 'Numere reale', name: 'Media aritmetică ponderată', make() {
    const a = R(4, 8), d = pick([1, 2]), b = a + d, [p, q] = pick([[1, 3], [3, 1], [1, 4], [4, 1], [2, 3], [3, 2]]), v = (a * p + b * q) / (p + q);
    return { ask: `Media ponderată a numerelor ${a} și ${b}, cu ponderile ${p} și ${q}, este:`, opts: va(v, [(a + b) / 2, a * p + b * q, (a * q + b * p) / (p + q)]), why: `(${a} · ${p} + ${b} · ${q}) : (${p} + ${q}) = ${a * p + b * q} : ${p + q} = ${N(v)}. Împarți la suma ponderilor.`, t: { f: () => { const l = [...Array(p).fill(a), ...Array(q).fill(b)]; return l.reduce((x, y) => x + y) / l.length; } } };
  } },
  { id: 'e-rationalizare', cat: 'Numere reale', name: 'Raționalizarea numitorului', make() {
    const b = pick([2, 3, 5, 6, 7]), k = R(2, 5), a = k * b;
    return { ask: 'Fracția este egală cu:', math: `frac{${a}}{√{${b}}}`, opts: [`${k}√${b}`, `${a}√${b}`, `√${b}`, `${k}`], why: `Amplifici cu √${b}: ${a}√${b}/${b} = ${k}√${b}.`, t: { f: () => a / Math.sqrt(b) } };
  } },
  { id: 'e-intervale', cat: 'Numere reale', name: 'Reuniunea și intersecția intervalelor', make() {
    const a = R(-6, 0), c = a + R(1, 3), b = c + R(1, 3), d = b + R(1, 4), l = pick('[('), r = pick('])'), l2 = pick('[('), r2 = pick('])'), i = R(0, 1), I = (x, p, y, q) => `${x}${N(p)}, ${N(y)}${q}`;
    const inn = (x, s, p, q, e) => (x > p || s === '[' && x === p) && (x < q || e === ']' && x === q), f = q => q === '(' ? '[' : q === '[' ? '(' : q === ')' ? ']' : ')';
    return { ask: `Dacă A = ${I(l, a, b, r)} și B = ${I(l2, c, d, r2)}, atunci A ${i ? '∩' : '∪'} B este:`, opts: i ? [I(l2, c, b, r), I(l, a, d, r2), I(l, a, c, f(l2) === '(' ? ')' : ']'), I(f(l2), c, b, r)] : [I(l, a, d, r2), I(l2, c, b, r), I(f(l), a, d, r2), I(l, a, d, f(r2))], why: i ? `Partea comună merge de la ${N(c)} la ${N(b)}. Capătul rămâne deschis sau închis, cum era.` : `Împreună acoperă tot de la ${N(a)} la ${N(d)}, pentru că intervalele se suprapun.`, t: { iv: x => { const u = inn(x, l, a, b, r), v = inn(x, l2, c, d, r2); return i ? u && v : u || v; } } };
  } },
  { id: 'e-descompunere', cat: 'Calcul algebric', name: 'Descompunerea în factori', make() {
    const a = R(2, 7), k = R(2, 5), g = R(0, 2);
    if (g === 0) return { ask: 'Forma descompusă în factori este:', math: `${k}x² + ${k * a}x`, opts: [`${k}x(x + ${a})`, `${k}x(x + ${k * a})`, `${k}(x + ${a})`, `x(x + ${k * a})`], why: `Factorul comun este ${k}x: ${k}x · x + ${k}x · ${a}.`, t: { same: `${k}x² + ${k * a}x` } };
    if (g === 1) { const m = R(0, 1), s = m ? '−' : '+', o = m ? '+' : '−', e = `x² ${s} ${2 * a}x + ${a * a}`; return { ask: 'Forma descompusă în factori este:', math: e, opts: [`(x ${s} ${a})²`, `(x ${o} ${a})²`, `(x − ${a})(x + ${a})`, `(x ${s} ${2 * a})²`], why: `${a * a} = ${a}², iar ${2 * a}x = 2 · x · ${a}, deci e pătratul unei paranteze.`, t: { same: e } }; }
    const b = a + R(1, 3), e = `x² + ${a + b}x + ${a * b}`; return { ask: 'Forma descompusă în factori este:', math: e, opts: [`(x + ${a})(x + ${b})`, `(x − ${a})(x − ${b})`, `(x + 1)(x + ${a * b})`, `(x + ${a})(x − ${b})`], why: `Cauți două numere cu produsul ${a * b} și suma ${a + b}: ${a} și ${b}.`, t: { same: e } };
  } },
  { id: 'e-fractii-alg', cat: 'Calcul algebric', name: 'Simplificarea fracțiilor algebrice', make() {
    const a = R(2, 8), g = R(0, 2), [n, d, o, y] = [[`x² − ${a * a}`, `x + ${a}`, [`x − ${a}`, `x + ${a}`, `x² − ${a}`, `x`], `x² − ${a * a} = (x − ${a})(x + ${a}).`], [`x² + ${2 * a}x + ${a * a}`, `x + ${a}`, [`x + ${a}`, `x + ${2 * a}`, `x − ${a}`, `x² + ${a}`], `Sus este (x + ${a})².`], [`x² + ${a}x`, 'x', [`x + ${a}`, `x² + ${a}`, `${a}x`, `x² + ${a}x`], `Dai factor comun x: x(x + ${a}).`]][g];
    return { ask: 'După simplificare, fracția este egală cu:', math: `frac{${n}}{${d}}`, opts: o, why: `${y} Simplifici doar factori, nu termeni dintr-o sumă.`, t: { same: `frac{${n}}{${d}}` } };
  } },
  { id: 'e-sistem', cat: 'Ecuații și funcții', name: 'Sisteme de două ecuații', make() {
    const x = R(1, 7); let y; do y = nz(-4, 7); while (y === x); const k = R(1, 3), p = (a, b) => `(${N(a)}, ${N(b)})`;
    return { ask: 'Soluția (x, y) a sistemului este:', sys: [`${sum([[k, 'x'], [1, 'y']])} = ${N(k * x + y)}`, `x − y = ${N(x - y)}`], opts: uniq([p(x, y), p(y, x), p(x, -y), p(x + 1, y - 1), p(x + 1, y + 1)]), why: `Aduni ecuațiile și y dispare: ${k + 1}x = ${N(k * x + y + x - y)}, deci x = ${x}, apoi y = ${N(y)}.`, t: { sys: true } };
  } },
  { id: 'e-inecuatie', cat: 'Ecuații și funcții', name: 'Inecuații', make() {
    const a = pick([2, 3, 4, -2, -3, -1]), s = nz(-5, 5), b = nz(-6, 6), c = a * s + b, op = pick(['≤', '<', '≥', '>']), left = /[≤<]/.test(op) === a > 0, cl = /[≤≥]/.test(op), L = c => `x ∈ (−∞, ${N(s)}${c ? ']' : ')'}`, G = c => `x ∈ ${c ? '[' : '('}${N(s)}, ∞)`;
    return { ask: 'Mulțimea soluțiilor inecuației este:', math: `${sum([[a, 'x'], [b, '']])} ${op} ${N(c)}`, opts: left ? [L(cl), G(cl), L(!cl), G(!cl)] : [G(cl), L(cl), G(!cl), L(!cl)], why: `${sum([[a, 'x']])} ${op} ${N(c - b)}. ${a < 0 ? 'Împarți la un număr negativ, deci semnul se întoarce.' : 'Împarți la un număr pozitiv, deci semnul rămâne.'}`, t: { set: x => { const v = a * x + b; return op === '≤' ? v <= c + 1e-9 : op === '<' ? v < c - 1e-9 : op === '≥' ? v >= c - 1e-9 : v > c + 1e-9; } } };
  } },
  { id: 'e-gradul2', cat: 'Ecuații și funcții', name: 'Ecuația de gradul al doilea', make() {
    const p = nz(-5, 5); let q; do q = nz(-5, 6); while (q === p || q === -p); const e = sum([[1, 'x²'], [-p - q, 'x'], [p * q, '']]), S = (a, b) => `x ∈ {${N(Math.min(a, b))}, ${N(Math.max(a, b))}}`;
    return { ask: 'Soluțiile ecuației sunt:', math: `${e} = 0`, opts: uniq([S(p, q), S(-p, -q), S(p, -q), S(-p, q)]), why: `Produsul soluțiilor este ${N(p * q)}, iar suma este ${N(p + q)}: ${N(p)} și ${N(q)}.`, t: { eq: e } };
  } },
  { id: 'e-problema', cat: 'Ecuații și funcții', name: 'Probleme cu ecuații', make() {
    const x = R(4, 15), k = R(2, 4), d = R(2, 9);
    return pick([
      { ask: `Suma a două numere este ${2 * x + d}, iar diferența lor este ${d}. Numărul mai mare este:`, opts: va(x + d, [x, 2 * x, x + 2 * d]), why: `Scazi diferența și împarți la 2: (${2 * x + d} − ${d}) : 2 = ${x} e numărul mic. Cel mare este ${x} + ${d}.`, t: { f: () => { for (let a = 0; ; a++) if (a - (2 * x + d - a) === d) return a; } } },
      { ask: `Ana are de ${k} ori mai multe cărți decât Radu. Împreună au ${(k + 1) * x}. Câte cărți are Radu?`, opts: va(x, [k * x, (k + 1) * x / 2, x + k].filter(Number.isInteger)), why: `Radu are x, Ana ${k}x, deci ${k + 1}x = ${(k + 1) * x} și x = ${x}.`, t: { f: () => { for (let a = 0; ; a++) if (a + k * a === (k + 1) * x) return a; } } },
      { ask: `Mă gândesc la un număr. Îl înmulțesc cu ${k}, adun ${d} și obțin ${k * x + d}. Numărul este:`, opts: va(x, [k * x, x + d, k * x + d - k]), why: `Mergi invers: ${k * x + d} − ${d} = ${k * x}, apoi ${k * x} : ${k} = ${x}.`, t: { f: () => { for (let a = 0; ; a++) if (a * k + d === k * x + d) return a; } } }]);
  } },
  { id: 'e-distanta', cat: 'Ecuații și funcții', name: 'Distanța dintre două puncte', make() {
    const [p, q, d] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), a = R(-4, 3), b = R(-4, 3), s = pick([1, -1]);
    return { ask: `Distanța dintre punctele A(${N(a)}, ${N(b)}) și B(${N(a + p)}, ${N(b + s * q)}) este:`, opts: va(d, [p + q, d * d, q - p]), why: `Diferențele sunt ${p} și ${q}. Din Pitagora: √(${p * p} + ${q * q}) = √${d * d} = ${d}.`, t: { f: () => Math.hypot(a + p - a, b + s * q - b) } };
  } },
  { id: 'e-diagrama', cat: 'Date și diagrame', name: 'Citirea unei diagrame', make() {
    const Z = ['Lu', 'Ma', 'Mi', 'Jo', 'Vi'], v = []; while (v.length < 5) { const x = R(1, 9); if (!v.includes(x)) v.push(x); } const bars = Z.map((z, i) => [z, v[i]]), i = R(0, 3), j = i + 1, M = Math.max(...v), m = Math.min(...v), T = v.reduce((a, b) => a + b);
    return pick([
      { ask: `Diagrama arată câte cărți s-au împrumutat în fiecare zi. Câte s-au împrumutat ${['luni și marți', 'marți și miercuri', 'miercuri și joi', 'joi și vineri'][i]}, în total?`, fig: { bars }, opts: va(v[i] + v[j], [Math.max(v[i], v[j]), Math.abs(v[i] - v[j]), v[i] + v[j] - 2]), why: `Citești înălțimea celor două coloane: ${v[i]} + ${v[j]} = ${v[i] + v[j]}.`, t: { f: q => q.fig.bars[i][1] + q.fig.bars[j][1] } },
      { ask: 'Diagrama arată câte cărți s-au împrumutat în fiecare zi. Cu cât este mai mare cea mai înaltă coloană decât cea mai mică?', fig: { bars }, opts: va(M - m, [M, m, M + m]), why: `Cea mai mare valoare este ${M}, cea mai mică ${m}: ${M} − ${m} = ${M - m}.`, t: { f: q => { const l = q.fig.bars.map(b => b[1]).sort((a, b) => a - b); return l[4] - l[0]; } } },
      { ask: 'Diagrama arată câte cărți s-au împrumutat în fiecare zi. Câte s-au împrumutat în toată săptămâna?', fig: { bars }, opts: va(T, [T - v[4], T + 2, T - 1]), why: `Aduni toate coloanele: ${v.join(' + ')} = ${T}.`, t: { f: q => q.fig.bars.reduce((s, b) => s + b[1], 0) } }]);
  } },
  { id: 'e-tabel', cat: 'Date și diagrame', name: 'Citirea unui tabel', make() {
    const g = [6, 7, 8, 9, 10], n = g.map(() => R(1, 7)), k = pick([7, 8, 9]), T = n.reduce((a, b) => a + b), c = n.filter((_, i) => g[i] >= k).reduce((a, b) => a + b);
    return R(0, 1) ? { ask: `Tabelul arată notele la un test. Câți elevi au luat cel puțin nota ${k}?`, tab: [['Nota', ...g], ['Elevi', ...n]], opts: va(c, [c - n[g.indexOf(k)], T - c, T]), why: `„Cel puțin ${k}” include și nota ${k}: ${n.filter((_, i) => g[i] >= k).join(' + ')} = ${c}.`, t: { f: q => { let s = 0; q.tab[0].forEach((x, i) => { if (i && x >= k) s += q.tab[1][i]; }); return s; } } }
      : { ask: 'Tabelul arată notele la un test. Câți elevi au dat testul?', tab: [['Nota', ...g], ['Elevi', ...n]], opts: va(T, [5, 40, T - n[0]]), why: `Aduni rândul cu elevi: ${n.join(' + ')} = ${T}. Notele nu se adună.`, t: { f: q => q.tab[1].slice(1).reduce((a, b) => a + b) } };
  } },
  { id: 'g-unghiuri', cat: 'Unghiuri și triunghiuri', name: 'Complement, suplement, bisectoare', make() {
    const a = 2 * R(6, 42), k = R(0, 2);
    return [{ ask: `Complementul unghiului de ${a}° are măsura de:`, opts: va(90 - a, [180 - a, 360 - a, a], gr), why: `Două unghiuri complementare au suma 90°: 90° − ${a}°.`, t: { f: () => { for (let x = 0; ; x++) if (x + a === 90) return x; } } },
      { ask: `Suplementul unghiului de ${a}° are măsura de:`, opts: va(180 - a, [90 - a, 360 - a, a], gr), why: `Două unghiuri suplementare au suma 180°: 180° − ${a}°.`, t: { f: () => { for (let x = 0; ; x++) if (x + a === 180) return x; } } },
      { ask: `Semidreapta OC este bisectoarea unghiului AOB, iar ∢AOB = ${a}°. Măsura unghiului AOC este:`, opts: va(a / 2, [a, 2 * a, 90 - a / 2], gr), why: `Bisectoarea împarte unghiul în două părți egale: ${a}° : 2.`, t: { f: () => { for (let x = 0; ; x++) if (x + x === a) return x; } } }][k];
  } },
  { id: 'g-exterior', cat: 'Unghiuri și triunghiuri', name: 'Unghiul exterior', make() {
    const a = 5 * R(8, 14), b = 5 * R(8, 13), c = 180 - a - b, C = [10, 0], A = pol(10 * Math.sin(rad(c)) / Math.sin(rad(a)), b);
    return { ask: `În triunghiul ABC, ∢A = ${a}° și ∢B = ${b}°. Măsura unghiului exterior ACD este:`, fig: { p: { A, B: [0, 0], C, D: [15, 0] }, s: ['AB', 'BD', 'CA'], arc: [['BAC', gr(a)], ['ABC', gr(b)]] }, opts: va(a + b, [c, 180 - a, 180 - b, 90], gr), why: `Unghiul exterior este suma celor două unghiuri interioare nealăturate: ${a}° + ${b}°.`, t: { ang: 'ACD' } };
  } },
  { id: 'g-mediana', cat: 'Unghiuri și triunghiuri', name: 'Triunghiul dreptunghic: mediana și unghiul de 30°', make() {
    const c = 2 * R(3, 12);
    if (R(0, 1)) { const p = { A: [0, 0], B: [c * .8, 0], C: [0, c * .6], M: [c * .4, c * .3] }; return { ask: `Triunghiul ABC are ∢A = 90° și BC = ${c} cm. M este mijlocul lui BC. Lungimea medianei AM este:`, fig: { p, s: ['AB', 'BC', 'CA', 'AM'], right: ['BAC'] }, opts: va(c / 2, [c, c / 4, c / 3].filter(x => x * 2 % 1 === 0), cm), why: `Mediana dusă la ipotenuză este jumătate din ipotenuză: ${c} : 2.`, t: { dist: 'AM' } }; }
    return { ask: `Triunghiul ABC are ∢A = 90°, ∢B = 30° și BC = ${c} cm. Lungimea catetei AC este:`, fig: { p: { A: [0, 0], B: [c * Math.cos(rad(30)), 0], C: [0, c / 2] }, s: ['AB', 'BC', 'CA'], right: ['BAC'], arc: [['ABC', '30°']], len: [['BC', cm(c)]] }, opts: va(c / 2, [c, c / 4, 2 * c].filter(x => x * 2 % 1 === 0), cm), why: `Cateta opusă unghiului de 30° este jumătate din ipotenuză: ${c} : 2.`, t: { dist: 'AC' } };
  } },
  { id: 'g-inaltime', cat: 'Unghiuri și triunghiuri', name: 'Teorema înălțimii și a catetei', make() {
    if (R(0, 1)) { const [m, n, h] = pick([[4, 9, 6], [2, 8, 4], [9, 16, 12], [3, 12, 6], [4, 16, 8]]); return { ask: `Triunghiul ABC are ∢A = 90° și înălțimea AD. BD = ${m} cm și DC = ${n} cm. Lungimea înălțimii AD este:`, fig: { p: { A: [m, h], B: [0, 0], C: [m + n, 0], D: [m, 0] }, s: ['AB', 'BC', 'CA', 'AD'], right: ['BAC', 'ADC'], len: [['BD', N(m)], ['DC', N(n)]] }, opts: va(h, [(m + n) / 2, m * n, m + n], cm), why: `AD² = BD · DC = ${m} · ${n} = ${m * n}, deci AD = ${h}.`, t: { dist: 'AD' } }; }
    const [m, c, b] = pick([[4, 9, 6], [2, 8, 4], [9, 25, 15], [4, 25, 10], [3, 12, 6], [9, 16, 12]]), h = Math.sqrt(m * (c - m)); return { ask: `Triunghiul ABC are ∢A = 90° și înălțimea AD. BD = ${m} cm și BC = ${c} cm. Lungimea catetei AB este:`, fig: { p: { A: [m, h], B: [0, 0], C: [c, 0], D: [m, 0] }, s: ['AB', 'BC', 'CA', 'AD'], right: ['BAC', 'ADC'] }, opts: va(b, [m * c, c - m, (m + c) / 2], cm), why: `AB² = BD · BC = ${m} · ${c} = ${m * c}, deci AB = ${b}.`, t: { dist: 'AB' } };
  } },
  { id: 'g-asemenea', cat: 'Unghiuri și triunghiuri', name: 'Triunghiuri asemenea', make() {
    const k = R(2, 4), b = k * R(3, 6), h = 2 * k, A = [b * .3, h], M = [A[0] * (1 - 1 / k), h * (1 - 1 / k)], Q = [A[0] + (b - A[0]) / k, M[1]], S = b * h / 2, p = { A, B: [0, 0], C: [b, 0], M, N: Q }, s = ['AB', 'BC', 'CA', 'MN'];
    return R(0, 1) ? { ask: `În triunghiul ABC, MN ∥ BC, AB = ${k} · AM și BC = ${b} cm. Lungimea segmentului MN este:`, fig: { p, s }, opts: va(b / k, [b, b - k, b * k], cm), why: `Triunghiurile AMN și ABC sunt asemenea, cu raportul 1/${k}: ${b} : ${k} = ${b / k}.`, t: { dist: 'MN' } }
      : { ask: `În triunghiul ABC, MN ∥ BC și AB = ${k} · AM. Aria triunghiului ABC este ${S} cm². Aria triunghiului AMN este:`, fig: { p, s }, opts: va(S / k / k, [S / k, S - S / k, S], cm2), why: `Raportul ariilor este pătratul raportului de asemănare: ${S} : ${k * k} = ${N(S / k / k)}.`, t: { area: 'AMN' } };
  } },
  { id: 'g-greutate', cat: 'Unghiuri și triunghiuri', name: 'Centrul de greutate', make() {
    const m = 3 * R(2, 7), w = m * .7, k = R(0, 2), p = { A: [0, m], B: [-w, -1], C: [w, 1], M: [0, 0], G: [0, m / 3] }, fig = { p, s: ['AB', 'BC', 'CA', 'AM'], dots: ['G'], at: { G: [1, 0] } };
    return [{ ask: `G este centrul de greutate al triunghiului ABC, iar mediana AM are ${m} cm. Lungimea lui AG este:`, fig, opts: va(2 * m / 3, [m / 3, m / 2, m], cm), why: `G este la două treimi de vârf: 2/3 din ${m}.`, t: { dist: 'AG' } }, { ask: `G este centrul de greutate al triunghiului ABC, iar mediana AM are ${m} cm. Lungimea lui GM este:`, fig, opts: va(m / 3, [2 * m / 3, m / 2, m], cm), why: `G este la o treime de latură: ${m} : 3.`, t: { dist: 'GM' } }, { ask: `G este centrul de greutate al triunghiului ABC și GM = ${m / 3} cm. Lungimea medianei AM este:`, fig, opts: va(m, [2 * m / 3, m / 6, m / 3 + 3].filter(Number.isInteger), cm), why: `GM este o treime din mediană: 3 · ${m / 3} = ${m}.`, t: { dist: 'AM' } }][k];
  } },
  { id: 'g-regulate', cat: 'Patrulatere și cerc', name: 'Triunghi echilateral, pătrat, hexagon', make() {
    const l = 2 * R(1, 6), r3 = k => (k === 1 ? '' : N(k)) + '√3', r2 = k => (k === 1 ? '' : N(k)) + '√2', k = R(0, 3), T = { A: [l / 2, l * Math.sqrt(3) / 2], B: [0, 0], C: [l, 0], D: [l / 2, 0] }, Q = { A: [0, 0], B: [l, 0], C: [l, l], D: [0, l] }, H = Object.fromEntries([...'ABCDEF'].map((n, i) => [n, pol(l, 60 * i)])), u = x => x + ' cm', u2 = x => x + ' cm²';
    return [{ ask: `Triunghiul ABC este echilateral, cu latura de ${l} cm. Înălțimea AD are lungimea:`, fig: { p: T, s: ['AB', 'BC', 'CA', 'AD'], right: ['ADC'] }, opts: uniq([r3(l / 2), r3(l), N(l / 2), r2(l / 2)]).map(u), why: `Înălțimea este l√3/2: ${l}√3/2 = ${r3(l / 2)}.`, t: { dist: 'AD' } },
      { ask: `Triunghiul ABC este echilateral, cu latura de ${l} cm. Aria este:`, fig: { p: { A: T.A, B: T.B, C: T.C }, s: ['AB', 'BC', 'CA'] }, opts: uniq([r3(l * l / 4), r3(l * l / 2), r3(l * l), N(l * l / 2)]).map(u2), why: `Aria este l²√3/4: ${l * l}√3/4 = ${r3(l * l / 4)}.`, t: { area: 'ABC' } },
      { ask: `ABCD este pătrat cu latura de ${l} cm. Diagonala AC are lungimea:`, fig: { p: Q, s: ['AB', 'BC', 'CD', 'DA', 'AC'] }, opts: uniq([r2(l), N(2 * l), r3(l), r2(2 * l)]).map(u), why: `Diagonala pătratului este l√2, din Pitagora: ${l}² + ${l}² = 2 · ${l}².`, t: { dist: 'AC' } },
      { ask: `ABCDEF este hexagon regulat cu latura de ${l} cm. Aria este:`, fig: { p: H, s: ['AB', 'BC', 'CD', 'DE', 'EF', 'FA'], dash: ['AD', 'BE', 'CF'] }, opts: uniq([r3(1.5 * l * l), r3(l * l / 4), r3(l * l), r3(3 * l * l)]).map(u2), why: `Hexagonul are 6 triunghiuri echilaterale: 6 · ${r3(l * l / 4)} = ${r3(1.5 * l * l)}.`, t: { area: 'ABCDEF' } }][k];
  } },
  { id: 'g-diagonale', cat: 'Patrulatere și cerc', name: 'Dreptunghi și romb', make() {
    const [a, b, c] = pick(TRI.slice(0, 4));
    return R(0, 1) ? { ask: `ABCD este dreptunghi, cu AB = ${b} cm și BC = ${a} cm. Diagonala BD are lungimea:`, fig: { p: { A: [0, 0], B: [b, 0], C: [b, a], D: [0, a] }, s: ['AB', 'BC', 'CD', 'DA', 'BD'], right: ['DAB'], len: [['AB', cm(b)]] }, opts: va(c, [a + b, 2 * c, b + 1], cm), why: `Triunghiul ABD este dreptunghic: BD² = ${b}² + ${a}² = ${c}².`, t: { dist: 'BD' } }
      : { ask: `ABCD este romb, cu diagonalele AC = ${2 * b} cm și BD = ${2 * a} cm. Latura AB are lungimea:`, fig: { p: { A: [-b, 0], B: [0, -a], C: [b, 0], D: [0, a], O: [0, 0] }, s: ['AB', 'BC', 'CD', 'DA', 'AC', 'BD'], right: ['COD'], at: { O: [-.8, .9] } }, opts: va(c, [a + b, 2 * c, b + 1], cm), why: `Diagonalele se înjumătățesc și sunt perpendiculare: AB² = ${b}² + ${a}² = ${c}².`, t: { dist: 'AB' } };
  } },
  { id: 'g-disc', cat: 'Patrulatere și cerc', name: 'Lungimea cercului și aria discului', make() {
    const r = R(2, 9), k = R(0, 2), L = x => `${N(x)}π cm`, S = x => `${N(x)}π cm²`;
    return [{ ask: `Un cerc are raza de ${r} cm. Lungimea cercului este:`, opts: va(2 * r, [r, r * r, 4 * r], L), why: `Lungimea este 2πr = 2 · ${r}π.`, t: { f: () => 2 * PI2 * r } }, { ask: `Un disc are raza de ${r} cm. Aria discului este:`, opts: va(r * r, [2 * r, r, 4 * r], S), why: `Aria este πr² = ${r}²π.`, t: { f: () => PI2 * r * r } }, { ask: `Un cerc are lungimea de ${2 * r}π cm. Raza cercului este:`, opts: va(r, [2 * r, r / 2, r * r], cm), why: `2πr = ${2 * r}π, deci r = ${r}.`, t: { ok: (x, q, ev) => Math.abs(2 * PI2 * ev(x) - 2 * r * Math.PI) < 1e-6 } }][k];
  } },
  { id: 'g-tangenta', cat: 'Patrulatere și cerc', name: 'Tangenta la cerc', make() {
    let [r, x, d] = pick(TRI.slice(0, 4)); if (R(0, 1) && d < 14) [r, x] = [x, r];
    return { ask: `PA este tangentă în A la cercul cu centrul O și raza de ${r} cm, iar OP = ${d} cm. Lungimea lui PA este:`, fig: { p: { O: [0, 0], P: [d, 0], A: [r * r / d, r * x / d] }, s: ['OP', 'PA', 'OA'], circle: ['O', r], right: ['OAP'], at: { O: [-.9, .4] } }, opts: va(x, [d - r, d + r, d], cm), why: `Raza OA e perpendiculară pe tangentă. Din Pitagora: PA² = ${d}² − ${r}² = ${x}².`, t: { dist: 'PA' } };
  } },
  { id: 'g-poligon', cat: 'Patrulatere și cerc', name: 'Unghiurile poligoanelor', make() {
    const [n, s] = pick([[5, 'pentagon'], [6, 'hexagon'], [8, 'octogon'], [4, 'patrulater']]), v = 180 - 360 / n;
    if (n === 4) { const a = 5 * R(14, 20), b = 5 * R(14, 20), c = 5 * R(12, 18), d = 360 - a - b - c; return { ask: `Într-un patrulater convex, trei unghiuri au ${a}°, ${b}° și ${c}°. Al patrulea are:`, opts: va(d, [180 - c, 360 - a - b, 90], gr), why: `Suma unghiurilor unui patrulater convex este 360°.`, t: { f: () => { for (let x = 1; ; x++) if (a + b + c + x === 2 * 180) return x; } } }; }
    return { ask: `Fiecare unghi al unui ${s} regulat are măsura de:`, opts: va(v, [360 / n, 90, 180 - 180 / n, v + 15], gr), why: `Suma unghiurilor este (${n} − 2) · 180° = ${(n - 2) * 180}°, iar ${(n - 2) * 180}° : ${n} = ${N(v)}°.`, t: { f: () => { const [a, b, c] = [0, 1, 2].map(i => pol(1, 360 * i / n)), u = [a[0] - b[0], a[1] - b[1]], w = [c[0] - b[0], c[1] - b[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; } } };
  } },
  { id: 'g-rotunde', cat: 'Geometrie în spațiu', name: 'Cilindru, con, sferă', make() {
    const r = R(2, 6), h = 3 * R(1, 4), v3 = x => `${N(x)}π cm³`, v2 = x => `${N(x)}π cm²`, [a, b, c] = pick(TRI.slice(0, 4)), q = 3 * R(1, 2);
    return pick([
      { ask: `Un cilindru are raza de ${r} cm și înălțimea de ${h} cm. Volumul este:`, opts: va(r * r * h, [2 * r * h, r * h, r * r * h / 3], v3), why: `Aria bazei ori înălțimea: π · ${r}² · ${h}.`, t: { f: () => rot(() => r, h) } },
      { ask: `Un con are raza de ${r} cm și înălțimea de ${h} cm. Volumul este:`, opts: va(r * r * h / 3, [r * r * h, r * h, 2 * r * h], v3), why: `O treime din cilindru: π · ${r}² · ${h} : 3.`, t: { f: () => rot(x => r * x / h, h) } },
      { ask: `Un cilindru are raza de ${r} cm și înălțimea de ${h} cm. Aria laterală este:`, opts: va(2 * r * h, [r * h, r * r * h, 2 * r * (r + h)], v2), why: `Desfășurat, este un dreptunghi cu laturile 2πr și h: 2π · ${r} · ${h}.`, t: { f: () => 2 * PI2 * r * h } },
      { ask: `Un con are raza de ${a} cm și înălțimea de ${b} cm. Generatoarea are lungimea:`, opts: va(c, [a + b, b - a, c + 1], cm), why: `Raza, înălțimea și generatoarea formează un triunghi dreptunghic: ${a}² + ${b}² = ${c}².`, t: { f: () => Math.hypot(a, b) } },
      { ask: `Un con are raza de ${a} cm și generatoarea de ${c} cm. Aria laterală este:`, opts: va(a * c, [a * a, 2 * a * c, a * b], v2), why: `Aria laterală este πrG = π · ${a} · ${c}.`, t: { f: () => c * c / 2 * (2 * PI2 * a / c) } },
      { ask: `O sferă are raza de ${q} cm. Volumul este:`, opts: va(4 * q ** 3 / 3, [4 * q * q, q ** 3, 4 * q ** 3], v3), why: `Volumul este 4πr³/3 = 4 · ${q ** 3}π : 3.`, t: { f: () => rot(x => Math.sqrt(q * q - (x - q) ** 2), 2 * q) } },
      { ask: `O sferă are raza de ${r} cm. Aria este:`, opts: va(4 * r * r, [r * r, 2 * r * r, 4 * r], v2), why: `Aria este 4πr² = 4 · ${r * r}π.`, t: { f: () => { const V = z => rot(x => Math.sqrt(Math.max(0, z * z - (x - z) ** 2)), 2 * z), e = 1e-3; return (V(r + e) - V(r - e)) / (2 * e) - 4 * PI2 * e * e / 3; } } }]);
  } },
  { id: 'g-prisme', cat: 'Geometrie în spațiu', name: 'Prisme și piramide', make() {
    const l = 2 * R(1, 4), h = R(3, 9), [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5], [8, 6, 10]]), r3 = k => `${k === 1 ? '' : N(k)}√3 cm³`;
    return pick([
      { ask: `O prismă dreaptă are baza triunghi echilateral cu latura de ${l} cm și înălțimea de ${h} cm. Volumul este:`, opts: uniq([l * l / 4 * h, l * l * h, l * l / 2 * h, l * h, 3 * l * h].map(r3)), why: `Aria bazei este ${l}²√3/4 = ${l * l / 4 === 1 ? '' : l * l / 4}√3, ori înălțimea ${h}.`, t: { f: () => { const s = 1.5 * l; return Math.sqrt(s * (s - l) ** 3) * h; } } },
      { ask: `O piramidă patrulateră regulată are latura bazei de ${2 * a} cm și înălțimea de ${b} cm. Apotema piramidei are:`, opts: va(c, [a + b, 2 * a, c + 1], cm), why: `Apotema bazei este ${2 * a} : 2 = ${a}. Din Pitagora: ${a}² + ${b}² = ${c}².`, t: { f: () => Math.hypot(0 - a, 0 - 0, b - 0) } },
      { ask: `O piramidă patrulateră regulată are latura bazei de ${2 * a} cm și apotema piramidei de ${c} cm. Aria laterală este:`, opts: va(4 * a * c, [2 * a * c, 8 * a * c, 4 * a * a], cm2), why: `Patru triunghiuri cu baza ${2 * a} și înălțimea ${c}: 4 · ${2 * a} · ${c} : 2.`, t: { f: () => { const m = Math.hypot(a, c), s = (2 * a + 2 * m) / 2; return 4 * Math.sqrt(s * (s - 2 * a) * (s - m) ** 2); } } },
      { ask: `O prismă dreaptă are baza pătrat cu latura de ${l} cm și înălțimea de ${h} cm. Aria laterală este:`, opts: va(4 * l * h, [l * l * h, 2 * l * h, 4 * l * h + 2 * l * l], cm2), why: `Perimetrul bazei ori înălțimea: ${4 * l} · ${h}.`, t: { f: () => l * h + l * h + l * h + l * h } }]);
  } },
  { id: 'g-diagonala', cat: 'Geometrie în spațiu', name: 'Diagonala cubului și a paralelipipedului', make() {
    if (R(0, 1)) { const a = R(2, 9); return { ask: `Un cub are muchia de ${a} cm. Diagonala cubului are lungimea:`, opts: [`${a}√3 cm`, `${a}√2 cm`, `${3 * a} cm`, `${2 * a}√3 cm`], why: `Diagonala cubului este l√3. Cu l√2 ai găsi doar diagonala unei fețe.`, t: { f: () => Math.hypot(a, a, a) } }; }
    const [a, b, c, d] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [3, 4, 12, 13]]); return { ask: `Un paralelipiped dreptunghic are dimensiunile ${a} cm, ${b} cm și ${c} cm. Diagonala are lungimea:`, opts: va(d, [a + b + c, d * d, d + 1], cm), why: `d² = ${a}² + ${b}² + ${c}² = ${d * d} = ${d}².`, t: { f: () => Math.hypot(Math.hypot(a, b), c) } };
  } },
  { id: 'g-plan', cat: 'Geometrie în spațiu', name: 'Dreaptă și plan în cub', make() {
    if (R(0, 1)) { const [d, pl, v] = pick([['AB′', 'ABC', 45], ['AD′', 'ABC', 45], ['AA′', 'ABC', 90], ['A′B′', 'ABC', 0], ['AB', 'BCC′', 90], ['AC', 'BCC′', 45], ['BC′', 'ABC', 45], ['AC', 'BDD′', 90]]);
      return { ask: `ABCDA′B′C′D′ este cub. Unghiul dintre dreapta ${d} și planul (${pl}) are măsura:`, fig: cubFig([d]), opts: uniq([v, 45, 90, 60, 30]).map(gr), why: v === 90 ? 'Dreapta este perpendiculară pe plan.' : v ? 'Unghiul se ia între dreaptă și proiecția ei pe plan. Diagonala unui pătrat face 45° cu latura.' : 'Dreapta este paralelă cu planul, deci unghiul este 0°.', t: { lp: [d, pl] } }; }
    const a = 2 * R(2, 6), [P, pl, f, y] = pick([['A′', 'ABC', a, 'Distanța este muchia AA′, perpendiculară pe plan.'], ['A', 'BCC′', a, 'Distanța este muchia AB, perpendiculară pe plan.'], ['A', 'BDD′', 0, `AC e perpendiculară pe plan, deci distanța este jumătate din diagonala AC = ${a}√2.`]]);
    return { ask: `ABCDA′B′C′D′ este cub cu muchia de ${a} cm. Distanța de la punctul ${P} la planul (${pl}) este:`, fig: cubFig([]), opts: (f ? [`${a}`, `${a}√2`, `${a / 2}√2`, `${a / 2}`] : [`${a / 2}√2`, `${a}√2`, `${a}`, `${a / 2}`]).map(x => x + ' cm'), why: y, t: { dp: [P, pl, a] } };
  } },
  { id: 'e-statistica', cat: 'Date și diagrame', name: 'Mediană, mod, amplitudine', make() {
    const s = new Set(); while (s.size < 4) s.add(R(3, 15)); const u = [...s], d = pick(u), l = [...u, d].sort(() => Math.random() - .5), z = [...l].sort((a, b) => a - b), k = R(0, 2), med = z[2], am = z[4] - z[0];
    return { ask: `${['Mediana', 'Modul', 'Amplitudinea'][k]} setului de date este:`, math: l.join('; '), opts: va([med, d, am][k], [...[med, d, am], l[2], z[4]].filter(x => x !== [med, d, am][k])), why: [`Ordonezi datele: ${z.join(', ')}. Mediana e valoarea din mijloc, ${med}.`, `Modul este valoarea care apare cel mai des: ${d}, de două ori.`, `Amplitudinea este cea mai mare valoare minus cea mai mică: ${z[4]} − ${z[0]}.`][k],
      t: { ok: (x, q) => { const a = q.math.split('; ').map(Number), v = +x.replace('−', '-'); return k === 0 ? a.includes(v) && a.filter(y => y < v).length <= 2 && a.filter(y => y > v).length <= 2 : k === 1 ? a.filter(y => y === v).length === 2 : v === Math.max(...a.flatMap(x => a.map(y => x - y))); } } };
  } },
  { id: 'e-rapoarte', cat: 'Procente și proporții', name: 'Șir de rapoarte egale', make() {
    const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), k = R(2, 7), S = (a + b) * k, w = R(0, 1);
    return { ask: `Dacă x + y = ${S}, atunci ${w ? 'x' : 'y'} este:`, math: `x/${a} = y/${b}`, opts: va(w ? a * k : b * k, [w ? b * k : a * k, S / 2, k].filter(Number.isInteger)), why: `Fiecare raport este (x + y)/(${a} + ${b}) = ${S}/${a + b} = ${k}. Deci x = ${a * k}, y = ${b * k}.`, t: { f: () => { for (let x = 0; x <= S; x++) if (x * b === (S - x) * a) return w ? x : S - x; } } };
  } },
  { id: 'g-trunchi', cat: 'Geometrie în spațiu', name: 'Trunchiul de con', make() {
    const r = R(1, 3), d = R(1, 3), B = r + d, h = 3 * R(1, 3), V = h / 3 * (B * B + r * r + B * r), v3 = x => `${N(x)}π cm³`;
    return { ask: `Un trunchi de con are razele de ${B} cm și ${r} cm și înălțimea de ${h} cm. Volumul este:`, opts: va(V, [3 * V, h / 3 * (B * B + r * r), h * B * r], v3), why: `V = πh(R² + r² + Rr)/3 = π · ${h} · (${B * B} + ${r * r} + ${B * r}) : 3.`, t: { f: () => rot(x => B - d * x / h, h) } };
  } },
];
