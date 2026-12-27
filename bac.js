// Bac mate-info: legi de compoziție, polinoame, numere complexe, funcții, probabilități, vectori, geometrie.
// Aceleași reguli ca în intrebari.js. În „t”, f și ok verifică pe altă cale: numărare directă, coordonate, valori numerice.
import { R, pick, nz, N, P, sum } from './intrebari.js';
import { sup } from './formule.js';
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), rad = d => d * Math.PI / 180, uniq = a => [...new Set(a)].slice(0, 4);
const fr = (a, b) => { const g = gcd(a, b) * Math.sign(b); return b / g === 1 ? N(a / g) : `${N(a / g)}/${b / g}`; };
const va = (c, w, f = N) => { const s = [c]; for (const x of [...w, c + 1, c - 1, c + 2, c + 3]) if (s.length < 4 && !s.some(y => Math.abs(y - x) < 1e-9)) s.push(x); return s.map(f); };
const pol = (v, ...c) => sum(c.map((k, i) => { const p = c.length - 1 - i; return [k, p > 1 ? v + sup(p) : p ? v : '']; })); // pol('X', 1, 0, 2) → X² + 2
const cx = (a, b) => a || b ? sum([[a, ''], [b, 'i']]) : '0', pt = (x, y) => `(${N(x)}, ${N(y)})`, mul = ([a, b], [c, d]) => { const r = Math.hypot(a, b) * Math.hypot(c, d), u = Math.atan2(b, a) + Math.atan2(d, c); return [r * Math.cos(u), r * Math.sin(u)]; };
const hat = n => n + '\u0302', rhs = s => s.split(' = ')[1];
const lege = (q, ev) => (x, y) => ev(rhs(q.math), { x, y }); // legea citită din enunț
const exp = a => pick([() => ({ math: `x ∗ y = ${sum([[1, 'xy'], [-a, 'x'], [-a, 'y'], [a * a + a, '']])}`, mult: true }), () => ({ math: `x ∗ y = x + y ${a < 0 ? '+' : '−'} ${Math.abs(a)}`, mult: false })])();
const mn = (v, a) => `${v} ${a < 0 ? '+' : '−'} ${Math.abs(a)}`; // mn('x', −2) → x + 2
const TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];
const val = (c, x) => c.reduce((s, k) => s * x + k, 0);

