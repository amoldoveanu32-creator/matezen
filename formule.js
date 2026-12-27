// Afișează fracții, radicali, limite și integrale cu MathML, care e deja în browser.
// Scriere: „∫[0,1] frac{x²}{x + 1} dx”, „lim[x→2] √{x + 2}”, „e^{2x}”.
export const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣⁿ', SUPN = '0123456789−xn';
export const sup = s => String(s).replace(/./g, c => SUP[SUPN.indexOf(c === '-' ? '−' : c)] ?? c);
export const close = (s, i) => { let d = 0; for (; i < s.length; i++) { if ('{(['.includes(s[i])) d++; if ('})]'.includes(s[i]) && !--d) return i; } throw Error('paranteză nepereche: ' + s); };
const esc = c => c.replace(/[&<>]/g, x => `&#${x.charCodeAt(0)};`), row = a => `<mrow>${a.join('')}</mrow>`;
export const isFormula = s => /^f′?\(x\)|∫|lim\[|frac\{|√\{|\^\{/.test(s);
function parts(s) {
  const o = []; let i = 0, m;
  const arg = () => { const e = close(s, i), r = s.slice(i + 1, e); i = e + 1; return r; }, on = x => o.push(`<msup>${o.pop()}${x}</msup>`);
  while (i < s.length) { const r = s.slice(i);
    if (s[i] === ' ') i++;
    else if (r.startsWith('frac{')) { i += 4; const a = row(parts(arg())); o.push(`<mfrac>${a}${row(parts(arg()))}</mfrac>`); }
    else if (r.startsWith('√{') || r.startsWith('√(')) { i++; o.push(`<msqrt>${parts(arg()).join('')}</msqrt>`); }
    else if (r.startsWith('∫[')) { i++; const [a, b] = arg().split(','); o.push(`<msubsup><mo largeop="true">∫</mo>${row(parts(a))}${row(parts(b))}</msubsup>`); }
    else if (r.startsWith('lim[')) { i += 3; o.push(`<munder><mo movablelimits="false">lim</mo>${row(parts(arg()))}</munder><mspace width=".3em"/>`); }
    else if (r.startsWith('^{')) { i++; on(row(parts(arg()))); }
    else if (m = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣⁿ]+/.exec(r)) { i += m[0].length; on(row(parts([...m[0]].map(c => SUPN[SUP.indexOf(c)]).join('')))); }
    else if (m = /^(arctg|sin|cos|tg|ln)/.exec(r)) { i += m[0].length; o.push(`<mi>${m[0]}</mi><mspace width=".15em"/>`); }
    else if (/^dx/.test(r)) { i += 2; o.push('<mspace width=".25em"/><mi>d</mi><mi>x</mi>'); }
    else if (m = /^\d+/.exec(r)) { i += m[0].length; o.push(`<mn>${m[0]}</mn>`); }
    else if (m = /^[A-Za-zπ][ₙ₊₁′]*/.exec(r)) { i += m[0].length; o.push(`<mi>${m[0]}</mi>`); }
    else o.push(`<mo${'()'.includes(s[i]) ? ' stretchy="false"' : ''}>${esc(s[i++])}</mo>`);
  } return o;
}
export const formula = s => `<math display="block">${parts(s).join('')}</math>`;
