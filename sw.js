/* Service Worker Space Adventure: mode offline untuk dipakai di kelas tanpa internet */
const VERSI = 'space-adventure-v1.0.27';
const INTI = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon.svg',
  'assets/bg-space.jpg',
  'assets/indo-map.png',
  'assets/dev/dev-1.jpg',
  'assets/dev/dev-2.jpg',
  'assets/dev/dev-3.jpg',
  'assets/dev/dev-4.jpg',
  'assets/dev/dev-5.jpg',
  'assets/menu/menu-tujuan.png',
  'assets/menu/menu-materi.png',
  'assets/menu/menu-kuis.png',
  'assets/mascot/astro-senang.png',
  'assets/mascot/astro-berpikir.png',
  'assets/mascot/astro-kaget.png',
  'assets/mascot/astro-semangat.png',
  'assets/mascot/astro-bangga.png',
  'assets/mascot/astro-sedih.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const simpan = (res) => {
    if (res && res.ok) { const salin = res.clone(); caches.open(VERSI).then((c) => c.put(req, salin)); }
    return res;
  };
  if (req.mode === 'navigate') {
    // halaman utama: coba jaringan dulu agar pembaruan cepat terlihat, cadangan dari cache
    e.respondWith(fetch(req).then(simpan).catch(() => caches.match('index.html')));
    return;
  }
  // aset lain (tekstur, audio, font): cache dulu, lalu jaringan
  e.respondWith(caches.match(req).then((r) => r || fetch(req).then(simpan).catch(() => caches.match('index.html'))));
});
