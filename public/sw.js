const SHELL_CACHE = 'rhd-shell-v4';
const IMAGE_CACHE = 'rhd-images-v4';
const RUNTIME_CACHE = 'rhd-runtime-v4';

const VALID_CACHES = [SHELL_CACHE, IMAGE_CACHE, RUNTIME_CACHE];

const PRECACHE_SHELL = [
  '/',
  '/offline.html',
  '/assets/royal-house-icon.png',
  '/assets/royal-house-logo-white.png',
  '/assets/royal-house-logo-teal.png',
  '/favicon.svg',
  '/favicon.ico',
  '/favicon-32x32.png',
  '/favicon-16x16.png',
  '/apple-touch-icon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/og-image.png',
  '/manifest.webmanifest',
];

const PRECACHE_CRITICAL_IMAGES = [
  '/portfolio/hd-150.jpg',
  '/portfolio/3.jpg',
  '/portfolio/hd-160.jpg',
  '/portfolio/hd-13.jpg',
  '/portfolio/18.jpg',
  '/portfolio/9.jpg',
  '/portfolio/12.jpg',
  '/portfolio/hd-64.jpg',
  '/portfolio/60.jpg',
  '/portfolio/apartment.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(SHELL_CACHE).then((cache) =>
        Promise.allSettled(PRECACHE_SHELL.map((url) => cache.add(url)))
      ),
      caches.open(IMAGE_CACHE).then((cache) =>
        Promise.allSettled(PRECACHE_CRITICAL_IMAGES.map((url) => cache.add(url)))
      ),
    ])
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !VALID_CACHES.includes(key))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network first with cached SPA shell or offline.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetchWithTimeout(request, 6000)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const shell = await caches.match('/');
          if (shell) return shell;
          return caches.match('/offline.html');
        })
    );
    return;
  }

  // Portfolio & 360° images: cache-first for instant 0ms loads on repeat views
  if (url.pathname.startsWith('/portfolio/') || request.destination === 'image') {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          });
        })
      )
    );
    return;
  }

  // Static code & font assets: stale-while-revalidate
  if (
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font' ||
    url.pathname.endsWith('.pdf')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const clone = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});

function fetchWithTimeout(request, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Network timeout')), timeoutMs);
    fetch(request)
      .then((response) => {
        clearTimeout(timer);
        resolve(response);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}
