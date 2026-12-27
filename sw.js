// Aplicația pornește și fără internet. Rețeaua are prioritate, copia locală e rezerva.
const CACHE = 'matezen-v1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'fata.js', 'intrebari.js', 'clasa8.js', 'analiza.js', 'bac.js', 'sunet.js', 'formule.js', 'desen.js', 'plan.js', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil( // șterge doar copiile vechi Matezen, nu și pe ale altor aplicații
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('matezen-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const save = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; };
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(save).catch(async () => { const c = await caches.open(CACHE);
    return (await c.match(e.request)) || (e.request.mode === 'navigate' ? c.match('./') : Response.error()); }));
});
