// Shows the newest version when online and the saved copy when offline.
const C = 'free-repair-b5a56d37ee44', F = ['./', 'manifest.webmanifest', 'icon.svg', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('free-repair-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(fetch(e.request).catch(async () => await (await caches.open(C)).match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? (await caches.open(C)).match('./') : Response.error()))); });
