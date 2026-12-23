// Bump VERSION whenever a bundled asset changes.
const VERSION = 'velvet-shell-7';
const root = self.registration.scope;
const files = ['index.html','style.css?v=7','script.js?v=6','questions.js?v=5',
 'manifest.webmanifest','install.js','icon-180.png','icon-192.png','icon-512.png'];
const urls = files.map(file => new URL(file, root).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache =>
    cache.addAll(urls.map(url => new Request(url,{cache:'reload'})))
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(k => k.startsWith('velvet-shell-') && k !== VERSION)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  url.search = '';
  const target = req.mode === 'navigate' && [root,urls[0]].includes(url.href)
    ? urls[0] : req.url;
  if (urls.includes(target)) event.respondWith(
    caches.open(VERSION).then(cache => cache.match(target)).then(hit => hit || fetch(req))
  );
});
