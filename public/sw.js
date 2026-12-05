const CACHE = 'study-sphere-v1'
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then(async (cache) => {
        await cache.addAll(SHELL)
        try {
          const res = await cache.match('./index.html')
          if (res) {
            const html = await res.text()
            const basePath = new URL('./', self.location.href).pathname
            const matches = html.matchAll(/(?:src|href)=["']([^"']+)["']/g)
            const extra = []
            for (const m of matches) {
              const u = new URL(m[1], self.location.href)
              if (u.origin === self.location.origin && u.pathname.startsWith(`${basePath}assets/`)) {
                extra.push(u.href)
              }
            }
            if (extra.length) await cache.addAll(Array.from(new Set(extra)))
          }
        } catch {
          // Best-effort asset precache; runtime fetch handler caches on demand.
        }
      })
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy))
        }
        return response
      })
      .catch(async () => {
        const cached = await caches.match(request, { ignoreVary: true })
        if (cached) return cached

        if (request.mode === 'navigate') {
          const shell =
            (await caches.match('./', { ignoreVary: true })) ||
            (await caches.match('./index.html', { ignoreVary: true }))
          if (shell) return shell
        }

        return new Response('Offline', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        })
      }),
  )
})