export const BAC2 = [
  /* ---------- Legi de compoziție ---------- */
  { id: 'c-calcul', cat: 'Legi de compoziție', name: 'Calculezi x ∗ y', make() {
    const a = nz(-4, 5), { math, mult } = exp(a), m = R(1, 6), n = R(1, 6), v = mult ? (m - a) * (n - a) + a : m + n - a;
    return { ask: `Pe ℝ se definește legea de mai jos. Cât este ${m} ∗ ${n}?`, math, opts: va(v, [m * n, m + n, mult ? (m - a) * (n - a) : m + n + a, -v]), why: mult ? `Legea se scrie (x ${a < 0 ? '+' : '−'} ${Math.abs(a)})(y ${a < 0 ? '+' : '−'} ${Math.abs(a)}) ${a < 0 ? '−' : '+'} ${Math.abs(a)}: ${P(m - a)} · ${P(n - a)} ${a < 0 ? '−' : '+'} ${Math.abs(a)} = ${N(v)}.` : `Înlocuiești: ${m} + ${n} ${a < 0 ? '+' : '−'} ${Math.abs(a)} = ${N(v)}.`, t: { f: (q, ev) => lege(q, ev)(m, n) } };
  } },
  { id: 'c-neutru', cat: 'Legi de compoziție', name: 'Elementul neutru', make() {
    const a = nz(-4, 5), { math, mult } = exp(a), e = mult ? a + 1 : a;
    return { ask: 'Care este elementul neutru al legii?', math, opts: va(e, mult ? [a, 1, -a] : [0, -a, 1]), why: mult ? `x ∗ e = x înseamnă (${mn('x', a)})(${mn('e', a)}) = ${mn('x', a)}, deci ${mn('e', a)} = 1.` : `x + e ${a < 0 ? '+' : '−'} ${Math.abs(a)} = x, deci e = ${N(a)}. Elementul neutru nu e mereu 0.`, t: { ok: (o, q, ev) => [-2.5, 0, 3, 7].every(x => Math.abs(lege(q, ev)(x, ev(o)) - x) < 1e-9) } };
  } },
  { id: 'c-simetric', cat: 'Legi de compoziție', name: 'Simetricul unui element', make() {
    const a = nz(-3, 4), { math, mult } = exp(a), e = mult ? a + 1 : a, d = pick([2, 3, 4]), x = mult ? a + d : a + nz(-5, 5), s = mult ? a + 1 / d : 2 * a - x;
    const f = z => mult ? fr(Math.round(z * d), d) : N(z);
    return { ask: `Elementul neutru al legii este ${N(e)}. Care este simetricul lui ${N(x)}?`, math, opts: uniq((mult ? [s, 1 / d, a - 1 / d, -x, a + d - 1, 1 + a + 1 / d] : [s, -x, x + 1, a - x, x - 2 * a, s + 1, s + 2]).map(f)), why: mult ? `Din x ∗ x′ = ${N(e)} rezultă ${d} · (${mn('x′', a)}) = 1, deci x′ = ${N(a)} + 1/${d}.` : `${N(x)} + ${mn('x′', a)} = ${N(e)}, deci x′ = ${N(s)}.`, t: { ok: (o, q, ev) => { const L = lege(q, ev); return [1, 4.5].every(z => Math.abs(L(L(x, ev(o)), z) - z) < 1e-9); } } };
  } },
  { id: 'c-ecuatie', cat: 'Legi de compoziție', name: 'Ecuația x ∗ x = x', make() {
    const a = nz(-4, 5), S = (p, q) => `x ∈ {${N(p)}, ${N(q)}}`;
    return { ask: 'Care sunt soluțiile ecuației x ∗ x = x?', math: `x ∗ y = ${sum([[1, 'xy'], [-a, 'x'], [-a, 'y'], [a * a + a, '']])}`, opts: uniq([S(a, a + 1), S(0, 1), S(a - 1, a), S(-a, 1 - a)]), why: `Cu u = ${mn('x', a)}, ecuația devine u² = u, deci u = 0 sau u = 1. Nu împărți la u, pierzi soluția x = ${N(a)}.`, t: { eq: `x*x-2*(${a})*x+(${a * a + a})-x` } };
  } },
  { id: 'c-clase', cat: 'Legi de compoziție', name: 'Calcule în ℤₙ', make() {
    const n = pick([5, 6, 7, 8]), a = R(2, n - 1), b = R(2, n - 1), c = R(1, n - 1);
    if (R(0, 1)) { const v = (a * b + c) % n; return { ask: `Cât este rezultatul în ℤ${'₀₁₂₃₄₅₆₇₈₉'[n]}?`, math: `${hat(a)} · ${hat(b)} + ${hat(c)}`, opts: [v, ...[...Array(n).keys()].filter(x => x !== v).sort(() => Math.random() - .5).slice(0, 3)].map(hat), why: `${a} · ${b} + ${c} = ${a * b + c}, iar restul împărțirii la ${n} este ${v}.`, t: { ok: o => { let r = a * b + c; while (r >= n) r -= n; return parseInt(o) === r; } } }; }
    const m = pick([5, 7]), x = R(2, m - 1), y = [...Array(m).keys()].find(k => k * x % m === 1); return { ask: `În ℤ${'₀₁₂₃₄₅₆₇₈₉'[m]}, care este inversul lui ${hat(x)} față de înmulțire?`, opts: [y, ...[...Array(m).keys()].filter(k => k !== y && k).sort(() => Math.random() - .5).slice(0, 3)].map(hat), why: `${x} · ${y} = ${x * y}, care dă restul 1 la împărțirea cu ${m}.`, t: { ok: o => { let r = 0; for (let i = 0; i < parseInt(o); i++) r = (r + x) % m; return r === 1; } } };
  } },
  /* ---------- Polinoame ---------- */
  { id: 'p-rest', cat: 'Polinoame', name: 'Restul împărțirii la X − a', make() {
    const c = [1, nz(-3, 3), nz(-4, 4), nz(-6, 6)], a = pick([-2, -1, 1, 2]), v = val(c, a);
    return { ask: `Care este restul împărțirii lui f la X ${a < 0 ? '+' : '−'} ${Math.abs(a)}?`, math: `f = ${pol('X', ...c)}`, opts: va(v, [val(c, -a), c[3], -v]), why: `Restul este f(${N(a)}) = ${N(v)}. Atenție la semn: X ${a < 0 ? '+' : '−'} ${Math.abs(a)} se anulează în ${N(a)}.`, t: { f: (q, ev) => ev(rhs(q.math), { X: a }) } };
  } },
  { id: 'p-divizibil', cat: 'Polinoame', name: 'Divizibilitate: afli parametrul', make() {
    const a = pick([-2, -1, 1, 2]), m = nz(-6, 6), c = -(a ** 3 + m * a);
    return { ask: `Pentru ce număr real m este f divizibil cu X ${a < 0 ? '+' : '−'} ${Math.abs(a)}?`, math: `f = ${sum([[1, 'X³'], [1, 'mX'], ...(c ? [[c, '']] : [])])}`, opts: va(m, [-m, m + 2 * a, c]), why: `Condiția este f(${N(a)}) = 0: ${N(a ** 3)} ${a < 0 ? '−' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}m${c ? ` ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : ''} = 0, deci m = ${N(m)}.`, t: { ok: (o, q, ev) => Math.abs(ev(rhs(q.math), { X: a, m: ev(o) })) < 1e-9 } };
  } },
  { id: 'p-viete', cat: 'Polinoame', name: 'Relațiile lui Viète, gradul 3', make() {
    const r = [nz(-3, 3), nz(-3, 3), nz(-4, 4)], s = r[0] + r[1] + r[2], p = r[0] * r[1] + r[1] * r[2] + r[0] * r[2], d = r[0] * r[1] * r[2], k = R(0, 3);
    const [w, v, l, y] = [['x₁ + x₂ + x₃', s, [-s, p, d], 'Suma rădăcinilor este −b/a'], ['x₁x₂ + x₂x₃ + x₁x₃', p, [-p, s, d], 'Suma produselor câte două este c/a'], ['x₁x₂x₃', d, [-d, p, s], 'Produsul rădăcinilor este −d/a'], ['x₁² + x₂² + x₃²', s * s - 2 * p, [s * s, s * s + 2 * p, p * p], `Suma pătratelor este S² − 2P, cu S = ${N(s)} și P = ${N(p)}`]][k];
    return { ask: `x₁, x₂, x₃ sunt rădăcinile lui f. Cât este ${w}?`, math: `f = ${sum([[1, 'X³'], ...[[-s, 'X²'], [p, 'X'], [-d, '']].filter(z => z[0])])}`, opts: va(v, l), why: `${y}, deci ${N(v)}.`, t: { f: () => k === 0 ? r.reduce((a, b) => a + b) : k === 1 ? r[0] * (r[1] + r[2]) + r[1] * r[2] : k === 2 ? r.reduce((a, b) => a * b) : r.reduce((a, b) => a + b * b, 0) } };
  } },
  { id: 'p-suma', cat: 'Polinoame', name: 'Suma coeficienților', make() {
    const a = pick([1, 2, 3]), b = pick([-2, -1, 1, 2].filter(z => a + z)), n = R(3, 4), v = (a + b) ** n;
    return { ask: 'Cât este suma coeficienților lui f?', math: `f = (${pol('X', a, b)})${sup(n)}`, opts: va(v, [b ** n, a ** n + b ** n, n * (a + b), a ** n]), why: `Suma coeficienților este f(1) = ${P(a + b)}${sup(n)} = ${N(v)}. Nu trebuie să dezvolți.`, t: { f: () => { let c = [1]; for (let i = 0; i < n; i++) { const d = Array(c.length + 1).fill(0); c.forEach((x, j) => { d[j] += x * b; d[j + 1] += x * a; }); c = d; } return c.reduce((x, y) => x + y); } } };
  } },
  /* ---------- Numere complexe ---------- */
  { id: 'z-produs', cat: 'Numere complexe', name: 'Produsul a două numere complexe', make() {
    const a = R(1, 4), b = nz(-4, 4), c = R(1, 4), d = nz(-4, 4), r = a * c - b * d, i = a * d + b * c;
    return { ask: 'Cât este produsul?', math: `(${cx(a, b)})(${cx(c, d)})`, opts: uniq([cx(r, i), cx(a * c + b * d, i), cx(a * c, b * d), cx(r, -i), cx(r, i + 1)]), why: `i² = −1, deci partea reală este ${a} · ${c} − ${P(b)} · ${P(d)} = ${N(r)}, iar cea imaginară ${a} · ${P(d)} + ${P(b)} · ${c} = ${N(i)}.`, t: { z: () => mul([a, b], [c, d]) } };
  } },
  { id: 'z-modul', cat: 'Numere complexe', name: 'Modulul', make() {
    const [a, b, c] = pick(TRI), s = pick([1, -1]), u = pick([1, -1]);
    return { ask: `Cât este |z|, pentru z = ${cx(a * s, b * u)}?`, opts: va(c, [a + b, c * c, Math.abs(a - b)]), why: `|z| = √(a² + b²) = √(${a * a} + ${b * b}) = ${c}. Fără i sub radical.`, t: { f: () => Math.sqrt(mul([a * s, b * u], [a * s, -b * u])[0]) } };
  } },
  { id: 'z-puteri', cat: 'Numere complexe', name: 'Puterile lui i', make() {
    const n = R(5, 60), o = ['1', 'i', '−1', '−i'], r = n % 4;
    return { ask: `Cât este i${sup(n)}?`, opts: [o[r], ...o.filter((_, k) => k !== r)], why: `Puterile lui i se repetă din 4 în 4. ${n} împărțit la 4 dă restul ${r}, deci i${sup(n)} = ${r ? 'i' + (r > 1 ? sup(r) : '') + (r > 1 ? ' = ' + o[r] : '') : '1'}.`, t: { z: () => { let z = [1, 0]; for (let k = 0; k < n; k++) z = [-z[1], z[0]]; return z; } } };
  } },
  { id: 'z-ecuatie', cat: 'Numere complexe', name: 'Ecuații cu Δ negativ', make() {
    const a = nz(-4, 4), b = R(1, 4), f = (p, q) => `${N(p)} ± ${q === 1 ? '' : q}i`;
    return { ask: 'Care sunt soluțiile în ℂ?', math: `${pol('x', 1, -2 * a, a * a + b * b)} = 0`, opts: uniq([f(a, b), f(-a, b), f(a, 2 * b), f(2 * a, b)]), why: `Δ = ${4 * a * a} − ${4 * (a * a + b * b)} = −${4 * b * b}, deci √Δ dă ±${2 * b}i. Împarți totul la 2.`, t: { ok: (o, q, ev) => { const z = o.replace('±', '+'), re = ev(z, { i: 0 }), im = ev(z, { i: 1 }) - re, s = mul([re, im], [re, im]); return Math.abs(s[0] - 2 * a * re + a * a + b * b) < 1e-9 && Math.abs(s[1] - 2 * a * im) < 1e-9; } } };
  } },
  { id: 'z-cat', cat: 'Numere complexe', name: 'Împărțirea cu conjugatul', make() {
    const a = nz(-3, 3), b = nz(-3, 3), c = R(1, 2), d = nz(-2, 2), p = a * c - b * d, q = a * d + b * c;
    return { ask: 'Cât este fracția?', math: `frac{${cx(p, q)}}{${cx(c, d)}}`, opts: uniq([cx(a, b), cx(a, -b), cx(b, a), cx(-a, b), cx(a + 1, b)]), why: `Amplifici cu conjugatul ${cx(c, -d)}. Jos rămâne ${c * c} + ${d * d} = ${c * c + d * d}.`, t: { z: () => mul([p, q], [c / (c * c + d * d), -d / (c * c + d * d)]) } };
  } },
  { id: 'z-conjugat', cat: 'Numere complexe', name: 'z și conjugatul lui', make() {
    const a = nz(-5, 5), b = nz(-5, 5), k = R(0, 1);
    return { ask: `Pentru z = ${cx(a, b)}, cât este ${k ? 'produsul' : 'suma'} dintre z și conjugatul lui?`, opts: k ? va(a * a + b * b, [a * a - b * b, 2 * a, a + b]) : uniq([N(2 * a), cx(0, 2 * b), N(a * a + b * b), '0', N(2 * a + 1)]), why: k ? `(a + bi)(a − bi) = a² + b² = ${a * a} + ${b * b}.` : `Părțile imaginare se anulează: rămâne 2 · ${P(a)}.`, t: { z: () => k ? mul([a, b], [a, -b]) : [a + a, b - b] } };
  } },
  { id: 'z-argument', cat: 'Numere complexe', name: 'Argumentul redus', make() {
    const [z, v, u] = pick([['1 + i', 'π/4', [1, 1]], ['−1 + i', '3π/4', [-1, 1]], ['1 − i', '7π/4', [1, -1]], ['−1 − i', '5π/4', [-1, -1]], ['√3 + i', 'π/6', [Math.sqrt(3), 1]], ['1 + i√3', 'π/3', [1, Math.sqrt(3)]], ['−1 + i√3', '2π/3', [-1, Math.sqrt(3)]], ['−√3 + i', '5π/6', [-Math.sqrt(3), 1]], ['i', 'π/2', [0, 1]], ['−2', 'π', [-2, 0]]]);
    return { ask: `Care este argumentul redus al lui z = ${z}?`, opts: uniq([v, ...['π/4', '3π/4', '5π/4', '7π/4', 'π/6', 'π/3', '2π/3', '5π/6', 'π/2', 'π'].sort(() => Math.random() - .5)]), why: `Te uiți întâi în ce cadran e punctul, apoi la tangenta b/a. Argumentul redus e în [0, 2π).`, t: { ok: (o, q, ev) => { const w = ev(o), r = Math.hypot(...u); return Math.abs(r * Math.cos(w) - u[0]) + Math.abs(r * Math.sin(w) - u[1]) < 1e-9; } } };
  } },
  /* ---------- Funcții, ecuații, progresii ---------- */
  { id: 'f-compunere', cat: 'Funcții', name: 'Compunerea funcțiilor', make() {
    const a = R(2, 4), b = nz(-5, 5), c = nz(-5, 5), k = R(-2, 3), g = k * k + c, v = a * g + b, u = a * k + b;
    return { ask: `Cât este (f ∘ g)(${N(k)})?`, sys: [`f(x) = ${pol('x', a, b)}`, `g(x) = ${pol('x', 1, 0, c)}`], opts: va(v, [u * u + c, u * g, u + g]), why: `Întâi g(${N(k)}) = ${N(g)}, apoi f(${N(g)}) = ${N(v)}. Începi cu funcția din dreapta.`, t: { f: (q, ev) => ev(rhs(q.sys[0]), { x: ev(rhs(q.sys[1]), { x: k }) }) } };
  } },
  { id: 'f-inversa', cat: 'Funcții', name: 'Inversa unei funcții', make() {
    const a = R(2, 5), b = nz(-7, 7), s = b < 0 ? '+' : '−', o = b < 0 ? '−' : '+', B = Math.abs(b);
    return { ask: 'f : ℝ → ℝ este bijectivă. Cât este f⁻¹(x)?', math: `f(x) = ${pol('x', a, b)}`, opts: [`(x ${s} ${B})/${a}`, `(x ${o} ${B})/${a}`, `x/${a} ${s} ${B}`, `1/(${pol('x', a, b)})`], why: `Din y = ${pol('x', a, b)} scoți x: întâi ${b < 0 ? 'aduni' : 'scazi'} ${B}, apoi împarți la ${a}. Nu e 1/f(x).`, t: { ok: (o, q, ev) => [1.3, 4.1, -2.7].every(x => Math.abs(ev(rhs(q.math), { x: ev(o, { x }) }) - x) < 1e-9) } };
  } },
  { id: 'f-log-calcul', cat: 'Funcții', name: 'Calcule cu logaritmi', make() {
    const b = pick([2, 3]), s = '₀₁₂₃'[b], k = R(1, 4), c = pick([3, 5, 6, 7].filter(z => z % b)), plus = R(0, 1), x = plus ? b * c : b ** k * c, y = plus ? 0 : c;
    if (!plus) return { ask: 'Cât este rezultatul?', math: `log${s} ${x} − log${s} ${y}`, opts: va(k, [x - y, b ** k, k + 1]), why: `Diferența logaritmilor este logaritmul câtului: log${s} ${b ** k} = ${k}.`, t: { f: () => Math.log(x) / Math.log(b) - Math.log(y) / Math.log(b) } };
    const m = R(1, 3), n = R(1, 3); return { ask: 'Cât este rezultatul?', math: `log${s} ${b ** m} + log${s} ${b ** (n + 1)}`, opts: va(m + n + 1, [m * (n + 1), b ** m + b ** (n + 1), b ** (m + n + 1)]), why: `log${s} ${b ** m} = ${m} și log${s} ${b ** (n + 1)} = ${n + 1}. Aduni exponenții.`, t: { f: () => Math.log(b ** m * b ** (n + 1)) / Math.log(b) } };
  } },
  { id: 'f-log-ecuatie', cat: 'Ecuații și inecuații', name: 'Ecuații logaritmice', make() {
    const b = pick([2, 3, 5]), k = b === 2 ? R(2, 5) : 2, a = nz(-6, 6), v = b ** k - a;
    return { ask: 'Care este soluția?', math: `log${'₀₁₂₃₄₅'[b]}(${pol('x', 1, a)}) = ${k}`, opts: va(v, [b * k - a, b ** k + a, k ** b - a]), why: `${pol('x', 1, a)} = ${b}${sup(k)} = ${b ** k}, deci x = ${N(v)}. Verifici că ${pol('x', 1, a)} e pozitiv.`, t: { ok: (o, q, ev) => { const z = ev(o) + a; return z > 0 && Math.abs(Math.log(z) / Math.log(b) - k) < 1e-9; } } };
  } },
  { id: 'f-viete2', cat: 'Ecuații și inecuații', name: 'Viète la gradul al doilea', make() {
    const p = nz(-5, 5), q = nz(-5, 5); if (p + q === 0) return this.make(); const S = p + q, D = p * q, k = R(0, 1);
    return k ? { ask: 'Cât este x₁² + x₂²?', math: `${pol('x', 1, -S, D)} = 0`, opts: va(S * S - 2 * D, [S * S, S * S + 2 * D, S * S - D]), why: `S² − 2P, cu S = ${N(S)} și P = ${N(D)}: ${S * S} − ${P(2 * D)}.`, t: { f: () => p * p + q * q } }
      : { ask: 'Cât este 1/x₁ + 1/x₂?', math: `${pol('x', 1, -S, D)} = 0`, opts: uniq([fr(S, D), fr(D, S), fr(-S, D), fr(1, S), N(S)]), why: `Aduci la același numitor: S/P, cu S = ${N(S)} și P = ${N(D)}.`, t: { f: () => 1 / p + 1 / q } };
  } },
  { id: 'f-geometrica', cat: 'Progresii', name: 'Progresie geometrică', make() {
    const b = R(1, 5), q = pick([2, 3, -2]), n = R(4, 5), v = b * q ** (n - 1), i = '₀₁₂₃₄₅₆'[n];
    return { ask: `Într-o progresie geometrică, b₁ = ${b} și rația q = ${N(q)}. Cât este b${i}?`, opts: va(v, [b * q ** n, b + (n - 1) * q, -v]), why: `b${i} = b₁ · q${sup(n - 1)} = ${b} · ${P(q ** (n - 1))}. Exponentul e n − 1, nu n.`, t: { f: () => { let x = b; for (let k = 1; k < n; k++) x *= q; return x; } } };
  } },
  /* ---------- Matrice și permutări ---------- */
  { id: 'm-patrat', cat: 'Matrice și permutări', name: 'Un element din A²', make() {
    const m = [[R(-3, 4), nz(-3, 4)], [nz(-3, 4), R(-3, 4)]], i = R(0, 1), j = R(0, 1), v = m[i][0] * m[0][j] + m[i][1] * m[1][j];
    return { ask: `În matricea A², cât este elementul de pe linia ${i + 1} și coloana ${j + 1}?`, mat: m.map(r => r.map(N)), opts: va(v, [m[i][j] ** 2, -v, m[i][0] * m[0][j] - m[i][1] * m[1][j]]), why: `Linia ${i + 1} ori coloana ${j + 1}: ${P(m[i][0])} · ${P(m[0][j])} + ${P(m[i][1])} · ${P(m[1][j])}. Nu ridici elementele la pătrat.`, t: { f: () => { const e = j ? [0, 1] : [1, 0], A = w => m.map(r => r[0] * w[0] + r[1] * w[1]); return A(A(e))[i]; } } };
  } },
  { id: 'm-inversabila', cat: 'Matrice și permutări', name: 'Când e inversabilă matricea', make() {
    const a = R(1, 3), r = nz(-4, 5), b = R(1, 3), c = a * r / b; if (!Number.isInteger(c)) return this.make();
    return { ask: 'Pentru ce valori reale m este matricea inversabilă?', mat: [['m', N(c)], [`${b}`, `${a}`]], opts: uniq([`m ≠ ${N(r)}`, `m = ${N(r)}`, `m ≠ ${N(-r)}`, 'm ≠ 0']), why: `Determinantul ${a === 1 ? '' : a}m − ${P(b * c)} trebuie să fie diferit de 0. Pentru m = ${N(r)} este 0.`, t: { roots: [r] } };
  } },
  { id: 'm-permutari', cat: 'Matrice și permutări', name: 'Inversiunile unei permutări', make() {
    const n = 4, s = [1, 2, 3, 4].sort(() => Math.random() - .5); let v = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s[i] > s[j]) v++; if (!v) return this.make();
    return { ask: 'Câte inversiuni are permutarea?', mat: [[1, 2, 3, 4], s], opts: va(v, [6 - v, v - 1, v + 2].filter(x => x >= 0)), why: `Numeri perechile din rândul de jos în care numărul mai mare e înaintea celui mai mic: ${v}. Permutarea este ${v % 2 ? 'impară' : 'pară'}.`, t: { f: q => { const l = [...q.mat[1]]; let k = 0, go = true; while (go) { go = false; for (let i = 0; i < 3; i++) if (l[i] > l[i + 1]) { [l[i], l[i + 1]] = [l[i + 1], l[i]]; k++; go = true; } } return k; } } };
  } },
  /* ---------- Numărare și probabilități ---------- */
  { id: 'n-cifre', cat: 'Numărare', name: 'Numere cu cifre distincte', make() {
    const n = R(4, 6), k = R(2, 3), rep = R(0, 1), v = rep ? n ** k : k === 2 ? n * (n - 1) : n * (n - 1) * (n - 2), c = k === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6;
    return { ask: `Câte numere de ${k} cifre${rep ? '' : ' distincte'} se pot forma cu cifrele de la 1 la ${n}?`, opts: va(v, [rep ? n * (n - 1) * (k === 3 ? n - 2 : 1) : n ** k, c, n * k]), why: rep ? `Cifrele se pot repeta: ${n} variante pentru fiecare poziție, ${n}${sup(k)} = ${v}.` : `Ordinea contează și cifrele nu se repetă: ${k === 2 ? `${n} · ${n - 1}` : `${n} · ${n - 1} · ${n - 2}`} = ${v}, adică aranjamente.`, t: { f: () => { let s = 0; for (let x = 10 ** (k - 1); x < 10 ** k; x++) { const d = [...String(x)].map(Number); if (d.every(z => z >= 1 && z <= n) && (rep || new Set(d).size === k)) s++; } return s; } } };
  } },
  { id: 'n-binom', cat: 'Numărare', name: 'Binomul lui Newton', make() {
    const n = R(4, 6), a = R(2, 3), k = R(1, 2), C = k === 1 ? n : n * (n - 1) / 2, v = C * a ** k;
    return { ask: `Care este coeficientul lui x${k === 1 ? '' : '²'} în dezvoltarea binomului?`, math: `(1 + ${a}x)${sup(n)}`, opts: va(v, [C, C * a, a ** n, C + a].filter(x => x !== v)), why: `Termenul este C de ${n} luate câte ${k}, ori (${a}x)${k === 1 ? '' : '²'}: ${C} · ${a ** k} = ${v}. Ridici și ${a} la putere.`, t: { f: () => { let c = [1]; for (let i = 0; i < n; i++) { const d = Array(c.length + 1).fill(0); c.forEach((x, j) => { d[j] += x; d[j + 1] += x * a; }); c = d; } return c[k]; } } };
  } },
  { id: 'n-submultimi', cat: 'Numărare', name: 'Submulțimi', make() {
    const n = R(3, 7); return { ask: `Câte submulțimi are o mulțime cu ${n} elemente?`, opts: va(2 ** n, [n * n, 2 * n, 2 ** n - 1]), why: `Fiecare element e luat sau nu: 2${sup(n)} = ${2 ** n}. Mulțimea vidă se numără și ea.`, t: { f: () => { let l = [[]]; for (let i = 0; i < n; i++) l = [...l, ...l.map(s => [...s, i])]; return l.length; } } };
  } },
  { id: 'q-doua-cifre', cat: 'Probabilități', name: 'Un număr de două cifre', make() {
    const d = pick([5, 6, 9, 10, 15, 18, 20, 30]), v = Math.floor(99 / d) - Math.floor(9 / d);
    return { ask: `Alegem la întâmplare un număr natural de două cifre. Care e probabilitatea să fie divizibil cu ${d}?`, opts: uniq([fr(v, 90), fr(v, 99), fr(v, 89), fr(v + 1, 90), fr(v + 2, 90)]), why: `Sunt 90 de numere de două cifre, de la 10 la 99. ${v} sunt divizibile cu ${d}: ${v}/90.`, t: { f: () => { let a = 0, b = 0; for (let x = 0; x < 1000; x++) if (String(x).length === 2) { b++; if (x % d === 0) a++; } return a / b; } } };
  } },
  { id: 'q-zaruri', cat: 'Probabilități', name: 'Două zaruri', make() {
    const s = R(3, 11), v = 6 - Math.abs(7 - s);
    return { ask: `Aruncăm două zaruri. Care e probabilitatea ca suma să fie ${s}?`, opts: uniq([fr(v, 36), '1/11', fr(v + 1, 36), fr(v, 12), fr(v + 2, 36)]), why: `Sunt 36 de perechi egal probabile, iar ${v} au suma ${s}. Sumele nu sunt egal probabile.`, t: { f: () => { let a = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) a++; return a / 36; } } };
  } },
  { id: 'q-contrar', cat: 'Probabilități', name: 'Evenimentul contrar', make() {
    const n = R(2, 4), T = 2 ** n;
    return { ask: `Aruncăm o monedă de ${n} ori. Care e probabilitatea să cadă stema cel puțin o dată?`, opts: uniq([fr(T - 1, T), '1/2', fr(1, T), fr(n, T), fr(T - 2, T)]), why: `Contrarul e „niciodată stema”, cu probabilitatea 1/${T}. Deci 1 − 1/${T} = ${fr(T - 1, T)}.`, t: { f: () => { let a = 0; for (let m = 0; m < T; m++) { let any = false; for (let j = 0; j < n; j++) if (Math.floor(m / 2 ** j) % 2) any = true; if (any) a++; } return a / T; } } };
  } },
  /* ---------- Vectori ---------- */
  { id: 'v-scalar', cat: 'Vectori', name: 'Produsul scalar', make() {
    const a = nz(-4, 5), b = nz(-4, 5), c = nz(-4, 5), d = nz(-4, 5), v = a * c + b * d;
    return { ask: `Fie vectorii u${pt(a, b)} și v${pt(c, d)}. Cât este produsul scalar u · v?`, opts: va(v, [a * d + b * c, a * c - b * d, a * d - b * c, -v]), why: `Înmulțești pe coordonate și aduni: ${P(a)} · ${P(c)} + ${P(b)} · ${P(d)} = ${N(v)}.`, t: { f: () => Math.hypot(a, b) * Math.hypot(c, d) * Math.cos(Math.atan2(b, a) - Math.atan2(d, c)) } };
  } },
  { id: 'v-conditii', cat: 'Vectori', name: 'Vectori perpendiculari sau coliniari', make() {
    const a = R(1, 3), k = nz(-3, 3), b = nz(-3, 4), per = R(0, 1), c = per ? -a * k : a * k, m = per ? b * k : b * k; // u(a, b); perpendicular: v(m, −ak), coliniar: v(ak, m)
    const x = N(m), show = per ? `v(m, ${N(c)})` : `v(${N(c)}, m)`;
    return { ask: `Pentru ce m sunt vectorii u${pt(a, b)} și ${show} ${per ? 'perpendiculari' : 'coliniari'}?`, opts: va(m, [-m, c, m + a]), why: per ? `Produsul scalar trebuie să fie 0: ${a === 1 ? '' : a}m + ${P(b)} · ${P(c)} = 0, deci m = ${x}.` : `Coordonatele sunt proporționale: ${N(c)}/${a} = m/${P(b)}, deci m = ${x}.`, t: { ok: (o, q, ev) => { const z = ev(o), w = Math.atan2(b, a) - (per ? Math.atan2(c, z) : Math.atan2(z, c)); return Math.abs(per ? Math.cos(w) : Math.sin(w)) < 1e-9; } } };
  } },
  { id: 'v-centru', cat: 'Vectori', name: 'Mijloc și centru de greutate', make() {
    const r = () => R(-5, 6), A = [r(), r()], B = [r(), r()], G = [r(), r()], C = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]];
    if (R(0, 1)) return { ask: `Fie A${pt(...A)}, B${pt(...B)}, C${pt(...C)}. Care e centrul de greutate al triunghiului ABC?`, opts: uniq([pt(...G), pt(3 * G[0], 3 * G[1]), pt((A[0] + B[0]) / 2, (A[1] + B[1]) / 2), pt(G[1], G[0]), pt(G[0] + 1, G[1]), pt(G[0], G[1] + 1)]), why: `Media coordonatelor: suma pe x este ${N(3 * G[0])}, pe y ${N(3 * G[1])}. Împarți la 3, nu la 2.`, t: { pt: (x, y) => [0, 1].every(i => Math.abs([A, B, C].reduce((s, p) => s + p[i] - [x, y][i], 0)) < 1e-9) } };
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; return { ask: `Fie A${pt(...A)} și B${pt(...B)}. Care e mijlocul segmentului AB?`, opts: uniq([pt(...M), pt((A[0] - B[0]) / 2, (A[1] - B[1]) / 2), pt(A[0] + B[0], A[1] + B[1]), pt(M[0] + 1, M[1]), pt(M[0], M[1] + 1)]), why: `Mijlocul este media coordonatelor: x = ${N(M[0])}, y = ${N(M[1])}.`, t: { pt: (x, y) => [0, 1].every(i => Math.abs([x, y][i] - A[i] - (B[i] - [x, y][i])) < 1e-9) } };
  } },
  /* ---------- Geometrie ---------- */
  { id: 'd-panta', cat: 'Geometrie analitică', name: 'Panta și ecuația dreptei', make() {
    const m = nz(-3, 3), n = nz(-5, 5), a = R(-3, 2), b = a + R(1, 3), A = pt(a, m * a + n), B = pt(b, m * b + n), L = (p, q) => `y = ${pol('x', p, q)}`;
    return { ask: `Care e ecuația dreptei AB, cu A${A} și B${B}?`, opts: uniq([L(m, n), L(-m, n), L(m, -n), L(m, m * a + n || 1), L(m + 4, n)]), why: `Panta este ${P(m * (b - a))} : ${b - a} = ${N(m)}. Apoi pui coordonatele lui A și afli termenul liber ${N(n)}.`, t: { ok: (o, q, ev) => [a, b].every(x => Math.abs(ev(rhs(o), { x }) - m * x - n) < 1e-9) } };
  } },
  { id: 'd-perpendiculara', cat: 'Geometrie analitică', name: 'Drepte paralele și perpendiculare', make() {
    const a = R(1, 4), b = pick([1, 2, 3, 5].filter(z => gcd(z, a) === 1 && z !== a)), s = pick([1, -1]), n = nz(-5, 5), per = R(0, 1), m = `${s < 0 ? '−' : ''}${b === 1 ? (a === 1 ? '' : a) + 'x' : `${a === 1 ? '' : a}x/${b}`}`;
    return { ask: `Ce pantă are o dreaptă ${per ? 'perpendiculară pe' : 'paralelă cu'} dreapta de mai jos?`, math: `y = ${m} ${n < 0 ? '−' : '+'} ${Math.abs(n)}`, opts: uniq(per ? [fr(-s * b, a), fr(s * b, a), fr(-s * a, b), fr(s * a, b)] : [fr(s * a, b), fr(-s * a, b), fr(-s * b, a), fr(s * b, a)]), why: per ? `Produsul pantelor trebuie să fie −1: răstorni panta și îi schimbi semnul.` : `Dreptele paralele au aceeași pantă, coeficientul lui x.`, t: { ok: (o, q, ev) => { const f = x => ev(rhs(q.math), { x }), u = Math.atan(f(1) - f(0)) - Math.atan(ev(o)); return Math.abs(per ? Math.cos(u) : Math.sin(u)) < 1e-9; } } };
  } },
  { id: 'd-punct', cat: 'Geometrie analitică', name: 'Distanța de la un punct la o dreaptă', make() {
    const [a, b, r] = pick(TRI), s = pick([1, -1]), B = b * s, x = R(-2, 3), y = R(-2, 3), d = R(1, 4), c = pick([1, -1]) * d * r - a * x - B * y; if (!c) return this.make();
    return { ask: `Care e distanța de la M${pt(x, y)} la dreaptă?`, math: `${sum([[a, 'x'], [B, 'y'], [c, '']])} = 0`, opts: va(d, [d * r, d + r, d * 2]), why: `Pui punctul în ecuație: |${N(a * x + B * y + c)}| = ${d * r}, apoi împarți la √(${a}² + ${b}²) = ${r}.`, t: { f: () => { const p = Math.abs(B) > 1e-9 ? [0, -c / B] : [-c / a, 0], u = Math.atan2(-a, B), w = [x - p[0], y - p[1]], k = w[0] * Math.cos(u) + w[1] * Math.sin(u); return Math.hypot(w[0] - k * Math.cos(u), w[1] - k * Math.sin(u)); } } };
  } },
  { id: 'd-arie', cat: 'Geometrie analitică', name: 'Aria din coordonate', make() {
    const b = R(3, 8), x = R(1, 5), h = R(2, 7), v = b * h / 2;
    return { ask: `Care e aria triunghiului cu vârfurile O(0, 0), A(${b}, 0) și B(${x}, ${h})?`, opts: va(v, [b * h, b * x / 2, x * h / 2]), why: `Baza OA e pe axa Ox și are ${b}, iar înălțimea este ordonata lui B, ${h}: ${b} · ${h} : 2.`, t: { f: () => { const p = Math.hypot(x, h), q = Math.hypot(b - x, h), s = (b + p + q) / 2; return Math.sqrt(s * (s - b) * (s - p) * (s - q)); } } };
  } },
  { id: 'd-cosinus', cat: 'Geometrie în triunghi', name: 'Teorema cosinusului', make() {
    const [b, c, u, a] = pick([[3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [3, 5, 120, 7], [7, 8, 120, 13]]), s = u === 60 ? '−' : '+';
    return { ask: `În triunghiul ABC, AB = ${b}, AC = ${c} și ∢A = ${u}°. Cât este BC?`, fig: { p: { A: [0, 0], B: [b, 0], C: [c * Math.cos(rad(u)), c * Math.sin(rad(u))] }, s: ['AB', 'BC', 'CA'], arc: [['BAC', `${u}°`]] }, opts: va(a, [Math.round(Math.hypot(b, c)), b + c, a + 2]), why: `BC² = ${b * b} + ${c * c} − 2 · ${b} · ${c} · cos ${u}° = ${b * b + c * c} ${s} ${b * c} = ${a * a}.`, t: { dist: 'BC' } };
  } },
  { id: 'd-arie-sin', cat: 'Geometrie în triunghi', name: 'Aria cu sinus', make() {
    const b = 2 * R(1, 4), c = 2 * R(1, 5), u = pick([30, 45, 60, 120, 150]), k = b * c / 4, w = { 30: '', 45: '√2', 60: '√3', 120: '√3', 150: '' }[u], f = (x, r) => (r && x === 1 ? '' : N(x)) + r;
    return { ask: `În triunghiul ABC, AB = ${b}, AC = ${c} și ∢A = ${u}°. Cât este aria?`, fig: { p: { A: [0, 0], B: [b, 0], C: [c * Math.cos(rad(u)), c * Math.sin(rad(u))] }, s: ['AB', 'BC', 'CA'], arc: [['BAC', `${u}°`]] }, opts: uniq([f(k, w), f(2 * k, w), f(k, w === '√3' ? '' : '√3'), f(k, w === '√2' ? '' : '√2')]), why: `Aria = AB · AC · sin A / 2, iar sin ${u}° = ${w ? w + '/2' : '1/2'}.`, t: { area: 'ABC' } };
  } },
  { id: 'd-sinusuri', cat: 'Geometrie în triunghi', name: 'Raza cercului circumscris', make() {
    const r = R(2, 9), [u, w, y] = pick([[30, '', '1/2'], [45, '√2', '√2/2'], [60, '√3', '√3/2'], [90, 2, '1'], [120, '√3', '√3/2'], [150, '', '1/2']]), a = w === 2 ? `${2 * r}` : `${r}${w}`;
    return { ask: `În triunghiul ABC, BC = ${a} și ∢A = ${u}°. Cât este raza cercului circumscris?`, opts: va(r, [2 * r, r / 2, 3 * r]), why: `Din teorema sinusurilor, BC/sin A = 2R. Cu sin ${u}° = ${y}, iese 2R = ${2 * r}.`, t: { ok: (o, q, ev) => { const z = ev(o), v = rad(2 * u); return Math.abs(Math.hypot(z - z * Math.cos(v), z * Math.sin(v)) - ev(a)) < 1e-9; } } };
  } },
  /* ---------- Trigonometrie ---------- */
  { id: 't-valori', cat: 'Trigonometrie', name: 'Reducerea la primul cadran', make() {
    const f = pick(['sin', 'cos', 'tg']), d = pick(f === 'tg' ? [120, 135, 150] : [120, 135, 150, 210, 240, 300, 330]), v = Math[{ sin: 'sin', cos: 'cos', tg: 'tan' }[f]](rad(d)), T = { sin: ['1/2', '√2/2', '√3/2'], cos: ['1/2', '√2/2', '√3/2'], tg: ['√3/3', '1', '√3'] }[f], X = f === 'tg' ? [1 / Math.sqrt(3), 1, Math.sqrt(3)] : [.5, Math.SQRT1_2, Math.sqrt(3) / 2], i = X.findIndex(x => Math.abs(x - Math.abs(v)) < 1e-9), s = v < 0 ? '−' : '', o = v < 0 ? '' : '−', j = (i + 2) % 3 === 1 ? (i + 1) % 3 : (i + 2) % 3, r = d < 180 ? 180 - d : d < 270 ? d - 180 : 360 - d;
    return { ask: `Cât este ${f} ${d}°?`, opts: uniq([s + T[i], o + T[i], s + T[j], o + T[j]]), why: `Unghiul de referință este ${r}°, iar în cadranul ${d < 180 ? 'II' : d < 270 ? 'III' : 'IV'} ${{ sin: 'sinusul', cos: 'cosinusul', tg: 'tangenta' }[f]} e ${v < 0 ? 'negativ' : 'pozitiv'}${f === 'tg' ? 'ă' : ''}.`, t: { f: () => v } };
  } },
  { id: 't-fundamentala', cat: 'Trigonometrie', name: 'sin² a + cos² a = 1', make() {
    const [a, b, c] = pick(TRI), k = R(0, 1), s = k ? '−' : '';
    return { ask: `sin a = ${fr(a, c)}, cu a ∈ ${k ? '(π/2, π)' : '(0, π/2)'}. Cât este cos a?`, opts: uniq([s + fr(b, c), (k ? '' : '−') + fr(b, c), fr(c - a, c), s + fr(a, b)]), why: `cos² a = 1 − sin² a. În cadranul ${k ? 'II cosinusul e negativ' : 'I cosinusul e pozitiv'}.`, t: { f: () => Math.cos(k ? Math.PI - Math.asin(a / c) : Math.asin(a / c)) } };
  } },
  { id: 't-suma', cat: 'Trigonometrie', name: 'Formule pentru sumă și diferență', make() {
    const [w, d, f, m] = pick([['sin 75°', 75, 'sin', 1], ['cos 15°', 15, 'cos', 1], ['cos 75°', 75, 'cos', 0], ['sin 15°', 15, 'sin', 0]]), p = '(√6 + √2)/4', q = '(√6 − √2)/4';
    return { ask: `Cât este ${w}?`, opts: [m ? p : q, m ? q : p, '(√3 + √2)/2', '(√3 + 1)/2'], why: { 'sin 75°': 'sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°.', 'cos 15°': 'cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30°.', 'cos 75°': 'cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30°.', 'sin 15°': 'sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30°.' }[w], t: { f: () => Math[f](rad(d)) } };
  } },
];
