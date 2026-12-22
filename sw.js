// Just Cook — offline support.
// Every request tries the network first, so an update to the site shows up on
// the next visit. The saved copy is only used when the network fails.

const CACHE = 'justcook-v17';
const MAX_ONLINE_ENTRIES = 300;

const APP_FILES = [
  './', 'styles.css', 'bangladeshi-recipes.js', 'recipes.js', 'i18n.js', 'kitchen.js', 'app.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith('justcook-') && n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith('http')) event.respondWith(networkFirst(event));
});

async function networkFirst(event) {
  const { request } = event;
  try {
    const response = await fetch(request);
    // Pictures and fonts from other sites are "opaque": usable, but their
    // status is hidden from the page
    if (response.ok || response.type === 'opaque') event.waitUntil(remember(request, response.clone()));
    return response;
  } catch (error) {
    const saved = await caches.match(request);
    if (saved) return saved;
    throw error;
  }
}

async function remember(request, response) {
  const cache = await caches.open(CACHE);
  await cache.put(request, response);
  // Keep the app's own files, and drop the oldest online recipes and pictures
  const online = (await cache.keys()).filter(r => !r.url.startsWith(self.registration.scope));
  await Promise.all(online.slice(0, Math.max(0, online.length - MAX_ONLINE_ENTRIES)).map(r => cache.delete(r)));
}
