// Keeps the whole game on the device, so the installed app starts without a network. A new upload has a new version and replaces the old one
const V = 'kip-eefa57503d7d', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => skipWaiting())); });
addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('kip-') && n !== V).map(n => caches.delete(n)))).then(() => clients.claim())); });
addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(c => c.match(r.mode === 'navigate' ? './' : r, {ignoreSearch: true})).then(m => m || fetch(r))); });
