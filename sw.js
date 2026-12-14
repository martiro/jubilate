// Service worker: rende l'app disponibile anche senza connessione.
// I brani NON passano di qui: sono salvati nel database del browser (IndexedDB).
const V = 'jubilate-v4';
const AUDIO = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'logo.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  // Font Google: prima la cache, poi la rete
  if (url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(V).then(async c => (await c.match(r)) || fetch(r).then(res => { c.put(r, res.clone()); return res; }).catch(() => new Response(''))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Brani e canti.json (archivio sul NAS): sempre dalla rete, mai in cache, perché vengono già salvati nell'app
  if (AUDIO.test(url.pathname) || url.pathname.endsWith('canti.json') || r.headers.has('range')) return;
  // App: rete se disponibile (per avere gli aggiornamenti), altrimenti cache
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
