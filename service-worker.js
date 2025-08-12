    // Cache name
    const CACHE_NAME = 'my-site-cache-v1';

    // List of files to cache
    const urlsToCache = [
        '/',
        'index.html',
        'styles.css',
        'main.js',
        'favicon_io/favicon.ico',
        'favicon_io/favicon-16x16.png',
        'favicon_io/favicon-32x32.png',
        'favicon_io/apple-touch-icon.png',
        'favicon_io/android-chrome-192x192.png',
        'favicon_io/android-chrome-512x512.png',
        'favicon_io/favicon-96x96.png',
    ];

    // Install: Cache files
    self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
        return cache.addAll(urlsToCache);
        })
    );
    });

    // Fetch: Serve cached files when offline
    self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
        return response || fetch(event.request);
        })
    );
    });
