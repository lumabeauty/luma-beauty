/* Luma Beauty — сервис-воркер приложения. Сайт всегда берётся из сети (цены и остатки свежие),
   в кэше лежит только страница «нет интернета». */
const C = 'luma-offline-1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.add('/offline.html'))); self.skipWaiting() });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('luma-offline') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('/offline.html'))) });
