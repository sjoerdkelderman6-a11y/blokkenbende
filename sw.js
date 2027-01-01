const V = 'blokkenbende-4496ae98eb', F = ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];   // Versie 84
// the page itself has to be this very version: a server in between may still have the previous one. Then this fails, and the phone tries again later
const nw = f => new Request(f, { cache: 'reload' });
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => fetch(nw('./?v=4496ae98eb')).then(r => r.clone().text().then(x => { if (!r.ok || !x.includes("IK = '4496ae98eb'")) throw new Error('oud'); return c.put('./', r); })).then(() => Promise.all(F.map(f => c.add(nw(f)).catch(() => {}))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('blokkenbende-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/sw.js')) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
