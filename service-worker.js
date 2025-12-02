self.addEventListener('install', e => {
  e.waitUntil(caches.open('cm-cache').then(cache => {
    return cache.addAll(['/', '/index.html', '/App.js']);
  }));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
