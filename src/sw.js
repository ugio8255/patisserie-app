// Modèle du service worker, complété au build par vite.config.js.
// Tout est gardé hors ligne ; une nouvelle version recharge la page une fois installée.
const PREFIXE = 'patisserie-app-'
const CACHE = PREFIXE + '__VERSION__'
const FICHIERS = __FICHIERS__

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    await cache.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Les caches sont partagés par tout le domaine : ne toucher qu'aux nôtres.
    const noms = await caches.keys()
    await Promise.all(noms.filter((n) => n.startsWith(PREFIXE) && n !== CACHE).map((n) => caches.delete(n)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  e.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const cle = request.mode === 'navigate' ? './' : request
    return (await cache.match(cle, { ignoreSearch: true, ignoreVary: true })) || fetch(request)
  })())
})
