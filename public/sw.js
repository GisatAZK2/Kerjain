/* Kerjain Service Worker — ditulis tangan (PRD FR-12 & ai/agents.md §6)
 * Aturan penting:
 * - JANGAN cache respons Inertia/halaman terautentikasi agar data tidak usang/bocor.
 * - Cache hanya app shell publik (/offline, manifest, ikon) untuk fallback offline.
 */
const CACHE_NAME = 'kerjain-shell-v1';
const SHELL_ASSETS = [
    '/offline',
    '/offline.html',
    '/manifest.webmanifest',
    '/icons/icon.svg',
    '/icons/icon-192.png',
    '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(SHELL_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((key) => caches.delete(key))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') {
        return;
    }

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) {
        return;
    }

    // Untuk navigasi halaman: network-first, fallback ke /offline.html bila jaringan mati.
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).catch(async () => {
                const cached = await caches.match('/offline.html');
                return cached || new Response('Kamu sedang offline.', { status: 503 });
            })
        );
        return;
    }

    // Cache-first khusus untuk aset statis ikon/manifest.
    if (
        url.pathname.startsWith('/icons/') ||
        url.pathname === '/manifest.webmanifest' ||
        url.pathname === '/offline.html'
    ) {
        event.respondWith(
            caches.match(request).then((cached) => cached || fetch(request))
        );
    }
});

self.addEventListener('push', (event) => {
    let payload = {
        title: 'Pengingat Kerjain',
        body: 'Ada tugas yang perlu kamu periksa.',
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        data: { url: '/today' },
    };

    if (event.data) {
        try {
            const parsed = event.data.json();
            payload = {
                ...payload,
                ...parsed,
                data: {
                    ...payload.data,
                    ...(parsed.data || {}),
                },
            };
        } catch {
            payload.body = event.data.text() || payload.body;
        }
    }

    event.waitUntil(
        self.registration.showNotification(payload.title, {
            body: payload.body,
            icon: payload.icon,
            badge: payload.badge,
            data: payload.data,
            actions: payload.actions || [{ action: 'open', title: 'Buka Tugas' }],
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || '/today';

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
            for (const client of clients) {
                if ('focus' in client) {
                    client.navigate(targetUrl).catch(() => {});
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});
