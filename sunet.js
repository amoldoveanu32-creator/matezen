// Sunete și muzică făcute pe loc cu Web Audio: fără fișiere și fără drepturi de autor.
let ctx, bus, music, timer, at = 0, step = 0;
function boot() { // telefonul permite sunet abia după prima atingere
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
  const A = globalThis.AudioContext || globalThis.webkitAudioContext; if (!A) return false;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { /* doar iPhone: respectă butonul de silențios */ }
  ctx = new A(); [bus, music] = wire(ctx); return true;
}
export function wire(c) { const out = c.createDynamicsCompressor(), b = c.createGain(), m = c.createGain(), low = c.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 1400; b.gain.value = .5; m.gain.value = .5; b.connect(out); m.connect(low); low.connect(out); out.connect(c.destination); return [b, m]; }
function note(c, to, f, t, len, vol, { type = 'sine', attack = .006, bend = 0 } = {}) {
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(f * bend, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(to); o.start(t); o.stop(t + len + .05);
}
const bell = (c, to, f, t, v = .3) => { note(c, to, f, t, .55, v); note(c, to, f * 2, t, .3, v * .35); note(c, to, f * 4, t, .12, v * .12); };
export const FX = {
  corect: (c, b, t) => { bell(c, b, 659.25, t); bell(c, b, 987.77, t + .09, .34); }, // două note care urcă
  gresit: (c, b, t) => { note(c, b, 233.08, t, .26, .3, { type: 'triangle', bend: .94 }); note(c, b, 174.61, t + .13, .42, .3, { type: 'triangle', bend: .92 }); }, // moale, fără alarmă
  obiectiv: (c, b, t) => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(c, b, f, t + i * .11, .3)),
  apasa: (c, b, t) => note(c, b, 520, t, .07, .12, { bend: .7 }),
};
export const play = k => { if (boot()) FX[k](ctx, bus, ctx.currentTime + .01); };

// Muzica: patru acorduri lente care se topesc unul în altul și, rar, câte o notă înaltă.
const CHORDS = [[130.81, 196, 246.94, 329.63], [110, 164.81, 261.63, 392], [87.31, 174.61, 261.63, 329.63], [98, 146.83, 246.94, 293.66]], TOP = [523.25, 587.33, 659.25, 783.99, 880], LEN = 8;
export function bars(c, to, t, k) {
  for (const f of CHORDS[k % 4]) for (const d of [.9985, 1.0015]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f * d; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.045, t + 3); g.gain.setValueAtTime(.045, t + LEN - 1); g.gain.linearRampToValueAtTime(0, t + LEN + 3); o.connect(g); g.connect(to); o.start(t); o.stop(t + LEN + 3.1); }
  for (const b of [1, 3, 5.5]) if (Math.random() < .7) note(c, to, TOP[Math.floor(Math.random() * TOP.length)], t + b, 2.6, .05, { attack: .04 });
}
const ahead = () => { while (at < ctx.currentTime + 4) { bars(ctx, music, Math.max(at, ctx.currentTime + .05), step++); at = Math.max(at, ctx.currentTime + .05) + LEN; } };
export function musicOn() { if (timer || !boot()) return; music.gain.cancelScheduledValues(0); music.gain.setTargetAtTime(.5, ctx.currentTime, .4); ahead(); timer = setInterval(ahead, 1000); }
export function musicOff() { if (!timer) return; clearInterval(timer); timer = null; music.gain.cancelScheduledValues(0); music.gain.setTargetAtTime(0, ctx.currentTime, .25); }
// La ieșirea din aplicație tace tot; la întoarcere continuă de unde a rămas.
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
