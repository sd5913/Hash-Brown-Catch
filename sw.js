const cacheName = 'hash-brown-standalone-app-20261130-v3';
const shell = './index.html';
const files = [
  shell, './app-storage.js', './app.css?v=diner2', './app.js?v=diner2', './manifest.webmanifest',
  './style.css', './shop.css', './arcade.css?v=header118',
  './chinese-type.css?v=display-actions', './i18n.js?v=italiano1',
  './game-core.js', './economy.js', './arcade.js', './game.js?v=diner2', './shop.js',
  ...['app-192.png', 'app-512.png', 'p5.min.js', 'pixel.ttf', 'fusion-hans.woff2', 'fusion-hant.woff2', 'favicon.svg',
    'diner.png', 'midnight-diner.png', 'strawberry-diner.png',
    'scene-street.png', 'scene-wallace.png', 'scene-burgerking.png',
    'scene-mcd.png', 'scene-kfc.png', 'scene-bluefrog.png'].map(name => './assets/' + name)
];
const cachedURLs = new Set(files.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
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
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match(request)));
  }
});
