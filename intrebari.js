// Fiecare tip face o întrebare nouă, cu alte numere. opts[0] e răspunsul corect; restul sunt greșeli tipice.
// „t” spune testelor cum să verifice răspunsul pe altă cale; aplicația nu îl folosește.
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = a => a[R(0, a.length - 1)];
export const nz = (a, b) => { let n; do n = R(a, b); while (!n); return n; };
export const N = n => String(n).replace("-", "−").replace(".", ",");
export const P = n => n < 0 ? `(${N(n)})` : String(n);
// sum([[2,'x'],[-1,'y'],[3,'']]) → „2x − y + 3”
export function sum(ts) {
  const out = ts.filter(t => t[0]).map(([c, v], i) => {
    const a = Math.abs(c), body = v && a === 1 ? v : `${a}${v}`;
    return i ? `${c < 0 ? '−' : '+'} ${body}` : (c < 0 ? '−' : '') + body;
  }).join(' ');
  return out || '0';
}
export const nums = (c, ...w) => { // variante numerice, completate cu valori apropiate
  const s = [...new Set([c, ...w])];
  for (const d of [1, -1, 2, -2, 3]) if (s.length < 4 && !s.includes(c + d)) s.push(c + d);
  return s.slice(0, 4).map(N);
};
export const set = a => `{${a.map(N).join(', ')}}`;
const det2 = (a, b, c, d) => a * d - b * c;

