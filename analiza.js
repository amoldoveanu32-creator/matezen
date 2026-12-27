// Bac, Subiectul III: limite, derivate, integrale. Aceleași reguli ca în intrebari.js.
// Testele recalculează numeric direct din formula afișată: valori apropiate, pante, sume Simpson.
import { R, pick, nz, N, P, sum } from './intrebari.js';
import { sup } from './formule.js';
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (a, b) => { const g = gcd(a, b) * Math.sign(b); return b / g === 1 ? N(a / g) : `${N(a / g)}/${b / g}`; };
const uniq = a => [...new Set(a)].slice(0, 4);
const va = (c, w) => { const s = [c]; for (const x of [...w, c + 1, c - 1, c + 2, c + 3]) if (s.length < 4 && !s.includes(x)) s.push(x); return s.map(N); };
const pol = (...c) => sum(c.map((k, i) => { const p = c.length - 1 - i; return [k, p > 1 ? 'x' + sup(p) : p ? 'x' : '']; })); // pol(1, -2, 3) → x² − 2x + 3
const co = k => k === 1 ? '' : N(k), INF = '∞';

export const ANALIZA = [
  /* ---------- Limite ---------- */
  { id: 'l-infinit', cat: 'Limite', name: 'Limita unui raport la infinit', make() {
    const a = R(1, 6), b = nz(-5, 5), c = R(1, 5), d = nz(-5, 5), k = R(0, 2);
    if (k === 0) return { ask: 'Cât este limita?', math: `lim[x→∞] frac{${pol(a, b, 1)}}{${pol(c, 0, d)}}`, opts: uniq([fr(a, c), INF, '0', fr(1, d), fr(b, c), fr(a + c, c)]), why: `Gradele sunt egale, deci limita e raportul coeficienților dominanți: ${a}/${c}${gcd(a, c) > 1 ? ' = ' + fr(a, c) : ''}.`, t: { lim: true } };
    if (k === 1) return { ask: 'Cât este limita?', math: `lim[x→∞] frac{${pol(a, b)}}{${pol(c, 0, Math.abs(d))}}`, opts: uniq(['0', fr(a, c), INF, fr(b, Math.abs(d)), '1']), why: 'Gradul de jos e mai mare, deci numitorul crește mai repede și limita e 0.', t: { lim: true } };
    return { ask: 'Cât este limita?', math: `lim[x→∞] frac{${pol(a, 0, b)}}{${pol(c, Math.abs(d))}}`, opts: uniq([INF, fr(a, c), '0', '−∞']), why: 'Gradul de sus e mai mare și coeficienții dominanți sunt pozitivi, deci limita e ∞.', t: { lim: true } };
  } },
  { id: 'l-zero', cat: 'Limite', name: 'Cazul 0/0: simplifici', make() {
    const a = R(1, 6);
    if (R(0, 1)) return { ask: 'Cât este limita?', math: `lim[x→${a}] frac{x² − ${a * a}}{x − ${a}}`, opts: va(2 * a, [0, a, a * a]), why: `x² − ${a * a} = (x − ${a})(x + ${a}). Simplifici și rămâne x + ${a}, care tinde la ${2 * a}.`, t: { lim: true } };
    let b; do b = nz(-5, 6); while (b === a);
    return { ask: 'Cât este limita?', math: `lim[x→${a}] frac{${pol(1, -a - b, a * b)}}{x − ${a}}`, opts: va(a - b, [0, a + b, b - a]), why: `Numărătorul este (x − ${a})(${pol(1, -b)}). După simplificare, limita e ${a} − ${P(b)} = ${N(a - b)}.`, t: { lim: true } };
  } },
  { id: 'l-remarcabile', cat: 'Limite', name: 'Limite remarcabile în 0', make() {
    const a = R(2, 7); let b; do b = R(2, 7); while (b === a);
    const [n, w] = pick([[`sin(${a}x)`, 'sin u / u'], [`ln(1 + ${a}x)`, 'ln(1 + u) / u'], [`e^{${a}x} − 1`, '(eᵘ − 1) / u'], [`tg(${a}x)`, 'tg u / u']]);
    return { ask: 'Cât este limita?', math: `lim[x→0] frac{${n}}{${b}x}`, opts: uniq([fr(a, b), '1', '0', fr(b, a)]), why: `${w} tinde la 1 când u tinde la 0. Aici u = ${a}x, deci rămâne ${a}/${b}${gcd(a, b) > 1 ? ' = ' + fr(a, b) : ''}.`, t: { lim: true } };
  } },
  { id: 'l-asimptote', cat: 'Limite', name: 'Ecuația asimptotei', make() {
    const a = R(1, 5), b = nz(-6, 6), c = nz(-5, 5), k = R(0, 2);
    if (k === 2) return { ask: 'Care e asimptota oblică spre +∞?', math: `f(x) = frac{${pol(1, b, a)}}{x}`, opts: uniq([`y = ${pol(1, b)}`, 'y = x', `y = ${N(b)}`, `y = ${pol(1, -b)}`]), why: `f(x) = ${pol(1, b)} + ${a}/x, iar ${a}/x tinde la 0.`, t: { asi: 'inf' } };
    if (b * 1 === -a * c) return this.make(); // fracția s-ar simplifica
    return k ? { ask: 'Care e asimptota orizontală spre +∞?', math: `f(x) = frac{${pol(a, b)}}{${pol(1, -c)}}`, opts: uniq([`y = ${a}`, `y = ${N(c)}`, `x = ${N(c)}`, `y = 0`, `y = ${a + 1}`]), why: `Limita la ∞ este raportul coeficienților lui x, adică ${a}.`, t: { asi: 'inf' } }
      : { ask: 'Care e asimptota verticală?', math: `f(x) = frac{${pol(a, b)}}{${pol(1, -c)}}`, opts: uniq([`x = ${N(c)}`, `x = ${N(-c)}`, `y = ${N(c)}`, `y = ${a}`, 'x = 0']), why: `Cauți unde numitorul e 0: x = ${N(c)}. Acolo numărătorul nu e 0.`, t: { asi: 'vert' } };
  } },
  { id: 'l-continuitate', cat: 'Limite', name: 'Continuitatea într-un punct', make() {
    const c = R(1, 3), m = R(1, 4), k = R(-3, 5), v = c * c + k - m * c;
    return { ask: `Pentru ce număr real a este f continuă în x = ${c}?`, sys: [`${sum([[m, 'x'], [1, 'a']])}, dacă x ≤ ${c}`, `${pol(1, 0, k)}, dacă x > ${c}`], opts: va(v, [c * c + k, -v, k - m]), why: `Limitele laterale trebuie să fie egale: ${m * c} + a = ${c * c + k}, deci a = ${N(v)}.`, t: { cont: c } };
  } },
  /* ---------- Derivate ---------- */
  { id: 'd-uzuale', cat: 'Derivate', name: 'Derivatele uzuale', make() {
    const [f, ok, w, y] = pick([['√{x}', '1/(2√x)', ['1/√x', '2√x', '−1/(2√x)'], '√x = x la puterea 1/2, deci derivata e 1/(2√x).'], ['frac{1}{x}', '−1/x²', ['1/x²', 'ln x', '−1/x'], '1/x = x⁻¹, iar derivata e −x⁻² = −1/x².'],
      ['ln x', '1/x', ['eˣ', 'x', '−1/x²'], 'Derivata logaritmului natural e 1/x.'], ['cos x', '−sin x', ['sin x', 'cos x', '−cos x'], 'La cosinus apare minus.'], ['sin x', 'cos x', ['−cos x', 'sin x', '−sin x'], 'La sinus nu apare minus.'],
      ['tg x', '1/cos²x', ['1/sin²x', '−1/cos²x', '1/cos x'], 'Derivata tangentei e 1/cos²x.'], ['arctg x', '1/(x² + 1)', ['1/(x² − 1)', '−1/(x² + 1)', '1/cos²x'], 'Derivata arctangentei e 1/(x² + 1).'], ['2ˣ', '2ˣ · ln 2', ['2ˣ', 'x · 2ˣ', '2ˣ/ln 2'], 'Derivata lui aˣ e aˣ · ln a. Doar la eˣ rămâne la fel.']]);
    return { ask: 'Cât este f′(x)?', math: `f(x) = ${f}`, opts: [ok, ...w], why: y, t: { der: true } };
  } },
  { id: 'd-polinom', cat: 'Derivate', name: 'Derivata unui polinom', make() {
    const a = R(1, 4), b = nz(-4, 4), c = nz(-7, 7), d = nz(-9, 9);
    return { ask: 'Cât este f′(x)?', math: `f(x) = ${pol(a, b, c, d)}`, opts: uniq([pol(3 * a, 2 * b, c), pol(3 * a, 2 * b, c + d), pol(a, b, c), pol(3 * a, b, c), pol(3 * a, 2 * b, 0)]), why: `Exponentul coboară în față și scade cu 1. Derivata constantei ${N(d)} e 0.`, t: { der: true } };
  } },
  { id: 'd-produs', cat: 'Derivate', name: 'Derivata unui produs', make() {
    const a = nz(-5, 5), m = R(2, 4);
    const [f, o, y] = pick([[`(${pol(1, a)})eˣ`, uniq([`${a === -1 ? 'xeˣ' : `(${pol(1, a + 1)})eˣ`}`, 'eˣ', `(${pol(1, a)})eˣ`, `(${pol(1, a - 1)})eˣ`.replace('(x)', 'x')]), `f′ = 1 · eˣ + (${pol(1, a)}) · eˣ. Apoi dai factor comun eˣ.`],
      ['x ln x', ['ln x + 1', '1/x', 'ln x', '1 + 1/x'], 'f′ = 1 · ln x + x · 1/x = ln x + 1.'], [`x${sup(m)} ln x`, [`${m === 2 ? '2x' : m + 'x' + sup(m - 1)} · ln x + x${m === 2 ? '' : sup(m - 1)}`, `${['2', '3x', '4x²'][m - 2]}`, `${m === 2 ? '2x' : m + 'x' + sup(m - 1)} · ln x`, `x${sup(m)} + ln x`], `f′ = (x${sup(m)})′ · ln x + x${sup(m)} · 1/x.`],
      ['x sin x', ['sin x + x · cos x', 'cos x', 'sin x − x · cos x', 'x · cos x'], 'f′ = 1 · sin x + x · cos x.'], ['x cos x', ['cos x − x · sin x', '−sin x', 'cos x + x · sin x', '−x · sin x'], 'f′ = 1 · cos x + x · (−sin x).']]);
    return { ask: 'Cât este f′(x)?', math: `f(x) = ${f}`, opts: o, why: `(uv)′ = u′v + uv′. ${y}`, t: { der: true } };
  } },
  { id: 'd-cat', cat: 'Derivate', name: 'Derivata unui cât', make() {
    const a = nz(-5, 5); let b; do b = nz(-5, 5); while (b === a || b === -a); const q = `(${pol(1, b)})²`, k = b - a;
    return { ask: 'Cât este f′(x)?', math: `f(x) = frac{${pol(1, a)}}{${pol(1, b)}}`, opts: uniq([`${N(k)}/${q}`, `${N(-k)}/${q}`, '1', `${N(a + b)}/${q}`, `${N(k)}/(${pol(1, b)})`]), why: `(u/v)′ = (u′v − uv′)/v². Sus rămâne (${pol(1, b)}) − (${pol(1, a)}) = ${N(k)}.`, t: { der: true } };
  } },
  { id: 'd-compusa', cat: 'Derivate', name: 'Derivata unei funcții compuse', make() {
    const k = R(2, 6), a = R(1, 7), n = R(3, 5);
    const [f, o, y] = pick([[`e^{${k}x}`, [`${k}e${sup(k + 'x')}`, `e${sup(k + 'x')}`, `${k}x · e${sup(k + 'x')}`, `${k}eˣ`], `Înmulțești cu derivata exponentului, ${k}.`], [`ln(x² + ${a})`, [`2x/(x² + ${a})`, `1/(x² + ${a})`, `2x · ln(x² + ${a})`, `x/(x² + ${a})`], '(ln u)′ = u′/u, iar u′ = 2x.'],
      [`√{x² + ${a}}`, [`x/√(x² + ${a})`, `1/(2√(x² + ${a}))`, `2x/√(x² + ${a})`, `x · √(x² + ${a})`], '(√u)′ = u′/(2√u) = 2x/(2√u), iar 2 se simplifică.'], [`sin(${k}x)`, [`${k}cos(${k}x)`, `cos(${k}x)`, `−${k}cos(${k}x)`, `${k}cos x`], `Derivata lui sin e cos, apoi înmulțești cu ${k}.`],
      [`(2x + ${a})${sup(n)}`, [`${2 * n}(2x + ${a})${sup(n - 1)}`, `${n}(2x + ${a})${sup(n - 1)}`, `${2 * n}(2x + ${a})${sup(n)}`, `${n}(2x + ${a})${sup(n)}`], `(u${sup(n)})′ = ${n}u${sup(n - 1)} · u′, iar u′ = 2.`]]);
    return { ask: 'Cât este f′(x)?', math: `f(x) = ${f}`, opts: o, why: y, t: { der: true } };
  } },
  { id: 'd-tangenta', cat: 'Derivate', name: 'Tangenta la grafic', make() {
    const b = nz(-5, 5), c = R(-4, 6), x = pick([-2, -1, 1, 2, 3]), m = 2 * x + b, y = x * x + b * x + c, n = y - m * x, f = `f(x) = ${pol(1, b, c)}`;
    if (R(0, 1)) return { ask: `Cât este panta tangentei la grafic în punctul de abscisă x = ${N(x)}?`, math: f, opts: va(m, [y, 2 * x - b, x + b, 2 + b]), why: `Panta este f′(${N(x)}). Cu f′(x) = ${pol(2, b)}, iese ${N(m)}. Nu confunda cu f(${N(x)}).`, t: { panta: x } };
    if (!m) return this.make();
    const l = (p, q) => `y = ${pol(p, q)}`; return { ask: `Care e ecuația tangentei la grafic în punctul de abscisă x = ${N(x)}?`, math: f, opts: uniq([l(m, n), l(m, y), l(m, -n), l(-m, n), l(m + 1, n)]), why: `y − f(${N(x)}) = f′(${N(x)})(x − ${P(x)}), cu f(${N(x)}) = ${N(y)} și f′(${N(x)}) = ${N(m)}.`, t: { tang: x } };
  } },
  { id: 'd-monotonie', cat: 'Derivate', name: 'Monotonia din semnul derivatei', make() {
    const a = R(-4, 2), b = a + R(2, 5), up = R(0, 1), i = `[${N(a)}, ${N(b)}]`;
    return { ask: `Funcția f : ℝ → ℝ are derivata de mai jos. Pe ce interval e f ${up ? 'crescătoare' : 'descrescătoare'}?`, math: `f′(x) = ${up ? '−' : ''}(${pol(1, -a)})(${pol(1, -b)})`.replace(/\(x\)\(/, 'x('), opts: [`x ∈ ${i}`, `x ∈ (−∞, ${N(a)}]`, `x ∈ [${N(b)}, ∞)`, 'x ∈ ℝ'], why: `Între rădăcini, f′ e ${up ? 'pozitivă' : 'negativă'}, deci f ${up ? 'crește' : 'scade'} pe ${i}.`, t: { mono: up ? 1 : -1 } };
  } },
  { id: 'd-extrem', cat: 'Derivate', name: 'Puncte de extrem', make() {
    const a = R(1, 4), k = R(-5, 5), min = R(0, 1), v = min ? a : -a;
    return { ask: `Care e punctul de ${min ? 'minim' : 'maxim'} local al funcției?`, math: `f(x) = ${pol(1, 0, -3 * a * a, k)}`, opts: [v, -v, 0, 3 * a].map(x => `x = ${N(x)}`), why: `f′(x) = 3x² − ${3 * a * a} se anulează în ±${a}. În ${N(v)} trece de la ${min ? 'minus la plus, deci minim' : 'plus la minus, deci maxim'}.`, t: { ext: min ? 1 : -1 } };
  } },
  { id: 'd-inflexiune', cat: 'Derivate', name: 'Punctul de inflexiune', make() {
    const v = nz(-4, 4), c = nz(-5, 5);
    return { ask: 'Care e abscisa punctului de inflexiune?', math: `f(x) = ${pol(1, -3 * v, c, 1)}`, opts: va(v, [-v, 3 * v, 0]), why: `f″(x) = 6x ${v > 0 ? '−' : '+'} ${6 * Math.abs(v)}. Se anulează și își schimbă semnul în x = ${N(v)}.`, t: { infl: true } };
  } },
  /* ---------- Integrale ---------- */
  { id: 'i-primitive', cat: 'Integrale', name: 'Primitive uzuale', make() {
    if (R(0, 1)) { const a = R(1, 3), b = nz(-4, 4), c = nz(-6, 6), C = ' + C';
      return { ask: 'Care e integrala nedefinită?', math: `∫ (${pol(3 * a, 2 * b, c)}) dx`, opts: uniq([pol(a, b, c, 0) + C, pol(6 * a, 2 * b) + C, pol(3 * a, 2 * b, c, 0) + C, pol(a, b, 0, c) + C]), why: 'Exponentul crește cu 1 și împarți la noul exponent. Verifici derivând înapoi.', t: { prim: true } }; }
    const [f, o, y] = pick([['cos x', ['sin x', '−sin x', '−cos x', 'cos x'], '(sin x)′ = cos x.'], ['sin x', ['−cos x', 'cos x', 'sin x', '−sin x'], '(−cos x)′ = sin x. La integrarea sinusului apare minus.'], ['frac{1}{x²}', ['−1/x', '1/x', 'ln(x²)', '−2/x³'], '1/x² = x⁻², iar primitiva e −x⁻¹ = −1/x.'],
      ['frac{1}{x² + 1}', ['arctg x', 'ln(x² + 1)', 'tg x', '−1/(x² + 1)'], '(arctg x)′ = 1/(x² + 1).'], ['frac{1}{x}', ['ln x', '−1/x²', 'eˣ', '1'], '(ln x)′ = 1/x, pentru x > 0.'], ['√{x}', ['2x√x/3', '1/(2√x)', 'x√x', '3x√x/2'], '√x este x la puterea 1/2. Primitiva are puterea 3/2, adică 2x√x/3.']]);
    return { ask: 'Care e integrala nedefinită, pentru x > 0?', math: `∫ ${f} dx`, opts: o.map(x => x + ' + C'), why: y, t: { prim: true } };
  } },
  { id: 'i-definita', cat: 'Integrale', name: 'Formula Leibniz–Newton', make() {
    const a = pick([0, 0, 1]), b = a + R(1, 2), p = R(1, 2), q = nz(-3, 4), c = nz(-4, 5), F = x => p * x ** 3 + q * x * x + c * x, v = F(b) - F(a);
    return { ask: 'Cât este integrala?', math: `∫[${a},${b}] (${pol(3 * p, 2 * q, c)}) dx`, opts: va(v, [F(b) + F(a), 3 * p * b * b + 2 * q * b + c, -v]), why: `F(x) = ${pol(p, q, c, 0)}, apoi F(${b}) − F(${a}) = ${N(F(b))} − ${P(F(a))} = ${N(v)}.`, t: { int: true } };
  } },
  { id: 'i-uzuale', cat: 'Integrale', name: 'Integrale definite uzuale', make() {
    const a = R(2, 5);
    const [f, o, y] = pick([[`∫[0,${a}] eˣ dx`, [`e${sup(a)} − 1`, `e${sup(a)}`, `e${sup(a)} + 1`, `e${sup(a - 1)}`], `F(x) = eˣ, iar F(0) = e⁰ = 1, nu 0.`], [`∫[1,e] frac{${a}}{x} dx`, [`${a}`, '1', `${a}e`, '0'], `F(x) = ${a} ln x, cu ln e = 1 și ln 1 = 0.`], ['∫[0,π] sin x dx', ['2', '0', '1', '−2'], 'F(x) = −cos x: −cos π + cos 0 = 1 + 1 = 2.'],
      ['∫[0,1] frac{1}{x² + 1} dx', ['π/4', '1/2', 'ln 2', 'π/2'], 'F(x) = arctg x, iar arctg 1 = π/4.'], [`∫[0,1] frac{1}{x + ${a}} dx`, [`ln(${a + 1}/${a})`, `ln ${a + 1}`, `ln(${a}/${a + 1})`, `1/${a + 1}`], `F(x) = ln(x + ${a}): ln ${a + 1} − ln ${a} = ln(${a + 1}/${a}).`]]);
    return { ask: 'Cât este integrala?', math: f, opts: o, why: y, t: { int: true } };
  } },
  { id: 'i-variabila', cat: 'Integrale', name: 'Schimbarea de variabilă', make() {
    const a = R(1, 5), n = R(2, 4);
    const [f, o, y] = pick([[`∫[0,1] frac{2x}{x² + ${a}} dx`, [a === 1 ? 'ln 2' : `ln(${a + 1}/${a})`, a === 1 ? '1' : `ln ${a + 1}`, `1/${a + 1}`, `2ln ${a + 1}`], `Sus e derivata numitorului: F(x) = ln(x² + ${a}).`], ['∫[0,1] 2xe^{x²} dx', ['e − 1', 'e', '1', '2e'], '2x e derivata lui x², deci F(x) = e la puterea x².'],
      [`∫[0,1] 2x(x² + 1)${sup(n)} dx`, [fr(2 ** (n + 1) - 1, n + 1), fr(2 ** (n + 1), n + 1), `${2 ** (n + 1) - 1}`, fr(2 ** n - 1, n)], `Cu u = x² + 1, u merge de la 1 la 2: (2${sup(n + 1)} − 1)/${n + 1}.`], ['∫[1,e] frac{ln x}{x} dx', ['1/2', '1', 'e/2', '0'], 'Cu u = ln x, u merge de la 0 la 1: u²/2 dă 1/2.']]);
    return { ask: 'Cât este integrala?', math: f, opts: o, why: y, t: { int: true } };
  } },
  { id: 'i-parti', cat: 'Integrale', name: 'Integrarea prin părți', make() {
    const a = R(1, 5), eq = (p, q) => sum([[p, 'e'], [q, '']]);
    const [f, o, y] = pick([[`∫[0,1] (x + ${a})eˣ dx`, uniq([eq(a, 1 - a), eq(a + 1, -a), eq(a, 1 + a), eq(a, -a), eq(a, 0)]), `Primitiva este ${pol(1, a - 1).includes(' ') ? `(${pol(1, a - 1)})` : 'x'}eˣ: ${eq(a, 0)} − ${P(a - 1)}.`], ['∫[0,1] xeˣ dx', ['1', 'e', 'e − 1', 'e/2'], 'xeˣ − eˣ între 0 și 1: 0 − (−1) = 1.'],
      ['∫[1,e] ln x dx', ['1', 'e − 1', 'e', '0'], 'Primitiva este x ln x − x: 0 − (−1) = 1.'], ['∫[0,π] x sin x dx', ['π', '2', '0', '2π'], 'Primitiva este −x cos x + sin x: între 0 și π iese π.']]);
    return { ask: 'Cât este integrala?', math: f, opts: o, why: y, t: { int: true } };
  } },
  { id: 'i-simetrie', cat: 'Integrale', name: 'Interval simetric', make() {
    const a = R(1, 3), c = R(1, 5), k = R(1, 4), odd = R(0, 1);
    return { ask: 'Cât este integrala?', math: `∫[−${a},${a}] ${odd ? `(x³ + ${k === 1 ? '' : k}x)` : `(x³ + ${c})`} dx`, opts: odd ? uniq(['0', N(2 * (a ** 4 / 4 + k * a * a / 2)), N(a ** 3 + k * a), '1', '2']) : va(2 * a * c, [0, a * c, c]), why: odd ? 'Funcția e impară, iar intervalul e simetric față de 0: ariile cu semn se anulează.' : `x³ e impară, deci dă 0. Rămâne ${c} · ${2 * a} = ${2 * a * c}.`, t: { int: true } };
  } },
  { id: 'i-arie', cat: 'Integrale', name: 'Arie și volum cu integrala', make() {
    const b = R(1, 3), c = R(1, 5), k = pick([1, 2, 3]);
    if (R(0, 1)) { const v = b ** 3 + c * b; return { ask: `Cât este aria dintre graficul lui f, axa Ox și dreptele x = 0 și x = ${b}?`, math: `f(x) = 3x² + ${c}`, opts: va(v, [3 * b * b + c, 3 * b ** 3 + c * b, b ** 3 + c]), why: `f e pozitivă, deci aria e integrala de la 0 la ${b}: x³ + ${co(c)}x, calculat în x = ${b}, dă ${v}.`, t: { arie: [0, b] } }; }
    const u = 2 * b, v = k * u * u / 2 + c * u, p = n => `${co(n)}π`; return { ask: `f : [0, ${u}] → ℝ. Care e volumul corpului obținut prin rotirea graficului lui f în jurul axei Ox?`, math: `f(x) = √{${pol(k, c)}}`, opts: uniq([p(v), N(v), p(2 * v), p(k * u * u + c * u), p(v + 1)]), why: `V = π · ∫ f²(x) dx, iar f²(x) = ${pol(k, c)}. Integrala dă ${v}. Nu uita de π.`, t: { vol: [0, u] } };
  } },
  { id: 'i-siruri', cat: 'Integrale', name: 'Șiruri de integrale', make() {
    const n = R(1, 7), s = '₀₁₂₃₄₅₆₇₈₉';
    if (R(0, 1)) return { ask: `Cât este I${s[n]} + I${s[n + 1]}?`, math: 'Iₙ = ∫[0,1] frac{xⁿ}{x + 1} dx', opts: uniq([`1/${n + 1}`, `1/${n + 2}`, n === 1 ? '1' : `1/${n}`, 'ln 2']), why: `Dai factor comun x${n === 1 ? '' : sup(n)} sus: x${n === 1 ? '' : sup(n)}(x + 1)/(x + 1). Rămâne integrala lui x${n === 1 ? '' : sup(n)}, adică 1/${n + 1}.`, t: { sir: [n, n + 1] } };
    return { ask: `Cât este I${s[n]}?`, math: 'Iₙ = ∫[0,1] xⁿ dx', opts: uniq([`1/${n + 1}`, n === 1 ? '1' : `1/${n}`, `${n + 1}`, `1/${n + 2}`]), why: `Integrala lui x la puterea n, de la 0 la 1, este 1/(n + 1). Aici iese 1/${n + 1}.`, t: { sir: [n] } };
  } },
];
