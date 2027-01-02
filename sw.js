/* Guarda la plataforma en el dispositivo para usarla sin internet.
   Primero busca la versión nueva; si no hay conexión, usa la guardada. */
const CAJA = 'dem-v3';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'css/personajes.css', 'css/estilo.css', 'js/personajes.js', 'js/escenarios.js', 'js/voz.js', 'js/datos.js', 'js/leccion.js', 'js/dibujos.js', 'js/dibujos-2.js', 'js/lecciones/sumar.js', 'js/lecciones/vocales.js', 'js/lecciones/espanol.js', 'js/lecciones/nombre.js', 'js/lecciones/renglon.js', 'js/lecciones/rimas.js', 'js/lecciones/describir.js', 'js/lecciones/letreros.js', 'js/lecciones/palabras.js', 'js/lecciones/lecturas.js', 'js/app.js', 'lib/icono-192.png', 'lib/icono-512.png', 'lib/fonts/andika-latin-400-normal.woff2', 'lib/fonts/andika-latin-700-normal.woff2', 'lib/fonts/grandstander-latin-800-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('dem-') && k !== CAJA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); caches.open(CAJA).then(c => c.put(e.request, copia)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