export const TYPES = [
  { id: 'scd', cat: 'Sisteme', name: 'Soluție unică: ce valori excluzi', make() {
    const a = nz(-5, 5); let b; do b = nz(-5, 5); while (b === a);
    const [x, y] = [a, b].sort((p, q) => p - q);
    return { ask: 'Un sistem 3×3 are determinantul de mai jos. Când are soluție unică?', math: `det A = (${sum([[1, 'm'], [-a, '']])})(${sum([[1, 'm'], [-b, '']])})`,
      opts: [`m ∈ ℝ \\ ${set([x, y])}`, `m ∈ ${set([x, y])}`, `m ∈ ℝ \\ ${set([-x, -y].sort((p, q) => p - q))}`, 'm ∈ ℝ'].filter((o, i, l) => l.indexOf(o) === i),
      why: 'Soluție unică ⇔ det A ≠ 0. Rezolvi det A = 0 și excluzi valorile găsite.', t: { roots: [a, b] } };
  } },
  { id: 'rang-minor', cat: 'Sisteme', name: 'Rangul nu e valoarea minorului', make() {
    const v = pick([3, 4, 5, -3, 1, 7]);
    return pick([
      { ask: `A este 3×3, det A = 0 și un minor de ordin 2 are valoarea ${N(v)}. Cât e rang A?`, opts: ['2', '3', '1', N(v > 3 ? v : 0)], why: 'Contează ordinul minorului nenul, nu valoarea lui. Minorul e de ordin 2 și nu e 0, deci rang A = 2.', t: { rang: [[v, 0, 0], [0, 1, 0], [0, 0, 0]] } },
      { ask: `A este 3×3 și det A = ${N(v)}. Cât e rang A?`, opts: ['3', '2', '1', '0'], why: 'det A ≠ 0 ⇒ rang A = 3, adică ordinul matricei.', t: { rang: [[v, 0, 0], [0, 1, 0], [0, 0, 1]] } },
      { ask: `A este 3×3, toți minorii de ordin 2 sunt 0, iar un element este ${N(v)}. Cât e rang A?`, opts: ['1', '2', '0', '3'], why: 'Toți minorii de ordin 2 sunt 0, dar matricea nu e nulă, deci rang A = 1.', t: { rang: [[v, v, 0], [1, 1, 0], [0, 0, 0]] } }]);
  } },
  { id: 'tip', cat: 'Sisteme', name: 'Simplu sau dublu nedeterminat', make() {
    const n = pick([3, 3, 4]), r = R(n - 2, n), T = ['compatibil determinat', 'compatibil simplu nedeterminat', 'compatibil dublu nedeterminat', 'incompatibil'];
    return { ask: `Un sistem compatibil are ${n} necunoscute și rang A = ${r}. Ce fel de sistem e?`, opts: [T[n - r], ...T.filter((_, i) => i !== n - r)],
      why: `Necunoscute secundare = ${n} − ${r} = ${n - r}. ${['Niciuna ⇒ determinat.', 'Una ⇒ simplu nedeterminat.', 'Două ⇒ dublu nedeterminat.'][n - r]}`,
      t: { aug: Array.from({ length: n }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i < r && (i === j || j === n) ? 1 : 0)) } };
  } },
  { id: 'rouche', cat: 'Sisteme', name: 'Compatibil sau incompatibil', make() {
    const v = nz(-6, 6);
    return pick([
      { ask: `Sistem 3×3 cu det A = 0. Minorul principal are ordinul 2, iar minorul caracteristic este ${N(v)}. Ce fel de sistem e?`, opts: ['incompatibil', 'compatibil simplu nedeterminat', 'compatibil determinat', 'compatibil dublu nedeterminat'], why: 'Un singur minor caracteristic nenul e de ajuns: sistemul e incompatibil (Rouché).', t: { aug: [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 0, v]] } },
      { ask: 'Sistem 3×3 cu det A = 0. Minorul principal are ordinul 2, iar minorul caracteristic este 0. Ce fel de sistem e?', opts: ['compatibil simplu nedeterminat', 'incompatibil', 'compatibil determinat', 'compatibil dublu nedeterminat'], why: 'Minorul caracteristic e 0 ⇒ compatibil. Apoi 3 − 2 = 1 necunoscută secundară ⇒ simplu nedeterminat.', t: { aug: [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 0, 0]] } },
      { ask: `Sistem 3×3 cu det A = ${N(v)}. Ce fel de sistem e?`, opts: ['compatibil determinat', 'incompatibil', 'compatibil simplu nedeterminat', 'depinde de termenii liberi'], why: 'det A ≠ 0 ⇒ soluție unică, oricare ar fi termenii liberi.', t: { aug: [[v, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 1]] } }]);
  } },
  { id: 'tripet', cat: 'Sisteme', name: 'Verifici soluția în toate ecuațiile', make() {
    const s = [R(-3, 4), R(-3, 4), R(-3, 4)], rows = [[1, 1, 1], [1, -1, pick([1, -1])], pick([[2, 0, 1], [0, 1, 2], [1, 2, 0]])];
    const val = (r, v) => r.reduce((a, c, i) => a + c * v[i], 0), bad = [], seen = new Set([String(s)]);
    // variantele greșite respectă prima ecuație, dar nu pe toate
    for (const d of [[1, -1, 0], [0, 1, -1], [1, 0, -1], [-1, 1, 0], [-1, 0, 1]]) { const v = s.map((x, i) => x + d[i]); if (bad.length < 3 && !seen.has(String(v)) && rows.some(r => val(r, v) !== val(r, s))) { bad.push(v); seen.add(String(v)); } }
    return { ask: 'Care e soluția (x, y, z)? Verifică în toate ecuațiile.', sys: rows.map(r => `${sum(r.map((c, i) => [c, 'xyz'[i]]))} = ${N(val(r, s))}`), opts: [s, ...bad].map(v => `(${v.map(N).join(', ')})`),
      why: 'Toate variantele merg în prima ecuație. Doar una merge în toate trei, de aceea verifici până la capăt.', t: { sys: true } };
  } },
  { id: 'nepatratic', cat: 'Sisteme', name: 'Rangul unei matrice nepătratice', make() {
    const m = R(2, 4); let n; do n = R(2, 5); while (n === m); const r = Math.min(m, n);
    return { ask: `A are ${m} linii și ${n} coloane. Care e cel mai mare rang posibil?`, opts: nums(r, Math.max(m, n), m * n, 1), why: 'Rangul nu poate depăși nici numărul de linii, nici pe cel de coloane.', t: { rang: Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 1 : 0)) } };
  } },
  { id: 'det2', cat: 'Determinanți', name: 'Determinant 2×2', make() {
    const a = nz(-5, 5), b = nz(-5, 5), c = nz(-4, 4), d = nz(-5, 5);
    return { ask: 'Cât e determinantul?', mat: [[a, b], [c, d]].map(r => r.map(N)), opts: nums(det2(a, b, c, d), a * d + b * c, b * c - a * d), why: `Principala minus secundara: ${P(a)}·${P(d)} − ${P(b)}·${P(c)} = ${N(a * d)} − ${P(b * c)}.`, t: { det: [[a, b], [c, d]] } };
  } },
  { id: 'det-zero', cat: 'Determinanți', name: 'Determinant 3×3 cu zerouri', make() {
    const m = [0, 1, 2].map(() => [0, 1, 2].map(() => R(-3, 3))), i = R(0, 2), j = R(0, 2), k = pick([-3, -2, 2, 3]);
    for (let q = 0; q < 3; q++) if (q !== j) m[i][q] = 0; m[i][j] = k;
    const mm = m.filter((_, p) => p !== i).map(r => r.filter((_, q) => q !== j)); if (!det2(...mm.flat())) { mm[0] = [1, 2]; mm[1] = [1, 3]; let p = 0; m.forEach((r, x) => { if (x !== i) { let q = 0; r.forEach((_, y) => { if (y !== j) r[y] = mm[p][q++]; }); p++; } }); }
    const M = det2(...mm.flat()), s = (i + j) % 2 ? -1 : 1;
    return { ask: 'Cât e determinantul? Dezvoltă după linia cu zerouri.', mat: m.map(r => r.map(N)), opts: nums(s * k * M, -s * k * M, M, s * M), why: `Tai linia și coloana lui ${N(k)}. Rămâne minorul ${N(M)}, iar semnul poziției e ${s > 0 ? 'plus' : 'minus'}: ${s < 0 ? '−' : ''}${P(k)}·${P(M)}.`, t: { det: m } };
  } },
  { id: 'complement', cat: 'Determinanți', name: 'Semnul complementului', make() {
    const i = R(1, 3), j = R(1, 3), M = nz(-7, 7), s = (i + j) % 2 ? -1 : 1;
    return { ask: `Minorul elementului de pe linia ${i}, coloana ${j} este ${N(M)}. Cât e complementul algebric?`, opts: nums(s * M, -s * M, i + j, 0), why: `Semnul e (−1)^(${i} + ${j}) = ${s > 0 ? '+1' : '−1'}. ${s < 0 ? `Minus ori ${P(M)} dă ${N(-M)}.` : 'Rămâne la fel.'}`, t: { num: `${(-1) ** (i + j)}*(${M})` } };
  } },
  { id: 'diag-minus', cat: 'Determinanți', name: 'Diagonalele cu minus la Sarrus', make() {
    const o = pick([['c·e·g', 'a·e·i', 'b·f·g', 'c·d·h'], ['a·f·h', 'a·e·i', 'c·d·h', 'b·f·g'], ['b·d·i', 'b·f·g', 'a·e·i', 'c·d·h']]);
    return { ask: 'La Sarrus, care produs se scade?', mat: [['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']], opts: o, why: 'Se scad diagonalele care pornesc din dreapta sus: c·e·g, a·f·h și b·d·i.', t: { sarrus: true } };
  } },
  { id: 'suma-linie', cat: 'Determinanți', name: 'Suma pe linie, înainte de C₁ + C₂ + C₃', make() {
    const a = R(1, 5), b = R(1, 5), c = nz(-2, 4), s = a + b + c, e = sum([[1, 'x'], [c, '']]);
    return { ask: 'Faci C₁ → C₁ + C₂ + C₃. Ce factor comun scoți?', mat: [[e, a, b], [b, e, a], [a, b, e]], opts: [[1, s], [1, s + 1], [1, s - 1], [3, s]].map(([k, n]) => sum([[k, 'x'], [n, '']])), why: `Pe fiecare linie: x + ${P(c)} + ${a} + ${b} = ${sum([[1, 'x'], [s, '']])}.`, t: { same: `x+(${c})+${a}+${b}` } };
  } },
  { id: 'minus-par', cat: 'Calcul algebric', name: 'Minus în fața parantezei', make() {
    if (R(0, 1)) { const k = R(2, 6), a = nz(-7, 7), v = pick(['x', 'm', 'a']);
      return { ask: 'Desfă paranteza:', math: `−${k}(${sum([[1, v], [a, '']])})`, opts: [[-k, -k * a], [-k, k * a], [-k, a], [k, -k * a]].map(([p, q]) => sum([[p, v], [q, '']])), why: 'Înmulțești fiecare termen, cu tot cu semn. Minus ori minus dă plus.', t: { same: `-${k}*(${v}+(${a}))` } }; }
    const a = nz(-8, 9), b = nz(-9, 9), c = nz(-9, 9);
    return { ask: 'Cât face?', math: `${N(a)} − (${sum([[b, 'x'], [c, '']])})`, opts: [...new Set([[-b, a - c], [-b, a + c], [b, a + c], [b, a - c]].map(([p, q]) => sum([[p, 'x'], [q, '']])))], why: 'Minusul schimbă toate semnele din paranteză, nu doar pe primul.', t: { same: `${a}-(${b}*x+(${c}))` } };
  } },
  { id: 'patrat', cat: 'Calcul algebric', name: 'Pătratul unei paranteze', make() {
    const a = R(1, 6), s = pick([-1, 1]), v = pick(['m', 'x']), u = pick([-1, 1]);
    return { ask: 'Cât e pătratul?', math: `(${sum([[u, v], [s * a, '']])})²`, opts: [[1, 2 * u * s * a, a * a], [1, -2 * u * s * a, a * a], [1, 2 * u * s * a, -a * a], [1, 0, a * a]].map(([p, q, r]) => sum([[p, v + '²'], [q, v], [r, '']])), why: 'Primul la pătrat, plus dublul produsului cu semnul lui, plus al doilea la pătrat. Pătratele sunt mereu cu plus.', t: { same: `(${u}*${v}+(${s * a}))**2` } };
  } },
  { id: 'produs', cat: 'Calcul algebric', name: 'Produs de paranteze cu minus', make() {
    const a = R(1, 5), b = R(1, 5);
    return { ask: 'Desfă parantezele:', math: `(${a} − x)(${b} − x)`, opts: [[a * b, -(a + b), 1], [a * b, -(a + b), -1], [a * b, a + b, 1], [a * b, a + b, -1]].map(([p, q, r]) => sum([[p, ''], [q, 'x'], [r, 'x²']])), why: '(−x)(−x) = +x², iar termenii cu x rămân cu minus.', t: { same: `(${a}-x)*(${b}-x)` } };
  } },
  { id: 'dif-patrate', cat: 'Calcul algebric', name: 'Diferență de pătrate', make() {
    const a = R(2, 9), q = a * a;
    if (R(0, 1)) return { ask: 'Descompune:', math: `${q} − m²`, opts: [`(${a} − m)(${a} + m)`, `(${q} − m)(${q} + m)`, `(${a} − m)²`, `(m − ${a})(m + ${a})`], why: 'a² − b² = (a − b)(a + b), cu bazele, nu cu pătratele lor.', t: { same: `${q}-m**2` } };
    return { ask: 'Simplifică:', math: `(x² − ${q}) : (x − ${a})`, opts: [`x + ${a}`, `x − ${a}`, `x + ${q}`, `x² − ${a}`], why: `x² − ${q} = (x − ${a})(x + ${a}). Se simplifică x − ${a} și rămâne x + ${a}.`, t: { same: `(x**2-${q})/(x-${a})` } };
  } },
  { id: 'dif-cuburi', cat: 'Calcul algebric', name: 'Diferență de cuburi', make() {
    const a = R(1, 4), l = a === 1 ? '' : a;
    if (R(0, 1)) return { ask: 'Descompune:', math: 'b³ − c³', opts: ['(b − c)(b² + bc + c²)', '(b − c)(b² + 2bc + c²)', '(b − c)(b² − bc + c²)', '(b − c)³'], why: 'La cuburi e bc, nu 2bc. Dublul produsului e doar la pătratul sumei.', t: { same: 'b**3-c**3' } };
    return { ask: 'Descompune:', math: `x³ − ${a ** 3}`, opts: [`(x − ${a})(x² + ${l}x + ${a * a})`, `(x − ${a})(x² + ${2 * a}x + ${a * a})`, `(x − ${a})(x² − ${l}x + ${a * a})`, `(x − ${a})³`], why: `a³ − b³ = (a − b)(a² + ab + b²), aici cu b = ${a}. Termenul din mijloc nu se dublează.`, t: { same: `x**3-${a ** 3}` } };
  } },
  { id: 'factor', cat: 'Calcul algebric', name: 'Factor comun, verificat înapoi', make: () => pick([
    { ask: 'Dă factor comun:', math: 'za − zc', opts: ['z(a − c)', 'z(a + c)', 'a(z − c)', 'z(c − a)'], why: 'Semnul din expresie rămâne în paranteză. Verifici desfăcând înapoi.', t: { same: 'z*a-z*c' } },
    { ask: 'Dă factor comun:', math: 'c²a − a²c', opts: ['ac(c − a)', 'a(c² − a)', 'ac(a − c)', 'c(ca − a)'], why: 'Factorul comun e ac, prezent în ambii termeni. ac·c = ac², ac·a = a²c.', t: { same: 'c**2*a-a**2*c' } },
    { ask: 'Dă factor comun:', math: 'b(c² − a²) + ab(c − a)', opts: ['b(c − a)(c + 2a)', 'b(c − a)(c + a)', 'b(c − a)(2c + a)', 'ab(c − a)(c + a)'], why: 'Scoți b(c − a). Rămâne (c + a) + a = c + 2a.', t: { same: 'b*(c**2-a**2)+a*b*(c-a)' } },
    (() => { const k = R(2, 9); return { ask: 'Dă factor comun:', math: `−${k}x + ${k}`, opts: [`−${k}(x − 1)`, `−${k}(x + 1)`, `${k}(x − 1)`, `−${k}x(x − 1)`], why: `Când scoți −${k}, semnul lui +${k} se schimbă în paranteză.`, t: { same: `-${k}*x+${k}` } }; })(),
    { ask: 'Dă factor comun:', math: '(x − 1)x(x + 1) − 2(x − 1)', opts: ['(x − 1)(x² + x − 2)', '(x − 1)(x² + x) − 2', '(x − 1)(x² − x − 2)', '(x − 1)(x² + x + 2)'], why: 'Și −2 are factorul (x − 1), deci intră în paranteză: x(x + 1) − 2.', t: { same: '(x-1)*x*(x+1)-2*(x-1)' } }]) },
  { id: 'doua-sol', cat: 'Ecuații și inecuații', name: 'Nu pierde o soluție', make() {
    const a = R(2, 9), p = pick([2, 3, 5, 6, 7]);
    return pick([
      { ask: 'Rezolvă în ℝ:', math: `m² = ${p}`, opts: [`m = ±√${p}`, `m = √${p}`, `m = ±${p}`, 'nu are soluții'], why: 'x² = a, cu a > 0, are mereu două soluții: +√a și −√a.', t: { eq: `x**2-${p}`, sols: 2 } },
      { ask: 'Rezolvă:', math: `x² + ${a}x = 0`, opts: [`x ∈ ${set([-a, 0])}`, `x = −${a}`, 'x = 0', `x ∈ ${set([0, a])}`], why: `x(x + ${a}) = 0: fiecare factor poate fi 0. Nu împarți la x, pentru că pierzi x = 0.`, t: { eq: `x**2+${a}*x`, sols: 2 } },
      { ask: 'Rezolvă:', math: `x³ − ${a * a}x = 0`, opts: [`x ∈ ${set([-a, 0, a])}`, `x ∈ ${set([-a, a])}`, `x ∈ ${set([0, a])}`, `x = ${a}`], why: `x(x² − ${a * a}) = 0 ⇒ x = 0 sau x = ±${a}.`, t: { eq: `x**3-${a * a}*x`, sols: 3 } },
      { ask: 'Rezolvă:', math: `x(x − ${a})(x + 1) = 0`, opts: [`x ∈ ${set([-1, 0, a])}`, `x ∈ ${set([-1, a])}`, `x ∈ ${set([-a, 0, 1])}`, `x = ${a}`], why: 'Nu desfaci produsul: pui fiecare factor egal cu 0, inclusiv x din față.', t: { eq: `x*(x-${a})*(x+1)`, sols: 3 } }]);
  } },
  { id: 'patrat-zero', cat: 'Ecuații și inecuații', name: '(m − a)² = 0 sau m² − a² = 0', make() {
    const a = R(1, 7), A = [`m = ${a}`, `m = ±${a}`, `m = −${a}`, 'nu are soluții'];
    return pick([
      { ask: 'Rezolvă:', math: `(m − ${a})² = 0`, opts: A, why: `Pătratul e 0 doar când m − ${a} = 0. E o singură soluție, rădăcină dublă.`, t: { eq: `(x-${a})**2`, sols: 1 } },
      { ask: 'Rezolvă:', math: `(m + ${a})² = 0`, opts: [A[2], A[1], A[0], A[3]], why: `m + ${a} = 0 ⇒ m = −${a}, o singură soluție.`, t: { eq: `(x+${a})**2`, sols: 1 } },
      { ask: 'Rezolvă:', math: `m² − ${a * a} = 0`, opts: [A[1], A[0], A[2], A[3]], why: `m² = ${a * a} ⇒ m = ±${a}. Două soluții.`, t: { eq: `x**2-${a * a}`, sols: 2 } }]);
  } },
  { id: 'gr3-radacina', cat: 'Ecuații și inecuații', name: 'Rădăcina ecuației de gradul 3', make() {
    let a, b, c; do { a = nz(-3, 3); b = nz(-3, 3); c = -a - b; } while (!c || Math.abs(c) > 5);
    const p = a * b + a * c + b * c, q = -a * b * c, f = x => x ** 3 + p * x + q, w = [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6].filter(f);
    w.sort(() => Math.random() - .5);
    return { ask: 'Care dintre numere e rădăcină?', math: `${sum([[1, 'x³'], [p, 'x'], [q, '']])} = 0`, opts: [a, ...w.slice(0, 3)].map(N), why: 'La gradul 3 nu merge Δ. Cauți printre divizorii termenului liber și înlocuiești, apoi descompui.', t: { root: `x**3+(${p})*x+(${q})` } };
  } },
  { id: 'delta', cat: 'Ecuații și inecuații', name: 'Δ complet', make() {
    const b = nz(-6, 6), c = nz(-6, 6), a = pick([1, 1, 2]);
    return { ask: 'Cât e Δ?', math: `${sum([[a, 'x²'], [b, 'x'], [c, '']])} = 0`, opts: nums(b * b - 4 * a * c, b * b + 4 * a * c, b * b - c, b - 4 * a * c), why: `Δ = b² − 4ac = ${b * b} − 4·${a}·${P(c)} = ${N(b * b - 4 * a * c)}. ${c < 0 ? 'Cu c negativ, −4ac iese cu plus.' : ''}`, t: { num: `(${b})**2-4*${a}*(${c})` } };
  } },
  { id: 'radacini', cat: 'Ecuații și inecuații', name: 'Semnul rădăcinilor', make() {
    const a = nz(-6, 6); let b; do b = nz(-6, 6); while (b === a || b === -a);
    const s = v => `x ∈ ${set([...v].sort((p, q) => p - q))}`;
    return { ask: 'Care sunt rădăcinile?', math: `${sum([[1, 'x²'], [-a - b, 'x'], [a * b, '']])} = 0`, opts: [s([a, b]), s([-a, -b]), s([-a, b]), s([a, -b])], why: `Suma rădăcinilor e −b/a = ${N(a + b)}, iar produsul e c/a = ${N(a * b)}. Atenție la −b.`, t: { eq: `x**2+(${-a - b})*x+(${a * b})`, sols: 2 } };
  } },
  { id: 'varf', cat: 'Funcții', name: 'Vârful parabolei', make() {
    const a = pick([1, 1, 2, -1]), v = nz(-4, 4), b = -2 * a * v, k = R(-5, 6), c = a * v * v + k, f = sum([[a, 'x²'], [b, 'x'], [c, '']]), w = a > 0 ? 'minimă' : 'maximă', p = a > 0 ? 'minim' : 'maxim';
    if (R(0, 1)) return { ask: `În ce punct x are funcția valoarea ${w}?`, math: `f(x) = ${f}`, opts: nums(v, -v, k, b), why: `x_V = −b/(2a) = ${N(-b)}/${P(2 * a)} = ${N(v)}. Valoarea ${w} ar fi f(${N(v)}) = ${N(k)}.`, t: { num: `-(${b})/(2*(${a}))` } };
    return { ask: `Care e valoarea ${w} a funcției?`, math: `f(x) = ${f}`, opts: nums(k, v, c, -k), why: `Punctul de ${p} e x_V = ${N(v)}, dar se cere valoarea: f(${N(v)}) = ${N(k)}.`, t: { num: `(${a})*(${v})**2+(${b})*(${v})+(${c})` } };
  } },
  { id: 'inecuatie', cat: 'Ecuații și inecuații', name: 'Inecuații: interval, nu ±', make() {
    const a = R(2, 7), q = a * a;
    return pick([
      { ask: 'Rezolvă:', math: `x² < ${q}`, opts: [`x ∈ (−${a}, ${a})`, `x < ±${a}`, `x < ${a}`, `x ∈ (−∞, −${a}) ∪ (${a}, ∞)`], why: `Rădăcinile sunt ±${a}, iar între ele x² − ${q} e negativ.`, t: { ineq: [x => x * x < q, x => x > -a && x < a] } },
      { ask: 'Rezolvă:', math: `x² > ${q}`, opts: [`x ∈ (−∞, −${a}) ∪ (${a}, ∞)`, `x > ±${a}`, `x > ${a}`, `x ∈ (−${a}, ${a})`], why: `În afara rădăcinilor, x² − ${q} are semnul lui a, adică plus.`, t: { ineq: [x => x * x > q, x => x < -a || x > a] } },
      { ask: 'Rezolvă:', math: `−x > ${a}`, opts: [`x < −${a}`, `x > −${a}`, `x < ${a}`, `x > ${a}`], why: 'La înmulțirea cu −1 se schimbă și semnele, și sensul inegalității.', t: { ineq: [x => -x > a, x => x < -a] } },
      { ask: 'Rezolvă:', math: `(x − 1)(x − ${a + 1}) ≤ 0`, opts: [`x ∈ [1, ${a + 1}]`, `x ∈ (1, ${a + 1})`, `x ∈ (−∞, 1]`, `x ≤ ${a + 1}`], why: 'Între rădăcini semnul e contrar lui a. La ≤ capetele intră în interval.', t: { ineq: [x => (x - 1) * (x - a - 1) <= 0, x => x >= 1 && x <= a + 1] } }]);
  } },
  { id: 'log', cat: 'Funcții', name: 'Logaritmi: condiții și notație', make() {
    const a = R(1, 6);
    return pick([
      { ask: 'Ce condiție de existență pui?', math: `log₂(x − ${a}) + log₂(x + ${a})`, opts: [`x > ${a}`, `x > −${a}`, `x ≠ ±${a}`, `x ≥ ${a}`], why: `Fiecare argument trebuie să fie > 0: x > ${a} și x > −${a}. Rămâne x > ${a}.`, t: { set: x => x - a > 0 && x + a > 0 } },
      { ask: `O ecuație care conține log₂ x te duce la x = ±${a + 1}. Ce soluții păstrezi?`, opts: [`x = ${a + 1}`, `x = ±${a + 1}`, `x = −${a + 1}`, 'niciuna'], why: 'log₂ x există doar pentru x > 0, deci soluția negativă pică.', t: { set: x => x * x === (a + 1) ** 2 && x > 0 } },
      { ask: 'Notezi t = log₂ x. Cum scrii (log₂ x)²?', opts: ['t²', '2t', 't + 2', 't/2'], why: '(log₂ x)² = t². Doar log₂(x²) e 2t.', t: { sub: [Math.log2, x => Math.log2(x) ** 2] } },
      { ask: 'Notezi t = log₂ x, cu x > 0. Cum scrii log₂(x²)?', opts: ['2t', 't²', 't + 2', 't/2'], why: 'Exponentul coboară în față: log₂(x²) = 2 · log₂ x = 2t.', t: { sub: [Math.log2, x => Math.log2(x * x)] } }]);
  } },
  { id: 'expo', cat: 'Funcții', name: 'Substituția t = 2ˣ', make() {
    const b = pick([2, 3, 5]), k = R(1, 3);
    return pick([
      { ask: `Notezi t = ${b}ˣ. Cum scrii ${b * b}ˣ?`, opts: ['t²', '2t', b === 2 ? 't + 2' : `${b}t`, `${b * b}t`], why: `${b * b}ˣ = (${b}²)ˣ = (${b}ˣ)² = t².`, t: { sub: [x => b ** x, x => (b * b) ** x] } },
      { ask: `Cu t = 2ˣ ai găsit t = ${2 ** k} și t = −1. Ce soluții are ecuația în x?`, opts: [`x = ${k}`, `x = ${2 ** k}`, `x ∈ ${set([0, k])}`, `x ∈ ${set([-1, 2 ** k])}`], why: `t = 2ˣ > 0, deci t = −1 pică. 2ˣ = ${2 ** k} ⇒ x = ${k}.`, t: { set: x => 2 ** x === 2 ** k || 2 ** x === -1 } }]);
  } },
  { id: 'comb', cat: 'Numărare', name: 'Combinări de n luate câte 2', make() {
    const n = R(4, 10), c = n * (n - 1) / 2;
    if (R(0, 1)) return { ask: `Cât e C²ₙ pentru n = ${n}?`, opts: nums(c, 2 * c, n * 2, c + n), why: `C²ₙ = n(n − 1)/2 = ${n}·${n - 1}/2. Fără împărțirea la 2 ai aranjamente.`, t: { num: `${n}*${n - 1}/2` } };
    return { ask: `C²ₙ = ${c}. Cât e n?`, opts: nums(n, 2 * c, -(n - 1), n - 1), why: `n(n − 1) = ${2 * c} = ${n}·${n - 1}. Răspunsul e n, nu produsul, iar n e natural.`, t: { num: `(1+Math.sqrt(1+8*${c}))/2` } };
  } },
  { id: 'progresie', cat: 'Progresii', name: 'Progresie aritmetică: poziția termenului', make() {
    const a = R(-4, 6), r = nz(-3, 5), n = R(4, 10), v = a + (n - 1) * r, z = 'a' + String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
    if (R(0, 1)) return { ask: `Progresie aritmetică: a₁ = ${N(a)}, r = ${N(r)}. Cât e ${z}?`, opts: nums(v, v + r, v - r, a + n), why: `aₙ = a₁ + (n − 1)r, deci ${n - 1} pași de ${N(r)}, nu ${n}.`, t: { num: `${a}+${n - 1}*(${r})` } };
    return { ask: `Progresie aritmetică: ${z} = ${N(v)}, r = ${N(r)}. Cât e a₁?`, opts: nums(a, a - r, a + r, v - n), why: `${z} = a₁ + ${n - 1}r, deci a₁ = ${N(v)} − ${P((n - 1) * r)}.`, t: { num: `${v}-${n - 1}*(${r})` } };
  } },
  { id: 'cos2a', cat: 'Trigonometrie', name: 'cos 2a', make() {
    const d = pick([3, 5]), n = R(1, d - 1), c = d * d - 2 * n * n, q = d * d;
    if (R(0, 1)) return { ask: 'Cu ce e egal cos 2a?', opts: ['1 − 2sin²a', '1 + 2sin²a', '2sin²a − 1', '1 − sin²a'], why: 'cos 2a = cos²a − sin²a = 1 − 2sin²a = 2cos²a − 1.', t: { same: '1-2S' } };
    return { ask: `sin a = ${n}/${d}. Cât e cos 2a?`, opts: [...new Set([[c, q], [-c, q], [q - n * n, q], [q + 2 * n * n, q], [c + 1, q]].map(([x, y]) => `${N(x)}/${y}`))].slice(0, 4), why: `cos 2a = 1 − 2sin²a = 1 − 2·${n * n}/${q}.`, t: { num: `1-2*(${n}/${d})**2` } };
  } },
  { id: 'compatibil', cat: 'Sisteme', name: 'Compatibil nu înseamnă soluție unică', make() {
    const a = nz(-5, 5); let b; do b = nz(-5, 5); while (b === a || b === -a);
    const D = `det A = (${sum([[1, 'm'], [-a, '']])})(${sum([[1, 'm'], [-b, '']])})`, both = set([a, b].sort((p, q) => p - q));
    return pick([
      { ask: `Sistem 3×3. Pentru m = ${N(a)} este nedeterminat, pentru m = ${N(b)} este incompatibil. Pentru ce m e compatibil?`, math: D, opts: [`m ∈ ℝ \\ ${set([b])}`, `m ∈ ℝ \\ ${both}`, `m = ${N(a)}`, 'm ∈ ℝ'], why: `det A ≠ 0 e sigur compatibil. Nedeterminat înseamnă tot compatibil. Pică doar m = ${N(b)}.`, t: { set: m => (m - a) * (m - b) !== 0 || m === a } },
      { ask: `Sistem 3×3, incompatibil pentru m = ${N(a)} și pentru m = ${N(b)}. Pentru ce m e compatibil?`, math: D, opts: [`m ∈ ℝ \\ ${both}`, 'm ∈ ℝ', `m ∈ ${both}`, `m ∈ ℝ \\ ${set([a])}`], why: 'În rest det A ≠ 0, deci sistemul are soluție unică.', t: { set: m => (m - a) * (m - b) !== 0 } }]);
  } },
  { id: 'radicali', cat: 'Calcul algebric', name: 'Radicali la aceeași putere', make() {
    if (R(0, 1)) { const [a, b] = pick([[2, 3], [3, 5], [2, 2], [5, 11], [3, 6], [5, 12], [6, 14], [7, 19]]), lt = a ** 3 < b ** 2, s = c => `√${a} ${c} ∛${b}`;
      return { ask: 'Care relație e adevărată?', opts: [s(lt ? '<' : '>'), s(lt ? '>' : '<'), s('=')], why: `Ridici la puterea 6: ${a}³ = ${a ** 3} și ${b}² = ${b * b}, iar ${a ** 3} ${lt ? '<' : '>'} ${b * b}.`, t: { rel: [Math.sqrt(a), Math.cbrt(b)] } }; }
    const p = R(1, 3), q = p + 1, c = q * q - p * p + 1;
    return { ask: 'Câte numere întregi x verifică relația?', math: `${p} ≤ √x ≤ ${q}`, opts: nums(c, c - 1, 2, c + 1), why: `Ridici la pătrat: ${p * p} ≤ x ≤ ${q * q}, adică ${c} numere. Se numără și capetele.`, t: { count: x => x >= 0 && Math.sqrt(x) >= p && Math.sqrt(x) <= q } };
  } },
  { id: 'radical-delta', cat: 'Ecuații și inecuații', name: '√Δ în formula rădăcinilor', make() {
    if (R(0, 1)) { const a = pick([1, 2]), k = R(1, 4) * a, D = k * k;
      return { ask: `O ecuație de gradul 2 are a = ${a} și Δ = ${D}. Cât e |x₁ − x₂|?`, opts: nums(k / a, D, k * 2, D / a), why: `|x₁ − x₂| = √Δ/|a| = ${k}/${a} = ${k / a}.`, t: { num: `Math.sqrt(${D})/${a}` } }; }
    let x, y; do { x = R(-5, 4); y = x + R(2, 5); } while (!x || !y || x + y === 0 || y > 7);
    const s = x + y, d = y - x, D = d * d, o = (p, q) => `x ∈ ${set([p, q])}`;
    return { ask: `Δ = ${D}. Care sunt rădăcinile?`, math: `${sum([[1, 'x²'], [-s, 'x'], [x * y, '']])} = 0`, opts: [...new Set([o(x, y), o((s - D) / 2, (s + D) / 2), o(-y, -x), o(s - d, s + d)])], why: `x = (${N(s)} ± √${D})/2 = (${N(s)} ± ${d})/2. În formulă intră √Δ, nu Δ.`, t: { eq: `x**2+(${-s})*x+(${x * y})` } };
  } },
  { id: 'modul', cat: 'Ecuații și inecuații', name: 'Inecuații cu modul', make() {
    const a = R(1, 6), b = R(2, 6), i = (p, q) => `x ∈ [${N(p)}, ${N(q)}]`;
    return pick([
      { ask: 'Rezolvă:', math: `|x − ${a}| ≤ ${b}`, opts: [...new Set([i(a - b, a + b), `x ≤ ${a + b}`, i(-a - b, a + b), i(-a - b, b - a)])], why: `−${b} ≤ x − ${a} ≤ ${b}, apoi aduni ${a} peste tot.`, t: { set: x => Math.abs(x - a) <= b } },
      { ask: 'Rezolvă:', math: `|x| > ${b}`, opts: [`x ∈ (−∞, −${b}) ∪ (${b}, ∞)`, `x > ${b}`, `x > ±${b}`, `x ∈ (−${b}, ${b})`], why: `Distanța până la 0 e mai mare ca ${b}, deci două intervale, unite cu ∪.`, t: { set: x => Math.abs(x) > b } },
      { ask: 'Rezolvă:', math: `|x − ${2 * a}| ≤ |x|`, opts: [`x ≥ ${a}`, `x ≥ ${2 * a}`, `x ≤ ${a}`, 'x ≥ 0'], why: `x e mai aproape de ${2 * a} decât de 0, deci e de la mijloc în sus: x ≥ ${a}.`, t: { set: x => Math.abs(x - 2 * a) <= Math.abs(x) } }]);
  } },
  { id: 'comb-conditie', cat: 'Numărare', name: 'Când există combinările', make() {
    const n = R(5, 12);
    return pick([
      { ask: `Combinări de ${n} luate câte k. Pentru câte valori ale lui k există?`, opts: nums(n + 1, n, n - 1, 2 * n), why: `k natural, de la 0 la ${n}, deci ${n + 1} valori. Nu uita de 0.`, t: { count: k => k >= 0 && k <= n } },
      { ask: `Cât fac combinări de ${n} luate câte ${n}?`, opts: nums(1, n, 0, n * n), why: `Iei toate cele ${n} elemente. Asta se poate face într-un singur fel.`, t: { comb: [n, n] } },
      { ask: `Cât fac combinări de ${n} luate câte ${n - 1}?`, opts: nums(n, n - 1, 1, n * (n - 1)), why: `Alegi ${n - 1}, adică lași unul pe dinafară: ${n} feluri.`, t: { comb: [n, n - 1] } }]);
  } },
];
