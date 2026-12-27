// Evaluarea Națională, clasa a VIII-a: Subiectul I (calcul) și Subiectul II (geometrie cu figură).
// Aceleași reguli ca în intrebari.js: opts[0] e corect, „t” spune testelor cum verifică pe altă cale.
import { R, pick, nz, N, P, sum, TYPES as BAC } from './intrebari.js';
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
    const p = {}, z = [['A', 0, 0], ['B', 1, 0], ['C', 1, 1], ['D', 0, 1]]; for (const [n, x, y] of z) { p[n] = [10 * x + 4.5 * y, 3.5 * y]; p[n + '′'] = [10 * x + 4.5 * y, 3.5 * y + 10]; }
    return { ask: `ABCDA′B′C′D′ este cub. Măsura unghiului dreptelor ${d} și ${e} este:`, fig: { p, s: ['AB', 'BC', 'A′B′', 'B′C′', 'C′D′', 'D′A′', 'AA′', 'BB′', 'CC′'], dash: ['CD', 'DA', 'DD′'], red: [d, e], at: { D: [-.9, -.4], 'B′': [1.1, .6] } }, opts: [v, ...[30, 45, 60, 90].filter(x => x !== v)].map(gr),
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
];
