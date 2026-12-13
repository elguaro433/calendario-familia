// Service worker: "red primero". Con internet siempre carga la versión publicada
// (así no se queda una versión vieja en el móvil); sin internet usa la última copia guardada.
const CACHE = 'calendario-dg-4';
const BASICOS = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png',
  './compartido.js', './elibel.html', './manifest-elibel.json', './icon-32.png'];   // v1.47: todo lo que hace falta para abrir sin internet
const HOSTS = [self.location.origin, 'https://www.gstatic.com', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASICOS)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(Promise.all([
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))),
    self.clients.claim()
  ]));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  // Solo archivos de la app, Firebase SDK y fuentes; nunca los datos de Firestore ni el inicio de sesión
  if (req.method !== 'GET' || !HOSTS.includes(url.origin) || url.pathname.includes('/__/')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // Si la red tarda más de 6 s y hay copia guardada, usar la copia
      // cache: 'no-cache' → el navegador pregunta al servidor si hay versión nueva (evita mezclar archivos viejos y nuevos)
      const red = fetch(req, url.origin === self.location.origin ? { cache: 'no-cache' } : {}).then(res => { if (res.ok) cache.put(req, res.clone()); return res; });
      const lento = new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 6000));
      return await Promise.race([red, lento]).catch(async err => (await cache.match(req, { ignoreSearch: true })) || red);
    } catch (err) {
      return (await cache.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});

// Avisos al móvil: los manda cada mañana el robot (scripts/avisos.js) a quien los activó en Ajustes
self.addEventListener('push', e => {
  let a = {};
  try { a = e.data ? e.data.json() : {}; } catch (err) { a = { title: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(a.title || 'Calendario Familia', {
    body: a.body || '', tag: a.tag, icon: 'icon-192.png', badge: 'icon-192.png', data: { url: a.url || './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil((async () => {
    const abiertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of abiertas) { await c.focus(); if ('navigate' in c) return c.navigate(url); return; }
    return self.clients.openWindow(url);
  })());
});
