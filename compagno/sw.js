// Generato dalla build (tools/pwa.ts): non modificare.
const PREFISSO = 'bella-dacica-tabula:' + self.registration.scope + ':';
const CACHE = PREFISSO + '23a3dd76322b';
const FILE = ["./","../assets/Cinzel-Dzu6Mfm8.ttf","../assets/EBGaramond-BZHnynmT.ttf","../assets/EBGaramond-Italic-C2_346tT.ttf","../assets/compagno-B0dGyjhk.js","../assets/compagno-zW7oUjLl.css","../assets/stile-B-2oH6Hb.js","../assets/stile-Df7LSNU-.css","manifest.webmanifest","../icone/icona-180.png","../icone/icona-192.png","../icone/icona-512.png","../icone/icona.svg"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((nomi) => Promise.all(nomi.filter((n) => n.startsWith(PREFISSO) && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

const inCache = (richiesta) => caches.open(CACHE).then((c) => c.match(richiesta, { ignoreVary: true }));

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  // La pagina si chiede prima alla rete (così arrivano gli aggiornamenti); senza rete si usa la copia.
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((x) => (x.ok ? x : inCache('./').then((y) => y || x)))
      .catch(() => inCache('./').then((y) => y || Response.error())));
    return;
  }
  e.respondWith(inCache(r).then((y) => y || fetch(r)));
});
