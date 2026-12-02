const cacheName = 'hash-brown-standalone-app-20261130-v12';
const shell = './index.html';
const files = [
  shell, './app-storage.js', './app.css?v=audio-menu1', './app.js?v=audio-menu1', './manifest.webmanifest', './music.js?v=jamboree2', './music.css?v=jamboree2',
  './style.css', './shop.css', './arcade.css?v=header118',
  './chinese-type.css?v=display-actions', './i18n.js?v=italiano1',
  './game-core.js', './economy.js', './arcade.js', './game.js?v=touch-scale1', './shop.js',
  ...['cover-career.jpg', 'cover-solo.jpg', 'cover-versus.jpg', 'cover-coop.jpg',
    'app-192.png', 'app-512.png', 'p5.min.js', 'pixel.ttf', 'fusion-hans.woff2', 'fusion-hant.woff2', 'favicon.svg',
    'hash-brown-jamboree.mp3', 'diner.png', 'midnight-diner.png', 'strawberry-diner.png',
    'scene-street.png', 'scene-wallace.png', 'scene-burgerking.png',
    'scene-mcd.png', 'scene-kfc.png', 'scene-bluefrog.png'].map(name => './assets/' + name)
];
const cachedURLs = new Set(files.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('hash-brown-standalone-app-') && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const entry = new URL(self.registration.scope);
  const gameNavigation = request.mode === 'navigate' &&
    url.origin === entry.origin && [entry.pathname, entry.pathname + 'index.html'].includes(url.pathname);
  if (gameNavigation) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match(shell)));
  } else if (cachedURLs.has(url.href)) {
    event.respondWith(fetch(request).catch(async () => {
      const cached = await (await caches.open(cacheName)).match(request);
      // Media elements may issue byte-range probes when loading or looping.
      if (cached && url.pathname.endsWith('.mp3')) {
        const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range') || '');
        if (range) {
          const data = await cached.arrayBuffer();
          const start = Number(range[1]);
          const end = Math.min(range[2] ? Number(range[2]) : data.byteLength - 1, data.byteLength - 1);
          if (start > end) return new Response(null, {status:416, headers:{'Content-Range':'bytes */'+data.byteLength}});
          return new Response(data.slice(start,end+1), {
            status:206,
            headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Length':String(end-start+1)}
          });
        }
      }
      return cached || Response.error();
    }));
  }
});
