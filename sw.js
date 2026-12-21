// Age chilo: ssnimc-v1
// Ekhon koren: ssnimc-v2 — Protibar index bodlale v3, v4 korben

const CACHE_NAME = 'ssnimc-v2'; // <-- Eita bodlan
const FILES = ['./', './index.html', './manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  // Purono Cache Delete korbe
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => { if(k !== CACHE_NAME) return caches.delete(k); }))));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});