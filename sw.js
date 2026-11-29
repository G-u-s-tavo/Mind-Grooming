const CACHE_NAME = 'mind-grooming-shell-v4';
const APP_SHELL = [
  './', './index.html', './sobre.html', './recursos.html', './conhecimento.html',
  './guias.html', './glossario.html', './perguntas-frequentes.html', './contato.html',
  './privacidade.html', './termos.html', './acessibilidade.html',
  './site.css', './site.js', './app/', './app/index.html', './app/app.css',
  './src/app.js', './src/db.js', './src/utils.js', './assets/mark.svg',
  './assets/mark-192.png', './assets/mark-512.png', './manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/robots.txt') || url.pathname.endsWith('/sitemap.xml')) return;

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        const fallback = url.pathname.includes('/app/') ? './app/index.html' : './index.html';
        return caches.match(fallback);
      });
    })
  );
});
