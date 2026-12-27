// Sunete și muzică făcute pe loc cu Web Audio: fără fișiere și fără drepturi de autor.
const MUSIC = .4;
let ctx, bus, music, timer, at = 0, step = 0;
// iPhone: „ambient” tace când telefonul e pe silențios; „playback” se aude oricum, deci îl folosim doar cât e pornită muzica.
const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* alt telefon */ } };
const wake = () => { if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {}); }; // și după un apel („interrupted”)
function boot() { // telefonul permite sunet abia după prima atingere
  if (ctx?.state === 'closed') ctx = null;
  if (ctx) { wake(); return true; }
  const A = globalThis.AudioContext || globalThis.webkitAudioContext; if (!A) return false;
  if (!timer) session('ambient');
  ctx = new A(); [bus, music] = wire(ctx); return true;
}
export function wire(c) { const out = c.createDynamicsCompressor(), b = c.createGain(), m = c.createGain(), low = c.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 4500; b.gain.value = .65; m.gain.value = MUSIC; b.connect(out); m.connect(low); low.connect(out); out.connect(c.destination); return [b, m]; }
function note(c, to, f, t, len, vol, { type = 'sine', attack = .006, bend = 0 } = {}) {
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(f * bend, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(to); o.start(t); o.stop(t + len + .05);
}
const bell = (c, to, f, t, v = .3) => { note(c, to, f, t, .55, v); note(c, to, f * 2, t, .3, v * .35); note(c, to, f * 4, t, .12, v * .12); };
export const FX = {
  corect: (c, b, t) => { bell(c, b, 659.25, t); bell(c, b, 987.77, t + .09, .34); }, // două note care urcă
  gresit: (c, b, t) => { note(c, b, 466.16, t, .26, .32, { type: 'triangle', bend: .94 }); note(c, b, 349.23, t + .13, .42, .34, { type: 'triangle', bend: .92 }); }, // moale, fără alarmă
  obiectiv: (c, b, t) => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(c, b, f, t + i * .11, .3)),
  apasa: (c, b, t) => note(c, b, 760, t, .08, .22, { bend: .7 }),
};
export const play = k => { if (boot()) FX[k](ctx, bus, ctx.currentTime + .01); };

// Muzica: house lent și moale, 112 bătăi pe minut. Fiecare acord ține două măsuri; tobele, basul și melodia intră și ies pe rând, ca să nu obosească.
const BEAT = 60 / 112, LEN = 8 * BEAT, TOP = [659.25, 783.99, 880, 987.77, 1174.66];
const CHORDS = [[110, 261.63, 329.63, 392], [87.31, 261.63, 329.63, 440], [130.81, 246.94, 329.63, 392], [98, 246.94, 293.66, 440]]; // primul e basul
const noise = new WeakMap(); // fâșâitul pentru „ț”-ul dintre bătăi
function hat(c, to, t, vol) {
  if (!noise.has(c)) { const b = c.createBuffer(1, c.sampleRate / 10, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise.set(c, b); }
  const s = c.createBufferSource(), g = c.createGain(), h = c.createBiquadFilter(); s.buffer = noise.get(c); h.type = 'highpass'; h.frequency.value = 2500;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + .06); s.connect(h); h.connect(g); g.connect(to); s.start(t); s.stop(t + .07);
}
export function bars(c, to, t, k) {
  const [bass, ...keys] = CHORDS[k % 4], part = Math.floor(k / 4) % 4; // 0: acorduri și tobă, 1: cu bas, 2: tot, 3: respiră fără tobă
  for (let i = 0; i < 8; i++) {
    const b = t + i * BEAT, off = b + BEAT / 2;
    if (part < 3) { note(c, to, 120, b, .2, .3, { bend: .4 }); hat(c, to, off, .05); }
    if (part > 0) note(c, to, bass * 2, off, .24, .13, { type: 'triangle', attack: .015 });
    for (const f of keys) note(c, to, f, b + .08, BEAT, .05, { type: 'triangle', attack: .16 }); // acordul „respiră” după fiecare bătaie
  }
  for (const s of [1.5, 3, 4.5, 6.5]) if (part > 1 && Math.random() < .6) note(c, to, TOP[Math.floor(Math.random() * TOP.length)], t + s * BEAT, .9, .045, { attack: .02 });
}
const ahead = () => { while (at < ctx.currentTime + 4) { bars(ctx, music, Math.max(at, ctx.currentTime + .05), step++); at = Math.max(at, ctx.currentTime + .05) + LEN; } };
export function musicOn() { if (timer) return wake(); session('playback'); if (!boot()) return; music.gain.cancelScheduledValues(0); music.gain.setTargetAtTime(MUSIC, ctx.currentTime, .4); ahead(); timer = setInterval(ahead, 1000); }
export function musicOff() { if (!timer) return; clearInterval(timer); timer = null; session('ambient'); music.gain.cancelScheduledValues(0); music.gain.setTargetAtTime(0, ctx.currentTime, .25); }
// La ieșirea din aplicație tace tot; la întoarcere continuă de unde a rămas.
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : wake(); });
