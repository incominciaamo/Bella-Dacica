// Generato dalla build (tools/pwa.ts): non modificare.
const PREFISSO = 'bella-dacica:' + self.registration.scope + ':';
const CACHE = PREFISSO + 'ee0b91075ba5';
const FILE = ["./","assets/Cinzel-Dzu6Mfm8.ttf","assets/EBGaramond-BZHnynmT.ttf","assets/EBGaramond-Italic-C2_346tT.ttf","assets/PLOTINA-B6LaQyYX.jpg","assets/TRAIANVS-C_T6QYa3.jpg","assets/cornice-DLdVn_JT.js","assets/cornice-_0h9qZQb.css","assets/gioco-D69998gF.js","assets/gioco-DZ2N29T9.css","assets/home-BKTEyUUa.jpg","assets/operaio-C6-SJ5Sx.js","assets/rilievo_impero-0jxLqM9_.webp","assets/rilievo_teatro-Bp4iMnPd.webp","icone/icona-180.png","icone/icona-192.png","icone/icona-512.png","icone/icona.svg","index.html","manifest.webmanifest"];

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
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope) || r.url.startsWith(self.registration.scope + 'compagno/')) return;
  // La pagina si chiede prima alla rete (così arrivano gli aggiornamenti); senza rete si usa la copia.
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((x) => (x.ok ? x : inCache('./').then((y) => y || x)))
      .catch(() => inCache('./').then((y) => y || Response.error())));
    return;
  }
  e.respondWith(inCache(r).then((y) => y || fetch(r)));
});
