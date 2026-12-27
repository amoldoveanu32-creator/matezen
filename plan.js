// Repetarea: un tip iese de pe listă după răspunsuri corecte cu pauze de 2, 7 și 21 de zile. O greșeală îl aduce înapoi mâine.
const pad = n => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const shiftDay = (key, n) => { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n, 12)); };
export const GAPS = [2, 7, 21], DONE = 4;
export function answer(s, ok, today) {
  s = s || { s: 0, due: today, n: 0, ok: 0 };
  const out = { ...s, n: s.n + 1, ok: s.ok + (ok ? 1 : 0), last: today };
  if (!ok) return { ...out, s: 0, due: shiftDay(today, 1) };
  if (s.s >= DONE || (s.n && s.due > today)) return out; // exersat în plus: nu sare peste pauze
  return { ...out, s: s.s + 1, due: s.s + 1 >= DONE ? null : shiftDay(today, GAPS[s.s]) };
}
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
export function choose(ids, state, today, count = 5) { // întâi cele scadente, apoi cele noi, apoi cele văzute cel mai demult
  const due = ids.filter(i => state[i]?.due && state[i].due <= today).sort((a, b) => state[a].due.localeCompare(state[b].due));
  const fresh = ids.filter(i => !state[i]);
  const rest = shuffle(ids.filter(i => state[i] && !due.includes(i))).sort((a, b) => (state[a].s >= DONE) - (state[b].s >= DONE) || state[a].last.localeCompare(state[b].last));
  return [...due, ...fresh, ...rest].slice(0, count);
}
export function streak(days, today) {
  let n = 0, d = days[today] ? today : shiftDay(today, -1);
  while (days[d]) { n++; d = shiftDay(d, -1); }
  return n;
}
