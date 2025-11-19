const CACHE_NAME = 'rental-app-cache-v2';

self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');
  // Skip waiting to activate new service worker immediately.
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('Service Worker: Activating...');
  // Clean up old caches.
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Take control of all pages under its scope immediately.
  return self.clients.claim();
});

self.addEventListener('fetch', event => {
  // We only cache GET requests.
  if (event.request.method !== 'GET') {
    return;
  }
  
  // For HTML pages, use a network-first strategy.
  // This ensures users always get the latest version of the app's main page.
  if (event.request.headers.get('accept').includes('text/html')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // If we get a valid response, clone it and cache it for offline use.
          if (response.ok) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => {
          // If the network fails, serve the page from the cache.
          console.log('Network request failed. Serving from cache:', event.request.url);
          return caches.match(event.request);
        })
    );
    return;
  }

  // For other assets (CSS, JS, images from CDNs), use a cache-first strategy.
  // This makes the app load faster and work offline.
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // If we find a match in the cache, return it.
        if (cachedResponse) {
          return cachedResponse;
        }

        // Otherwise, fetch from the network.
        return fetch(event.request).then(
          networkResponse => {
            // If we get a valid response, clone it and cache it for future requests.
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, responseToCache);
              });
            }
            return networkResponse;
          }
        ).catch(error => {
            console.error('Fetching failed:', error);
            // Optionally, return a fallback asset here if needed.
        });
      })
  );
});