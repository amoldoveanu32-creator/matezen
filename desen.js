// Desenează figurile de geometrie din coordonate reale, deci unghiurile și lungimile sunt cele din enunț.
// fig: { p: puncte, s: segmente, red: segmente roșii, dash: linii ascunse, right: unghiuri drepte „XVY”, arc: [„XVY”, text], len: [„AB”, text], circle: [centru, rază], hide: puncte fără nume, at: direcția literei }
const W = 300, H = 190, M = 30;
export const split = s => s.match(/[A-Z]′?/g);
function columns(l) { // diagramă cu coloane: valorile se citesc pe grilă
  const top = Math.max(...l.map(b => b[1])) + 1, u = 160 / top, x0 = 34, y0 = 172, g = 256 / l.length; let o = '';
  for (let v = 0; v <= top; v++) o += `<path class="g" d="M${x0} ${y0 - v * u}H292"/><text class="n" x="${x0 - 12}" y="${y0 - v * u}" text-anchor="middle" dominant-baseline="central">${v}</text>`;
  l.forEach(([n, v], i) => { o += `<rect class="b" x="${x0 + g * i + 11}" y="${y0 - v * u}" width="${g - 22}" height="${v * u}"/><text x="${x0 + g * i + g / 2}" y="${y0 + 15}" text-anchor="middle" dominant-baseline="central">${n}</text>`; });
  return `<svg class="fig" viewBox="0 0 300 196" role="img" aria-label="Diagramă: ${l.map(b => b.join(' ')).join(', ')}">${o}<path class="l" d="M${x0} ${y0}H292"/></svg>`;
}
export function drawing(f) {
  if (f.bars) return columns(f.bars);
  const xs = [], ys = []; for (const [x, y] of Object.values(f.p)) { xs.push(x); ys.push(y); }
  if (f.circle) { const [x, y] = f.p[f.circle[0]], r = f.circle[1]; xs.push(x - r, x + r); ys.push(y - r, y + r); }
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0 || 1, h = Math.max(...ys) - y0, k = Math.min((W - 2 * M) / w, h ? (H - 2 * M) / h : Infinity);
  const HH = Math.max(h * k + 2 * M, 80), q = {}, r1 = n => Math.round(n * 10) / 10;
  for (const [n, [x, y]] of Object.entries(f.p)) q[n] = [(W - w * k) / 2 + (x - x0) * k, h ? HH - M - (y - y0) * k : HH / 2];
  const c = Object.values(q).reduce((a, [x, y], _, l) => [a[0] + x / l.length, a[1] + y / l.length], [0, 0]);
  const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  const line = cls => s => { const [a, b] = split(s).map(n => q[n]); return `<path class="${cls}" d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}"/>`; };
  const text = (x, y, t, cls = '') => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="middle" dominant-baseline="central">${t}</text>`;
  let o = (f.s || []).map(line('l')).join('') + (f.dash || []).map(line('l d')).join('') + (f.red || []).map(line('l r')).join('');
  if (f.circle) { const [x, y] = q[f.circle[0]]; o += `<circle class="l" cx="${r1(x)}" cy="${r1(y)}" r="${r1(f.circle[1] * k)}"/><circle class="dot" cx="${r1(x)}" cy="${r1(y)}" r="3"/>`; }
  for (const g of f.right || []) { const [a, v, b] = split(g).map(n => q[n]), u = unit(v, a), z = unit(v, b), s = 11; o += `<path class="m" d="M${r1(v[0] + u[0] * s)} ${r1(v[1] + u[1] * s)}l${r1(z[0] * s)} ${r1(z[1] * s)}l${r1(-u[0] * s)} ${r1(-u[1] * s)}"/>`; }
  for (const [g, t] of f.arc || []) { const [a, v, b] = split(g).map(n => q[n]), u = unit(v, a), z = unit(v, b), s = 20, ang = Math.acos(Math.max(-1, Math.min(1, u[0] * z[0] + u[1] * z[1]))), m = unit([0, 0], [u[0] + z[0], u[1] + z[1]]), far = Math.max(36, Math.min(58, 13 / Math.sin(ang / 2) + 12));
    o += `<path class="m" d="M${r1(v[0] + u[0] * s)} ${r1(v[1] + u[1] * s)}A${s} ${s} 0 0 ${u[0] * z[1] - u[1] * z[0] > 0 ? 1 : 0} ${r1(v[0] + z[0] * s)} ${r1(v[1] + z[1] * s)}"/>` + text(v[0] + m[0] * far, v[1] + m[1] * far, t, 'v'); }
  for (const [g, t] of f.len || []) { const [a, b] = split(g).map(n => q[n]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = unit(a, b); let nx = -u[1], ny = u[0]; if ((m[0] - c[0]) * nx + (m[1] - c[1]) * ny < 0) { nx = -nx; ny = -ny; } const d = 13 + 5 * Math.abs(nx) * Math.max(0, String(t).length - 1); o += text(m[0] + nx * d, m[1] + ny * d, t, 'v'); }
  for (const [n, [x, y]] of Object.entries(q)) { if ((f.hide || []).includes(n)) continue; const n0 = f.at?.[n] || (h ? unit(c, [x, y]) : [0, -1]); if (f.dots?.includes(n) || !h) o += `<circle class="dot" cx="${r1(x)}" cy="${r1(y)}" r="4"/>`; o += text(x + n0[0] * 16, y + n0[1] * 16, n); }
  return `<svg class="fig" viewBox="0 0 ${W} ${r1(HH)}" role="img" aria-label="Figură: ${Object.keys(f.p).filter(n => !(f.hide || []).includes(n)).join(', ')}">${o}</svg>`;
}
