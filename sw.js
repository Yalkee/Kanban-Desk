const CACHE_NAME = 'kanban-desk-by-yalkee';
const ASSETS = [
    './',
    './index.html',
    'https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css',
    'https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.woff2',
    'https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.woff',
    'https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.ttf'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(cached => cached || fetch(event.request))
    );
});