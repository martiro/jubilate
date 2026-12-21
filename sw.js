// Service worker: rende l'app disponibile anche senza connessione.
// I brani NON passano di qui: sono salvati nel database del browser (IndexedDB).
const V = 'jubilate-1.16'; // allineare a VER in index.html
const AUDIO = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'logo.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Condividi → Jubilate: Android invia qui (POST) i file condivisi da altre app.
// Li mettiamo in una «casella» (IndexedDB) e apriamo l'app, che li importa tra i Brani.
function inboxPut(item) {
  return new Promise((res, rej) => {
    const q = indexedDB.open('jubilate-inbox', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('items', { autoIncrement: true });
    q.onsuccess = () => { const tx = q.result.transaction('items', 'readwrite'); tx.objectStore('items').add(item); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); };
    q.onerror = () => rej(q.error);
  });
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method === 'POST' && new URL(r.url).pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const fd = await r.formData();
        const files = fd.getAll('audio').filter(f => f && typeof f !== 'string' && f.size);
        await inboxPut({ when: Date.now(), title: fd.get('title') || '', text: fd.get('text') || '', url: fd.get('url') || '',
          files: files.map(f => ({ name: f.name, type: f.type, blob: f })) });
      } catch (err) { /* contenuto non leggibile: l'app si apre comunque */ }
      return Response.redirect(new URL('./?share=1', self.registration.scope).href, 303);
    })());
    return;
  }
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
