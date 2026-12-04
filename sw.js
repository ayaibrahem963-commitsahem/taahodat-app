const CACHE_NAME = 'taahodat-final-v99';

// äßÊİí ÈÊÎÒíä ÇáÕİÍÉ ÇáÑÆíÓíÉ æÇáãáİÇÊ ÇáÃÓÇÓíÉ İŞØ
const ASSETS = [
    './',
    './index.html',
    './manifest.json'
];

// ÇáÊËÈíÊ: ÊÎÒíä ÇáãáİÇÊ ÇáÃÓÇÓíÉ
self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// ÇáÊäÔíØ: ÍĞİ ÇáßÇÔ ÇáŞÏíã
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// ÇáÌáÈ: ÇÓÊÑÇÊíÌíÉ ÂãäÉ ÊÊÌäÈ ÎØÃ ÇáÊÍæíá
self.addEventListener('fetch', (event) => {
    // áÇ äÊÏÎá ÅáÇ İí ØáÈÇÊ ÇáÕİÍÇÊ (navigate)
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).catch(() => {
                // ÚäÏ ÇäŞØÇÚ ÇáÅäÊÑäÊ¡ äÑÌÚ ÇáÕİÍÉ ÇáãÎÒäÉ
                return caches.match('./index.html');
            })
        );
    }
});