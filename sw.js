// Muội HSK service worker — offline support.
// Bump VERSION every time you deploy changes to index.html, css/, js/ or data/.
const VERSION = 'v1-2026-12-11';
const SHELL = `shell-${VERSION}`;
const ASSETS = 'assets-v1'; // audio + stroke data: big, rarely change (bump if you regenerate audio)
const CORE = [
  './', './index.html', './css/app.css', './js/app.js', './data/course.js',
  './vendor/hanzi-writer.min.js', './audio/index.json', './manifest.webmanifest',
  './icons/icon-192.png', './icons/favicon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== SHELL && k !== ASSETS).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Range requests (HTML <audio> seeking in slow mode) must go to the network untouched.
  if (req.headers.has('range')) return;
  const url = new URL(req.url);

  // Google Fonts: stale-while-revalidate
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(swr(req, SHELL));
    return;
  }
  if (url.origin !== location.origin) return;

  // Audio packs and stroke/word data: cache-first (large, versioned by filename content)
  if (/\/audio\/.+\.mp3$/.test(url.pathname) || /\/data\/(s|words)-[^/]+\.json$/.test(url.pathname)) {
    e.respondWith(caches.open(ASSETS).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.status === 200) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  // Everything else (app shell): stale-while-revalidate
  e.respondWith(swr(req, SHELL));
});

async function swr(req, name) {
  const c = await caches.open(name);
  const hit = await c.match(req, { ignoreSearch: true });
  const net = fetch(req).then(res => {
    if (res.ok && (res.status === 200 || res.type === 'opaque')) c.put(req, res.clone());
    return res;
  }).catch(() => hit);
  return hit || net;
}
